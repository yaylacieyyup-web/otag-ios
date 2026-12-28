from t1 import *
temiz();import bina as Q
a=sys.argv[-1].split(';');ad=a[0].split(',');ar=float(a[1]);AY.d=int(a[2]);AY.kb=1;h=float(a[3]);X=0
L=[]
for i,n in enumerate(ad):
    R.seed(sum(map(ord,n)));nesne(Q.Bn[n](),(i*ar,0,0),.35 if len(a)<6 else 0)
w=(len(ad)-1)*ar;zemin();D=max(w*.75+ar,h*2.2);goster((w/2-D*.25,-D,h*.75+2),(w/2,0,h*.42),a[4]+'.png',W=1200,H=700,sm=8,lens=36)
