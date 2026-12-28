from lib import *
def ev(sar=1,cic=1):
    y=Y('ev');W,D,h0,h1=6.2,5.0,2.6,2.5;x0,x1,y0,y1=-W/2,W/2,-D/2,D/2 # ön yüz -y
    kir=lambda u,t,p:tuple(q*(.55+.45*min(1,t*2.2+noise.noise(p*1.3)*.35)) for q in(1.18,1.14,1.02)) if t<.55 else (1.18,1.14,1.05)
    on=[(1.0,2.2,0,2.05),(3.7,4.5,1.15,1.95)]
    y.duvar('tas',(x0,y0),(x1,y0),-.3,h0,on,renk=kir,sd=1);y.duvar('tas',(x1,y0),(x1,y1),-.3,h0,[(2.6,3.2,1.3,1.9)],renk=kir,sd=2);y.duvar('tas',(x1,y1),(x0,y1),-.3,h0,renk=kir,sd=3);y.duvar('tas',(x0,y1),(x0,y0),-.3,h0,[(2,2.6,1.3,1.9)],renk=kir,sd=4)
    # köşe taşları
    for cx in(x0,x1):
        for cy in(y0,y1):
            z=-.2;i=0
            while z<h0-.1:
                h=rr(.26,.38);a,b=(.62,.36) if i%2 else(.36,.62);f=rr(.8,1.2);y.box('tas',a,b,h,cx-math.copysign(a/2-.05,cx),cy-math.copysign(b/2-.05,cy),z,c=(1.25*f,1.18*f,1.02*f),bv=.035,j=.018,rot=(0,0,rr(-.02,.02)));z+=h+.012;i+=1
    ah=(.62,.47,.34);ko=(.42,.31,.22)
    # kapı: kalın kalaslar, demir kuşak
    dx=x0+1.6;y.box('ahsap',1.5,.42,.2,dx,y0+.1,2.03,c=ko,j=.012);y.box('tas',1.7,.75,.16,dx,y0-.3,-.12,c=(1.2,1.12,1),bv=.04,j=.02)
    for s in(-1,1):y.box('ahsap',.12,.2,2.05,dx+s*.56,y0+.12,0,c=ko)
    y.box('duz',1.1,.02,2.05,dx,y0+.3,0,c=(.015,.014,.016),bv=0)
    def pencere(cx,cy,z,w,h,rz,acik=1,kafes=1,ck=(.30,.38,.33)):
        M=y.M;y.M=M@Matrix.Translation((cx,cy,z))@Matrix.Rotation(rz,4,'Z')
        y.box('duz',w,.02,h,0,.2,0,c=(.018,.017,.02),bv=0)
        for s in(-1,1):y.box('ahsap',.09,.16,h+.1,s*(w/2+.02),.03,-.05,c=ko)
        y.box('ahsap',w+.34,.2,.1,0,.01,h,c=ko);y.box('ahsap',w+.4,.28,.08,0,-.05,-.08,c=ah)
        if kafes and not AY.d:
            for i in range(1,4):y.box('ahsap',.03,.035,h,-w/2+i*w/4,.12,0,c=ah,bv=0)
            for i in range(1,5):y.box('ahsap',w,.035,.03,0,.105,i*h/5,c=ah,bv=0)
        if acik:
            for s in(-1,1):
                N=y.M;y.M=N@Matrix.Translation((s*(w/2+.06),-.06,0))@Matrix.Rotation(s*(PI-rr(.12,.5)) if 0 else -s*rr(.1,.45),4,'Z')
                for i in range(3):y.box('ahsap',w/6-.006,.035,h,s*(w/12+i*w/6),0,0,c=tuple(q*2*rr(.85,1.1) for q in ck),bv=.006,j=.003)
                for q in(.18,.78):y.box('ahsap',w/2-.03,.03,.07,s*w/4,-.03,h*q,c=tuple(q*1.7 for q in ck),bv=.006)
                y.M=N
        y.M=M
    pencere(x0+4.1,y0,1.15,.8,.8,0,acik=0);pencere(x1,y0+2.9,1.3,.6,.6,PI/2,acik=0);pencere(x0,y1-2.3,1.3,.6,.6,-PI/2,acik=0)
    # üst kat: öne taşan cumba, eli böğründeler
    o=.75;Y0=y0-o;z=h0
    for i in range(9):X=x0+.05+i*(W-.1)/8;y.box('ahsap',.16,D+o+.5,.2,X,(Y0+y1)/2-.12,z,c=ko,j=.012)
    y.box('ahsap',W+.3,.2,.2,0,Y0+.05,z+.2,c=ko,j=.012);y.box('ahsap',W+.2,.2,.2,0,y1-.05,z+.2,c=ko,j=.012)
    for s in(x0,x1):y.box('ahsap',.2,D+o,.2,s,(Y0+y1)/2,z+.2,c=ko,j=.012)
    for i in(0,2,5,8):
        X=x0+.05+i*(W-.1)/8;P=[(X,y0-.02+ -t*(o-.1),h0-.95+.95*t**1.7) for t in(0,.25,.5,.75,1)]
        for a,b in zip(P,P[1:]):y.kiris(a,b,.13,.15,c=ko)
    z+=.4;zt=z+h1
    ks=lambda u,t,p:(lambda f:(1.62*f,1.5*f,1.36*f))(.72+.28*min(1,min(t*3,(1-t)*4+.35)+noise.noise(p*1.1)*.4))
    pn=[(.75,1.55,.75,1.95),(2.7,3.5,.75,1.95),(4.65,5.45,.75,1.95)];sp=[(a,b,z+c,z+d) for a,b,c,d in pn]
    y.duvar('siva',(x0,Y0),(x1,Y0),z,zt,sp,kal=.25,wob=.03,renk=ks,sd=1.2);y.duvar('siva',(x1,Y0),(x1,y1),z,zt,[(1.2,2,z+.75,z+1.95),(3.7,4.5,z+.75,z+1.95)],kal=.25,wob=.03,renk=ks,sd=5);y.duvar('siva',(x1,y1),(x0,y1),z,zt,wob=.03,renk=ks,sd=9);y.duvar('siva',(x0,y1),(x0,Y0),z,zt,[(1.2,2,z+.75,z+1.95),(3.7,4.5,z+.75,z+1.95)],kal=.25,wob=.03,renk=ks,sd=12)
    dk=lambda X,Yy,q0=z,q1=zt:y.box('ahsap',.17,.17,q1-q0,X,Yy,q0,c=ah,j=.012)
    for X in(x0,x1):
        for Yy in(Y0,y1):dk(X,Yy)
    e=.0
    for X in(x0+2.12,x0+4.08):dk(X,Y0+e)
    for S in(x0,x1):dk(S,Y0+2.85)
    for q in(z+.55,z+2.15):
        y.box('ahsap',W,.13,.13,0,Y0,q,c=ah,j=.01)
        for S in(x0,x1):y.box('ahsap',.13,D+o,.13,S,(Y0+y1)/2,q,c=ah,j=.01)
    y.box('ahsap',W+.3,.22,.18,0,Y0,zt-.1,c=ah);y.box('ahsap',W+.3,.22,.18,0,y1,zt-.1,c=ah)
    for S in(x0,x1):y.box('ahsap',.22,D+o+.2,.18,S,(Y0+y1)/2,zt-.1,c=ah)
    for a,b in((x0+.1,x0+.68),(x1-.1,x1-.68)):y.kiris((a,Y0-.0,z+.1),(b,Y0-.0,z+.55),.1,.1,c=ah)
    for u0,u1,_,_ in pn:pencere(x0+(u0+u1)/2,Y0,z+.75,.8,1.2,0,acik=1)
    for S,r in((x1,PI/2),(x0,-PI/2)):
        for q in(1.6,4.1):pencere(S,Y0+q if S>0 else y1-q,z+.75,.8,1.2,r,acik=0)
    # kırma çatı
    sa=.85;X0,X1,A0,A1=x0-sa,x1+sa,Y0-sa,y1+sa;zc=zt+.02;eg=.62;dw=(A1-A0)/2;my=(A0+A1)/2;ry=dw*eg;Lc=dw*math.hypot(1,eg)
    for i in range(0 if AY.d else 13):
        X=X0+.15+i*(X1-X0-.3)/12
        for A,s in((A0,1),(A1,-1)):l=min(1.2,X-X0,X1-X);y.kiris((X,A+s*.02,zc-.08),(X,A+s*l,zc-.08+(l-.02)*eg),.09,.12,c=ko)
    for i in range(0 if AY.d else 11):
        Yy=A0+.3+i*(A1-A0-.6)/10
        for S,s in((X0,1),(X1,-1)):l=min(1.2,Yy-A0,A1-Yy);y.kiris((S+s*.02,Yy,zc-.08),(S+s*l,Yy,zc-.08+(l-.02)*eg),.09,.12,c=ko)
    r0,r1=V((X0+dw,my,zc+ry)),V((X1-dw,my,zc+ry))
    def alt(p):y.yuz('ahsap',p,[(q[0]/1.5,q[1]/1.5) for q in p],(.34,.25,.18),flip=True);y.yuz('ahsap',[(a,b,c+.05) for a,b,c in p],[(q[0]/1.5,q[1]/1.5) for q in p],(.2,.12,.08))
    alt([(X0,A0,zc),(X1,A0,zc),tuple(r1),tuple(r0)]);alt([(X1,A1,zc),(X0,A1,zc),tuple(r0),tuple(r1)]);alt([(X1,A0,zc),(X1,A1,zc),tuple(r1)]);alt([(X0,A1,zc),(X0,A0,zc),tuple(r0)])
    Wd=X1-X0;f=lambda W_:(lambda u:(max(0,(dw-min(u,W_-u))/dw)*Lc,Lc+.08));zz=zc+ry+.05
    y.kiremit((X0,my,zz),(1,0,0),(0,-1,-eg),Wd,f(Wd));y.kiremit((X0,my,zz),(1,0,0),(0,1,-eg),Wd,f(Wd))
    y.kiremit((X0+dw,A0,zz),(0,1,0),(-1,0,-eg),A1-A0,f(A1-A0));y.kiremit((X1-dw,A0,zz),(0,1,0),(1,0,-eg),A1-A0,f(A1-A0))
    def mahya(a,b):
        a,b=V(a),V(b);n=round((b-a).length/.34)
        for i in range(n):
            p,q=a.lerp(b,i/n),a.lerp(b,(i+1.15)/n);w=rr(.7,1.15);y.cubuk('duz',p+V((0,0,.05)),q+V((0,0,.07)),.13,n=9,c=(.6*w,.27*w,.15*w),r1=.15)
    mahya(r0+V((0,0,.05)),r1+V((0,0,.05)))
    for r,X in((r0,X0),(r1,X1)):
        for A in(A0,A1):mahya((X,A,zc+.05),r+V((0,0,.05)))
    for A in(A0,A1):y.box('ahsap',X1-X0,.05,.16,(X0+X1)/2,A,zc-.1,c=ah)
    for X in(X0,X1):y.box('ahsap',.05,A1-A0,.16,X,my,zc-.1,c=ah)
    # baca
    bx,by=x1-1.4,my+1.1
    z=zc+.9
    for i in range(7):
        for a,b,s,t in((.8,.28,0,-.26),(.8,.28,0,.26),(.28,.5,-.26,0),(.28,.5,.26,0)):f_=rr(.8,1.2);y.box('tas',a,b,.27,bx+s,by+t,z,c=(1.15*f_,1.08*f_,.98*f_),bv=.03,j=.015)
        z+=.275
    for s in(-1,1):
        for t in(-1,1):y.box('tas',.2,.2,.3,bx+s*.28,by+t*.28,z,c=(1,.95,.88),j=.01)
    y.box('duz',.5,.5,.2,bx,by,z-.02,c=(.02,.02,.02),bv=0);y.kiremit((bx-.55,by,z+.62),(1,0,0),(0,-1,-.5),1.1,lambda u:(0,.62));y.kiremit((bx-.55,by,z+.62),(1,0,0),(0,1,-.5),1.1,lambda u:(0,.62))
    # hayat belirtileri: pencere saksıları, sarkan kilim, kuru biber dizileri, asma
    for u0,u1,_,_ in((pn[0],pn[2]) if cic and not AY.d else ()):
        cx=x0+(u0+u1)/2;zs=h0+.4+.75
        for i in(-1,0,1):
            f=rr(.8,1.1);y.cyl('duz',.075,.1,.15,cx+i*.24,Y0-.13,zs,n=10,c=(.55*f,.25*f,.14*f))
            y.yaprak([((cx+i*.24+rr(-.1,.1),Y0-.13+rr(-.08,.08),zs+.15+rr(0,.16)),(rr(-1,1),-1,rr(0,1))) for _ in range(16)],0,bo=(.05,.09))
            y.yaprak([((cx+i*.24+rr(-.1,.1),Y0-.16+rr(-.08,.05),zs+.24+rr(0,.12)),(rr(-.6,.6),-1,.6)) for _ in range(7)],0,c0=(.75,.07,.08) if i else(.85,.45,.08),bo=(.05,.075))
    for i,X in enumerate((x0+2.45,x0+2.72,x0+2.98) if cic and not AY.d else ()):
        L=rr(.7,1.0);zt2=h0-.02
        for q in range(int(L*26)):
            a=rr(0,6.28);w=rr(.7,1.3);zz=zt2-.1-q/26;y.cubuk('duz',(X+math.cos(a)*.015,y0-.42+math.sin(a)*.015,zz),(X+math.cos(a)*.09,y0-.42+math.sin(a)*.09,zz-.1),.018,n=4,c=(.5*w,.035*w,.02) if i!=1 else(.62*w,.3*w,.05),r1=.004)
    if not sar:return y
    K=[]
    for q in range(2300):
        t=R.random();zz=t*5.6;g=.25+.9*math.sin(min(1,t*1.15)*PI)**.7
        if R.random()<.5:
            X=x1-abs(R.gauss(0,g*.75));Yy=y0 if zz<h0+.1 else Y0
            if zz<h0+.4 and X<x1-1.35:continue
            K.append(((X,Yy-.03,zz),(rr(-.3,.3),-1,rr(-.1,.5))))
        else:
            Yy=y0+abs(R.gauss(0,g*.8))-(0 if zz<h0+.1 else o);K.append(((x1+.03,Yy,zz),(1,rr(-.3,.3),rr(-.1,.5))))
    y.yaprak(K,0,c0=(.1,.19,.05),bo=(.06,.13))
    for i in range(3):
        p=V((x1+.05,y0-.05,-.1))
        while p.z<5:
            q=p+V((rr(-.12,.1),rr(-.05,.09) if p.z<2.4 or p.z>3.2 else -.35,.4));q.x=max(x1-.5,min(x1+.08,q.x));y.cubuk('ahsap',p,q,.03,n=5,c=(.5,.4,.3));p=q
    return y
