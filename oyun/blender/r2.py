from t1 import *
temiz();n=sys.argv[-1];t=time.time()
import ev,kapi,esya
if n=='kapi':L=nesne(kapi.kapi());cam=((7,-17,1.9),(0,0,4.6))
if n=='kagni':L=nesne(esya.kagni());cam=((3.6,-4.2,1.9),(0,-.6,.95))
if n=='esya':
    L=nesne(ev.ev())+nesne(esya.esyalar());cam=((-1.5,-12.5,1.8),(-.6,0,2.1))
    for i,(x,y,r) in enumerate(((.8,-5.3,2.4),(1.6,-5.0,.4),(-1.8,-5.5,1.0),(3.1,-4.9,4))):R.seed(i);L+=nesne(esya.tavuk(((.6,.28,.1),(.75,.7,.6),(.25,.12,.06),(.55,.2,.06))[i],i==3),(x,y,0),r)
zemin();print({o.name:sum(len(p.vertices)-2 for p in o.data.polygons) for o in L},time.time()-t)
goster(*cam,'r_'+n+'.png',W=800,H=800,sm=14);print(time.time()-t)
