from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from pathlib import Path
from email.parser import BytesParser
from email.policy import default
import json,uuid,os
ROOT=Path(__file__).resolve().parent
os.chdir(ROOT)
class Handler(SimpleHTTPRequestHandler):
 def do_POST(self):
  if self.path!='/submit': self.send_error(404);return
  try:
   n=int(self.headers['Content-Length'])
   if n>27*1024*1024: self.send_error(413);return
   msg=BytesParser(policy=default).parsebytes(('Content-Type: '+self.headers['Content-Type']+'\r\nMIME-Version: 1.0\r\n\r\n').encode()+self.rfile.read(n))
   dest=ROOT.parent/'zeta-submissions'/uuid.uuid4().hex;dest.mkdir(parents=True);data={}
   for part in msg.iter_parts():
    key=part.get_param('name',header='content-disposition');filename=part.get_filename()
    if filename is not None:
     if not filename: continue # Optional upload left empty
     filename=Path(filename).name
     if Path(filename).suffix.lower() not in ('.pdf','.doc','.docx','.zip'):raise ValueError('Unsupported file type')
     (dest/filename).write_bytes(part.get_payload(decode=True));data[key]=filename
    else:data[key]=part.get_content()
   (dest/'submission.json').write_text(json.dumps(data,indent=2));self.send_response(200);self.send_header('Content-Type','text/html; charset=utf-8');self.end_headers();self.wfile.write(b'<h1>Submission saved locally</h1><p>Your submission was stored on this server. It has not been emailed to ZETA.</p><a href="/">Return home</a>')
  except Exception:self.send_error(400,'Unable to save submission')
if __name__=='__main__':ThreadingHTTPServer(('127.0.0.1',8000),Handler).serve_forever()
