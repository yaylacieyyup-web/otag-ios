from yapi import *
# Oyun ölçüleriyle yazılır: x sağ, y yukarı, z ön. Blender'a (x,-z,y) olarak geçer.
TS=(1.16,1.09,.97);TK=(1.3,1.2,1.03);TUG=(.42,.17,.10);CIN=(.09,.34,.34);SY=(.016,.015,.017)
def ton(c,a,b):f=rr(a,b);return tuple(q*f for q in c)
def yer(y,x=0,z=0,ry=0,h=0):
    M=y.M.copy();y.M=M@Matrix.Translation((x,-z,h))@Matrix.Rotation(ry,4,'Z');return M
kr=lambda k=1,t0=(1.15,1.08,.96):(lambda u,t,p:tuple(q*k*KIR(p,t)*(1-.16*max(0,noise.noise(p*2.3))) for q in t0))
def blok(y,w,h,d,x,y0,z,ry=0,st=.5,mt='tas',k=1,ren=None,ust=1,wob=.035):
    """taş gövde; küçükse pahlı tek taş"""
    M=yer(y,x,z,ry)
    if max(w,d)<1.7 and h<1.6 or min(w,d)<.45:
        f=rr(.82,1.15)*k;y.box(mt,w,d,h,0,0,y0,c=tuple(q*f for q in TS),bv=.04,j=.02)
    else:
        a,b=w/2,d/2;r=ren or kr(k)
        for i,(p,q) in enumerate((((-a,-b),(a,-b)),((a,-b),(a,b)),((a,b),(-a,b)),((-a,b),(-a,-b)))):y.duvar(mt,p,q,y0,y0+h,renk=r,sd=rr(0,40),st=st,wob=wob)
        if ust:y.yuz(mt,[(-a,-b,y0+h),(a,-b,y0+h),(a,b,y0+h),(-a,b,y0+h)],[(0,0),(w/2.6,0),(w/2.6,d/2.6),(0,d/2.6)],tuple(q*.8*k for q in TS))
    y.M=M
def koseT(y,w,h,d,x,y0,z,ry=0,q=TK):
    M=yer(y,x,z,ry)
    for a in(-w/2,w/2):
        for b in(-d/2,d/2):
            t=y0;i=0
            while t<y0+h-.12:
                s=min(rr(.34,.48)*(2.4 if AY.d else 1),y0+h-t);A,B_=(.66,.4) if i%2 else(.4,.66);f=rr(.78,1.15);y.box('tas',A,B_,s-.012,a-math.copysign(A/2-.05,a),b-math.copysign(B_/2-.05,b),t,c=tuple(e*f for e in q),bv=.03 if h<6 else 0,j=.015);t+=s;i+=1
    y.M=M
def sacak(y,w,d,x,h,z,ry=0,kon=1):
    """silme ve altında konsol taşları"""
    M=yer(y,x,z,ry);n=max(1,round((w+.24)/.8))
    for s in(-1,1):
        for i in range(n if not AY.d else 1):N=n if not AY.d else 1;f=rr(.85,1.15);y.box('tas',(w+.26)/N-.012,.3,.17,-(w+.26)/2+(i+.5)*(w+.26)/N,s*(d/2),h,c=tuple(q*f for q in TK),bv=.03,j=.012)
        m=max(1,round(d/.8)) if not AY.d else 1
        for i in range(m):f=rr(.85,1.15);y.box('tas',.3,(d+.26)/m-.012,.17,s*(w/2),-(d+.26)/2+(i+.5)*(d+.26)/m,h,c=tuple(q*f for q in TK),bv=.03,j=.012)
        if kon and not AY.d:
            for i in range(round(w/.55)):y.box('tas',.17,.16,.18,-w/2+(i+.5)*w/round(w/.55),s*(d/2+.05),h-.18,c=ton(TS,.7,1),bv=0,j=.012)
            for i in range(round(d/.55)):y.box('tas',.16,.17,.18,s*(w/2+.05),-d/2+(i+.5)*d/round(d/.55),h-.18,c=ton(TS,.7,1),bv=0,j=.012)
    y.yuz('tas',[(-w/2,-d/2,h+.12),(w/2,-d/2,h+.12),(w/2,d/2,h+.12),(-w/2,d/2,h+.12)],[(0,0),(w/2.6,0),(w/2.6,d/2.6),(0,d/2.6)],(.8,.75,.66));y.M=M
def bant(y,w,d,x,z,hs,ry=0,on=0):
    """Bizans tuğla kuşakları"""
    M=yer(y,x,z,ry)
    for h in hs:
        for a,b,L in(((-w/2,-d/2),0,w),((w/2,-d/2),PI/2,d),((w/2,d/2),PI,w),((-w/2,d/2),-PI/2,d)):
            N=y.M;y.M=N@Matrix.Translation((a[0],a[1],0))@Matrix.Rotation(b,4,'Z')
            if AY.d:y.yuz('duz',[(0,-.05,h),(L,-.05,h),(L,-.05,h+.24),(0,-.05,h+.24)],[(0,0)]*4,tuple(q*.85 for q in TUG))
            else:
                n=max(1,round(L/.42))
                for q in range(2):
                    for i in range(n):
                        if R.random()<.05:continue
                        u=(i+(q%2)*.5)*L/n;v=min(L,u+L/n-.03);f=rr(.65,1.25);t=h+q*.125;e=-.05-rr(0,.03);c=tuple(k*f for k in TUG)
                        y.yuz('duz',[(u,e,t),(v,e,t),(v,e,t+.1),(u,e,t+.1)],[(0,0)]*4,c);y.yuz('duz',[(u,e,t+.1),(v,e,t+.1),(v,.02,t+.1),(u,.02,t+.1)],[(0,0)]*4,tuple(k*1.2 for k in c))
            y.M=N
    y.M=M
def ark(w,h,n):
    s=h-w*.62;L=[(-w/2*(1-t**1.7),s+(h-s)*t**.62) for t in [i/n for i in range(n+1)]];return L+[(-a,b) for a,b in reversed(L[:-1])],s
def kemer(y,w,h,x,y0,z,ry=0,tug=0,kafes=1,cer=.15,e=.05,ck=None,ic=1):
    """sivri kemerli pencere ya da kapı nişi: söve taşları, kemer taşları, karanlık iç, kafes"""
    M=yer(y,x,z,ry);n=3 if AY.d else 5 if w<1.1 else 8;K,s=ark(w,h,n);b=-e
    if ic:y.yuz('duz',[(w/2,b,y0),(w/2,b,y0+s)]+[(p,b,y0+q) for p,q in reversed(K[1:-1])]+[(-w/2,b,y0+s),(-w/2,b,y0)],[(0,0)]*(len(K)+2),SY,flip=True)
    c0=ck or TK;de=.2
    for S in(-1,1):
        m=1 if AY.d else max(1,round(s/.42))
        for i in range(m):f=rr(.8,1.15);y.box('tas',cer*(1.5 if i%2 else 1.05),de,s/m-.012,S*(w/2+cer*.5),b-.04,y0+i*s/m,c=tuple(q*f for q in c0),bv=.02 if not AY.d else 0,j=.01)
    for (a,q),(c,r) in zip(K,K[1:]):
        L=math.hypot(c-a,r-q);an=math.atan2(r-q,c-a);p=1 if AY.d or not tug else max(1,round(L/.13))
        for i in range(p):
            t=(i+.5)/p;f=rr(.7,1.2);X,Zz=a+(c-a)*t-math.sin(an)*cer*.55,q+(r-q)*t+math.cos(an)*cer*.55
            y.box('duz' if tug else 'tas',L/p-.014 if not AY.d else L+.04,de,cer*1.15,X,b-.04,y0+Zz-cer*.575,rot=(0,-an,0),c=tuple(k*f for k in(TUG if tug else c0)),bv=0 if p>1 or AY.d else .018,j=.008)
    y.box('tas',w+cer*2.6,de+.08,.1,0,b-.05,y0-.1,c=TK,bv=.02) if y0>.4 else None
    if kafes and not AY.d and w<1.3:
        for i in(1,2):y.box('ahsap' if not tug else 'duz',.035,.03,s+w*.35,-w/2+i*w/3,b-.03,y0,c=KO if not tug else (.05,.048,.05),bv=0)
        for i in range(1,int(h/.32)):y.box('ahsap' if not tug else 'duz',w*.96,.03,.03,0,b-.03,y0+i*.32,c=KO if not tug else (.05,.048,.05),bv=0) if i*.32<s else None
    y.M=M
def torna(y,pr,x,z,n=26,mt='tas',c=TS,wob=.05,u=None,st=.7,ren=None,ry=0):
    """düzensiz yüzeyli döner gövde"""
    if AY.d:n=max(6,n//2);st*=2.5
    Q=[pr[0]]
    for (a,b),(c_,d) in zip(pr,pr[1:]):
        L=math.hypot(c_-a,d-b);m=max(1,round(L/st));Q+=[(a+(c_-a)*i/m,b+(d-b)*i/m) for i in range(1,m+1)]
    M=yer(y,x,z,ry);h0,h1=min(q[1] for q in Q),max(q[1] for q in Q);sd=rr(0,50);u=u or max(1,round(2*PI*max(q[0] for q in Q)/2.6))
    def P(i,q):
        r,h=Q[q];a=i/n*2*PI;d=V((math.cos(a)*2,math.sin(a)*2+sd,h));k=noise.noise(d)*wob+noise.noise(d*2.7)*wob*.6 if r>.3 else 0;return V((math.cos(a)*(r+k),math.sin(a)*(r+k),h))
    def C(i,q):
        if ren:return ren(i%n/n,(Q[q][1]-h0)/(h1-h0+1e-6),P(i%n,q))
        p=P(i%n,q);k=KIR(p,(Q[q][1]-h0)/max(2,h1-h0)+(.0 if h0<.6 else .4))*(1-.2*max(0,noise.noise(V((i%n*.9,Q[q][1]*.3,sd)))));return tuple(e*k for e in c)
    v=[0]
    for a,b in zip(Q,Q[1:]):v.append(v[-1]+math.hypot(b[0]-a[0],b[1]-a[1])/2.6)
    for q in range(len(Q)-1):
        for i in range(n):y.yuz(mt,[P(i,q),P(i+1,q),P(i+1,q+1),P(i,q+1)],[(i/n*u,v[q]),((i+1)/n*u,v[q]),((i+1)/n*u,v[q+1]),(i/n*u,v[q+1])],[C(i,q),C(i+1,q),C(i+1,q+1),C(i,q+1)])
    y.M=M
MER=(1.5,1.41,1.2)
def mer(u,t,p,oluk=0):
    k=(.62+.38*min(1,t*2+.25+noise.noise(p*1.6)*.5))*(1+.18*noise.noise(p*4.3))*(1-.22*max(0,noise.noise(V((p.x*5,p.y*5,p.z*.7)))))
    if oluk:k*=1.0+.2*math.cos(u*oluk*2*PI)
    return tuple(q*k for q in MER)
def merS(y,pr,x,z,n=20,oluk=0):torna(y,pr,x,z,n=n,wob=.014,mt='siva',st=.4,ren=lambda u,t,p:mer(u,t,p,oluk))
def taban(y,r,x,h,z,n=20,c=(.8,.75,.66)):
    if AY.d:n//=2
    y.yuz('tas',[(x+math.cos(i/n*2*PI)*r,-z+math.sin(i/n*2*PI)*r,h) for i in range(n)],[(.5+math.cos(i/n*2*PI)*r/2.6,.5+math.sin(i/n*2*PI)*r/2.6) for i in range(n)],c)
def cinib(y,r,x,z,h0,h1,k=1):
    """çini kuşak: tek tek karolar, bazıları dökük"""
    n=max(12,round(2*PI*r/.24)) if not AY.d else 12;m=1 if AY.d else max(1,round((h1-h0)/.2))
    for q in range(m):
        for i in range(n):
            if not AY.d and R.random()<.09:continue
            a,b=(i+.04)/n*2*PI,(i+.96)/n*2*PI;t0=h0+(h1-h0)*(q+.04)/m;t1=h0+(h1-h0)*(q+.96)/m;f=rr(.7,1.25)*k;c=(.5*f,.46*f,.36*f) if (i+q)%4==0 else tuple(e*f for e in(CIN if (i+q)%2 else (.045,.12,.26)))
            y.yuz('duz',[(x+math.cos(a)*r,-z+math.sin(a)*r,t0),(x+math.cos(b)*r,-z+math.sin(b)*r,t0),(x+math.cos(b)*r,-z+math.sin(b)*r,t1),(x+math.cos(a)*r,-z+math.sin(a)*r,t1)],[(0,0)]*4,c)
def karo(y,w,h,x,y0,z,ry=0):
    M=yer(y,x,z,ry);n,m=(max(1,round(w/.2)),max(1,round(h/.2))) if not AY.d else (1,1)
    for i in range(n):
        for q in range(m):
            if not AY.d and R.random()<.1:continue
            f=rr(.7,1.25);c=(.5*f,.45*f,.34*f) if (i+q)%3==0 else tuple(e*f for e in(CIN if (i+q)%2 else(.045,.12,.26)));a,b=-w/2+w*(i+.05)/n,-w/2+w*(i+.95)/n;s,t=y0+h*(q+.05)/m,y0+h*(q+.95)/m;y.yuz('duz',[(a,0,s),(b,0,s),(b,0,t),(a,0,t)],[(0,0)]*4,c)
    y.M=M
def kubbe(y,r,x,y0,z,kas=.5,c=CIN,pen_=0):
    """kasnak, çini kuşak ve karoları yer yer solmuş kubbe"""
    b=20 if r<1.2 else 32;torna(y,[(r+.12,y0-.05),(r+.12,y0+kas),(r+.24,y0+kas+.05),(r+.22,y0+kas+.17),(r-.05,y0+kas+.19)],x,z,n=b,wob=.02,st=.6)
    if kas>.25:cinib(y,r+.15,x,z,y0+kas*.35,y0+kas*.95)
    n=max(16,round(2*PI*r/.33));m=max(5,round(r*PI/2/.33))
    if AY.d:n,m=max(10,n//3),max(4,m//3)
    def P(i,q):t=q/m*PI/2;a=i/n*2*PI;e=noise.noise(V((math.cos(a)*r*1.2+x,math.sin(a)*r*1.2+z,t*3)))*.03*min(1,r);R_=r*math.cos(t)*1.02+e;return(x+math.cos(a)*R_,-z+math.sin(a)*R_,y0+kas+.17+r*.98*math.sin(t)+r*.1*(q/m)**4)
    def C(i,q):
        p=V(P(i%n,q));w=noise.noise(p*1.1+V((3,1,7)));g=noise.noise(p*3.1);f=1+.3*w+.22*g;k=[e*f for e in c]
        t=max(0,min(1,(w*1.5+g*.7-.22)*2.6));k=[a_*(1-t)+b_*t for a_,b_ in zip(k,(.31,.335,.27))]     # sırı dökülmüş
        t=max(0,min(1,(1-q/m*2.6)*.75+g*.9));return tuple(a_*(1-t*.55)+b_*t*.55 for a_,b_ in zip(k,(.10,.115,.06)))   # etekte yosun ve kir
    for q in range(m):
        for i in range(n):
            f=rr(.87,1.13) if not AY.d else 1;Z=[C(i,q),C(i+1,q),C(i+1,q+1),C(i,q+1)] if q<m-1 else [C(i,q),C(i+1,q),C(0,m)]
            y.yuz('duz',[P(i,q),P(i+1,q),P(i+1,q+1),P(i,q+1)] if q<m-1 else [P(i,q),P(i+1,q),P(0,m)],[(0,0)]*len(Z),[tuple(e*f for e in z_) for z_ in Z])
def konik(y,Rr,H,x,y0,z,g=.3,c0=(.58,.26,.15)):
    """kiremit külah"""
    if AY.d:
        n=10
        for i in range(n):a,b=i/n*2*PI,(i+1)/n*2*PI;f=rr(.85,1.1);y.yuz('kir',[(x+math.cos(a)*Rr,-z+math.sin(a)*Rr,y0),(x+math.cos(b)*Rr,-z+math.sin(b)*Rr,y0),(x,-z,y0+H)],[(i*.8,0),((i+1)*.8,0),(i*.8+.4,1.6)],(f,f,f))
        return
    L=math.hypot(Rr,H);m=max(4,round(L/.42))
    for q in range(m):
        t0,t1=q/m,(q+1.12)/m;r0,r1=Rr*(1-t0),Rr*max(0,1-t1);n=max(6,round(2*PI*r0/g));h0,h1=y0+H*t0,y0+H*min(1,t1);o=rr(0,1)
        for i in range(n):
            f=rr(.7,1.25);c=tuple(e*f for e in c0) if R.random()>.07 else (.38*f,.32*f,.22*f);A=[(i+o+k/3*.98)/n*2*PI for k in range(4)];B_=(0,.085,.085,0)
            G=lambda r,h,k,u:(x+math.cos(A[k])*(r+B_[k]*u),-z+math.sin(A[k])*(r+B_[k]*u),h+B_[k]*u*.9+.03*u)
            for k in range(3):y.yuz('duz',[G(r0,h0,k,1),G(r0,h0,k+1,1),G(r1,h1,k+1,.7),G(r1,h1,k,.7)],[(0,0)]*4,[c,c,tuple(e*.6 for e in c),tuple(e*.6 for e in c)])
        if q==0:
            for i in range(n):a,b=i/n*2*PI,(i+1)/n*2*PI;y.yuz('ahsap',[(x+math.cos(b)*Rr,-z+math.sin(b)*Rr,y0),(x+math.cos(a)*Rr,-z+math.sin(a)*Rr,y0),(x,-z,y0+.02)],[(0,0),(1,0),(.5,1)],(.3,.22,.15))
    y.cyl('duz',.12,.03,.34,x,-z,y0+H-.12,n=7,c=(.5,.22,.13))
def mzg(y,x,z,h,w,d,H,ry,yk=.06):
    if R.random()<yk:H*=rr(.25,.5)
    M=yer(y,x,z,ry);f=rr(.8,1.15);y.box('tas',w,d,H,0,0,h,c=tuple(q*f for q in TS),bv=.04,j=.025);y.box('tas',w+.08,d+.1,.1,0,0,h+H,c=tuple(q*f*1.1 for q in TS),bv=.03,j=.012) if H>.45 else None;y.M=M
def burcK(y,x,z,r,h,cati=0,d=-.8,n=26,delik=1,kon=1):
    """yuvarlak sur kulesi"""
    torna(y,[(r+.32,d),(r+.22,.5),(r+.02,1.0),(r-.04,h-.4),(r+.2,h),(r+.22,h+.5),(r-.14,h+.5),(r-.14,h+.02)],x,z,n=n,wob=.06,st=.65);taban(y,r-.1,x,h+.03,z)
    m=round(2*PI*r/.6)
    if kon and not AY.d:
        for i in range(m):a=i/m*2*PI;y.box('tas',.34,.24,.34,x+math.cos(a)*(r+.05),-z+math.sin(a)*(r+.05),h-.38,rot=(0,0,a),c=ton(TS,.7,1.05),bv=0,j=.015)
    for j in range(8):t=j/8*2*PI;mzg(y,x+math.sin(t)*(r+.04),z+math.cos(t)*(r+.04),h+.48,.64,.36,.58,t)
    if delik:
        for i in range(4):
            a=i*PI/2+.5;M=yer(y,x,z,a);y.box('duz',.14,.06,.85,0,-(r+.02),h*.45+(i%2)*.8,c=SY,bv=0)
            for s in(-1,1):y.box('tas',.16,.14,.95,s*.15,-(r+.03),h*.45+(i%2)*.8-.05,c=TK,bv=.02) if not AY.d else None
            y.M=M
    if cati:
        for i in range(6):a=i/6*2*PI+.3;y.cubuk('ahsap',(x+math.cos(a)*(r-.1),-z+math.sin(a)*(r-.1),h+.4),(x+math.cos(a)*(r-.1),-z+math.sin(a)*(r-.1),h+1.4),.07,c=KO)
        konik(y,r+.42,2.2,x,h+1.22,z)
def goz(y,x,yari,w,h,z0,z1,ust,alt=0):
    """içinden geçilen kemerli göz: x merkez, yari = duvarın yarı eni"""
    K,sp=ark(w,h,5 if AY.d else 9);X=[(-yari,None)]+[(a,b) for a,b in K]+[(yari,None)]
    M=yer(y,x,0)
    for zz,fl in((z1,False),(z0,True)):
        yy=-zz
        for (a,b),(c,d) in zip(X,X[1:]):
            if b is None or d is None:
                if abs(c-a)<.02:continue
                p0=p1=alt+sp*0
            else:p0,p1=alt+b,alt+d
            m=1 if AY.d else max(1,round((ust-min(p0,p1))/.5))
            for q in range(m):
                Q=[(a,p0+(ust-p0)*q/m),(c,p1+(ust-p1)*q/m),(c,p1+(ust-p1)*(q+1)/m),(a,p0+(ust-p0)*(q+1)/m)];y.yuz('tas',[(u,yy,v) for u,v in Q],[((u+x)/2.6,v/2.6) for u,v in Q],[tuple(e*KIR(V((u+x,yy,v)),(v+.2)/3) for e in TS) for u,v in Q],flip=fl)
    L=[(-w/2,alt)]+[(a,alt+b) for a,b in K]+[(w/2,alt)];t=0
    for (a,b),(c,d) in zip(L,L[1:]):e=math.hypot(c-a,d-b);y.yuz('tas',[(a,-z1,b),(a,-z0,b),(c,-z0,d),(c,-z1,d)],[(0,t/2.6),((z1-z0)/2.6,t/2.6),((z1-z0)/2.6,(t+e)/2.6),(0,(t+e)/2.6)],(.8,.76,.68));t+=e
    y.M=M
def tacK(y,w,h,x,z,d=.9):
    """oymalı taç kapı"""
    blok(y,w,h+.3,d,x,-.3,z,k=1.08,wob=.012);sacak(y,w,d,x,h,z);f=z+d/2;M=yer(y,x,f)
    for s in(-1,1):
        n=1 if AY.d else round((h-.4)/.32)
        for i in range(n):
            q=rr(.85,1.2);t=.1+i*(h-.4)/n;y.box('tas',.24,.14,(h-.4)/n-.02,s*(w/2-.13),-.04,t,c=tuple(e*q for e in TK),bv=.03,j=.006)
            if not AY.d:y.box('tas',.13,.08,.13,s*(w/2-.13),-.13,t+(h-.4)/n/2-.065,rot=(0,PI/4,0),c=tuple(e*q*1.1 for e in TK),bv=0)
        y.cyl('siva',.1,.09,h*.44,s*w*.31,-.12,.1,n=10,c=ton(MER,.8,1));y.box('tas',.28,.26,.14,s*w*.31,-.12,h*.44+.08,c=TK,bv=.03)
    y.M=M
    for s in(-1,1):karo(y,.2,h-.7,x+s*(w/2-.38),.25,f+.06)
    karo(y,w-.5,.4,x,h-.52,f+.07);kemer(y,w*.5,h*.68,x,.1,f+.02,kafes=0,cer=.2,ck=(1.35,1.25,1.05))
    if not AY.d:  # mukarnas dizisi
        M=yer(y,x,f)
        for q in range(3):
            m=7-q*2
            for i in range(m):y.box('tas',w*.5/9,.1+.03*q,.12,(i-(m-1)/2)*w*.5/8,-.1,.1+h*.68-w*.3+q*.12,rot=(0,0,0),c=ton(TK,.75,1.05),bv=.02,j=.006)
        y.M=M
def minare(y,x=0,z=0,h=10.6):
    blok(y,1.5,2.6,1.5,x,-.4,z,st=.6);koseT(y,1.5,2.5,1.5,x,-.4,z);torna(y,[(.78,2.1),(.56,2.8),(.52,h*.72),(.7,h*.72+.2),(.9,h*.72+.42),(.9,h*.72+.5)],x,z,n=18,wob=.02);torna(y,[(.44,h*.72+.5),(.42,h)],x,z,n=14,wob=.01);taban(y,.88,x,h*.72+.5,z)
    if not AY.d:
        for q in range(2):
            for i in range(14):a=(i+q*.5)/14*2*PI;y.box('tas',.16,.15,.17,x+math.cos(a)*(.6+q*.14),-z+math.sin(a)*(.6+q*.14),h*.72+.06+q*.17,rot=(0,0,a),c=ton(TK,.8,1.1),bv=0)
    n=8 if AY.d else 12
    for i in range(n):a=(i+.5)/n*2*PI;f=rr(.85,1.15);y.box('tas',.09,2*PI*.86/n-.03,.56,x+math.cos(a)*.85,-z+math.sin(a)*.85,h*.72+.5,rot=(0,0,a),c=tuple(e*f for e in TK),bv=0);y.box('tas',.15,2*PI*.87/n,.08,x+math.cos(a)*.85,-z+math.sin(a)*.85,h*.72+1.05,rot=(0,0,a),c=TK,bv=0)
    cinib(y,.56,x,z,h*.58,h*.68);cinib(y,.45,x,z,h-.42,h-.08);m,n=(3,8) if AY.d else(9,14);P=lambda i,q:(lambda t,a:(x+math.cos(a)*.55*(1-t)**.85,-z+math.sin(a)*.55*(1-t)**.85,h+2.15*t))(q/m,i/n*2*PI)
    for q in range(m):
        for i in range(n):f=rr(.7,1.2);y.yuz('duz',[P(i,q),P(i+1,q),P(i+1,q+1),P(i,q+1)] if q<m-1 else [P(i,q),P(i+1,q),P(0,m)],[(0,0)]*(4 if q<m-1 else 3),tuple(e*f for e in CIN))
    M=yer(y,x,z,0);y.box('duz',.34,.06,.85,0,-.44,h*.72+.5,c=SY,bv=0);y.M=M
def govde(y,w,h,d,x,z,y0=0,sil=1):
    blok(y,w,h+(.4 if y0<.1 else 0),d,x,y0-(.4 if y0<.1 else 0),z);koseT(y,w,h,d,x,y0,z)
    if sil:sacak(y,w,d,x,y0+h,z)
def molo(y,x0,x1,z0,z1,n,kac=lambda x,z:0,b=(.15,.45)):
    for i in range(0 if AY.d else n):
        x,z=rr(x0,x1),rr(z0,z1)
        if kac(x,z):continue
        k=rr(*b);f=rr(.7,1.1);y.box('tas',k,k*rr(.6,1),k*rr(.5,.8),x,-z,-.05,rot=(rr(-.2,.2),rr(-.2,.2),rr(0,3)),c=tuple(q*f for q in(1,.96,.85)),bv=.05,j=.03)
def otluk(y,x0,x1,z,n=60):S_.ot(y,x0,x1,-z-.12,-z+.05,0,.03,n) if not AY.d else None
# ---- yapılar
def cami():
    y=Y('cami');blok(y,10.4,.6,11,0,-.4,.4,st=1);sacak(y,10.2,10.8,0,.1,.4,kon=0);M=yer(y,h=.2)
    govde(y,8,4.2,7.4,0,-1);govde(y,6.6,1,6,0,-1,4.3);kubbe(y,2.75,0,5.35,-1,.6)
    for i in range(8):a=(i+.5)/8*2*PI;kemer(y,.34,.5,math.sin(a)*2.86,5.42,-1+math.cos(a)*2.86,a,kafes=0,cer=.08) if not AY.d else None
    for s in(-1,1):
        for z in(1.6,-3.6):kubbe(y,.75,s*2.95,4.3,z,.2)
    for i in range(4):x=-3.6+i*2.4;torna(y,[(.31,0),(.31,.16),(.24,.24),(.22,1.35),(.31,1.52),(.31,1.62)],x,5.1,n=14,wob=.01)
    blok(y,8,.75,2.8,0,2.75,4);sacak(y,8,2.8,0,3.5,4)
    tacK(y,2.3,2.55,0,2.7,.5)
    for s in(-1,1):goz(y,0,1.4,1.9,2.6,3.6*1-.17,3.6+.17,2.76) if 0 else None
    for i in range(3):goz(y,-2.4+i*2.4,1.2,1.86,2.62,4.93,5.27,2.8);kemer(y,1.86,2.62,-2.4+i*2.4,0,5.24,kafes=0,cer=.16,ic=0);kubbe(y,.95,-2.4+i*2.4,3.6,4,.12)
    for s in(-1,1):
        for z in(-3.2,-1,1.2):kemer(y,.7,1.7,s*4,1.6,z,s*PI/2)
        kemer(y,.7,1.7,s*2.7,1.3,2.7)
    y.M=M;molo(y,-5.6,5.6,-5.8,6,24,lambda x,z:abs(x)<5.3 and -5.2<z<6 or abs(x)<2);return y
def medrese():
    y=Y('medrese');blok(y,9,.55,7,0,-.4,-.2,st=1)
    for s in(-1,1):govde(y,2.6,2.9,6.2,s*3.05,-.4)
    govde(y,4,3.1,2.4,0,-2.3);blok(y,3.6,2.4,.5,0,-.3,2.2);tacK(y,2.7,4.5,0,2.4,.9)
    for s in(-1,1):
        for z in(-2.4,-.4,1.6):kubbe(y,.92,s*3.05,2.95,z,.15)
        kemer(y,.7,1.5,s*3.05,.9,2.7)
        for z in(-2.2,-.4,1.4):kemer(y,.6,1.3,s*4.35,1,z,s*PI/2)
    kubbe(y,1.35,0,3.25,-2.3,.35);sarmasik(y,-4.36,-2.72,2.6,3,n=500,g=.6);return y
def darphane():
    y=Y('darphane');govde(y,4.4,2.8,4,0,-.3);kubbe(y,1.35,0,2.95,-.3,.35);tacK(y,1.9,3.3,0,1.75,.5)
    for s in(-1,1):kemer(y,.6,1.2,s*1.55,1.1,1.7);kemer(y,.6,1.2,s*2.2,1.1,-.3,s*PI/2)
    blok(y,.8,3.2,.8,-1.6,2.9,-1.7);blok(y,1,.14,1,-1.6,6.0,-1.7);y.box('duz',.45,.45,.03,-1.6,1.7,6.15,c=SY,bv=0);return y
def han():
    y=Y('han');govde(y,15,4.1,11,0,-1);tacK(y,4.2,6.9,0,5,1.6)
    for x in(-7.5,-3.8,3.8,7.5):
        for z in((4.5,-1,-6.5) if abs(x)>5 else(4.5,)):torna(y,[(1.2,-.5),(1.12,.4),(.95,.6),(.9,4.6),(1.08,4.75),(1.08,5.05),(.02,6)],x,z,n=18,wob=.04)
    for s in(-1,1):
        kemer(y,.5,1.1,s*5.6,2.1,4.52)
        for z in(-5,-3,1,3):kemer(y,.45,1,s*7.52,2.3,z,s*PI/2)
    kubbe(y,1.7,0,4.2,-1.5,.7)
    for z in(-5.2,-3.4,.6,2.4):  # üst örtüde küçük tepe pencereleri
        for x in(-5,5):kubbe(y,.55,x,4.2,z,.1)
    for i in range(16):
        for z in(4.5,-6.5):mzg(y,-7+i*.94,z,4.27,.5,.4,.45,0) if abs(-7+i*.94)>2.3 or z<0 else None
    sarmasik(y,7.5,-4.5,6,3.8,yan=1,n=900,g=1);molo(y,-8.5,8.5,-7.6,6.6,40,lambda x,z:abs(x)<8.2 and z<5.6 or abs(x)<3);return y
def saray():
    y=Y('saray');blok(y,11.2,.75,8.2,0,-.4,-.4,st=1)
    for i in range(3):
        for q in range(4):f=rr(.85,1.15);y.box('tas',(3.6-i*.3)/4-.015,.5,.13,-(3.6-i*.3)/2+(q+.5)*(3.6-i*.3)/4,-4.3+i*.3,-.02+i*.12,c=tuple(e*f for e in TK),bv=.025,j=.01)
    M=yer(y,h=.35);govde(y,10,3.7,5.6,0,-.9);govde(y,5.4,1.7,4.8,0,-.9,3.9);kubbe(y,2.05,0,5.7,-.9,.55);tacK(y,3.3,5.4,0,2.2,1.1)
    for s in(-1,1):
        for x in(2.35,3.45,4.5):kemer(y,.62,1.35,x*s,1.35,1.92)
        for z in(-2.4,-.9,.6):kemer(y,.62,1.35,s*5.0,1.35,z,s*PI/2)
        kubbe(y,1.05,s*3.7,3.85,-1.3,.3);karo(y,2.6,.26,s*3.45,3.2,1.98)
    y.M=M;return y
def skule():
    """saray köşe kulesi"""
    y=Y('skule');torna(y,[(.98,-.6),(.86,.4),(.8,5.4),(1.0,5.7),(1.0,6.0)],0,0,n=20,wob=.03);cinib(y,.85,0,0,4.6,5.2)
    m,n=(3,10) if AY.d else(9,20);P=lambda i,q:(lambda t,a:(math.cos(a)*1.08*(1-t)**.75,math.sin(a)*1.08*(1-t)**.75,5.98+2.05*t))(q/m,i/n*2*PI)
    for q in range(m):
        for i in range(n):f=rr(.7,1.2);y.yuz('duz',[P(i,q),P(i+1,q),P(i+1,q+1),P(i,q+1)] if q<m-1 else [P(i,q),P(i+1,q),P(0,m)],[(0,0)]*(4 if q<m-1 else 3),tuple(e*f for e in CIN))
    for i in range(4):a=i*PI/2+.4;kemer(y,.26,.8,math.sin(a)*.84,2.6,math.cos(a)*.84,a,kafes=0,cer=.08)
    return y
def hamam():
    y=Y('hamam');govde(y,8.4,3,4.4,0,1.2);govde(y,8.4,3.4,5,0,-3.4);kubbe(y,1.7,0,3.1,1.1,.4);kubbe(y,2,0,3.5,-3.4,.45)
    for s in(-1,1):
        for z in(-4.6,-2.2):kubbe(y,.7,s*3.1,3.5,z,.12)
        kemer(y,.7,1.5,s*2.8,1,3.42)
        for z in(-4.4,-2.4,.8):kemer(y,.5,1.1,s*4.22,1.5,z,s*PI/2)
    tacK(y,2.6,4.1,0,3.4,.8);blok(y,.9,5.2,.9,3.2,-.1,-6.2);blok(y,1.1,.16,1.1,3.2,5.05,-6.2);sarmasik(y,4.2,-3.4,5.9,2.8,yan=1,n=600,g=.7);return y
def degirmen():
    y=Y('degirmen');torna(y,[(3.0,-.4),(2.92,.5),(2.7,.62),(2.15,6.2),(2.4,6.35),(2.4,6.7)],0,0,n=34,wob=.06);konik(y,2.72,2.35,0,6.6,0);blok(y,1.9,2.6,.5,0,-.1,2.55);kemer(y,1.1,2.05,0,.02,2.83,kafes=0)
    for a,h in((1.2,2.6),(-1.3,3.6),(2.6,3),(.05,4.1)):r=2.66-h*.09;kemer(y,.42,.8,math.sin(a)*r,h,math.cos(a)*r,a,cer=.12)
    y.cubuk('ahsap',(0,-1.9,5.4),(0,-3.4,5.4),.17,n=12,c=KO);molo(y,-3.8,3.8,-3.8,3.8,26,lambda x,z:math.hypot(x,z)<3 or z>2 and abs(x)<1.6);otluk(y,-2.4,-1.1,2.9);return y
def tekke():
    y=Y('tekke');blok(y,9.4,.5,6.6,0,-.35,0,st=1);sv=lambda u,t,p:(lambda f:(1.6*f,1.5*f,1.36*f))(.68+.32*min(1,min(t*3,(1-t)*3+.4)+noise.noise(p*1.1)*.45))
    for x,w,h in((0,4.8,3.4),(-3.4,2.4,2.7),(3.4,2.4,2.7)):
        blok(y,w,.85,5.2,x,.05,-.3);blok(y,w,h-.8,5.2,x,.9,-.3,mt='siva',ren=sv,st=.45);M=yer(y,x,-.3)
        for a in(-w/2,w/2):
            for b in(-2.6,2.6):y.box('ahsap',.17,.17,h-.8,a,b,.88,c=AH,j=.01)
            y.box('ahsap',.18,5.3,.16,a,0,h-.05,c=AH)
        for b in(-2.6,2.6):y.box('ahsap',w,.18,.16,0,b,h-.05,c=AH);y.box('ahsap',w,.17,.14,0,b,.86,c=AH)
        y.M=M
    for s in(-1,1):
        n=2.9;e=.22;y.kiremit((s*2.35 if s>0 else -2.35,3.4,3.36) if s>0 else (-2.35,-2.8,3.36),(0,-1,0) if s>0 else(0,1,0),(s,0,-.27),6.2,lambda u:(0,3.05));y.yuz('ahsap',[(s*2.35,3.4,3.3),(s*2.35,-2.8,3.3),(s*5.2,-2.8,2.55),(s*5.2,3.4,2.55)],[(0,0),(4,0),(4,2),(0,2)],(.26,.18,.12))
    kubbe(y,1.9,0,3.5,-.3,.35)
    for i in range(4):x=-2.1+i*1.4;y.box('ahsap',.17,.17,2.5,x,-3.1,.1,c=KO,j=.012);y.box('ahsap',.5,.15,.13,x,-3.1,2.45,c=KO);y.box('tas',.34,.34,.18,x,-3.1,.06,c=TK,bv=.03)
    y.box('ahsap',4.9,.18,.18,0,-3.1,2.57,c=KO);y.kiremit((-2.55,-2.1,3.08),(1,0,0),(0,-1,-.3),5.1,lambda u:(0,1.6));y.yuz('ahsap',[(-2.55,-2.1,3.0),(2.55,-2.1,3.0),(2.55,-3.62,2.55),(-2.55,-3.62,2.55)],[(0,0),(3.4,0),(3.4,1),(0,1)],(.26,.18,.12))
    kemer(y,1.1,2.05,0,.12,2.33,kafes=0)
    for s in(-1,1):pen(y,s*1.6,-2.3,1.2,.7,.9,0,kep=1);pen(y,s*3.4,-2.3,1.1,.65,.85,0)
    blok(y,.7,1.5,.7,3.4,2.9,-1.5);sarmasik(y,4.6,-2.3,2.9,2.7,yan=1,n=600,g=.8);return y
def demirhane():
    y=Y('demirhane');blok(y,5,3.4,4,0,-.4,-1.4);koseT(y,5,3,4,0,0,-1.4)
    y.M=Matrix.Translation((0,1.4,0));besik(y,5.8,5,0,2.98,1.25);alin(y,-2.5,2.5,-2,2,3,1.25,5,0,'tas',(1,.94,.84));y.M=Matrix()
    y.kiremit((-3.2,-.35,3.05),(1,0,0),(0,-1,-.15),6.4,lambda u:(0,3.1));y.yuz('ahsap',[(-3.2,-.35,2.98),(3.2,-.35,2.98),(3.2,-3.4,2.52),(-3.2,-3.4,2.52)],[(0,0),(4,0),(4,2),(0,2)],(.24,.17,.11))
    for x in(-2.9,2.9):y.box('ahsap',.2,.2,2.6,x,-3,0,c=KO,j=.015);y.kiris((x,-2.95,1.9),(x*.72,-2.95,2.5),.11,.11,c=KO)
    y.box('ahsap',6.3,.2,.2,0,-3,2.42,c=KO);kemer(y,1.15,2.1,-1.2,0,.63,kafes=0)
    blok(y,1.4,.95,1.1,1.6,0,1.3,st=.4,ren=lambda u,t,p:tuple(q*.55 for q in TS));blok(y,1,4.8,.8,1.6,.95,.4,st=.5,ren=lambda u,t,p:tuple(q*(.35+.5*t) for q in TS));blok(y,1.2,.16,1,1.6,5.7,.4)
    return y
def tapinak():
    y=Y('tapinak')
    for i in range(3):blok(y,8.6-i*.5,.2,10-i*.5,0,-.05+i*.17,0,st=.8)
    blok(y,5,4.4,5.4,0,.4,-1.4);koseT(y,5,4.3,5.4,0,.4,-1.4);kemer(y,1.5,2.7,0,.46,1.33,kafes=0,cer=.24)
    for x in(-3,-1.1,1.1,3):
        h=2.6 if x==3 else 4.2;n=24
        merS(y,[(.52,.4),(.5,.6),(.38,.75),(.33,.45+h)]+([(.52,.7+h)] if h>3 else[]),x,3.9,n=24,oluk=12)
        if h>3:y.box('siva',1.05,1.05,.2,x,-3.9,.7+h,c=MER,bv=.04)
        else:y.cyl('siva',.33,.28,.04,x,-3.9,.44+h,n=16,c=MER)
    blok(y,5.4,.55,1,-1,5.1,3.9);y.box('tas',1.6,.95,.5,3.9,-5.9,-.08,rot=(0,.12,.6),c=TK,bv=.06,j=.04);blok(y,5.4,.4,5.8,0,4.7,-1.4)
    for i in range(5):y.cyl('siva',.36,.36,.8,rr(-4.6,4.6),-rr(5.4,6.6),.3,n=14,rot=(PI/2,0,rr(0,3)),c=ton(MER,.8,1.05),wob=.02)
    molo(y,-5,5,-7,7,46,lambda x,z:-5<z<5.2 or abs(x)<1);sarmasik(y,-2.5,-1.3,4.1,4.4,n=1000,g=1);return y
def rsaray():
    y=Y('rsaray');blok(y,15,6.4,7,0,-.4,-2);bant(y,15,7,0,-2,(1,2.25,3.5,4.75));sacak(y,15,7,0,6,-2);blok(y,6.4,8.6,6.4,0,-.4,-2.2);bant(y,6.4,6.4,0,-2.2,(6.6,7.6));sacak(y,6.4,6.4,0,8.2,-2.2)
    for s in(-1,1):y.M=Matrix.Translation((s*5.15,2,0));besik(y,3.9,7.3,0,6.15,1.25,c0=(.58,.30,.19));y.M=Matrix()
    torna(y,[(2.7,8.2),(2.7,9.9),(2.9,10),(2.9,10.2)],0,-2.2,n=30,wob=.03);konik(y,3.05,2.7,0,10.15,-2.2,g=.32)
    for i in range(10):a=(i+.5)/10*2*PI;kemer(y,.55,1.25,math.sin(a)*2.71,8.45,-2.2+math.cos(a)*2.71,a,tug=1,cer=.11,kafes=0)
    for s in(-1,1):
        blok(y,3,8.4,3,s*8,-.4,-.4);bant(y,3,3,s*8,-.4,(1,2.6,4.2,5.8,7.3));sacak(y,3,3,s*8,7.9,-.4);konik(y,2.1,2,s*8,8.05,-.4)
        for h in(2,5):kemer(y,.7,1.5,s*8,h,1.13,tug=1)
        for x in(3.9,5.6):kemer(y,.8,1.7,s*x,1,1.53,tug=1);kemer(y,.7,1.3,s*x,4,1.53,tug=1)
        kemer(y,1,2.1,s*2.3,.3,1.55,tug=1)
    blok(y,8,.3,3.2,0,-.05,2.8,st=1);blok(y,9,.16,4.4,0,-.05,3.1,st=1)
    for i in range(6):merS(y,[(.34,.2),(.3,.4),(.22,.5),(.2,3),(.36,3.4),(.36,3.5)],-3.5+i*1.4,4,n=14)
    blok(y,8,.5,.7,0,3.5,4,wob=.01);y.kiremit((-4.3,-1.15,4.62),(1,0,0),(0,-1,-.17),8.6,lambda u:(0,3.45),(.58,.30,.19));y.yuz('ahsap',[(-4.3,-1.15,4.55),(4.3,-1.15,4.55),(4.3,-4.55,4.0),(-4.3,-4.55,4.0)],[(0,0),(5,0),(5,2),(0,2)],(.26,.18,.12))
    kemer(y,1.9,2.9,0,.26,1.55,tug=1,kafes=0,cer=.24);sarmasik(y,-9.5,-1.1,1.9,6,n=900,g=.8);return y
def kilise():
    y=Y('kilise');blok(y,9,5.2,6.4,0,-.6,0);bant(y,9,6.4,0,0,(.7,1.4,3.5));sacak(y,9,6.4,0,4.6,0);blok(y,5,2.1,5,0,4.6,0);bant(y,5,5,0,0,(5.5,));sacak(y,5,5,0,6.6,0)
    for s in(-1,1):y.M=Matrix.Translation((s*3.5,0,0));besik(y,2,6.7,0,4.72,.95,c0=(.58,.30,.19));y.M=Matrix()
    torna(y,[(2.15,6.6),(2.15,8.4),(2.35,8.5),(2.35,8.7)],0,0,n=28,wob=.03);konik(y,2.5,2.3,0,8.65,0)
    for i in range(8):a=(i+.5)/8*2*PI;kemer(y,.5,1.2,math.sin(a)*2.16,7,math.cos(a)*2.16,a,tug=1,cer=.11,kafes=0)
    for q in(-1,1):torna(y,[(1.5,-.5),(1.5,3.8),(1.65,3.9)],q*4.6,0,n=24,wob=.03);konik(y,1.8,1.3,q*4.6,3.85,0)
    for q in(-2.9,-1.45,1.45,2.9):kemer(y,.6,1.7,q,1.6,3.24,tug=1)
    kemer(y,1.5,2.7,0,-.05,3.24,tug=1,kafes=0,cer=.2);return y
def rsarnic():
    y=Y('rsarnic');blok(y,5,3.2,4,0,-.4,0);bant(y,5,4,0,0,(.8,1.8));sacak(y,5,4,0,2.8,0);konik(y,1.8,1.35,0,2.95,-.1);kemer(y,1.4,2.2,0,0,2.03,tug=1,kafes=0,cer=.2)
    for s in(-1,1):merS(y,[(.34,-.1),(.3,.2),(.22,.32),(.2,2.2),(.34,2.5),(.34,2.62)],s*1.7,2.4,n=14);kemer(y,.6,1.1,s*2.52,1.1,0,s*PI/2,tug=1)
    return y
def burc():
    y=Y('burc');blok(y,6,9.5,6,0,-.6,0);bant(y,6,6,0,0,(1.2,2.7,4.2,5.7,7.2));koseT(y,6,9.3,6,0,-.5,0);sacak(y,6.2,6.2,0,8.9,0)
    for i in range(5):
        for s in(-1,1):mzg(y,-2.5+i*1.25,s*3,9.06,.75,.4,.7,0);mzg(y,s*3,-2.5+i*1.25,9.06,.4,.75,.7,0)
    for h in(3.6,6.3):
        for s in(-1,0,1):kemer(y,.5,1.2,s*1.7,h,3.03,tug=1,kafes=0);kemer(y,.5,1.2,3.03,h,s*1.7,PI/2,tug=1,kafes=0) if s else None
    kemer(y,1.4,2.3,0,0,3.03,tug=1,kafes=0,cer=.22);sarmasik(y,-3,-3,3,6,n=900,g=.9);molo(y,-4,4,-4,4,24,lambda x,z:abs(x)<3.2 and abs(z)<3.2 or z>0 and abs(x)<1.6);return y
def kisla():
    y=Y('kisla');blok(y,8.5,3.3,4.4,0,-.4,0);bant(y,8.5,4.4,0,0,(.8,1.8));koseT(y,8.5,2.9,4.4,0,0,0);besik(y,9.3,5.4,0,2.88,1.4,c0=(.58,.30,.19));alin(y,-4.25,4.25,-2.2,2.2,2.9,1.4,5.4,0,'tas',(1,.94,.84));kemer(y,1.2,2.1,0,0,2.23,tug=1,kafes=0,cer=.18)
    for x in(-3.3,-1.8,1.8,3.3):kemer(y,.5,.95,x,1.1,2.23,tug=1)
    blok(y,.7,1.9,.7,-2.5,2.9,0);return y
def cesme():
    y=Y('cesme');blok(y,3,2.9,.8,0,-.3,0,st=.4);koseT(y,3,2.6,.8,0,0,0);sacak(y,3,.8,0,2.6,0);kemer(y,1.5,2.05,0,.1,.42,kafes=0,cer=.2);karo(y,1.1,.7,0,1.0,.52);blok(y,2.5,.62,.2,0,-.05,1.2);blok(y,2.5,.62,.2,0,-.05,.5)
    for s in(-1,1):blok(y,.2,.62,.6,s*1.15,-.05,.85);blok(y,.7,.45,.7,s*2.1,-.1,.4)
    y.yuz('duz',[(-1.05,-1.12,.5),(1.05,-1.12,.5),(1.05,-.58,.5),(-1.05,-.58,.5)],[(0,0)]*4,(.05,.16,.17));molo(y,-2.4,2.4,-.9,1.9,14,lambda x,z:abs(x)<1.5);return y
def kuyu():
    y=Y('kuyu')
    for q in range(3):
        for i in range(11):a=(i+q*.5)/11*2*PI;f=rr(.75,1.15);y.box('tas',.3,.52,.33,math.cos(a)*.94,math.sin(a)*.94,-.15+q*.32,rot=(0,0,a),c=tuple(e*f for e in TS),bv=.05,j=.02)
    y.yuz('duz',[(math.cos(i/14*2*PI)*.84,math.sin(i/14*2*PI)*.84,.35) for i in range(14)],[(0,0)]*14,SY)
    for s in(-1,1):y.box('ahsap',.15,.15,2.15,s*1.02,0,0,c=KO,j=.02)
    y.cubuk('ahsap',(-1.3,0,2.05),(1.35,0,2.05),.08,n=9,c=AH);y.cubuk('ahsap',(1.35,0,2.05),(1.35,-.35,1.85),.03,c=AH);y.cyl('duz',.11,.11,.5,-.25,0,2.05,n=9,rot=(0,PI/2,0),c=(.3,.23,.13));y.cubuk('duz',(0,-.1,2),(0,-.1,1.1),.018,c=(.36,.28,.16));y.cyl('ahsap',.13,.17,.3,0,-.1,.82,n=10,c=AH);molo(y,-1.7,1.7,-1.7,1.7,10,lambda x,z:math.hypot(x,z)<1.2);return y
def anit():
    y=Y('anit')
    for i in range(4):blok(y,4.4-i*.8,.3,4.4-i*.8,0,-.05+i*.27,0,st=.7)
    blok(y,1.5,1.5,1.5,0,1,0,st=.4);y.box('tas',1.7,1.7,.16,0,0,2.42,c=TK,bv=.04);merS(y,[(.72,2.5),(.66,2.8),(.52,2.95),(.45,8.4),(.75,8.9),(.75,9.1)],0,0,n=28,oluk=14);return y
def sutun():
    y=Y('sutun');blok(y,10,.6,6.4,0,-.45,-.5,st=.8);blok(y,9.2,.28,5.6,0,.14,-.5,st=.8);M_=lambda u,t,p:tuple(q*(1.05+.12*math.cos(u*20*PI))*KIR(p,t) for q in(1.3,1.24,1.1))
    for i,(x,z,h) in enumerate(((-3.6,1.4,5.2),(-1.2,1.4,5.2),(1.2,1.4,2.3),(3.6,1.4,3.6),(-3.6,-2.4,4.4),(3.6,-2.4,1.2))):
        o=.42;merS(y,[(.66,o-.04),(.66,o+.14),(.54,o+.2),(.56,o+.34),(.46,o+.42),(.4,o+h)],x,z,n=24,oluk=12)
        if i in(0,1,4):merS(y,[(.4,o+h),(.6,o+h+.32)],x,z,n=16);y.box('siva',1.25,1.25,.2,x,-z,o+h+.32,c=MER,bv=.04)
        else:y.cyl('siva',.4,.36,.03,x,-z,o+h-.01,n=16,c=ton(MER,.9,1.1))
    blok(y,3.9,.6,.95,-2.4,6.14,1.4,st=.5)
    for x,z,a in((1.4,4.2,.5),(3.1,4.9,.9),(-.8,-2.2,1.9),(5.9,1,2.3)):M=yer(y,x,z,a);y.cyl('siva',.42,.4,1.35,0,.67,.3,n=18,rot=(PI/2,0,0),c=ton(MER,.8,1.05),wob=.02);y.M=M
    molo(y,-5.5,6,3,5.6,34);otluk(y,-4.6,4.6,2.5,120);return y
def kumbet():
    y=Y('kumbet');T_=lambda pr,wob=.012,**k:torna(y,pr,0,0,n=16 if AY.d else 8,wob=wob,ry=PI/8,**k)
    T_([(3,-.5),(3,.95),(2.5,1)]);T_([(2.5,.9),(2.5,5),(2.78,5.15),(2.78,5.5)]);m=1 if AY.d else 10
    for q in range(m):
        for i in range(8):
            a,b=(i+.5)/8*2*PI,(i+1.5)/8*2*PI;t0,t1=q/m,(q+1)/m;r0,r1=2.88*(1-t0),2.88*(1-t1);n=1 if AY.d else max(1,round((1-t0)*5))
            for j in range(n):
                f=rr(.75,1.12);u0,u1=j/n,(j+1)/n;L=lambda r,u,h:(math.cos(a)*r*(1-u)+math.cos(b)*r*u,math.sin(a)*r*(1-u)+math.sin(b)*r*u,h);h0,h1=5.45+3.95*t0,5.45+3.95*t1;y.yuz('tas',[L(r0,u0,h0),L(r0,u1,h0),L(r1,u1,h1),L(r1,u0,h1)],[(u0,t0*2),(u1,t0*2),(u1,t1*2),(u0,t1*2)],tuple(e*f for e in TS))
    for i in range(8):a=(i+.5)/8*2*PI;kemer(y,.9 if i else 1.15,2.2 if i else 2.6,math.sin(a)*2.33,1.5 if i else 1,math.cos(a)*2.33,a,kafes=0,cer=.16,e=.03);karo(y,1.5,.5,math.sin(a)*2.42,4.3,math.cos(a)*2.42,a)
    a=PI/8;blok(y,1.6,.5,.8,math.sin(a)*3.5,-.1,math.cos(a)*3.5,a);blok(y,1.6,.85,.8,math.sin(a)*2.95,-.1,math.cos(a)*2.95,a)
    for x,z in((-4.3,2),(-4.7,3.4),(4.4,2.8)):y.box('tas',.5,.16,1.3,x,-z,-.2,rot=(rr(-.1,.1),rr(-.12,.12),.1),c=TS,bv=.05,j=.02)
    molo(y,-4.6,4.6,-4,4.4,24,lambda x,z:math.hypot(x,z)<3.2 or z>2.6 and 0<x<2.6);return y
def sahne():
    """antik tiyatronun sahne sütunları"""
    y=Y('sahne')
    for x in(-5,-2.6,2.6,5):
        h=1.8 if x==5 else 3.6;merS(y,[(.5,-.2),(.5,.12),(.46,.3),(.36,.42),(.32,h-(.2 if h>3 else 0))]+([(.46,h)] if h>3 else []),x,6.6,n=24,oluk=12)
        if h<3:y.cyl('siva',.32,.27,.04,x,-6.6,h-.01,n=16,c=MER)
        y.box('siva',1.05,1.05,.2,x,-6.6,-.12,c=MER,bv=.04)
    for i in range(3):y.box('siva',1.2,.8,.5,-5+i*1.21,-6.6,3.6,c=ton(MER,.85,1.1),bv=.03,j=.02);y.box('siva',1.2,.95,.14,-5+i*1.21,-6.6,4.1,c=ton(MER,.9,1.1),bv=.02,j=.01)
    y.box('siva',1.1,.8,.5,3.9,-7.6,-.05,rot=(.1,.15,.5),c=MER,bv=.05,j=.03);y.cyl('siva',.33,.31,1.5,.6,-7.2,.26,n=16,rot=(PI/2,0,1.1),c=MER);molo(y,-6,6,5.6,8,26);return y
def surd(rum=0,v=0):
    """düz sur parçası: boy 4.6, yükseklik 4.6 ya da 5.2"""
    y=Y('surd');h=5.2 if rum else 4.6;L=4.62;k=kr()
    for s in(-1,1):
        for (a,b) in(((-L/2,-.575*1),(L/2,-.575)),) if s<0 else(((L/2,.575),(-L/2,.575)),):y.duvar('tas',a,b,-.9,h,renk=k,sd=v*9+s,st=.46,wob=.05)
        if rum:
            M=yer(y,0,0,0 if s<0 else PI)
            for t in(1.2,3.0):
                n=1 if AY.d else 11
                for q in range(1 if AY.d else 3):
                    for i in range(n):f=rr(.65,1.25);u=-L/2+(i+(q%2)*.5)*L/n;w=min(L/2,u+L/n-.03);d=-.64;hh=.33 if AY.d else .1;y.yuz('duz',[(u,d,t+q*.115),(w,d,t+q*.115),(w,d,t+q*.115+hh),(u,d,t+q*.115+hh)],[(0,0)]*4,tuple(e*f for e in TUG))
            y.M=M
    y.yuz('tas',[(-L/2,-.575,h),(L/2,-.575,h),(L/2,.575,h),(-L/2,.575,h)],[(0,0),(1.8,0),(1.8,.4),(0,.4)],(.85,.8,.7))
    n=6
    for i in range(n):f=rr(.82,1.12);y.box('tas',L/n-.01,.34,.2,-L/2+(i+.5)*L/n,-.46,h-.02,c=tuple(e*f for e in TK),bv=.03,j=.015) if not AY.d else None
    for i in range(4):mzg(y,-L/2+(i+.5)*L/4,.42,h,.72,.36,.72,0,yk=.18)
    if v==1:
        K=[]
        for q in range(700):t=R.random()**1.2;K.append(((R.gauss(.4,.75*(1-t*.5)),-.62,t*3.6),(rr(-.2,.2),-1,rr(0,.4))))
        y.yaprak([p for p in K if abs(p[0][0])<2.25],0,c0=(.1,.18,.05),bo=(.08,.16))
    molo(y,-2.1,2.1,.7,1.3,7);return y
def surk(rum=0):y=Y('surk');burcK(y,0,0,1.9,7.0 if rum else 6.4,1,d=-3);return y
def osur(v=0):
    """obanın suru: boy 4, yükseklik 3.6, içte yürüme yolu"""
    y=Y('osur');L=4.02;h=3.6;k=kr();y.duvar('tas',(-L/2,-.62),(L/2,-.62),-3,h+.5,renk=lambda u,t,p:k(u,max(0,p.z/4.1),p),sd=v*7,st=.5,wob=.05);y.duvar('tas',(L/2,.62),(-L/2,.62),-3,h,renk=lambda u,t,p:k(u,max(0,p.z/4.1),p),sd=v*7+3,st=.5,wob=.05)
    y.yuz('tas',[(-L/2,-.3,h),(L/2,-.3,h),(L/2,.62,h),(-L/2,.62,h)],[(0,0),(1.6,0),(1.6,.4),(0,.4)],(.85,.8,.7));y.yuz('tas',[(L/2,-.3,h),(-L/2,-.3,h),(-L/2,-.3,h+.5),(L/2,-.3,h+.5)],[(0,0),(1.6,0),(1.6,.2),(0,.2)],(.9,.85,.75));y.yuz('tas',[(-L/2,-.62,h+.5),(L/2,-.62,h+.5),(L/2,-.3,h+.5),(-L/2,-.3,h+.5)],[(0,0),(1.6,0),(1.6,.12),(0,.12)],(.95,.9,.8))
    for i in range(3):mzg(y,-L/2+(i+.5)*L/3,.46,h+.48,.72,.34,.6,0,yk=.15)
    if not AY.d:
        for i in range(6):f=rr(.82,1.12);y.box('tas',L/6-.012,.3,.24,-L/2+(i+.5)*L/6,-.72,.2,c=tuple(e*f for e in TK),bv=.03,j=.015)
    if v==1:y.yaprak([((x,-.68,t),(rr(-.2,.2),-1,.2)) for x,t in [(R.gauss(-.3,.6),R.random()**1.2*2.9) for _ in range(500)] if abs(x)<1.95],0,c0=(.1,.18,.05),bo=(.08,.16))
    return y
def osurk():y=Y('osurk');burcK(y,0,0,1.55,5.4,0,d=-3);return y
def donjon():
    y=Y('donjon');kemer(y,1.9,2.9,0,.35,3.22,kafes=0,cer=.26);sarmasik(y,-3.2,-3.2,2,6.5,n=800,g=.9);blok(y,6.4,13,6.4,0,-3,0,st=.6);koseT(y,6.4,10,6.4,0,0,0);sacak(y,6.4,6.4,0,10,0)
    for i in range(5):
        for s in(-1,1):mzg(y,-2.7+i*1.35,s*3.1,10.16,.75,.4,.7,0);mzg(y,s*3.1,-2.7+i*1.35,10.16,.4,.75,.7,0)
    for h in(4.6,7.2):
        for q in(-1.7,0,1.7):kemer(y,.6,1.3,q,h,3.22,kafes=0);kemer(y,.6,1.3,3.22,h,q,PI/2,kafes=0) if q else None
    return y
def osurg(rum=0):
    """obanın sur kapısı: iki kule arasındaki kemer (h=3.6)"""
    y=Y('osurg');T_=dict(tug=1,ck=TK) if rum else {};goz(y,0,2.45,4.0,3.5,-.6,.6,4.75);kemer(y,4.0,3.5,0,0,.6,kafes=0,cer=.3,ic=0,**T_)
    y.yuz('tas',[(-2.45,-.6,4.75),(2.45,-.6,4.75),(2.45,.6,4.75),(-2.45,.6,4.75)],[(0,0),(1.9,0),(1.9,.5),(0,.5)],(.85,.8,.7))
    for i in range(8):f=rr(.85,1.12);y.box('tas',.6,1.42,.2,-2.12+i*.605,0,4.66,c=tuple(q*f for q in TK),j=.015) if not AY.d else None
    for i in range(4):mzg(y,-1.75+i*1.17,.5,4.85,.7,.34,.6,0);
    karo(y,3.2,.42,0,4.05,.68) if not rum else bant(y,4.6,1.24,0,0,(4.15,))
    for x in(-1.72,1.72):y.box('ahsap',.16,.2,.16,x,-.72,4.0,c=KO)
    return y
def okule():
    """ahşap gözcü kulesi, taban h=5.6"""
    y=Y('okule');h=5.6;b,t=1.35,.95;f=lambda q:b+(t-b)*q/(h+1);C=((-1,-1),(1,-1),(1,1),(-1,1))
    for i,j in C:y.kiris((i*b,j*b,-.2),(i*t,j*t,h+1),.2,.2,c=KO,j=.015);y.box('tas',.5,.5,.3,i*b,j*b,-.12,c=TS,bv=.05,j=.03);y.kiris((i*t,j*t,h+.9),(i*t,j*t,h+2.25),.13,.13,c=KO)
    for s in range(4):
        A,B_=C[s],C[(s+1)%4]
        for q in range(2):
            y0=.3+q*h*.47;y1=y0+h*.45
            for (P,Q) in((A,B_),(B_,A)):y.kiris((P[0]*f(y0),P[1]*f(y0),y0),(Q[0]*f(y1),Q[1]*f(y1),y1),.09,.09,c=AH)
            y.kiris((A[0]*f(y1),A[1]*f(y1),y1),(B_[0]*f(y1),B_[1]*f(y1),y1),.13,.13,c=KO)
        for k,w in((.85,.1),(.45,.08)):y.kiris((A[0]*t*1.12,A[1]*t*1.12,h+k),(B_[0]*t*1.12,B_[1]*t*1.12,h+k),w,w,c=AH)
        n=7
        for i in range(n):u=(i+.5)/n;p=[A[k]*(1-u)+B_[k]*u for k in(0,1)];y.box('ahsap',.24 if A[1]==B_[1] else .04,.04 if A[1]==B_[1] else .24,.8*rr(.85,1.05),p[0]*t*1.13,p[1]*t*1.13,h+.06,c=ton(AH,.7,1.1),bv=.006,j=.008)
    for i in range(9):y.box('ahsap',2.55*rr(.97,1.04),.27,.09,rr(-.03,.03),-1.13+i*.283,h-.02,c=ton(AH,.75,1.15),bv=.012,j=.006)
    H,D2,W=1.15,1.75,1.75
    for s in range(4):
        M=y.M;y.M=Matrix.Rotation(s*PI/2,4,'Z');n,m=(3,2) if AY.d else(9,7);P=lambda i,q,k=0:V(((i/n*2-1)*W*(q/m),-D2*q/m,h+3.2-H*q/m-(.18 if k else 0)+.05*noise.noise(V((i*.7+s*5,q*.8,1)))))
        for i in range(n):
            for q in range(m):e=rr(.7,1.1);y.yuz('ot',[P(i,q+1),P(i+1,q+1),P(i+1,q),P(i,q)] if q else [P(i,1),P(i+1,1),P(0,0)],[(0,0)]*(4 if q else 3),(.33*e,.25*e,.13*e))
            y.yuz('ot',[P(i,m,1),P(i+1,m,1),P(i+1,m),P(i,m)],[(0,0)]*4,(.16,.115,.055))
        y.yuz('ot',[P(n,m,1),P(0,m,1),V((0,0,h+3))],[(0,0)]*3,(.09,.065,.035))
        for _ in range(0 if AY.d else 130):u=rr(-1,1);q=R.random()**.5;p=V((u*W*q,-D2*q,h+3.24-H*q));dv=V((rr(-.2,.2),-1,-.75)).normalized()*rr(.15,.36);w=V((rr(.008,.016),0,0));e=rr(.55,1.35);y.yuz('ot',[p-w,p+w,p+dv+w*.3,p+dv-w*.3],[(0,0)]*4,(.42*e,.32*e,.17*e))
        y.M=M
    for i in range(12):y.cubuk('ahsap',(-.3,-(b+.1)+i*.032,.3+i*.46),(.3,-(b+.1)+i*.032,.3+i*.46),.035,c=AH)
    for s in(-1,1):y.cubuk('ahsap',(s*.3,-(b+.16),0),(s*.3,-(b-.28),h),.045,c=KO)
    return y
def sazd(y,x0,x1,y0,z0,y1,z1,ka=.22,n=900):
    """tek eğimli saz örtü"""
    a,m=(4,3) if AY.d else(14,10);P=lambda i,q,k=0:V((x0+(x1-x0)*i/a,y0+(y1-y0)*q/m,z0+(z1-z0)*q/m-(0 if not k else ka)+.06*noise.noise(V((i*.8,q*.7,x0)))))
    for i in range(a):
        for q in range(m):f=rr(.7,1.1);y.yuz('ot',[P(i,q+1),P(i+1,q+1),P(i+1,q),P(i,q)],[(0,0)]*4,(.33*f,.255*f,.13*f))
        y.yuz('ot',[P(i,m,1),P(i+1,m,1),P(i+1,m),P(i,m)],[(0,0)]*4,(.16,.115,.055));y.yuz('ot',[P(i,0,1),P(i+1,0,1),P(i+1,m,1),P(i,m,1)],[(0,0)]*4,(.09,.065,.035))
    for q in range(m):
        for i,fl in((0,1),(a,0)):y.yuz('ot',[P(i,q,1),P(i,q+1,1),P(i,q+1),P(i,q)],[(0,0)]*4,(.2,.15,.07),flip=not fl)
    d=(V((0,y1-y0,z1-z0))).normalized()
    for _ in range(0 if AY.d else n):u,t=rr(0,1),R.random()**.7;p=V((x0+(x1-x0)*u,y0+(y1-y0)*t,z0+(z1-z0)*t+.03));dv=(d+V((rr(-.25,.25),0,rr(-.02,.2)))).normalized()*rr(.2,.4);w=V((rr(.008,.016),0,0));f=rr(.55,1.35);y.yuz('ot',[p-w,p+w,p+dv+w*.3,p+dv-w*.3],[(0,0)]*4,(.42*f,.33*f,.17*f))
def tavla():
    """tavla sundurması (çit oyundan gelir)"""
    y=Y('tavla')
    for x in(-3.4,0,3.4):
        for z,h in((-2.8,2.35),(-4.4,1.9)):y.box('ahsap',.2,.2,h,x,-z,0,c=KO,j=.02)
        y.kiris((x,2.5,2.4),(x,4.7,1.92),.13,.13,c=KO)
    for z,h in((-2.8,2.3),(-4.4,1.86)):y.box('ahsap',7.3,.16,.16,0,-z,h,c=AH,j=.015)
    for q in range(6):y.box('ahsap',7,.05,.26,rr(-.04,.04),4.45,.1+q*.29,c=ton(AH,.65,1.1),bv=.008,j=.012)
    sazd(y,-3.85,3.85,2.25,2.72,4.95,2.05,n=600);y.box('ahsap',2.6,.5,.1,-1.8,2.3,.42,c=AH)
    for a in(-.24,.24):y.box('ahsap',2.6,.06,.24,-1.8,2.3+a,.48,c=AH)
    for s in(-1,1):y.box('ahsap',.12,.45,.42,-1.8+s*1.1,2.3,0,c=KO)
    return y
def demir():
    """obanın demirci sundurması"""
    y=Y('demir')
    for x in(-1.9,1.9):
        for z,h in((-1.6,2.6),(1.5,2.25)):y.box('ahsap',.21,.21,h,x,-z,0,c=KO,j=.02)
        y.kiris((x,-1.8,2.28),(x,1.9,2.68),.14,.14,c=KO)
    for z,h in((-1.6,2.55),(1.5,2.2)):y.box('ahsap',4.5,.17,.17,0,-z,h,c=AH,j=.015)
    sazd(y,-2.4,2.4,2.1,2.95,-2.1,2.5,n=600)
    for q in range(3):
        for i in range(8):a=(i+q*.5)/8*2*PI;y.box('tas',.3,.52,.28,-.9+math.cos(a)*.55,.9+math.sin(a)*.55,-.05+q*.27,rot=(0,0,a),c=ton(TS,.4,.75),bv=.05,j=.02)
    torna(y,[(.55,1.6),(.32,2.1),(.25,3.4),(.32,3.45)],-.9,-1.1,n=12,wob=.03,c=(.55,.5,.46))
    for a in(0,1.57,3.14,4.71):y.cubuk('ahsap',(-.9+math.cos(a)*.5,1.1+math.sin(a)*.5,.7),(-.9+math.cos(a)*.42,1.1+math.sin(a)*.42,1.7),.05,c=KO)
    return y
def mgov():
    """mancınık gövdesi"""
    y=Y('mgov')
    for s in(-1,1):
        y.box('ahsap',.24,3.5,.24,s*.75,0,.12,c=AH,j=.015)
        for q in(-1.1,1.1):y.kiris((s*.75,q,.3),(s*.6,q*.05,2.55),.2,.2,c=AH)
        y.kiris((s*.72,-.8,.95),(s*.72,.8,.95),.13,.13,c=KO);y.box('duz',.27,.3,.34,s*.61,0,2.36,c=(.07,.067,.07),bv=.02)
        for z in(-1.25,1.25):
            for q in range(4):y.box('ahsap',.13,.2,.84*math.cos((q-1.5)*.4),s,z+(q-1.5)*.205,.42-.42*math.cos((q-1.5)*.4),c=ton(AH,.8,1.1),bv=.012)
            y.cyl('duz',.43,.43,.05,s*1.07 if s>0 else s*.98-.04,z,.42,n=16,rot=(0,PI/2,0),c=(.09,.085,.08)) if AY.d else [y.box('duz',.15,.175,.035,s,z+math.sin(a)*.43,.42+math.cos(a)*.43-.017,rot=(-a,0,0),c=(.08,.075,.075),bv=0) for a in [i/16*2*PI for i in range(16)]];y.cyl('duz',.11,.09,.24,s-.12,z,.42,n=10,rot=(0,PI/2,0),c=(.08,.075,.075))
    for z in(-1.5,0,1.5):y.box('ahsap',1.75,.2,.18,0,z,.15,c=KO,j=.012)
    for i in range(3):y.box('ahsap',1.3,.24,.07,0,-.6+i*.6,.36,c=AH,j=.01)
    y.cubuk('duz',(-.85,0,2.5),(.85,0,2.5),.07,n=10,c=(.09,.085,.085));return y
def mkol():
    """mancınık kolu: merkez dönme noktası"""
    y=Y('mkol');y.kiris((0,3,0),(0,-1.15,0),.2,.22,c=AH);y.box('ahsap',.85,.75,.8,0,-1.05,-.8,c=KO,j=.015)
    for s in(-1,1):y.box('duz',.06,.79,.85,s*.32,-1.05,-.82,c=(.08,.075,.075),bv=.008)
    for z in(-2.2,-1.1,0,.6):y.cyl('duz',.16,.16,.16,0,-z+.08,0,n=9,rot=(PI/2,0,0),c=(.36,.28,.16))
    for i in range(5):f=rr(.7,1.1);y.box('tas',.3,.28,.24,rr(-.22,.22),-1.05+rr(-.2,.2),-.12+rr(0,.06),rot=(rr(-.3,.3),rr(-.3,.3),rr(0,3)),c=tuple(e*f for e in TS),bv=.05,j=.03)
    torna(y,[(.02,-.12),(.17,-.08),(.24,.06),(.2,.07),(.12,-.02)],0,-3,n=12,mt='duz',c=(.36,.28,.16),wob=0,st=9);return y
def sandal():
    """tekne: boy 4.2 (z)"""
    y=Y('sandal');n,m=(6,6) if AY.d else(14,10)
    def P(i,q,ic=0):v=(i/n*2-1);a=(q/m*2-1)*PI/2;k=1-abs(v)**2.6*.93;r=(.74-(.05 if ic else 0))*k;return V((math.sin(a)*r,-v*2.1,.3+.3*v*v-math.cos(a)*(.5-(.05 if ic else 0))*(1-.35*v*v)*(1 if k>.1 else .4)))
    for q in range(m):
        for i in range(n):f=(.8+.35*((q*7)%5)/5)*rr(.9,1.1);c=tuple(e*f for e in(.55,.42,.3));y.yuz('ahsap',[P(i,q),P(i,q+1),P(i+1,q+1),P(i+1,q)],[(q*.12,i*.2),(q*.12+.11,i*.2),(q*.12+.11,i*.2+.2),(q*.12,i*.2+.2)],c);y.yuz('ahsap',[P(i,q,1),P(i+1,q,1),P(i+1,q+1,1),P(i,q+1,1)],[(q*.12,i*.2),(q*.12,i*.2+.2),(q*.12+.11,i*.2+.2),(q*.12+.11,i*.2)],tuple(e*.7 for e in c))
    for s in(0,m):
        for i in range(n):y.kiris(P(i,s),P(i+1,s),.09,.06,c=AH)
    for v in(-.8,.5):y.box('ahsap',1.2,.28,.05,0,-v,.3,c=AH,j=.008)
    y.cubuk('ahsap',(.2,1.2,.42),(.38,-1.3,.52),.03,c=AH);y.box('ahsap',.16,.6,.03,.4,-1.5,.5,c=AH);y.cyl('duz',.2,.2,.1,-.15,1.1,.1,n=10,c=(.36,.28,.16));return y
def sadirvan():
    y=Y('sadirvan');torna(y,[(1.08,0),(.98,.1),(.95,.7),(1.05,.76),(1.05,.86)],0,0,n=16,wob=.01);cinib(y,1.0,0,0,.3,.62);kubbe(y,.8,0,2.1,0,.1)
    for i in range(6):a=i/6*2*PI;y.cyl('siva',.075,.065,1.4,math.cos(a)*.8,math.sin(a)*.8,.75,n=8,c=ton(MER,.8,1))
    return y
Bn=dict(sahne=sahne,cami=cami,minare=lambda:(lambda y:(minare(y),y)[1])(Y('minare')),medrese=medrese,darphane=darphane,han=han,saray=saray,skule=skule,hamam=hamam,degirmen=degirmen,tekke=tekke,demirhane=demirhane,tapinak=tapinak,rsaray=rsaray,kilise=kilise,rsarnic=rsarnic,burc=burc,kisla=kisla,cesme=cesme,kuyu=kuyu,anit=anit,sutun=sutun,kumbet=kumbet,surd0=lambda:surd(0,0),surd1=lambda:surd(0,1),rsurd0=lambda:surd(1,0),rsurd1=lambda:surd(1,1),surk=surk,rsurk=lambda:surk(1),osur0=osur,osur1=lambda:osur(1),osurk=osurk,osurg=osurg,rsurg=lambda:osurg(1),donjon=donjon,okule=okule,tavla=tavla,demir=demir,mgov=mgov,mkol=mkol,sandal=sandal,sadirvan=sadirvan)
