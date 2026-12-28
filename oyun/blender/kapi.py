from lib import *
TS=(1.12,1.06,.95)
def mazgal(y,cx,cy,z,w,d,h,rz=0):
    f=rr(.82,1.18);y.box('tas',w,d,h,cx,cy,z,rot=(0,0,rz),c=tuple(q*f for q in TS),bv=.05,j=.03);y.box('tas',w+.1,d+.12,.12,cx,cy,z+h,rot=(0,0,rz),c=tuple(q*f*1.12 for q in TS),bv=.035,j=.015)
def kapi():
    """iki yuvarlak kule, kemerli geçit; ön yüz -y; kuleler x=±4.6"""
    y=Y('kapi');gw=1.75;gh=3.9;H=8.2;TX=4.6;TR=2.35
    kir=lambda t,p:.5+.5*min(1,t*2.4+.12+noise.noise(p*.9)*.4)
    for s in(-1,1):
        n,m=(14,6) if AY.d else (30,22);cx=s*TX
        def P(i,q):
            t=q/m;a=i/n*2*PI;z=-.4+t*(H+.4);r=TR*(1+.16*(1-t)**2.2);v=V((math.cos(a),math.sin(a),z))
            r+=noise.noise(V((v.x*2+s*9,v.y*2,z*.9)))*.07+noise.noise(V((v.x*6+s*9,v.y*6,z*2.6)))*.045;return V((cx+math.cos(a)*r,math.sin(a)*r,z))
        def C(i,q):
            p=P(i%n,q);k=kir(q/m,p);w=1-.22*max(0,noise.noise(V((i%n*.9,z0:=q*.05,s))));yos=max(0,.5-q/m*2.2+noise.noise(p*1.1)*.5)*.55
            return (1.15*k*w*(1-yos*.35),1.09*k*w*(1-yos*.02),.98*k*w*(1-yos*.55))
        for q in range(m):
            for i in range(n):y.yuz('tas',[P(i,q),P(i+1,q),P(i+1,q+1),P(i,q+1)],[(u/n*6,P(0,v).z/2.6) for u,v in((i,q),(i+1,q),(i+1,q+1),(i,q+1))],[C(i,q),C(i+1,q),C(i+1,q+1),C(i,q+1)])
        # çıkma: konsollar + taç
        for i in range(18):
            a=i/18*2*PI;f=rr(.75,1.1);y.box('tas',.5,.3,.42,cx+math.cos(a)*(TR+.1),math.sin(a)*(TR+.1),H-.4,rot=(0,0,a),c=tuple(k*f for k in TS),bv=.06,j=.02)
        for i in range(24):
            a=(i+.5)/24*2*PI;f=rr(.85,1.15);w=2*PI*(TR+.38)/24;y.box('tas',.62,w+.03,.42,cx+math.cos(a)*(TR+.2),math.sin(a)*(TR+.2),H,rot=(0,0,a),c=tuple(k*f for k in TS),bv=.04,j=.02);y.box('tas',.5,w+.02,.6,cx+math.cos(a)*(TR+.24),math.sin(a)*(TR+.24),H+.42,rot=(0,0,a),c=tuple(k*f*.95 for k in TS),bv=.03,j=.02)
        for i in range(10):
            a=(i+.5)/10*2*PI
            if (s,i) in((1,6),(-1,2)):  # yıkık mazgal
                y.box('tas',.5,.7,.3,cx+math.cos(a)*(TR+.24),math.sin(a)*(TR+.24),H+1.0,rot=(.1,.06,a),c=TS,bv=.08,j=.07);continue
            mazgal(y,cx+math.cos(a)*(TR+.24),math.sin(a)*(TR+.24),H+1.0,.5,.95,.85,a)
        y.cyl('ahsap',TR+.1,TR+.1,.1,cx,0,H+.35,n=20,c=(.5,.4,.3))
        for a,z in() if AY.d else((-PI/2,2.6),(-PI/2,5.6),(-PI/2-s*1.05,4.2),(-PI/2+s*.95,6.4)):   # mazgal delikleri
            r=TR*(1+.16*(1-(z+.6)/H)**2.2)+.03;M=y.M;y.M=Matrix.Translation((cx,0,z))@Matrix.Rotation(a,4,'Z')
            y.box('duz',.1,.16,1.15,r,0,0,c=(.012,.012,.014),bv=0)
            for q in(-1,1):y.box('tas',.2,.17,1.25,r+.03,q*.18,-.05,c=(1.3,1.22,1.08),bv=.03,j=.015)
            y.box('tas',.22,.62,.22,r+.03,0,1.17,c=(1.3,1.22,1.08),bv=.03,j=.015);y.box('tas',.26,.66,.16,r+.05,0,-.2,c=(1.25,1.18,1.05),bv=.03,j=.015);y.M=M
    # geçit gövdesi: kemerli
    ya,yb=-1.55,1.35;hb=7.1;ar=lambda x:gh-gw*.95+math.sqrt(max(0,1-(x/gw)**2))*gw*1.12
    n=16 if AY.d else 26;X=[-2.7+5.4*i/n for i in range(n+1)]
    for yy,fl in((ya,False),(yb,True)):
        for i in range(n):
            a,b=X[i],X[i+1];za=ar(a) if abs(a)<gw else -.3;zb=ar(b) if abs(b)<gw else -.3
            if abs((a+b)/2)<gw and (abs(a)>=gw or abs(b)>=gw):za=max(za,ar(gw));zb=max(zb,ar(gw))
            if abs((a+b)/2)>=gw:za=zb=-.3
            m=4 if AY.d else 9
            for q in range(m):
                Q=[(a,za+(hb-za)*q/m),(b,zb+(hb-zb)*q/m),(b,zb+(hb-zb)*(q+1)/m),(a,za+(hb-za)*(q+1)/m)];pt=[];cc=[]
                for x,z in Q:
                    p=V((x,yy,z));w=noise.noise(p*1.1)*.05+noise.noise(p*3)*.04;pt.append((x,yy-(w if not fl else -w),z));k=kir((z+.3)/hb,p);cc.append((1.15*k,1.09*k,.98*k))
                y.yuz('tas',pt,[(x/2.6,z/2.6) for x,z in Q],cc,flip=fl)
    N=20;th=[PI*i/N for i in range(N+1)];K=[(-gw,-.3)]+[(-math.cos(a)*gw,gh-gw*.95+math.sin(a)*gw*1.12) for a in th]+[(gw,-.3)];L=0
    for a,b in zip(K,K[1:]):
        d=math.hypot(b[0]-a[0],b[1]-a[1]);m=max(1,round(d/.5))
        for q in range(m):
            for e in range(6):
                f=lambda t:(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t);p,r=f(q/m),f((q+1)/m);y0,y1=ya+(yb-ya)*e/6,ya+(yb-ya)*(e+1)/6
                y.yuz('tas',[(p[0],y0,p[1]),(p[0],y1,p[1]),(r[0],y1,r[1]),(r[0],y0,r[1])],[(y0/2.6,(L+d*q/m)/2.6),(y1/2.6,(L+d*q/m)/2.6),(y1/2.6,(L+d*(q+1)/m)/2.6),(y0/2.6,(L+d*(q+1)/m)/2.6)],(.8,.76,.68))
        L+=d
    for i in range(17):  # kemer taşları
        a=PI*(i+.5)/17;ex=.12 if i==8 else 0;f=rr(.95,1.35);x=-math.cos(a)*(gw+.24);z=gh-gw*.95+math.sin(a)*(gw*1.12+.24);y.box('tas',.56+ex*1.5,.42+ex,.4+ex*.4,x,ya-.02,z-.2,rot=(0,a-PI if 0 else -(PI-a) ,0),c=tuple(k*f for k in(1.2,1.1,.92)),bv=.04,j=.018)
    for s in(-1,1):
        z=-.2;i=0
        while z<gh-gw*.95-.05:
            h=.42;w=.7 if i%2 else .46;f=rr(.95,1.3);y.box('tas',w,.42,h,s*(gw+w/2-.03),ya-.02,z,c=tuple(k*f for k in(1.2,1.1,.92)),bv=.04,j=.018);z+=h+.01;i+=1
    # üst: konsol, korkuluk
    for i in range(9):y.box('tas',.26,.6,.42,-2.1+i*.525,ya-.12,hb-.42,c=tuple(k*rr(.75,1.1) for k in TS),bv=.06,j=.02)
    for yy in(ya-.2,yb):
        for i in range(9):f=rr(.85,1.15);y.box('tas',.6,.5,.38,-2.2+i*.55,yy,hb,c=tuple(k*f for k in TS),bv=.035,j=.02);y.box('tas',.6,.42,.55,-2.2+i*.55,yy,hb+.37,c=tuple(k*f*.95 for k in TS),bv=.03,j=.02)
        for i in range(4):mazgal(y,-1.72+i*1.15,yy,hb+.9,.72,.42,.78)
    y.box('ahsap',5,2.8,.12,0,-.1,hb-.02,c=(.5,.4,.3))
    # demir parmaklık (yarı inik) ve kapı kanatları
    dz=gh-.75
    for i in range(9):X_=-gw+.2+i*(2*gw-.4)/8;y.box('ahsap',.1,.1,1.7,X_,ya+.55,dz-.1,c=(.3,.25,.21),bv=.012);y.cyl('duz',.05,.004,.22,X_,ya+.55,dz-.1,n=5,rot=(PI,0,0),c=(.07,.067,.07))
    for q in range(3):y.box('ahsap',2*gw-.1,.12,.1,0,ya+.55,dz+.2+q*.42,c=(.3,.25,.21))
    for s in(-1,1):
        M=y.M;y.M=Matrix.Translation((s*(gw-.06),yb-.05,0))@Matrix.Rotation(-s*rr(1.25,1.4)+(PI if s>0 else 0),4,'Z')
        for i in range(6):y.box('ahsap',gw/6-.008,.12,gh-1.0+.95*math.sin((5-i+.5)/6*PI/2) if 1 else 3,(i+.5)*gw/6,0,.05,c=tuple(k*rr(.8,1.15) for k in(.52,.37,.25)),bv=.014,j=.006)
        for z in(.5,1.7,2.7):
            y.box('duz',gw,.16,.13,gw/2,0,z,c=(.05,.048,.05),bv=.01)
            for i in range(8):y.cyl('duz',.035,.015,.2,(i+.5)*gw/8,-.1,z+.065,n=6,rot=(PI/2,0,0),c=(.09,.088,.09),cap=1)
        y.M=M
    # sancaklar
    for cx,yy,w,h,z in((-TX,-TR-.28,1.0,3.0,7.35),(TX,-TR-.28,1.0,3.0,7.35)):
        y.cubuk('ahsap',(cx-w*.65,yy,z),(cx+w*.65,yy,z),.045,c=(.6,.48,.36))
        n,m=(6,24) if AY.d else (12,36)
        def F(i,q):
            u=i/n-.5;t=q/m;yr=0
            if t>.98:yr=.16*(1-abs(abs(u)*4-1))+rr(-.02,.05)
            return (cx+u*w,yy-.05-.10*math.sin(t*5+u*3)*t-.05*math.cos(u*9),z-t*h-yr)
        G=[[F(i,q) for i in range(n+1)] for q in range(m+1)]
        for q in range(m):
            for i in range(n):
                t=q/m;u=i/n;c=(.33,.02,.03)
                if i in(0,n-1) or q in(0,m-1):c=(.55,.34,.08)
                w_=abs((i+.5)/n-.5)*2;d_=w_+abs(((q+.5)/m*3)%1-.5)*2
                if w_<.86 and (.5<d_<.72 or d_<.22):c=(.62,.42,.12)
                k=.75+.25*math.cos(u*9);y.yuz('sancak',[G[q+1][i],G[q+1][i+1],G[q][i+1],G[q][i]],[(0,0)]*4,tuple(e*k for e in c));
    # meşaleler
    for s in(-1,1):
        x=s*(gw+.75);y.box('duz',.06,.3,.06,x,ya-.2,2.5,c=(.05,.05,.05),bv=0);y.cubuk('ahsap',(x,ya-.3,2.25),(x,ya-.42,2.95),.035,c=(.5,.4,.3));y.cyl('duz',.05,.1,.16,x,ya-.42,2.9,n=8,c=(.05,.048,.05))
        y.cyl('alev',.075,.004,.34,x,ya-.43,3.02,n=7,c=(1,.5,.1),wob=.2)
    # sur parçaları
    TX_=0
    K=[]
    for q in range(1500):
        t=R.random()**1.3;z=t*5.2;a=-PI/2+.75+R.gauss(0,.34*(1-t*.55));r=TR*(1+.16*(1-z/H)**2.2)+.05;K.append(((TX+math.cos(a)*r,math.sin(a)*r,z),(math.cos(a),math.sin(a),rr(0,.4))))
    y.yaprak(K,0,c0=(.1,.18,.05),bo=(.08,.16))
    # dipte otlar ve düşmüş taşlar
    for i in range(0 if AY.d else 26):
        s=R.choice((-1,1));a=rr(PI*1.02,PI*1.98);r=TR*1.16+rr(.05,.6);k=rr(.15,.5);f=rr(.7,1.1);x=s*TX+math.cos(a)*r
        if abs(x)<gw+.4:continue
        y.box('tas',k,k*rr(.6,1),k*rr(.5,.8),x,math.sin(a)*r,-.06,rot=(rr(-.2,.2),rr(-.2,.2),rr(0,3)),c=tuple(q*f for q in(1,.97,.85)),bv=.07,j=.04)
    return y
