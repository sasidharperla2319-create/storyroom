# STORY ROOM — Client Showcase

A runnable, responsive creative networking marketplace demonstration with an actual local HTTP API and SQLite persistence. No npm installation or internet access is necessary. Requires Python 3.10+ and a modern browser. The interface uses original local SVG/CSS illustrations and initials for fictional sample profiles; no external images or services are required.

## Run on Windows

1. Extract the ZIP and open the `story-room-showcase` folder in Antigravity or VS Code.
2. Double-click `START_WINDOWS.bat` or run `python server.py` in a terminal. If Windows uses the `py` launcher, run `py server.py`.
3. Open http://127.0.0.1:8000 in Chrome. Keep the terminal open. Stop it with Ctrl+C.

macOS/Linux: `python3 server.py`. Set the `PORT` environment variable to change the port. The server binds to loopback intentionally. It creates `data/storyroom.sqlite` automatically. To reset the demo, stop the server and remove that database (this deletes all local demonstration records).

## Five-minute client walkthrough

1. Show the landing page and six creative worlds. Click Explore and filter by craft/location, then view a fictional profile.
2. Open Community, select Cinematography, join, publish a collaboration post, then open Live Chat and send a message. Switch the identity in the header to Producer demo, join the same craft and reply. Two tabs can use different demo identities; chat checks for updates every 2.5 seconds (updates pause while editing input).
3. From a discussion select Create project, fill a title, description, budget and date, select crafts. Open the workspace and add roles or milestones.
4. Set an offer for the *other demo identity*, then switch identities and open Dashboard > incoming invitations. Respond to the offer. The accepted fee reduces the available budget. Sample-person offers have explicitly simulated responses.
5. Request equipment, add a calendar event, explore Story Pay budget planning, and propose a creative credit. Reload to show data persistence.

## What works

Six divisions, 24 filmmaking craft categories and additional craft/city/language spaces, local identity switching, searchable sample talent, connection requests, group discussion posts/replies/likes/bookmarks/reports, group chat and direct demo messages, collaboration-to-project form, projects, crew roles, invitations and accepted-fee budget validation, milestones, calendar events, resource requests, proposed credits, editable profiles and mentorship requests. Data is saved server-side in SQLite. Server checks include community membership for writing, post author permissions, project owner permissions, demo invite recipient permissions, date and budget validation. The API is a demo workspace API, not a secure multi-tenant service.

## Limits / production roadmap

This is a local client demonstration, not a production service. Demo identities are intentionally switchable and NOT authenticated. All workspace data is readable through the local API; do not enter personal, confidential, or real client data. No public hosting is configured. Supabase authentication, normalized database tables, RLS, protected storage, production real-time messaging, admin verification/moderation, full privacy controls, payments/invoices, media uploads, real portfolios/photos, confirmed credits, casting audition submissions, community polls/challenges and other advanced workflows remain to be implemented. The copied Supabase reference migration is not used by this app; review and expand it before deployment. Real people are not contacted, payments are not processed, and resource requests are not confirmed bookings. The previous Lovable project is not modified.

## Tests

`python -m unittest discover -s tests -p "test_*.py" -v` checks business rules and HTTP/SQLite persistence. `node --check public/app.js` checks JavaScript syntax (optional Node installation). Optional browser test `python tests/browser_test.py` requires Playwright and Chromium; adapt its executable path and screenshot paths for your machine. In the creation environment, browser navigation was blocked by administrator policy, so full UI automation could not be completed. Perform the walkthrough manually before presenting.
