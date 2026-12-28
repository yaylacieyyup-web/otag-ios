import http.server,os
os.chdir('/tmp/claude-0/s/580415050565/scratchpad/bl/oyun/site')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
http.server.ThreadingHTTPServer(('',8797),H).serve_forever()
