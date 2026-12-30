"""Rebuild cv-file.js, the PDF behind the Download CV button. Run after editing cv.js.
Needs: pip install playwright, and Chrome. The phone number is left out on purpose."""
import base64, functools, http.server, os, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--no-sandbox']); g = b.new_page()
    g.route('**/private.js', lambda r: r.fulfill(body='', content_type='text/javascript'))
    g.goto(f'http://127.0.0.1:{srv.server_port}/index.html#resume')
    g.check('#rm'); g.click('#cont'); g.wait_for_selector('#boot', state='hidden')
    g.evaluate("document.fonts.ready"); g.evaluate("document.title = 'Aloys Kent CV'")
    pdf = g.pdf(prefer_css_page_size=True, print_background=True); b.close()
with open(os.path.join(ROOT, 'cv-file.js'), 'w') as f:
    f.write("'use strict';\n/* Built by tools/make_cv.py. Don't edit by hand. */\nconst CV_PDF = '" + base64.b64encode(pdf).decode() + "';\n")
print('cv-file.js written,', len(pdf), 'bytes of PDF')
