from lib import *
import ev as E_,kapi as K_,esya as S_
AH=(.62,.47,.34);KO=(.42,.31,.22)
def pen(y,cx,cy,z,w,h,rz,kep=0,ck=(.30,.38,.33),tas=0):
    M=y.M;y.M=M@Matrix.Translation((cx,cy,z))@Matrix.Rotation(rz,4,'Z');y.box('duz',w,.03,h,0,.17,0,c=(.018,.017,.02),bv=0)
    for s in(-1,1):y.box('tas' if tas else 'ahsap',.16 if tas else .09,.18,h+.06,s*(w/2+.03),.0,-.03,c=(1.25,1.15,1) if tas else KO,bv=.02)
    if tas:
        n=5 if AY.d else 9
        for i in range(n):a=PI*(i+.5)/n;f=rr(.75,1.2);y.box('duz',.32,.2,PI*(w/2+.12)/n-.015,-math.cos(a)*(w/2+.1),-.01,h+math.sin(a)*(w/2)*.55-.04,rot=(0,-(PI-a),0),c=(.42*f,.17*f,.1*f),bv=.012)
        y.box('duz',w,.03,w*.32,0,.16,h,c=(.018,.017,.02),bv=0)
    else:y.box('ahsap',w+.34,.2,.1,0,.0,h,c=KO)
    y.box('ahsap' if not tas else 'tas',w+.36,.28,.09,0,-.04,-.09,c=AH if not tas else (1.2,1.1,1))
    if not AY.d:
        for i in range(1,4):y.box('ahsap',.03,.035,h,-w/2+i*w/4,.1,0,c=AH,bv=0)
        for i in(1,2):y.box('ahsap',w,.035,.03,0,.085,i*h/3,c=AH,bv=0)
    if kep:
        for s in(-1,1):
            N=y.M;y.M=N@Matrix.Translation((s*(w/2+.06),-.08,0))@Matrix.Rotation(-s*rr(.1,.5),4,'Z')
            for i in range(3):y.box('ahsap',w/6-.006,.035,h,s*(w/12+i*w/6),0,0,c=tuple(q*2*rr(.85,1.1) for q in ck),bv=.006,j=.003)
            y.M=N
    y.M=M
def besik(y,w,d,cy,z,h,c0=(.62,.27,.15),duv='tas',ren=None,sac=.0):
    """beşik çatı: mahya x boyunca; w,d saçak dahil"""
    L=math.hypot(d/2,h);e=h/(d/2);X0=-w/2
    for s in(-1,1):
        y.kiremit((X0 if 1 else 0,cy,z+h+.03),(1,0,0),(0,s,-e),w,lambda u:(0,L+.06),c0)
        y.yuz('ahsap',[(X0,cy,z+h),(-X0,cy,z+h),(-X0,cy+s*d/2,z),(X0,cy+s*d/2,z)],[(0,0),(w/1.5,0),(w/1.5,L/1.5),(0,L/1.5)],(.26,.18,.12))
        if not AY.d:
            for i in range(9):X=X0+.2+i*(w-.4)/8;y.kiris((X,cy+s*(d/2-.02),z-.07),(X,cy+s*(d/2-1),z-.07+.98*e),.09,.11,c=KO)
    n=max(3,round(w/.4))
    for i in range(n):f=rr(.75,1.15);y.cubuk('duz',(X0+w*i/n,cy,z+h+.09),(X0+w*(i+1.15)/n,cy,z+h+.11),.14,n=8,c=tuple(q*f for q in(c0[0],c0[1],c0[2])),r1=.16)
    if AY.d:y.box('kir',w,.3,.12,0,cy,z+h+.02,c=(1,1,1))
def alin(y,x0,x1,ya,yb,z,h,d,cy,mt,c,k=.35):
    """üçgen alın duvarı"""
    for x,s in((x0,-1),(x1,1)):
        n=3 if AY.d else 8;f=lambda q:z+max(0,h*(1-abs(q-cy)/(d/2)))-.03
        for i in range(n):a,b=ya+(yb-ya)*i/n,ya+(yb-ya)*(i+1)/n;y.yuz(mt,[(x,a,z-.05),(x,b,z-.05),(x,b,f(b)),(x,a,f(a))],[(a/2.6,z/2.6),(b/2.6,z/2.6),(b/2.6,f(b)/2.6),(a/2.6,f(a)/2.6)],c)
KIR=lambda p,t:.55+.45*min(1,t*2.2+.1+noise.noise(p*1.3)*.35)
def kose(y,x0,x1,y0,y1,h,q=(1.25,1.18,1.02)):
    for cx in(x0,x1):
        for cy in(y0,y1):
            z=-.2;i=0
            while z<h-.1:
                k=rr(.26,.38)*(2 if AY.d else 1);a,b=(.62,.36) if i%2 else(.36,.62);f=rr(.8,1.2);y.box('tas',a,b,k,cx-math.copysign(a/2-.05,cx),cy-math.copysign(b/2-.05,cy-(y0+y1)/2),z,c=tuple(e*f for e in q),bv=.035,j=.018);z+=k+.012;i+=1
def dukkan(v=0):
    """6x5 dükkân gövdesi; ön y=-2.1, kapı ortada 1.1x2.0; tezgâh ve gölgelik oyundan gelir"""
    y=Y('dukkan');x0,x1,y0,y1=-3,3,-2.1,2.9;kr=lambda u,t,p:tuple(q*KIR(p,t) for q in(1.15,1.1,1));sv=lambda u,t,p:(lambda f:(1.6*f,1.5*f,1.36*f))(.7+.3*min(1,min(t*3,(1-t)*3+.4)+noise.noise(p*1.1)*.4))
    kp=(2.45,3.55,0,2.0);h=1.15
    y.duvar('tas',(x0,y0),(x1,y0),-.3,h,[(2.45,3.55,-.3,h)],renk=kr,sd=21+v);y.duvar('siva',(x0,y0),(x1,y0),h,2.8,[(2.45,3.55,h,2.0),(.7,1.7,1.35,2.15),(4.3,5.3,1.35,2.15)],renk=sv,sd=3+v,kal=.25)
    for a,b,sd in(((x1,y0),(x1,y1),4),((x1,y1),(x0,y1),5),((x0,y1),(x0,y0),6)):y.duvar('tas',a,b,-.3,h,renk=kr,sd=sd+v);y.duvar('siva',a,b,h,2.8,[(2.2,2.9,1.45,2.1)] if sd!=5 else (),renk=sv,sd=sd+8+v,kal=.25)
    kose(y,x0,x1,y0,y1,h)
    for a in(x0,x1):y.box('ahsap',.16,5,.15,a,.4,h-.04,c=AH,j=.01);y.box('ahsap',.18,5.1,.17,a,.4,2.68,c=AH)
    for b in(y0,y1):
        if b==y0:
            for s in(-1,1):y.box('ahsap',2.45,.16,.15,s*1.78,b,h-.04,c=AH,j=.01)
        else:y.box('ahsap',6,.16,.15,0,b,h-.04,c=AH)
        y.box('ahsap',6.2,.18,.17,0,b,2.68,c=AH)
        for a in(x0,-.68,.68,x1) if b==y0 else (x0,-1,1,x1):y.box('ahsap',.16,.17,2.7-h if abs(a)>1 or b!=y0 else 2.7,a,b,h if abs(a)>1 or b!=y0 else 0,c=AH,j=.012)
    y.box('ahsap',1.5,.24,.16,0,y0,2.0,c=KO);y.box('duz',1.08,.02,2.0,0,y0+.28,0,c=(.015,.014,.016),bv=0);y.box('tas',1.7,.6,.14,0,y0-.25,-.1,c=(1.2,1.12,1),bv=.04)
    for s in(-1.8,1.8):pen(y,s,y0,1.35,1,.8,0)
    pen(y,x1,y0+2.55,1.45,.7,.65,PI/2,kep=1);pen(y,x0,y1-2.55,1.45,.7,.65,-PI/2,kep=1)
    besik(y,6.9,6.3,.4,2.78,1.35);alin(y,x0,x1,y0,y1,2.8,1.35,6.3,.4,'siva',(1.3,1.22,1.1))
    if v:sarmasik(y,x0,y0,y1,3.2)
    return y
def sarmasik(y,x,y0,y1,h,yan=-1,n=1300,g=.8):
    K=[]
    for q in range(n):
        t=R.random();z=t*h;w=.25+g*math.sin(min(1,t*1.1)*PI)**.7
        if R.random()<.4:K.append(((x-yan*abs(R.gauss(0,w*.6)),y0-.03,z),(yan*.2,-1,rr(-.1,.5))))
        else:K.append(((x+yan*.03,y0+abs(R.gauss(0,w)),z),(yan,rr(-.3,.3),rr(-.1,.5))))
    y.yaprak(K,0,c0=(.1,.19,.05),bo=(.07,.13))
def rev(kat=1,v=0):
    """Bizans evi 5x4.2; ön y=-2.1, kapı 1.1x2.0"""
    y=Y('rev');x0,x1,y0,y1=-2.5,2.5,-2.1,2.1;h=3 if kat==1 else 4.6;kr=lambda u,t,p:tuple(q*KIR(p,t) for q in(1.2,1.08,.95))
    wy=[(.55,1.15,1.15,2.0),(3.85,4.45,1.15,2.0)]+([(.9,1.5,3.1,3.95),(3.5,4.1,3.1,3.95)] if kat>1 else [])
    y.duvar('tas',(x0,y0),(x1,y0),-.3,h,[(1.95,3.05,-.3,2.0)]+wy,renk=kr,sd=31+v);sd=[(1.8,2.4,1.15,2.0)]+([(1.8,2.4,3.1,3.95)] if kat>1 else []);y.duvar('tas',(x1,y0),(x1,y1),-.3,h,sd,renk=kr,sd=32+v);y.duvar('tas',(x1,y1),(x0,y1),-.3,h,renk=kr,sd=33+v);y.duvar('tas',(x0,y1),(x0,y0),-.3,h,sd,renk=kr,sd=34+v)
    # tuğla kuşaklar
    for z in((.72,2.25) if kat==1 else (.72,2.45,4.2)):
        for q in range(2):
            for a,b in(((x0,y0),(x1,y0)),((x1,y0),(x1,y1)),((x1,y1),(x0,y1)),((x0,y1),(x0,y0))):
                a_,b_=V((*a,0)),V((*b,0));L=(b_-a_).length;D=(b_-a_)/L;n=round(L/.36) if not AY.d else 2
                for i in range(n):
                    u=(i+.5+(q%2)*.5)*L/n
                    if u>L-.05 or (a==(x0,y0) and b[1]==y0 and abs(u-2.5)<.62 and z<2.05):continue
                    p=a_+D*u;f=rr(.7,1.25);y.box('duz' if not AY.d else 'kir',L/n-.03,.13,.085,p.x,p.y,z+q*.115,rot=(0,0,math.atan2(D.y,D.x)),c=(.40*f,.16*f,.095*f) if not AY.d else (.8,.7,.65),bv=.012,j=.008)
    for u0,u1,q0,q1 in wy:pen(y,x0+(u0+u1)/2,y0,q0,.6,.8,0,tas=1,kep=0)
    for z in(1.15,3.1)[:kat]:pen(y,x1,y0+2.1,z,.6,.8,PI/2,tas=1);pen(y,x0,y1-2.1,z,.6,.8,-PI/2,tas=1)
    n=11
    for i in range(n):a=PI*(i+.5)/n;f=rr(.7,1.2);y.box('duz',.34,.3,.19,-math.cos(a)*.72,y0-.02,1.98+math.sin(a)*.5,rot=(0,-(PI-a),0),c=(.42*f,.17*f,.1*f),bv=.015)
    y.box('duz',1.08,.02,2.4,0,y0+.28,0,c=(.015,.014,.016),bv=0);y.box('ahsap',1.3,.2,.14,0,y0+.02,1.95,c=KO);y.box('tas',1.7,.6,.14,0,y0-.25,-.1,c=(1.2,1.12,1),bv=.04)
    besik(y,5.8,5.4,0,h-.02,1.3,c0=(.58,.30,.19));alin(y,x0,x1,y0,y1,h,1.3,5.4,0,'tas',(1.05,.98,.9))
    y.box('tas',.6,.6,1.6,1.4,.8,h+.2,c=(1,.95,.88),bv=.04,j=.02);y.box('tas',.75,.75,.14,1.4,.8,h+1.75,c=(1.1,1,.9),bv=.03)
    if v:sarmasik(y,x1,y0,y1,h,yan=1)
    return y
def kulube():
    y=Y('kulube');w,d=3.8,3.4
    for q in range(9):
        z=.1+q*.24
        for s in(-1,1):
            f=rr(.75,1.15);c=tuple(e*f for e in(.62,.5,.38));o=rr(-.04,.04);y.cubuk('ahsap',(s*w/2,-d/2-.22+o,z),(s*w/2,d/2+.22+o,z+rr(-.015,.015)),rr(.12,.135),n=9,c=c)
            y.cubuk('ahsap',(s*(w/2+.2),-d/2,z+.12),(s*.6,-d/2,z+.12),.125,n=9,c=c)
        f=rr(.75,1.15);y.cubuk('ahsap',(-w/2-.2,d/2,z+.12),(w/2+.2,d/2,z+.12),.127,n=9,c=(.62*f,.5*f,.38*f))
    for s in(-1,1):y.box('ahsap',.16,.3,2.05,s*.62,-d/2,0,c=KO,j=.01)
    y.box('ahsap',1.5,.32,.16,0,-d/2,2.0,c=KO);y.box('duz',1.1,.02,2.0,0,-d/2+.2,0,c=(.015,.014,.016),bv=0);y.box('duz',3.6,3.2,.02,0,0,2.2,c=(.03,.025,.02),bv=0)
    for s in(-1,1):
        for q in range(5):y.cubuk('ahsap',(s*w/2,-d/2*(1-q/5),2.28+q*.24),(s*w/2,d/2*(1-q/5),2.28+q*.24),.12,n=8,c=(.5,.4,.3))
    # saz çatı: kalın, dalgalı yüzey + sarkan saplar
    H,D2,W=1.55,d/2+.6,w/2+.55;e=H/D2
    for s in(-1,1):
        n,m=(4,3) if AY.d else (16,12)
        def P(i,q,k=0):u=-W+2*W*i/n;t=q/m;return V((u,s*D2*t,2.05+H*(1-t)+(.24*(1-t*.35) if not k else 0)+.07*noise.noise(V((u*1.7,t*4,s)))+.05*math.cos(t*PI*8)*(t>.05)))
        for i in range(n):
            for q in range(m):f=rr(.7,1.1)*(1-.25*(q%3==2));y.yuz('ot',[P(i,q+1),P(i+1,q+1),P(i+1,q),P(i,q)],[(0,0)]*4,(.33*f,.255*f,.13*f))
            y.yuz('ot',[P(i,m,1),P(i+1,m,1),P(i+1,m),P(i,m)],[(0,0)]*4,(.16,.115,.055));y.yuz('ot',[P(i,0,1),P(i+1,0,1),P(i+1,m,1),P(i,m,1)],[(0,0)]*4,(.09,.065,.035))
        for x in(-W,W):
            for q in range(m):i=0 if x<0 else n;y.yuz('ot',[P(i,q,1),P(i,q+1,1),P(i,q+1),P(i,q)],[(0,0)]*4,(.2,.15,.07))
        for _ in range(0 if AY.d else 900):
            u=rr(-W,W);t=min(1,R.random()**.6*1.02);p=V((u,s*D2*t,2.05+H*(1-t)+.25*(1-t*.35)+.02));dv=V((rr(-.25,.25),s,-e*rr(.7,1.1)+rr(-.02,.2))).normalized()*rr(.2,.42);q=V((1,0,0))*rr(.008,.018);f=rr(.55,1.35);y.yuz('ot',[p-q,p+q,p+dv+q*.3,p+dv-q*.3],[(0,0)]*4,(.42*f,.33*f,.17*f))
    for i in range(7):y.cubuk('ahsap',(-W+.2+i*(2*W-.4)/6,-.45,3.55),(-W+.25+i*(2*W-.4)/6,.45,3.6),.04,n=5,c=(.5,.4,.3))
    y.cubuk('ot',(-W-.02,0,3.82),(W+.02,0,3.84),.16,n=7,c=(.27,.2,.1));sarmasik(y,-w/2-.1,-d/2-.1,d/2,2.6,n=700,g=.6);return y
def yurt():
    """r=2.5 duvar 1.9 keçe gövde: kırışık, yamalı, etek kalkık. kapı ve bağlar oyundan gelir"""
    y=Y('yurt');r,wh=2.5,1.9;n=30 if AY.d else 84;pr=[(0,1.045),(.14,1.04),(.3,1.03),(.5,1.035),(.7,1.03),(.86,1.02),(.97,1.03)];ct=[(1.085,.955),(1.07,1.0),(.98,1.075),(.86,1.17*1),(.73,0),(.6,0),(.48,0),(.36,0),(.27,0),(.2,0)]
    top=lambda q:wh+r*(.17+(.86-q)/(.86-.2)*(.585-.17)*(1+.10*math.sin((q-.2)/.66*PI)));L=[]
    for t,k in pr:L.append((k*r,t*wh,0))
    M=[]
    for k,h in ct:M.append((k*r,(h*wh if h and k>.9 else top(k)),1))
    def halka(P,ad,col,fold):
        for (r0,z0,_),(r1,z1,_) in zip(P,P[1:]):
            for i in range(n):
                def V_(i,rr_,z):
                    a=i/n*2*PI;f=fold(a,z);return V((math.cos(a)*(rr_-f),math.sin(a)*(rr_-f),z+(.05*noise.noise(V((math.cos(a)*3,math.sin(a)*3,5))) if z<.05 else 0)))
                def C(i,z):
                    a=i%n/n*2*PI;p=V((math.cos(a)*2,math.sin(a)*2,z));g=.82+.3*noise.noise(p*.8)+.16*noise.noise(p*2.6)-.35*max(0,fold(a,z))/.06*.5;g*=.62+.38*min(1,z*1.6+.15+noise.noise(p*1.9)*.3);return tuple(e*g for e in col)
                y.yuz('kece',[V_(i,r0,z0),V_(i+1,r0,z0),V_(i+1,r1,z1),V_(i,r1,z1)],[(i/n*10,z0/1.6),((i+1)/n*10,z0/1.6),((i+1)/n*10,z1/1.6),(i/n*10,z1/1.6)],[C(i,z0),C(i+1,z0),C(i+1,z1),C(i,z1)])
    ff=lambda a,z:.03+.028*math.sin(a*21+3*math.sin(a*3))*(1-.5*z/wh)+.03*noise.noise(V((math.cos(a)*4,math.sin(a)*4,z*1.3)))
    fc=lambda a,z:.03*abs(math.sin(a*4))**.5*0+.022*math.sin(a*26+math.sin(a*5)*2)*max(0,1-(z-wh)/1.1)+.035*noise.noise(V((math.cos(a)*3+7,math.sin(a)*3,z)))+.02
    halka(L,'d',(1.0,.9,.72),ff);halka(M,'c',(1.05,.95,.78),fc)
    # yamalar ve dikişler
    for _ in range(0 if AY.d else 9):
        a=rr(0,2*PI)
        if abs((a+PI/2+PI)%(2*PI)-PI)<.45:continue
        q=rr(.3,.8);w,h=rr(.1,.17),rr(.3,.5);c=R.choice(((.62,.5,.34),(.8,.68,.5),(.42,.33,.24),(.45,.16,.12)))
        def P(i,j):t=q+j*h/3/1.4;k=.86-(t)*.55;aa=a+(i-1.5)*w/1.5*1.0/(k+.2);return V((math.cos(aa)*(k*r+.045),math.sin(aa)*(k*r+.045),top(k)+.05))
        for i in range(3):
            for j in range(3):y.yuz('kece',[P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1)],[(i*.2,j*.2),(i*.2+.2,j*.2),(i*.2+.2,j*.2+.2),(i*.2,j*.2+.2)],c)
        for i in range(12):
            t=i/12*4;s=int(t);f=t-s;u,v=((f*3,0),(3,f*3),(3-f*3,3),(0,3-f*3))[s];p=P(u,v);y.box('duz',.05,.012,.012,p.x,p.y,p.z+.01,rot=(0,0,rr(0,3)),c=(.12,.08,.05),bv=0)
    # tündükten çıkan sırık uçları
    for i in range(0 if AY.d else 9):a=i/9*2*PI;y.cubuk('ahsap',(math.cos(a)*r*.28,math.sin(a)*r*.28,wh+r*.55),(-math.cos(a)*r*.02,-math.sin(a)*r*.02,wh+r*.80+rr(0,.12)),.028,n=5,c=(.6,.48,.36))
    # dip taşları ve otlar
    for i in range(0 if AY.d else 24):
        a=rr(0,2*PI)
        if abs((a+PI/2+PI)%(2*PI)-PI)<.42:continue
        k=rr(.12,.26);f=rr(.7,1.1);y.box('tas',k*1.3,k,k*.7,math.cos(a)*(r*1.09),math.sin(a)*(r*1.09),-.03,rot=(rr(-.2,.2),0,a+rr(-.4,.4)),c=(f,.96*f,.86*f),bv=.04,j=.03)
    return y
# ---- eşya takımları (küçük, tek tek konur)
def pk(ad):
    y=Y(ad)
    if ad=='p_fici':
        S_.fici(y,0,0);S_.fici(y,.82,.1,.9);S_.fici(y,.35,-.78,.8,yan=1);y.box('ahsap',.7,.6,.5,-.85,.1,0,c=AH,bv=.02,j=.012)
        for i in range(3):y.box('ahsap',.72,.02,.13,-.85,-.21,.03+i*.16,c=KO,bv=.004)
    if ad=='p_odun':
        for r in range(5):
            for i in range(9-r%2):q=rr(.075,.115);yy=-1+i*.235+(r%2)*.12;f=rr(.7,1.15);y.cubuk('ahsap',(-.36+rr(-.05,.05),yy,.12+r*.2),(.36+rr(-.05,.05),yy,.12+r*.2),q,n=7,c=(.75*f,.58*f,.42*f))
        for s in(-1.22,1.08):y.kiris((0,s,0),(0,s,1.3),.09,.09,c=KO)
        y.cyl('ahsap',.32,.29,.48,1.1,-.2,-.03,n=12,c=(.7,.55,.42),wob=.05);y.cubuk('ahsap',(1.1,-.2,.46),(1.5,-.42,1.02),.03,c=(.9,.7,.5));y.box('duz',.24,.03,.31,1.12,-.2,.4,rot=(0,.6,-.5),c=(.22,.22,.24),bv=.008)
        for i in range(8):a=rr(0,6.3);D=rr(.45,.8);y.box('ahsap',.09,.1,.38,1.1+math.cos(a)*D,-.2+math.sin(a)*D,-.13,rot=(PI/2,0,rr(0,3)),c=(1,.78,.55),bv=.012,j=.02)
    if ad=='p_sepet':
        T=S_.esyalar
        for x,yy,s,c in((0,0,1,(.5,.24,.13)),(.55,.05,.72,(.42,.2,.11)),(.3,-.45,.5,(.55,.3,.18))):S_.kup_(y,x,yy,s,c)
        S_.cuval_(y,-.7,.05,1,.3);S_.cuval_(y,-1.15,-.12,.9,1.4);S_.sepet_(y,-.45,-.55,.95,(.5,.06,.04));S_.sepet_(y,-1.0,-.68,.85,(.6,.33,.06))
    if ad=='p_cam':S_.ip_(y)
    if ad=='p_kabak':S_.cit_(y)
    if ad=='p_saman':
        n,m=22,12
        P=lambda i,q:(lambda a,t:V((math.cos(a)*(1.25*(1-t**2.4)**.5+.03)*(1+.06*math.sin(a*3+t*5)),math.sin(a)*(1.25*(1-t**2.4)**.5+.03),t*2.0+.06*math.sin(a*5))))(i%n/n*2*PI,q/m)
        for i in range(n):
            for q in range(m):f=rr(.75,1.1);y.yuz('ot',[P(i,q),P(i+1,q),P(i+1,q+1),P(i,q+1)],[(0,0)]*4,(.36*f,.25*f,.085*f))
        for _ in range(0 if AY.d else 1100):
            i,q=rr(0,n),rr(0,m-.3);a=i/n*2*PI;t=q/m;R_=1.25*(1-t**2.4)**.5+.03;p=V((math.cos(a)*R_,math.sin(a)*R_,t*2));d=V((math.cos(a)*.5+R.gauss(0,.5),math.sin(a)*.5+R.gauss(0,.5),-.6+R.gauss(0,.4))).normalized()*rr(.15,.34);s=d.cross(V((.1,0,1))).normalized()*rr(.008,.016);f=rr(.6,1.35);y.yuz('ot',[p-s,p+s,p+d+s*.3,p+d-s*.3],[(0,0)]*4,(.55*f,.39*f,.14*f))
        y.cubuk('ahsap',(0,0,1.7),(.05,0,2.7),.04,c=KO);S_.ot(y,-1.9,1.9,-1.9,1.9,0,.03,120)
    if ad=='kagni':return S_.kagni()
    if ad.startswith('tavuk'):i=int(ad[-1]);return S_.tavuk(((.6,.28,.1),(.7,.64,.54),(.55,.2,.06))[i],i==2)
    return y
