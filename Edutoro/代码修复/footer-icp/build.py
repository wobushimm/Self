from pathlib import Path
import json,hashlib,shutil
r=Path(__file__).resolve().parent;b=r/'baseline';out=r/'package';old='/assets/copy-nov05-v1/';new='/assets/footer-icp-nov05/'
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
files=[];guards=[];changed=0
for p in (b/'dist/assets/copy-nov05-v1').rglob('*'):
 if not p.is_file():continue
 rel=p.relative_to(b).as_posix();dest=out/rel.replace(old,new);dest.parent.mkdir(parents=True,exist_ok=True)
 s=p.read_text()
 marker='s.jsx("p",{className:"text-white/35",children:"好老师讲方法，真督学陪你完成。"})'
 if marker in s:
  assert s.count(marker)==1
  s=s.replace(marker,'s.jsx("a",{href:"https://beian.miit.gov.cn/",target:"_blank",rel:"noopener noreferrer",className:"hover:text-white",children:"粤ICP备2026168087号-1"}),'+marker);changed+=1
 s=s.replace(old,new);dest.write_text(s);guards.append({'path':rel,'sha256':sha(p)})
assert changed==1
(out/'dist/index.html').write_text((b/'dist/index.html').read_text().replace(old,new))
rel='src/components/Footer.tsx';s=(b/rel).read_text();marker='          <p className="text-white/35">好老师讲方法，真督学陪你完成。</p>'
assert s.count(marker)==1
s=s.replace(marker,'          <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer" className="hover:text-white">粤ICP备2026168087号-1</a>\n'+marker)
(out/rel).parent.mkdir(parents=True,exist_ok=True);(out/rel).write_text(s)
for p in out.rglob('*'):
 if p.is_file() and p.relative_to(out).parts[0] in ('src','dist'):
  rel=p.relative_to(out).as_posix();files.append({'path':rel,'sha256':sha(p),'before':sha(b/rel) if (b/rel).exists() else None})
(out/'manifest.json').write_text(json.dumps({'files':files,'guards':guards},indent=2))
s=(r.parent/'copy-nov05/package/install.py').read_text().replace('/var/backups/edutoro-copy','/var/backups/edutoro-footer-icp');(out/'install.py').write_text(s)
print('Package ready:',len(files),'files, one footer link inserted')
