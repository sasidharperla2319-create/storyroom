import os, sys, tempfile, subprocess, time, urllib.request, json, unittest
from pathlib import Path
class HttpTest(unittest.TestCase):
 def test_server_persistence(self):
  with tempfile.TemporaryDirectory() as tmp:
   env={**os.environ,'PORT':'8766','STORYROOM_DB':str(Path(tmp)/'test.sqlite')}; root=Path(__file__).resolve().parents[1]
   def start():
    proc=subprocess.Popen([sys.executable,str(root/'server.py')],env=env,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    for _ in range(60):
     try: urllib.request.urlopen('http://127.0.0.1:8766/api/state',timeout=.5).close(); return proc
     except OSError: time.sleep(.05)
    proc.terminate(); proc.wait(); raise RuntimeError('Server did not start')
   def action(a,**data):
    req=urllib.request.Request('http://127.0.0.1:8766/api/action',data=json.dumps(data).encode(),headers={'X-Demo-Actor':a,'Content-Type':'application/json'}); return json.load(urllib.request.urlopen(req))
   p=start()
   try:
    self.assertIn('STORY ROOM',urllib.request.urlopen('http://127.0.0.1:8766/').read().decode()); action('creator',action='join',space='Direction'); action('producer',action='join',space='Direction'); action('creator',action='chat',space='Direction',channel='General',text='Persistent message')
   finally: p.terminate();p.wait()
   p=start()
   try:
    state=json.load(urllib.request.urlopen('http://127.0.0.1:8766/api/state'));self.assertEqual(state['messages'][0]['text'],'Persistent message');self.assertEqual(len(state['members']),2)
   finally:p.terminate();p.wait()
if __name__=='__main__':unittest.main()
