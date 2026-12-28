from t1 import *
temiz();import yapi as Q;t=time.time();L=[]
def koy(y,x,yy,rz=0):
    global L
    q=nesne(y,(x,yy,0),rz);L+=q;print(y.ad,sum(len(p.vertices)-2 for o in q for p in o.data.polygons))
AY.d=int(sys.argv[-1])
koy(Q.E_.ev(),-13,0);koy(Q.dukkan(1),-5,0);koy(Q.kulube(),1.5,0);koy(Q.rev(1,1),7,0);koy(Q.rev(2),13.5,0);koy(Q.yurt(),20,0)
for i,a in enumerate(('p_fici','p_odun','p_sepet','p_cam','p_kabak','p_saman','kagni','tavuk0')):koy(Q.pk(a),-14+i*4.8,-6.5)
zemin();goster((3,-34,9),(3,0,1.6),'r3.png',W=1500,H=700,sm=10,lens=34);print(time.time()-t)
