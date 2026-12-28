from lib import *
A1=(.62,.5,.38);A2=(.5,.38,.27)
def ot(y,x0,x1,y0,y1,z0,z1,n,c=(.5,.36,.12)):
    for _ in range(n):
        p=V((rr(x0,x1),rr(y0,y1),rr(z0,z1)));d=V((R.gauss(0,1),R.gauss(0,1),R.gauss(0,.45))).normalized()*rr(.12,.3);s=d.cross(V((0,0,1))).normalized()*rr(.006,.014);f=rr(.55,1.3);q=tuple(k*f for k in c);y.yuz('ot',[p-s,p+s,p+d+s*.3,p+d-s*.3],[(0,0)]*4,q)
def kagni():
    y=Y('kagni')
    for s in(-1,1):   # dolu tahta teker
        r=.62;X=s*.82
        for i,(a,b) in enumerate(((-r,-.24),(-.235,.235),(.24,r))):
            n=8;ys=[a+(b-a)*k/n for k in range(n+1)];up=[(q,math.sqrt(max(0,r*r-q*q))) for q in ys];pr=[(q,z) for q,z in up]+[(q,-z) for q,z in reversed(up) if z>.01 or 0];f=rr(.85,1.15);c=tuple(k*f for k in A1)
            for sd in(-1,1):y.yuz('ahsap',[(X+sd*.05,q,z+r) for q,z in pr],[(q/1.5+i*.37,z/1.5) for q,z in pr],c,flip=sd<0)
        for i in range(24):
            a,b=i/24*2*PI,(i+1)/24*2*PI;y.yuz('duz',[(X-.055,math.cos(a)*r*1.02,math.sin(a)*r*1.02+r),(X-.055,math.cos(b)*r*1.02,math.sin(b)*r*1.02+r),(X+.055,math.cos(b)*r*1.02,math.sin(b)*r*1.02+r),(X+.055,math.cos(a)*r*1.02,math.sin(a)*r*1.02+r)],[(0,0)]*4,(.1,.09,.085),flip=True)
        for q in(-.3,.3):y.box('ahsap',.05,.95,.12,X+s*.07,0,r+q-.06,c=A2)
        y.cyl('ahsap',.1,.08,.26,X-.13,0,r,n=10,rot=(0,PI/2,0),c=A2)
    y.cubuk('ahsap',(-.95,0,.62),(.95,0,.62),.07,c=A2)
    for s in(-1,1):y.kiris((s*.42,1.35,.78),(s*.42,-1.3,.78),.12,.14,c=A2);y.kiris((s*.42,-1.25,.78),(0,-3.2,.92),.1,.12,c=A2)
    y.kiris((0,-2.6,.9),(0,-3.9,1.0),.12,.12,c=A2);y.kiris((-.8,-3.7,1.05),(.8,-3.7,1.05),.13,.13,c=A1)
    for s in(-1,1):
        for q in(.35,.75):y.cubuk('ahsap',(s*q,-3.7,1.0),(s*q,-3.7,.62),.025,c=A1)
    for i in range(12):y.box('ahsap',1.35,.2,.05,0,-1.2+i*.225,.86,c=tuple(k*rr(.75,1.2) for k in A1),bv=.01,j=.008,rot=(0,0,rr(-.02,.02)))
    for s in(-1,1):
        for i in range(6):y.kiris((s*.62,-1.15+i*.48,.88),(s*.85,-1.15+i*.48+rr(-.03,.03),1.6),.055,.055,c=A2)
        for t in(.35,.72,.98):y.kiris((s*(.62+.23*t),-1.3,.88+.72*t),(s*(.62+.23*t),1.42,.88+.72*t),.05,.07,c=A1)
    n,m=14,16;H=lambda u,v:1.0+.95*(max(0,1-abs(u)**2.6)*max(0,1-abs(v)**3))**.5+noise.noise(V((u*3,v*3,1)))*.14
    Q=lambda i,j:V(((i/n*2-1)*.8,(j/m*2-1)*1.32+.05,H(i/n*2-1,j/m*2-1)))
    for i in range(n):
        for j in range(m):f=rr(.75,1.05);y.yuz('ot',[Q(i,j),Q(i+1,j),Q(i+1,j+1),Q(i,j+1)],[(0,0)]*4,(.36*f,.25*f,.085*f))
    for _ in range(0 if AY.d else 1100):
        u,v=rr(-1,1),rr(-1,1);p=V((u*.82,v*1.34+.05,H(u,v)+rr(-.02,.03)));d=V((R.gauss(0,1)+u*.6,R.gauss(0,1)+v*.6,R.gauss(.05,.35))).normalized()*rr(.12,.32);s=d.cross(V((.1,0,1))).normalized()*rr(.010,.02);f=rr(.6,1.35);c=(.55*f,.39*f,.14*f);y.yuz('ot',[p-s,p+s,p+d+s*.3,p+d-s*.3],[(0,0)]*4,c)
    y.cubuk('ahsap',(.3,.6,1.6),(.95,-.5,2.7),.02,c=A1)
    for k in(-.09,0,.09):y.cubuk('ahsap',(.3+k,.6,1.62),(.12+k*1.3,.9,1.3),.012,c=A1)
    ot(y,-1.3,1.3,-1,1.8,0,.03,0 if AY.d else 120);return y
def fici(y,x,yy,s=1,yan=0):
    M=y.M;y.M=M@Matrix.Translation((x,yy,.36*s if yan else 0))@(Matrix.Rotation(PI/2,4,'Y') if yan else Matrix());n=16;h=.95*s;rad=lambda t:(.29+.09*math.sin(t*PI))*s
    for i in range(n):
        a,b=i/n*2*PI+.012,(i+1)/n*2*PI-.012;f=rr(.75,1.2);c=tuple(k*f for k in A2)
        for q in range(5):t,u=q/5,(q+1)/5;y.yuz('ahsap',[(math.cos(a)*rad(t),math.sin(a)*rad(t),h*t),(math.cos(b)*rad(t),math.sin(b)*rad(t),h*t),(math.cos(b)*rad(u),math.sin(b)*rad(u),h*u),(math.cos(a)*rad(u),math.sin(a)*rad(u),h*u)],[(i*.13,h*t/1.5),(i*.13+.08,h*t/1.5),(i*.13+.08,h*u/1.5),(i*.13,h*u/1.5)],c)
    for t in(.1,.3,.7,.9):y.cyl('duz',rad(t-.03)+.008,rad(t+.03)+.008,.06*s,0,0,h*t-.03*s,n=16,c=(.1,.085,.075),cap=0)
    y.cyl('ahsap',.285*s,.285*s,.02,0,0,h-.06,n=14,c=A1);y.M=M
def kup_(y,x,yy,s,c):
    P=[(.12,0),(.2,.08),(.29,.3),(.3,.48),(.22,.68),(.13,.77),(.12,.84),(.165,.9),(.13,.9),(.1,.8)]
    n=8 if AY.d else 14
    for (r0,z0),(r1,z1) in zip(P,P[1:]):
        for i in range(n):
            a,b=i/n*2*PI,(i+1)/n*2*PI;f=.85+.2*noise.noise(V((math.cos(a)*2,math.sin(a)*2,z0*4)));y.yuz('duz',[(x+math.cos(a)*r0*s,yy+math.sin(a)*r0*s,z0*s),(x+math.cos(b)*r0*s,yy+math.sin(b)*r0*s,z0*s),(x+math.cos(b)*r1*s,yy+math.sin(b)*r1*s,z1*s),(x+math.cos(a)*r1*s,yy+math.sin(a)*r1*s,z1*s)],[(0,0)]*4,tuple(k*f for k in c))
def cuval_(y,x,yy,s,rz):
    n,m=16,9
    def P(i,q):a=i/n*2*PI;t=q/m;r=(.27*(1-abs(t*1.5-.62)**2.4*.75))*(1+.06*math.sin(a*5+t*4));return V((x+math.cos(a+rz)*r*s*1.05,yy+math.sin(a+rz)*r*s*.82,t*.72*s))
    for q in range(m):
        for i in range(n):f=rr(.9,1.06);y.yuz('kumas',[P(i,q),P(i+1,q),P(i+1,q+1),P(i,q+1)],[(0,0)]*4,(.42*f,.32*f,.19*f))
    y.cyl('kumas',.08*s,.13*s,.1*s,x,yy,.7*s,n=9,c=(.4,.3,.18),wob=.15);y.cyl('duz',.09*s,.09*s,.03*s,x,yy,.69*s,n=9,c=(.2,.12,.06))
def sepet_(y,x,yy,s,dolu):
    n,m=(14,4)
    for q in range(m):
        for i in range(n):
            a,b=i/n*2*PI,(i+1)/n*2*PI;r=lambda t:(.2+.09*t)*s;o=.012*(1 if (i+q)%2 else -1);f=rr(.75,1.15);t,u=q/m,(q+1)/m
            y.yuz('duz',[(x+math.cos(a)*(r(t)+o),yy+math.sin(a)*(r(t)+o),t*.3*s),(x+math.cos(b)*(r(t)+o),yy+math.sin(b)*(r(t)+o),t*.3*s),(x+math.cos(b)*(r(u)+o),yy+math.sin(b)*(r(u)+o),u*.3*s),(x+math.cos(a)*(r(u)+o),yy+math.sin(a)*(r(u)+o),u*.3*s)],[(0,0)]*4,(.4*f,.26*f,.12*f))
    y.cyl('duz',.25*s,.25*s,.02,x,yy,.2*s,n=12,c=(.06,.04,.02))
    for i in range(0 if AY.d else 16):
        a=rr(0,6.3);r=math.sqrt(R.random())*.22*s;f=rr(.75,1.2);X,Yy,z=x+math.cos(a)*r,yy+math.sin(a)*r,(.25+.1*(1-r/.25)+rr(-.02,.02))*s;k=.05;c=tuple(q*f for q in dolu)
        y.cyl('duz',k*.55,k,k*.7,X,Yy,z-k*.7,n=7,c=c,cap=0);y.cyl('duz',k,k*.35,k*.8,X,Yy,z,n=7,c=c)
def ip_(y):
    pa,pb=(2,0,2.5),(-2,-.1,2.45);y.cyl('ahsap',.07,.055,2.55,2,0,0,n=7,c=A1);y.cyl('ahsap',.07,.055,2.5,-2,-.1,0,n=7,c=A1);sg=lambda t:V(pa).lerp(V(pb),t)-V((0,0,.38*math.sin(t*PI)))
    for i in range(16):y.cubuk('duz',sg(i/16),sg((i+1)/16),.01,n=4,c=(.35,.28,.18))
    KL=[(.1,.17,1.25,(.62,.57,.47),0),(.32,.15,1.0,(.12,.2,.33),0),(.52,.2,1.5,(.42,.035,.03),1),(.78,.13,.95,(.62,.55,.42),0)]
    d=(V(pb)-V(pa)).normalized();N=V((d.y,-d.x,0))
    for t0,w,h,c,kl in KL:
        n,m=(18,30) if kl else (12,16);rx=rr(0,6);G=lambda i,q:sg(t0+w*i/n)+V((0,0,-h*q/m-.01))+N*((q/m)**1.2*.22*math.sin(i/n*7+rx+q/m*2)+.05*math.sin(i*1.9+rx)*(q/m))
        for i in range(n):
            for q in range(m):
                k=.85+.15*math.cos(i/n*7+rx);cc=c
                uu=abs((i+.5)/n-.5)*2;vv=(q+.5)/m
                if kl:
                    d_=uu*1.15+abs((vv*3)%1-.5)*2
                    cc=(.62,.45,.16) if d_<.3 else (.04,.09,.16) if d_<.55 else (.6,.5,.36) if d_<.68 else (.42,.035,.03) if d_<1.25 else (.05,.13,.12)
                    if uu>.84:cc=(.6,.48,.3) if q%4<2 else (.3,.03,.03)
                    if vv<.05 or vv>.95:cc=(.6,.5,.35)
                y.yuz('kumas',[G(i,q+1),G(i+1,q+1),G(i+1,q),G(i,q)],[(0,0)]*4,tuple(e*k for e in cc))
def cit_(y):
    for i in range(16):
        x=-1.4+i*.18;y.cubuk('ahsap',(x,0,0),(x+rr(-.06,.06),rr(-.05,.05),rr(.85,1.2)),rr(.03,.04),n=5,c=A2)
    for q in range(5):
        for i in range(5):y.cubuk('ahsap',(-1.45+i*.57,(.05 if (i+q)%2 else -.05),.18+q*.17),(-.85+i*.57,(-.05 if (i+q)%2 else .05),.18+q*.17+rr(-.03,.03)),.03,n=5,c=A1)
    for x,yy,r in((-.5,-.45,.2),(-.1,-.6,.26),(.35,-.42,.17)):
        n,m=(15,6)
        for q in range(m):
            for i in range(n):
                def P(i,q):a=i/n*2*PI;t=q/m*PI;k=r*(1-.12*abs(math.sin(a*5)));return V((x+math.cos(a)*math.sin(t)*k,yy+math.sin(a)*math.sin(t)*k,r*.72-math.cos(t)*r*.72))
                y.yuz('duz',[P(i,q),P(i+1,q),P(i+1,q+1),P(i,q+1)],[(0,0)]*4,(.6,.23,.035))
        y.cyl('duz',.03,.02,.1,x,yy,r*1.4,n=6,c=(.18,.2,.08))
def esyalar():
    y=Y('esya') # orta nokta evin ön sağı: ev x -3.1..3.1, ön yüz y=-2.5
    # odun yığını (sağ duvar dibi)
    for r in range(6):
        for i in range(11-r%2):
            q=rr(.075,.115);yy=-1.7+i*.235+(r%2)*.12;a=(3.35+rr(-.04,.05),yy,.12+r*.2);b=(4.05+rr(-.05,.08),yy+rr(-.02,.02),.12+r*.2+rr(-.01,.01));f=rr(.7,1.15);y.cubuk('ahsap',a,b,q,n=8,c=tuple(k*f for k in(.75,.58,.42)))
    for s in(-1.95,.98):y.kiris((3.7,s,0),(3.7,s,1.5),.09,.09,c=A2)
    # kütük, balta, yarılmış odunlar
    y.cyl('ahsap',.34,.31,.5,4.9,-3.0,-.03,n=14,c=(.7,.55,.42),wob=.05);y.cubuk('ahsap',(4.9,-3.0,.5),(5.35,-3.25,1.08),.022,c=(.9,.7,.5));y.box('duz',.24,.03,.13,4.92,-3.0,.45,rot=(0,.6,-.5),c=(.22,.22,.24),bv=.008)
    for i in range(16):a=rr(0,6.3);d=rr(.5,1.3);y.box('ahsap',.09,.1,.38,4.9+math.cos(a)*d,-3+math.sin(a)*d,-.13,rot=(PI/2+rr(-.1,.1),0,rr(0,3)),c=(1.0*rr(.8,1.2),.78,.55),bv=.012,j=.02)
    # fıçılar, küp, sepetler, çuvallar
    fici(y,-2.72,-3.05);fici(y,-3.5,-2.75,.92);fici(y,-3.75,-3.6,.85,yan=1)
    def kup(x,yy,s,c):
        P=[(.12,0),(.2,.08),(.29,.3),(.3,.48),(.22,.68),(.13,.77),(.12,.84),(.165,.9),(.13,.9),(.1,.8)]
        n=18
        for (r0,z0),(r1,z1) in zip(P,P[1:]):
            for i in range(n):
                a,b=i/n*2*PI,(i+1)/n*2*PI;f=.85+.2*noise.noise(V((math.cos(a)*2,math.sin(a)*2,z0*4)));y.yuz('duz',[(x+math.cos(a)*r0*s,yy+math.sin(a)*r0*s,z0*s),(x+math.cos(b)*r0*s,yy+math.sin(b)*r0*s,z0*s),(x+math.cos(b)*r1*s,yy+math.sin(b)*r1*s,z1*s),(x+math.cos(a)*r1*s,yy+math.sin(a)*r1*s,z1*s)],[(0,0)]*4,tuple(k*f for k in c))
    kup(-.35,-3.0,1,(.5,.24,.13));kup(.2,-2.95,.72,(.42,.2,.11));kup(-.05,-3.45,.5,(.55,.3,.18))
    def cuval(x,yy,s,rz):
        n,m=16,9
        def P(i,q):a=i/n*2*PI;t=q/m;r=(.27*(1-abs(t*1.5-.62)**2.4*.75))*(1+.06*math.sin(a*5+t*4));return V((x+math.cos(a+rz)*r*s*1.05,yy+math.sin(a+rz)*r*s*.82,t*.72*s))
        for q in range(m):
            for i in range(n):f=rr(.9,1.06);y.yuz('kumas',[P(i,q),P(i+1,q),P(i+1,q+1),P(i,q+1)],[(0,0)]*4,(.42*f,.32*f,.19*f))
        y.cyl('kumas',.08*s,.13*s,.1*s,x,yy,.7*s,n=9,c=(.4,.3,.18),wob=.15);y.cyl('duz',.09*s,.09*s,.03*s,x,yy,.69*s,n=9,c=(.2,.12,.06))
    cuval(2.0,-2.95,1,.3);cuval(2.55,-3.05,.95,1.2);cuval(2.25,-3.4,.85,2)
    def sepet(x,yy,s,dolu):
        n,m=20,7
        for q in range(m):
            for i in range(n):
                a,b=i/n*2*PI,(i+1)/n*2*PI;r=lambda t:(.2+.09*t)*s;o=.012*(1 if (i+q)%2 else -1);f=rr(.75,1.15);t,u=q/m,(q+1)/m
                y.yuz('duz',[(x+math.cos(a)*(r(t)+o),yy+math.sin(a)*(r(t)+o),t*.3*s),(x+math.cos(b)*(r(t)+o),yy+math.sin(b)*(r(t)+o),t*.3*s),(x+math.cos(b)*(r(u)+o),yy+math.sin(b)*(r(u)+o),u*.3*s),(x+math.cos(a)*(r(u)+o),yy+math.sin(a)*(r(u)+o),u*.3*s)],[(0,0)]*4,(.4*f,.26*f,.12*f))
        y.cyl('duz',.25*s,.25*s,.02,x,yy,.2*s,n=12,c=(.06,.04,.02))
        for i in range(26):
            a=rr(0,6.3);r=math.sqrt(R.random())*.22*s;f=rr(.75,1.2);X,Yy,z=x+math.cos(a)*r,yy+math.sin(a)*r,(.25+.1*(1-r/.25)+rr(-.02,.02))*s;k=.05;c=tuple(q*f for q in dolu)
            y.cyl('duz',k*.55,k,k*.7,X,Yy,z-k*.7,n=7,c=c,cap=0);y.cyl('duz',k,k*.35,k*.8,X,Yy,z,n=7,c=c)
    sepet(1.35,-3.05,1,(.5,.06,.04));sepet(1.0,-3.5,.85,(.6,.33,.06))
    # tahta sedir + kilim
    y.box('ahsap',1.7,.45,.07,-1.55+.0,-2.95+.0,.42,c=A1) if 0 else None
    # çamaşır ipi: evin solunda
    pa,pb=(-3.3,-2.4,2.75),(-7.4,-3.6,2.65);y.cyl('ahsap',.07,.055,2.75,-7.4,-3.6,0,n=7,c=A1);sg=lambda t:V(pa).lerp(V(pb),t)-V((0,0,.38*math.sin(t*PI)))
    for i in range(16):y.cubuk('duz',sg(i/16),sg((i+1)/16),.01,n=4,c=(.35,.28,.18))
    KL=[(.1,.17,1.25,(.62,.57,.47),0),(.32,.15,1.0,(.12,.2,.33),0),(.52,.2,1.5,(.42,.035,.03),1),(.78,.13,.95,(.62,.55,.42),0)]
    d=(V(pb)-V(pa)).normalized();N=V((d.y,-d.x,0))
    for t0,w,h,c,kl in KL:
        n,m=(26,42) if kl else (12,16);rx=rr(0,6);G=lambda i,q:sg(t0+w*i/n)+V((0,0,-h*q/m-.01))+N*((q/m)**1.2*.22*math.sin(i/n*7+rx+q/m*2)+.05*math.sin(i*1.9+rx)*(q/m))
        for i in range(n):
            for q in range(m):
                k=.85+.15*math.cos(i/n*7+rx);cc=c
                uu=abs((i+.5)/n-.5)*2;vv=(q+.5)/m
                if kl:
                    d_=uu*1.15+abs((vv*3)%1-.5)*2
                    cc=(.62,.45,.16) if d_<.3 else (.04,.09,.16) if d_<.55 else (.6,.5,.36) if d_<.68 else (.42,.035,.03) if d_<1.25 else (.05,.13,.12)
                    if uu>.84:cc=(.6,.48,.3) if q%4<2 else (.3,.03,.03)
                    if vv<.05 or vv>.95:cc=(.6,.5,.35)
                y.yuz('kumas',[G(i,q+1),G(i+1,q+1),G(i+1,q),G(i,q)],[(0,0)]*4,tuple(e*k for e in cc))
    # çalı çit + kabaklar
    for i in range(30):
        x=3.2+i*.17;yy=2.9+.1*math.sin(i);y.cubuk('ahsap',(x,yy,0),(x+rr(-.06,.06),yy+rr(-.05,.05),rr(.85,1.2)),rr(.02,.035),n=5,c=A2)
    for q in range(5):
        for i in range(10):y.cubuk('ahsap',(3.2+i*.5,2.9+(.05 if (i+q)%2 else -.05)+.1*math.sin(i*3),.18+q*.17),(3.75+i*.5,2.9+(-.05 if (i+q)%2 else .05)+.1*math.sin(i*3+3),.18+q*.17+rr(-.03,.03)),.02,n=5,c=A1)
    for x,yy,r in((4.5,-1.2,.2),(4.8,-.8,.26),(4.55,-.5,.16)):
        n,m=20,8
        for q in range(m):
            for i in range(n):
                def P(i,q):a=i/n*2*PI;t=q/m*PI;k=r*(1-.12*abs(math.sin(a*5)));return V((x+math.cos(a)*math.sin(t)*k,yy+math.sin(a)*math.sin(t)*k,r*.72-math.cos(t)*r*.72))
                y.yuz('duz',[P(i,q),P(i+1,q),P(i+1,q+1),P(i,q+1)],[(0,0)]*4,(.6,.23,.035))
        y.cyl('duz',.03,.02,.1,x,yy,r*1.4,n=6,c=(.18,.2,.08))
    # duvar dibi otları
    for _ in range(420):
        s=R.random();x,yy=(rr(-3.2,3.2),-2.6-abs(R.gauss(0,.14))) if s<.35 else((3.2+abs(R.gauss(0,.14)),rr(-2.5,2.5)) if s<.6 else (-3.2-abs(R.gauss(0,.15)),rr(-2.5,2.5)))
        if s<.35 and -2.3<x<-.6:continue
        h=rr(.12,.42);a=rr(0,6.3);e=V((math.cos(a),math.sin(a),0));f=rr(.6,1.2);p=V((x,yy,-.02));w=e*rr(.012,.022);l=V((rr(-.12,.12),rr(-.12,.12),h));y.yuz('ot',[p-w,p+w,p+l],[(0,0)]*3,[(.09*f,.12*f,.03*f)]*2+[(.24*f,.3*f,.08*f)])
    ot(y,-4,5,-4.5,-2.6,.0,.015,240);return y
def tavuk(c=(.62,.3,.1),hr=0):
    y=Y('tavuk'+('h' if hr else ''));n,m=12,9
    pr=[(-.2,.34,.015),(-.16,.33,.06),(-.08,.29,.1),(.0,.27,.115),(.08,.28,.1),(.13,.33,.075),(.155,.4,.052),(.17,.46,.045),(.19,.5,.042),(.215,.505,.02)]
    for (a,za,ra),(b,zb,rb) in zip(pr,pr[1:]):
        for i in range(n):
            P=lambda x,z,r,k:(x,math.cos(k/n*2*PI)*r*.85,z+math.sin(k/n*2*PI)*r*1.05);f=rr(.75,1.2)*(1.15 if a>.05 else .9);y.yuz('duz',[P(a,za,ra,i),P(b,zb,rb,i),P(b,zb,rb,i+1),P(a,za,ra,i+1)],[(0,0)]*4,tuple(q*f for q in c),flip=True)
    for i in range(7):y.yuz('duz',[(-.14,(i-3)*.012,.3),(-.14,(i-3)*.012,.4),(-.3-.02*i%3*.01,(i-3)*.03,.5-abs(i-3)*.02),(-.28,(i-3)*.03,.4)],[(0,0)]*4,(.03,.06,.05) if hr else tuple(q*.45 for q in c))
    for s in(-1,1):
        y.yuz('duz',[(.07,s*.098,.31),(-.02,s*.112,.35),(-.15,s*.07,.32),(-.03,s*.112,.24)],[(0,0)]*4,tuple(q*.65 for q in c),flip=s<0);y.cubuk('duz',(.0,s*.04,.2),(.015,s*.045,0),.009,n=5,c=(.6,.4,.08))
        for a in(-.5,0,.5):y.cubuk('duz',(.015,s*.045,.01),(.015+math.cos(a)*.06,s*.045+math.sin(a)*.06,.005),.006,n=4,c=(.6,.4,.08))
        y.box('duz',.012,.008,.012,.2,s*.037,.505,c=(.01,.01,.01),bv=0)
    y.cyl('duz',.018,.002,.05,.215,0,.5,n=5,rot=(0,PI/2+.2,0),c=(.7,.45,.08))
    for i in range(3 if not hr else 5):y.box('duz',.028,.012,.04+.012*(i%2),.215-i*.022,0,.535,c=(.6,.03,.02),bv=0)
    y.box('duz',.015,.02,.04,.215,0,.455,c=(.6,.03,.02),bv=0);return y
