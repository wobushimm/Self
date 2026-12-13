import { existsSync, readFileSync } from 'node:fs'
const env={...process.env}
if(existsSync('.env'))for(const line of readFileSync('.env','utf8').split(/\r?\n/)){const m=line.match(/^([A-Z_]+)=(.*)$/);if(m&&!env[m[1]])env[m[1]]=m[2].trim().replace(/^(['"])(.*)\1$/,'$2')}
const checks={production:env.NODE_ENV==='production',allowedOrigins:!!env.ALLOWED_ORIGINS&&env.ALLOWED_ORIGINS.split(',').every(v=>/^https:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(v.trim())),randomCodeSecret:(env.AUTH_CODE_SECRET||'').length>=32,sms:['ALIBABA_CLOUD_ACCESS_KEY_ID','ALIBABA_CLOUD_ACCESS_KEY_SECRET','SMS_SIGN_NAME','SMS_TEMPLATE_CODE'].every(k=>!!env[k]),email:!!env.RESEND_API_KEY&&!!env.EMAIL_FROM,noEmailSimulation:env.EMAIL_DEV_MODE!=='true'&&!env.EMAIL_FIXED_VERIFICATION_CODE}
console.log(JSON.stringify(checks,null,2));if(Object.values(checks).some(v=>!v))process.exitCode=1
