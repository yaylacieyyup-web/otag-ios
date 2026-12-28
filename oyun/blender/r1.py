from t1 import *
temiz();import ev;t=time.time();L=nesne(ev.ev());zemin();print({o.name:len(o.data.loop_triangles) or sum(len(p.vertices)-2 for p in o.data.polygons) for o in L},time.time()-t)
goster((5.5,-11,1.9),(0,0,3),'r1.png',sm=20);print(time.time()-t)
