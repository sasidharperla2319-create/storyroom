import os, sys, tempfile, subprocess, time, urllib.request
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory() as tmp:
    env={**os.environ,'PORT':'8765','STORYROOM_DB':str(Path(tmp)/'test.sqlite')}
    proc=subprocess.Popen([sys.executable,str(root/'server.py')],env=env,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    try:
        for i in range(40):
            try: urllib.request.urlopen('http://127.0.0.1:8765/api/state'); break
            except Exception: time.sleep(.1)
        with sync_playwright() as pw:
            browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
            p=browser.new_page(viewport={'width':1440,'height':1000}); errors=[]; p.on('pageerror',lambda e:errors.append(str(e)))
            p.goto('http://127.0.0.1:8765'); p.get_by_role('heading',name='Every story has a door. Your story starts here.').wait_for(); p.screenshot(path='/mnt/data/story-room-home-preview.png',full_page=False)
            p.get_by_role('button',name='Enter Communities ↗').click(); p.get_by_role('button',name='Join community',exact=True).click(); p.get_by_role('button',name='Leave community',exact=True).wait_for(); p.locator('textarea[name=text]').fill('A demo collaboration post'); p.get_by_role('button',name='Publish post').click(); p.get_by_text('A demo collaboration post',exact=True).wait_for(); p.get_by_role('button',name='Live Chat',exact=True).click(); p.get_by_role('textbox',name='Message',exact=True).fill('Hello from creator'); p.get_by_role('button',name='Send',exact=True).click(); p.get_by_text('Hello from creator',exact=True).wait_for();
            p.locator('#identity').select_option('producer'); p.get_by_role('button',name='Join community',exact=True).click(); p.get_by_role('button',name='Leave community',exact=True).wait_for(); p.get_by_role('textbox',name='Message',exact=True).fill('Hello from producer'); p.get_by_role('button',name='Send',exact=True).click(); p.get_by_text('Hello from producer',exact=True).wait_for(); p.screenshot(path='/mnt/data/story-room-community-preview.png');
            p.get_by_role('button',name='+ Create',exact=True).click(); p.locator('[name=title]').fill('The Last Frame'); p.locator('[name=description]').fill('Demo short film'); p.get_by_label('Cinematography',exact=True).check(); p.get_by_role('button',name='Create project ↗').click(); p.get_by_role('heading',name='The Last Frame').wait_for(); p.get_by_role('button',name='Set offer').click(); p.locator('dialog [name=fee]').fill('12000'); p.get_by_role('button',name='Save demo offer').click(); p.get_by_role('button',name='Accepted',exact=True).click(); p.get_by_text('₹88,000',exact=True).wait_for(); p.screenshot(path='/mnt/data/story-room-project-preview.png');
            p.reload(); p.get_by_role('heading',name='Your projects').wait_for(); p.get_by_role('button',name='Open workspace ↗').click(); p.get_by_text('₹88,000',exact=True).wait_for();
            p.get_by_role('button',name='Resources',exact=True).click(); p.get_by_role('button',name='Request booking').first.click(); p.get_by_role('button',name='Save request').click(); p.get_by_text('Request only · not booked',exact=False).wait_for();
            mobile=browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True); mobile.goto('http://127.0.0.1:8765'); mobile.get_by_role('heading',name='Every story has a door. Your story starts here.').wait_for(); mobile.screenshot(path='/mnt/data/story-room-mobile-preview.png'); assert mobile.evaluate('document.documentElement.scrollWidth <= innerWidth'), 'mobile overflow'; assert not errors,errors
            print('PASS: desktop homepage, community join/post/chat, two identities, project creation, crew acceptance and budget, persistence after reload, resource request, mobile width. No uncaught browser errors.'); browser.close()
    finally: proc.terminate(); proc.wait()
