"""Local showcase server. Demo identities, not production authentication."""
import json, sqlite3, os, uuid, datetime, re
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlparse
ROOT=Path(__file__).resolve().parent
DB=Path(os.environ.get('STORYROOM_DB',ROOT/'data'/'storyroom.sqlite'))
ACTORS={'creator':'You · Creator demo','producer':'You · Producer demo'}
SEED={'members':[],'posts':[{'id':'sample-post','actor':'sample','author':'Demo · Studio collective','space':'Cinematography','kind':'Collaboration','text':'Exploring practical lighting for an independent short film. What are your favourite low-budget setups?','replies':[],'likes':[],'saved':[]}], 'messages':[], 'projects':[], 'connections':[], 'bookings':[], 'events':[], 'reports':[], 'profiles':{}, 'credits':[],'mentors':[],'savedLocations':[],'locationRequests':[]}
def connection():
    DB.parent.mkdir(parents=True,exist_ok=True)
    db=sqlite3.connect(DB,timeout=10); db.execute('CREATE TABLE IF NOT EXISTS workspace (id INTEGER PRIMARY KEY CHECK(id=1), state TEXT NOT NULL)'); db.execute('INSERT OR IGNORE INTO workspace VALUES(1,?)',(json.dumps(SEED),)); db.commit(); return db
def uid(): return uuid.uuid4().hex[:12]
def now(): return datetime.datetime.now(datetime.timezone.utc).isoformat()
def val(d,k,limit=2000):
    v=d.get(k,''); assert isinstance(v,str) and 0<len(v.strip())<=limit, f'Enter a valid {k}.'; return v.strip()
def number(d,k):
    v=d.get(k); assert isinstance(v,(int,float)) and not isinstance(v,bool) and 0<=v<=100000000, f'Invalid {k}.'; return v
def get(items,id):
    x=next((x for x in items if x['id']==id),None); assert x is not None,'Record not found.'; return x
def apply(s,a,d):
    assert a in ACTORS,'Choose a demo identity.'
    kind=val(d,'action',40); base={'id':uid(),'actor':a,'created':now()}; space=lambda:val(d,'space',100)
    joined=lambda sp:any(m['actor']==a and m['space']==sp for m in s['members'])
    if kind=='join':
        sp=space(); s['members']=[m for m in s['members'] if not(m['actor']==a and m['space']==sp)] if joined(sp) else s['members']+[{**base,'space':sp}]
    elif kind=='post':
        sp=space(); assert joined(sp),'Join this community first.'; s['posts'].insert(0,{**base,'author':ACTORS[a],'space':sp,'kind':val(d,'kind',40),'text':val(d,'text'),'replies':[],'likes':[],'saved':[]})
    elif kind in ('like','save','reply','delete','report'):
        p=get(s['posts'],d.get('id'))
        if kind=='delete': assert p['actor']==a,'Only the author can delete this post.'; s['posts'].remove(p)
        elif kind=='report': s['reports'].append({**base,'target':p['id'],'reason':val(d,'reason',500)})
        elif kind=='reply':
            assert joined(p['space']),'Join this community first.'; p['replies'].append({**base,'author':ACTORS[a],'text':val(d,'text')})
        else:
            key={'like':'likes','save':'saved'}[kind]; p[key].remove(a) if a in p[key] else p[key].append(a)
    elif kind=='chat':
        sp=space(); assert joined(sp),'Join this community first.'; s['messages'].append({**base,'space':sp,'channel':val(d,'channel',100),'author':ACTORS[a],'text':val(d,'text')})
    elif kind=='direct':
        recipient=val(d,'recipient',100); s['messages'].append({**base,'space':'direct','recipient':recipient,'author':ACTORS[a],'text':val(d,'text')})
    elif kind=='project':
        start=val(d,'start',10); end=val(d,'end',10); assert datetime.date.fromisoformat(end)>=datetime.date.fromisoformat(start),'End date must follow start date.'; budget=number(d,'budget'); assert budget>0,'Budget must be positive.'
        roles=d.get('roles',[]); assert isinstance(roles,list) and len(roles)<=60 and all(isinstance(r,str) and 0<len(r)<=100 for r in roles),'Invalid roles.'
        s['projects'].insert(0,{**base,'title':val(d,'title',100),'description':val(d,'description'),'type':val(d,'type',60),'location':val(d,'location',100),'budget':budget,'start':start,'end':end,'roles':[{'id':uid(),'craft':r,'fee':0,'status':'Open','person':'','responsibility':''} for r in dict.fromkeys(roles)],'tasks':[]})
    elif kind in ('role','offer','status','task','taskdone','credit'):
        p=get(s['projects'],d.get('project'));
        if kind=='status' and p['actor']!=a:
            r=get(p['roles'],d.get('id')); assert r['person']==ACTORS[a] and r['status'] in ('Invited','Negotiating') and d.get('status') in ('Accepted','Rejected','Negotiating'),'Only the invited demo identity may respond.'
        else: assert p['actor']==a,'Only the project owner may edit this project.'
        if kind=='role': p['roles'].append({'id':uid(),'craft':val(d,'craft',100),'fee':0,'status':'Open','person':'','responsibility':''})
        elif kind=='task': p['tasks'].append({**base,'title':val(d,'title',200),'done':False})
        elif kind=='taskdone': t=get(p['tasks'],d.get('id')); t['done']=not t['done']
        elif kind=='credit': s['credits'].append({**base,'project':p['title'],'person':val(d,'person',100),'craft':val(d,'craft',100),'status':'Proposed · not confirmed'})
        else:
            r=get(p['roles'],d.get('id'))
            if kind=='offer':
                assert r['status']!='Accepted','Reopen the accepted demo role first.'; r.update(fee=number(d,'fee'),person=val(d,'person',100),responsibility=val(d,'responsibility',500),status='Invited')
            else:
                status=val(d,'status',30); assert not (p['actor']==a and r['person'] in ACTORS.values() and status in ('Accepted','Rejected','Negotiating')),'Switch to the invited demo identity to respond.'; allowed={'Open':['Invited'],'Invited':['Negotiating','Accepted','Rejected'],'Negotiating':['Accepted','Rejected'],'Accepted':['Open'],'Rejected':['Open']}; assert status in allowed[r['status']],'Invalid offer transition.'
                if status=='Accepted': assert r['person'] and sum(x['fee'] for x in p['roles'] if x['status']=='Accepted')+r['fee']<=p['budget'],'Accepted fees exceed project budget.'
                r['status']=status
    elif kind=='connect':
        person=val(d,'person',100); assert not any(x['actor']==a and x['person']==person for x in s['connections']),'Request already saved.'; s['connections'].append({**base,'person':person,'status':'Demo request'})
    elif kind=='booking':
        date=val(d,'date',10); datetime.date.fromisoformat(date); s['bookings'].append({**base,'resource':val(d,'resource',100),'date':date,'status':'Request only · not booked'})
    elif kind=='event':
        if d.get('space'): assert joined(space()),'Join the community before adding an event.'
        date=val(d,'date',10); datetime.date.fromisoformat(date); s['events'].append({**base,'title':val(d,'title',150),'date':date,'space':d.get('space','')[:100]})
    elif kind=='profile': s['profiles'][a]={'name':val(d,'name',100),'craft':val(d,'craft',100),'bio':val(d,'bio',1000),'location':val(d,'location',100),'skills':val(d,'skills',300),'rate':number(d,'rate')}
    elif kind=='mentor': s['mentors'].append({**base,'person':val(d,'person',100),'topic':val(d,'topic',500),'status':'Demo request'})
    elif kind=='save_location':
        cid=val(d,'cityId',80); lbl=val(d,'label',140)
        lst=s.setdefault('savedLocations',[])
        if any(x['actor']==a and x['cityId']==cid for x in lst):
            s['savedLocations']=[x for x in lst if not (x['actor']==a and x['cityId']==cid)]
        else:
            lst.append({**base,'cityId':cid,'label':lbl})
    elif kind=='request_city':
        st=val(d,'state',80); cname=val(d,'cityName',100)
        dist=str(d.get('district','') or '').strip()[:100]; loc=str(d.get('locality','') or '').strip()[:100]
        s.setdefault('locationRequests',[]).append({**base,'state':st,'district':dist,'cityName':cname,'locality':loc,'status':'Pending validation'})
    else: raise ValueError('Unknown action.')
    return s
class ShowcaseServer(ThreadingHTTPServer):
    allow_reuse_address=(os.name!='nt')
    daemon_threads=True
class Handler(SimpleHTTPRequestHandler):
    extensions_map={**SimpleHTTPRequestHandler.extensions_map,'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.avif':'image/avif','.json':'application/json'}
    def __init__(self,*a,**kw): super().__init__(*a,directory=str(ROOT/'public'),**kw)
    def handle(self):
        try: super().handle()
        except (BrokenPipeError,ConnectionResetError,ConnectionAbortedError): pass
    def end_headers(self):
        p=urlparse(self.path).path.lower()
        if p=='/' or p.endswith(('.html','.js','.mjs','.css')):
            self.send_header('Cache-Control','no-store, must-revalidate')
        super().end_headers()
    def reply(self,obj,status=200):
        b=json.dumps(obj).encode(); self.send_response(status); self.send_header('Content-Type','application/json'); self.send_header('Cache-Control','no-store'); self.send_header('Content-Length',str(len(b))); self.end_headers(); self.wfile.write(b)
    def do_GET(self):
        path=urlparse(self.path).path
        if path=='/api/state':
            with connection() as db: self.reply(json.loads(db.execute('SELECT state FROM workspace WHERE id=1').fetchone()[0]))
        elif path=='/favicon.ico':
            self.send_response(204); self.end_headers()
        else: super().do_GET()
    def do_POST(self):
        if self.path!='/api/action': return self.reply({'error':'Not found'},404)
        try:
            n=int(self.headers.get('Content-Length','0')); assert 0<n<64000,'Invalid request size.'; d=json.loads(self.rfile.read(n)); assert isinstance(d,dict),'Invalid request.'
            with connection() as db:
                db.execute('BEGIN IMMEDIATE'); s=json.loads(db.execute('SELECT state FROM workspace WHERE id=1').fetchone()[0]); apply(s,self.headers.get('X-Demo-Actor'),d); db.execute('UPDATE workspace SET state=? WHERE id=1',(json.dumps(s),)); db.commit(); self.reply(s)
        except (AssertionError,ValueError,TypeError,KeyError) as e: self.reply({'error':str(e) or 'Invalid request.'},400)
if __name__=='__main__':
    port=int(os.environ.get('PORT','8000'))
    try:
        srv=ShowcaseServer(('127.0.0.1',port),Handler)
    except OSError as e:
        print(f'Could not start STORY ROOM on http://127.0.0.1:{port} ({e}). Close any existing server window or set PORT.',flush=True)
        raise SystemExit(1)
    print(f'STORY ROOM showcase: http://127.0.0.1:{port} (Press Ctrl+C to stop)',flush=True)
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        print('\nSTORY ROOM server stopped.',flush=True)
    finally:
        srv.server_close()
