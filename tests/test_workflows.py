import copy, unittest, sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from server import apply, SEED, ACTORS
class WorkflowTests(unittest.TestCase):
 def setUp(self): self.s=copy.deepcopy(SEED)
 def act(self,action,actor='creator',**kw): return apply(self.s,actor,dict(action=action,**kw))
 def test_community(self):
  with self.assertRaises(AssertionError): self.act('chat',space='Cinematography',channel='General',text='hi')
  self.act('join',space='Cinematography'); self.act('post',space='Cinematography',kind='Question',text='Lighting?'); post=self.s['posts'][0]; self.act('join','producer',space='Cinematography'); self.act('reply','producer',id=post['id'],text='Try diffusion'); self.act('like','producer',id=post['id']); self.act('chat','producer',space='Cinematography',channel='General',text='hello'); self.assertEqual(post['likes'],['producer']); self.assertEqual(post['replies'][0]['text'],'Try diffusion'); self.assertEqual(self.s['messages'][0]['text'],'hello')
  with self.assertRaises(AssertionError): self.act('delete','producer',id=post['id'])
 def project(self):
  self.act('project',title='Film',description='Demo',type='Short film',location='Hyderabad',budget=100000,start='2026-12-13',end='2026-12-14',roles=['Direction','Acting']); return self.s['projects'][0]
 def test_invitation(self):
  p=self.project(); r=p['roles'][0]; self.act('offer',project=p['id'],id=r['id'],person=ACTORS['producer'],fee=20000,responsibility='Direct');
  with self.assertRaises(AssertionError): self.act('status',project=p['id'],id=r['id'],status='Accepted')
  self.act('status','producer',project=p['id'],id=r['id'],status='Accepted'); self.assertEqual(r['status'],'Accepted')
  with self.assertRaises(AssertionError): self.act('role','producer',project=p['id'],craft='Lighting')
  r2=p['roles'][1]; self.act('offer',project=p['id'],id=r2['id'],person='Sample actor',fee=90000,responsibility='Act');
  with self.assertRaises(AssertionError): self.act('status',project=p['id'],id=r2['id'],status='Accepted')
 def test_resources_and_tasks(self):
  p=self.project(); self.act('task',project=p['id'],title='Shoot'); self.act('taskdone',project=p['id'],id=p['tasks'][0]['id']); self.assertTrue(p['tasks'][0]['done']); self.act('booking',resource='Camera',date='2026-12-13'); self.assertIn('not booked',self.s['bookings'][0]['status']); self.act('event',title='Shoot',date='2026-12-13'); self.act('credit',project=p['id'],person='Demo',craft='Direction'); self.assertIn('not confirmed',self.s['credits'][0]['status'])
 def test_messages_profile(self):
  self.act('direct',recipient='producer',text='Hello'); self.act('profile',name='Demo',craft='Direction',location='Hyderabad',skills='Film',bio='Demo creator',rate=1000); self.assertEqual(self.s['messages'][0]['recipient'],'producer'); self.assertEqual(self.s['profiles']['creator']['rate'],1000)
 def test_local_connect(self):
  self.act('save_location',cityId='in-tg-hyderabad',label='Hyderabad, Telangana'); self.assertEqual(len(self.s['savedLocations']),1)
  self.act('save_location',cityId='in-tg-hyderabad',label='Hyderabad, Telangana'); self.assertEqual(len(self.s['savedLocations']),0)
  self.act('request_city',state='Andhra Pradesh',district='Nandyal',cityName='Nandyal',locality='Main Road'); self.assertEqual(self.s['locationRequests'][0]['status'],'Pending validation')
if __name__=='__main__': unittest.main()
