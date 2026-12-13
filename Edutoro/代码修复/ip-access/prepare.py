from pathlib import Path
import datetime,subprocess,shutil
stamp=datetime.datetime.now(datetime.timezone.utc).strftime('%Y%m%d-%H%M%S')
b=Path('/var/backups/edutoro-access')/stamp;b.mkdir(parents=True)
p=Path('/etc/nginx/sites-enabled/edutoro-ielts');shutil.copy2(p,b/'edutoro-ielts.conf')
Path('/var/lib/edutoro-acme/.well-known/acme-challenge').mkdir(parents=True,exist_ok=True)
config=Path('/etc/nginx/sites-enabled/edutoro-ip-http')
if config.exists():raise SystemExit('Temporary HTTP config already exists; inspect first')
config.write_text('''server {
    listen 80;
    listen [::]:80;
    server_name 47.93.202.113;
    location ^~ /.well-known/acme-challenge/ {
        root /var/lib/edutoro-acme;
        default_type text/plain;
        try_files $uri =404;
    }
    location / { return 301 https://47.93.202.113$request_uri; }
}
''')
try:
 subprocess.run(['nginx','-t'],check=True)
 subprocess.run(['systemctl','reload','nginx'],check=True)
except BaseException:
 config.unlink(missing_ok=True);raise
Path('/var/lib/edutoro-acme/.well-known/acme-challenge/edutoro-probe').write_text('edutoro-ip-certificate-verification')
print('Backup:',b)
