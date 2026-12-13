import { createHmac, randomInt, randomUUID, timingSafeEqual } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync, renameSync } from 'node:fs'
import { dirname } from 'node:path'
const fail = (status, message) => Object.assign(new Error(message), { status })
const encode = value => encodeURIComponent(value).replace(/[!'()*]/g, c => `%${c.charCodeAt(0).toString(16).toUpperCase()}`)
export function smsRequest(env, phone, code, date = new Date(), nonce = randomUUID()) {
  const params = { AccessKeyId: env.ALIBABA_CLOUD_ACCESS_KEY_ID, Action:'SendSms', Format:'JSON', Version:'2017-05-25', RegionId:'cn-hangzhou', SignatureMethod:'HMAC-SHA1', SignatureVersion:'1.0', SignatureNonce:nonce, Timestamp:date.toISOString().replace(/\.\d{3}Z$/, 'Z'), PhoneNumbers:phone, SignName:env.SMS_SIGN_NAME, TemplateCode:env.SMS_TEMPLATE_CODE, TemplateParam:JSON.stringify({code}) }
  const canonical = Object.keys(params).sort().map(key => `${encode(key)}=${encode(params[key])}`).join('&')
  const signature = createHmac('sha1', `${env.ALIBABA_CLOUD_ACCESS_KEY_SECRET}&`).update(`POST&%2F&${encode(canonical)}`).digest('base64')
  return new URLSearchParams({...params, Signature:signature}).toString()
}
export function verificationEmail(code) {
  if (!/^\d{6}$/.test(code)) throw new Error('Invalid verification code')
  return `<!doctype html><html lang="zh-CN"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0;padding:32px 16px;background:#f5f6f3;font-family:Arial,'PingFang SC',sans-serif;color:#1f2c25"><table role="presentation" style="max-width:480px;width:100%;margin:auto;border:1px solid #e4e8df;border-radius:16px;background:white"><tr><td style="padding:32px"><div style="width:40px;height:40px;line-height:40px;text-align:center;border-radius:10px;background:#ed5b4b;color:white;font-size:25px;font-weight:800">E</div><p style="font-size:13px;font-weight:700;color:#647467">Edutoro 雅思</p><h1 style="font-size:24px">验证码通知</h1><p style="color:#707b73;font-size:14px">您正在登录或注册 Edutoro 账号</p><div style="padding:24px 8px;margin:24px 0;background:#faf6e6;text-align:center;border-radius:10px;font-size:36px;font-weight:800;letter-spacing:8px">${code}</div><p style="font-size:14px;line-height:1.9">验证码有效期为 <strong>10分钟</strong>。请勿泄露给任何人。如非本人操作，请忽略本邮件。</p><p style="margin-top:28px;padding-top:16px;border-top:1px solid #eef0e9;color:#8c958c;font-size:11px">此邮件由系统自动发送，请勿直接回复。</p></td></tr></table></body></html>`
}
export function createCodeDelivery(env = process.env, request = fetch) {
  return async (channel, account, code) => {
    if (channel === 'phone') {
      if (!['ALIBABA_CLOUD_ACCESS_KEY_ID','ALIBABA_CLOUD_ACCESS_KEY_SECRET','SMS_SIGN_NAME','SMS_TEMPLATE_CODE'].every(k => env[k])) throw fail(503,'短信服务尚未配置，请稍后再试或选择邮箱登录。')
      const response = await request('https://dysmsapi.aliyuncs.com/', {method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:smsRequest(env,account,code),signal:AbortSignal.timeout(12000)})
      const body = await response.json()
      if (!response.ok || body.Code !== 'OK') throw fail(502,'短信发送未成功，请稍后重试。')
    } else {
      if (!env.RESEND_API_KEY || !env.EMAIL_FROM) throw fail(503,'邮件服务尚未配置，请稍后再试。')
      const response = await request('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${env.RESEND_API_KEY}`,'Content-Type':'application/json','Idempotency-Key':randomUUID()},body:JSON.stringify({from:env.EMAIL_FROM,to:[account],subject:'Edutoro 登录验证码',text:`【Edutoro】您的验证码是：${code}，您正在进行登录/注册，有效期10分钟。请勿泄露给任何人。如非本人操作，请忽略本邮件。`,html:verificationEmail(code)}),signal:AbortSignal.timeout(12000)})
      if (!response.ok) throw fail(502,'邮件发送未成功，请稍后重试。')
    }
  }
}
// One Node process only. Persist reservations and hashes across restarts; never store plaintext codes.
export function createVerificationAuth({path, secret, deliver, readUsers, writeUsers, createSession, publicUser, credits = 20, now = Date.now, generate = () => String(randomInt(100000,1000000)), dailyLimit = 100}) {
  const load = () => { if(!existsSync(path)) return {codes:{},rates:{}}; const state=JSON.parse(readFileSync(path,'utf8')); if(!state.codes||!state.rates)throw fail(503,'验证服务暂时不可用。'); return state }
  const save = state => {mkdirSync(dirname(path),{recursive:true});writeFileSync(path+'.tmp',JSON.stringify(state),{mode:0o600});renameSync(path+'.tmp',path)}
  const identity = input => {const channel=input.channel;const account=String(input.account||'').trim().toLowerCase();if(channel!=='phone'&&channel!=='email')throw fail(400,'请选择手机号或邮箱登录。');if(account.length>254||!(channel==='phone'?/^1[3-9]\d{9}$/:/^[^\s@]+@[^\s@]+\.[^\s@]+$/).test(account))throw fail(400,channel==='phone'?'请输入正确的 11 位手机号。':'请输入有效邮箱。');return {channel,account,key:channel+':'+account}}
  const hash = value => createHmac('sha256',secret).update(value).digest('hex')
  const take = (state,key,limit,window) => {const r=state.rates[key];if(!r||r.until<=now())state.rates[key]={n:1,until:now()+window};else if(r.n>=limit)throw fail(429,'请求过于频繁，请稍后再试。');else r.n++}
  return {
    async send(input,ip) {
      if(!secret||secret.length<32)throw fail(503,'验证服务尚未配置。')
      const {channel,account,key}=identity(input),state=load()
      for(const [k,v] of Object.entries(state.codes))if(v.expires<=now())delete state.codes[k]
      for(const [k,v] of Object.entries(state.rates))if(v.until<=now())delete state.rates[k]
      take(state,'minute:'+key,1,60000);take(state,'hour:'+key,5,3600000);take(state,'day:'+key,10,86400000);take(state,'ip:'+ip,10,600000);take(state,'global',dailyLimit,86400000)
      const code=generate(),nonce=randomUUID();state.codes[key]={hash:hash(key+':'+code),expires:now()+600000,attempts:0,nonce,ready:false};save(state)
      try {await deliver(channel,account,code)} catch(error) {const latest=load();if(latest.codes[key]?.nonce===nonce){delete latest.codes[key];save(latest)}throw error.status?error:fail(502,'验证码发送暂时失败，请稍后再试。')}
      const latest=load();if(latest.codes[key]?.nonce===nonce){latest.codes[key].ready=true;save(latest)}
      return {message:'验证码已发送，10 分钟内有效。',retryAfter:60}
    },
    login(input,ip) {
      if(!secret||secret.length<32)throw fail(503,'验证服务尚未配置。')
      const {channel,account,key}=identity(input)
      if(input.agreed!==true)throw fail(400,'请先阅读并同意用户协议与隐私政策。')
      const state=load();take(state,'verify:'+ip,30,600000);save(state)
      const r=state.codes[key]
      if(r && !r.ready)throw fail(400,'验证码正在发送，请稍候。')
      if(!r||r.expires<=now()){delete state.codes[key];save(state);throw fail(400,'验证码已失效，请重新获取。')}
      r.attempts++;const expected=Buffer.from(hash(key+':'+String(input.code||'').trim()),'hex'),actual=Buffer.from(r.hash,'hex')
      if(r.attempts>5||!/^\d{6}$/.test(String(input.code||''))||!timingSafeEqual(expected,actual)){if(r.attempts>=5)delete state.codes[key];save(state);throw fail(400,'验证码错误或已失效，请重新核对。')}
      delete state.codes[key];save(state)
      const store=readUsers();let user=store.users.find(u=>channel==='phone'?u.phone===account:String(u.email||'').toLowerCase()===account);const created=!user
      if(!user){user={id:randomUUID(),email:channel==='email'?account:'',phone:channel==='phone'?account:'',displayName:channel==='phone'?'学员'+account.slice(-4):'新同学',writingCredits:credits,createdAt:new Date(now()).toISOString()};store.users.push(user)}
      user[channel==='phone'?'phoneVerifiedAt':'emailVerifiedAt']=new Date(now()).toISOString();user.agreement={version:'2026-10-23',acceptedAt:new Date(now()).toISOString()}
      const token=createSession(user.id,store);writeUsers(store)
      return {token,user:publicUser(user),created}
    },
  }
}
