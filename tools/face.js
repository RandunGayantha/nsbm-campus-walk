// Fits the player's head to the photos in ../me and bakes a head texture from them. Runs only on this computer; nothing is uploaded.
const path=require('path'),R=require('./ras.js'),ME=path.join(__dirname,'../me/');
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),ss=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};
/* n x n linear solve with several right-hand sides */
function solve(A,B){const n=A.length,m=B[0].length,M=A.map((r,i)=>[...r,...B[i]]);for(let i=0;i<n;i++){let p=i;for(let k=i+1;k<n;k++)if(Math.abs(M[k][i])>Math.abs(M[p][i]))p=k;[M[i],M[p]]=[M[p],M[i]];const d=M[i][i]||1e-12;for(let k=i+1;k<n;k++){const f=M[k][i]/d;if(f)for(let c=i;c<n+m;c++)M[k][c]-=f*M[i][c]}}
  const X=Array.from({length:n},()=>new Array(m).fill(0));for(let i=n-1;i>=0;i--)for(let c=0;c<m;c++){let s=M[i][n+c];for(let k=i+1;k<n;k++)s-=M[i][k]*X[k][c];X[i][c]=s/M[i][i]}return X}
/* smooth map through given points (plus a linear part) */
function rbf(P,Q,lam=0){const n=P.length,d=P[0].length,two=d===2,ph=two?r=>r>1e-9?r*r*Math.log(r):0:r=>r,N=n+d+1,A=Array.from({length:N},()=>new Array(N).fill(0)),B=[];const D=(a,b)=>{let s=0;for(let i=0;i<d;i++)s+=(a[i]-b[i])**2;return Math.sqrt(s)};
  for(let i=0;i<n;i++){for(let k=0;k<n;k++)A[i][k]=ph(D(P[i],P[k]));A[i][i]+=lam;A[i][n]=A[n][i]=1;for(let c=0;c<d;c++)A[i][n+1+c]=A[n+1+c][i]=P[i][c];B.push(Q[i].slice())}for(let i=0;i<=d;i++)B.push(new Array(Q[0].length).fill(0));
  const X=solve(A,B),m=Q[0].length;return p=>{const o=X[n].slice();for(let c=0;c<d;c++)for(let k=0;k<m;k++)o[k]+=X[n+1+c][k]*p[c];for(let i=0;i<n;i++){const w=ph(D(p,P[i]));for(let k=0;k<m;k++)o[k]+=X[i][k]*w}return o}}
/* landmarks: [name, plain head x,y in the 500 px per unit drawing, photo 1 player's left side, photo 1 right side, push in z] ; photo 1 crop = 300x400 at 1445,1180 enlarged 4 times */
const TOP=9.6627,PX=(x,y)=>[(x-600)/500,TOP-y/500];
const LM=[['eyeOut',822,607,[858,692],[385,692]],['eyeIn',688,609,[718,697],[530,697]],['lidTop',760,584,[795,662],[458,660]],['lidBot',760,624,[790,707],[460,709]],
 ['wing',692,797,[748,848],[497,848]],['sub',600,840,[622,874]],['tip',600,785,[618,815]],['corner',722,958,[770,980],[490,993]],['lipTop',600,922,[640,924]],['lipMid',600,953,[640,977]],['lipLow',600,1022,[640,1027]],
 ['chin',600,1160,[625,1340],null,.06],['jaw1',700,1140,[785,1290],[440,1300],.05],['jaw2',800,1086,[900,1180],[318,1195],.02],['jaw3',866,1018,[950,1080],[262,1092]],['jaw4',893,940,[972,975],[234,980]],
 ['side',940,640,[968,715],[234,715]],['skull',960,420,[1000,480],[172,480]],['earTop',1003,564,[995,757],[176,755]],['earOut',1026,650,[1021,830],[140,826]],['lobe',965,836,[985,1000],[214,1030]],['top',600,52,[622,92]],['brow',760,530,[800,582],[440,592]],['fore',600,300,[622,355]]];
const MID=622,EY=688,SKEW=0,EYE=TOP-606/500;
const F3={eyeOutL:[632,706],eyeInL:[470,690],lidTopL:[540,655],lidBotL:[540,712],eyeInR:[325,685],eyeOutR:[187,692],wingL:[460,825],wingR:[246,815],sub:[335,862],cornerL:[482,955],cornerR:[235,945],lipTop:[335,900],lipMid:[332,940],lipLow:[340,985],chin:[318,1325],earTopL:[884,778],lobeL:[805,1012],earOutL:[915,840],browL:[565,605]};
const curve=(P,x)=>{if(x<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(x<=P[i][0])return P[i-1][1]+(P[i][1]-P[i-1][1])*(x-P[i-1][0])/(P[i][0]-P[i-1][0]);return P[P.length-1][1]};
/* beard: how far back it goes at each height, and its upper line on the cheek (by depth) */
const BACK=[[7.0,.8],[7.15,.72],[7.3,.62],[7.5,.55],[7.8,.5],[8.1,.54],[8.45,.57]],CHEEK=[[.5,8.6],[.6,8.45],[.68,8.2],[.78,8.05],[.95,7.95],[1.2,7.9]];
const LINE=[[-.6,7.72],[-.2,7.78],[.08,7.98],[.22,8.2],[.42,8.55],[.545,8.5],[.585,7.95],[.64,7.9],[.71,7.98],[.755,8.2],[.82,8.46],[.93,8.68],[1.02,8.95],[1.12,9.18],[1.3,9.24]];
/* >0 inside the hair */
exports.hairCut=p=>{const ear=Math.hypot((p[1]-8.27)/.33,(p[2]-.36)/.17);let c=p[1]-curve(LINE,p[2]);if(Math.abs(p[0])>.6&&ear<1.3)c=Math.min(c,(ear-1.02)*.3);if(p[1]>7.7&&p[1]<8.62)c=Math.min(c,(.825-Math.abs(p[0]))*3);return c};
let S=null;const mix3=(l,g,t,k)=>l*g*(1-k)+t*k;
exports.warp=(V,G,W)=>{ /* V vertices, W bone weights (2 neck, 3 head) */
  const F=G.body.filter(f=>f.every(i=>V[i[0]][1]>7)),T=F.flatMap(f=>{const q=f.map(c=>c[0]);return[[q[0],q[1],q[2]],[q[0],q[2],q[3]]]}),w=1200,h=1300,Z=new Float32Array(w*h).fill(-1e9);R.draw(w,h,Z,V.map(p=>[600+p[0]*500,(TOP-p[1])*500,p[2]]),T,()=>true);
  const zAt=(x,y)=>{for(let r=0;r<40;r++){const v=Z[y*w+x-r];if(v>-1e8)return v}return 0};
  const P=[],Q=[],named={};for(const[n,x,y,L,Rr,dz=0]of LM){const a=PX(x,y),z=zAt(x,y),X=Rr?((L[0]-MID)-(Rr[0]-MID))/2:0,yr=c=>c[1]+SKEW*(c[0]-MID)-EY,Y=Rr?(yr(L)+yr(Rr))/2:yr(L),b=[X/500,EYE-Y/500,z+dz];
    for(const s of Rr?[1,-1]:[1]){P.push([a[0]*s,a[1],z]);Q.push([b[0]*s,b[1],b[2]]);named[n+(Rr?s>0?'L':'R':'')]={q:[b[0]*s,b[1],b[2]],ph:s>0?L:Rr}}}
  /* keep the neck base, widen the back of the head with the sides */
  for(const a of[0,.8,1.6,2.4,3.14,-.8,-1.6,-2.4]){const p=[Math.sin(a)*.62,6.95,.35+Math.cos(a)*.62];P.push(p);Q.push([p[0]*1.12,p[1],p[2]*1.05])}
  for(const[x,y,z,sx]of[[0,8.9,-.55,1],[.45,8.7,-.4,1.07],[-.45,8.7,-.4,1.07],[0,8.1,-.45,1]]){P.push([x,y,z]);Q.push([x*sx,y+(y>8.5?.06:0),z-.03])}
  const f=rbf(P,Q,.0005),eye={};for(const s of['L','R']){const c=['eyeOut','eyeIn','lidTop','lidBot'].map(n=>P[[...Object.keys(named)].indexOf(n+s)]),k=c.reduce((a,p)=>a.map((x,i)=>x+p[i]/4),[0,0,0]);eye[s]=[k,f(k)]}
  const EV=new Map();for(const[g,s]of[['helper-l-eye','L'],['helper-r-eye','R'],['joint-l-eye','L'],['joint-r-eye','R']])for(const q of G[g])for(const c of q)EV.set(c[0],s);
  const ec={};for(const s of['L','R']){const ids=[...EV].filter(e=>e[1]===s&&G['helper-'+s.toLowerCase()+'-eye'].some(q=>q.some(c=>c[0]===e[0]))).map(e=>e[0]);ec[s]=ids.reduce((a,i)=>a.map((x,k)=>x+V[i][k]/ids.length),[0,0,0])}
  const out=V.map((p,i)=>{const b=(W[i][3]||0)+(W[i][2]||0)*ss(6.9,7.6,p[1]);if(EV.has(i)){const s=EV.get(i),d=eye[s],c=ec[s],k=1.12;return p.map((x,q)=>c[q]+(x-c[q])*k+d[1][q]-d[0][q]-(q===2?.012:0))}
    if(p[1]<6.9||Math.abs(p[0])>1.4)return p;const t=Math.max(b,0)*ss(6.9,7.5,p[1]);if(t<=0)return p;const q=f(p);return p.map((x,k)=>x+(q[k]-x)*t)});
  S={named};return out};
exports.named=()=>S.named;
/* where a point of the head lands in the head picture: round the head, more room for the face */
exports.C={y0:6.85,y1:9.75,zc:.45};
const uvOf=p=>{const a=Math.atan2(p[0],p[2]-exports.C.zc)/Math.PI;return[.5+.5*Math.sign(a)*Math.pow(Math.abs(a),.75),(exports.C.y1-p[1])/(exports.C.y1-exports.C.y0)]};exports.uvOf=uvOf;
const lin=v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)},srgb=v=>{v=clamp(v,0,1);return 255*(v<=.0031308?v*12.92:1.055*Math.pow(v,1/2.4)-.055)};
exports.bake=(V,G,N,skin,file)=>{V=V.slice();N=N.slice();const cp=require('child_process'),crop=(f,c,w,h)=>{const b=cp.execFileSync('ffmpeg',['-v','error','-i',path.isAbsolute(f)?f:ME+f,'-vf',`crop=${c},scale=${w}:${h}:flags=lanczos`,'-f','rawvideo','-pix_fmt','rgb24','-frames:v','1','-'],{maxBuffer:1<<28});return{w,h,b}};
  /* the straight-on photo: its place on this computer is in face-photo.txt (not in the repository) */
  const A=crop(require('fs').readFileSync(path.join(__dirname,'face-photo.txt'),'utf8').trim(),'480:640:1210:1030',1200,1600),B=crop('2026_02_12_15_32_IMG_4722-1.jpg','380:480:1670:890',1140,1440);
  const get=(I,x,y)=>{x=clamp(x,0,I.w-1.01);y=clamp(y,0,I.h-1.01);const i=x|0,j=y|0,u=x-i,v=y-j,o=[0,0,0];for(const[a,b,k]of[[0,0,(1-u)*(1-v)],[1,0,u*(1-v)],[0,1,(1-u)*v],[1,1,u*v]])for(let c=0;c<3;c++)o[c]+=lin(I.b[((j+b)*I.w+i+a)*3+c])*k;return o};
  const nm=S.named,ks=Object.keys(nm),m1=rbf(ks.map(k=>nm[k].q.slice(0,2)),ks.map(k=>nm[k].ph.map(x=>x/100)),1e-5);
  /* photo 3: a parallel camera fitted by least squares, then a smooth correction */
  const k3=Object.keys(F3),X=k3.map(k=>[...nm[k].q,1]),AtA=[0,1,2,3].map(i=>[0,1,2,3].map(j=>X.reduce((s,x)=>s+x[i]*x[j],i===j?1e-6:0))),AtB=[0,1,2,3].map(i=>[0,1].map(c=>X.reduce((s,x,n)=>s+x[i]*F3[k3[n]][c]/100,0))),M=solve(AtA,AtB),pr=p=>[0,1].map(c=>p[0]*M[0][c]+p[1]*M[1][c]+p[2]*M[2][c]+M[3][c]);
  const fix=rbf(k3.map(k=>pr(nm[k].q)),k3.map(k=>F3[k].map(x=>x/100)),.02),r1=[M[0][0],M[1][0],M[2][0]],r2=[M[0][1],M[1][1],M[2][1]];let dir=[r2[1]*r1[2]-r2[2]*r1[1],r2[2]*r1[0]-r2[0]*r1[2],r2[0]*r1[1]-r2[1]*r1[0]];{const l=Math.hypot(...dir)*(dir[2]<0?-1:1);dir=dir.map(x=>x/l)}
  console.log('photo 3 view direction',dir.map(x=>x.toFixed(2)).join(),'error px',(k3.reduce((s,k,n)=>{const q=pr(nm[k].q);return s+Math.hypot(q[0]*100-F3[k][0],q[1]*100-F3[k][1])},0)/k3.length).toFixed(1));
  const med=(I,P)=>[0,1,2].map(c=>{const s=[];for(const[x,y]of P)for(let a=-12;a<=12;a+=4)for(let b=-12;b<=12;b+=4)s.push(get(I,x+a,y+b)[c]);s.sort((a,b)=>a-b);return s[s.length>>1]});
  const g1=med(A,[[600,420],[450,430],[750,420],[330,820],[880,820],[620,760]]),g3=med(B,[[420,430],[600,440],[600,820],[690,780],[560,560],[380,740]]),tone=(c,g)=>{let o=c.map((x,k)=>x*skin[k]/g[k]);const l=o[0]*.3+o[1]*.59+o[2]*.11,t=1-ss(.02,.1,l);o=o.map((x,k)=>x+(l*[1.12,.98,.86][k]-x)*t*.85);const hi=ss(.3,.6,l);return o.map(x=>x*(1-.35*hi))};
  const W=1024,H=1024,o=new Float32Array(W*H*3),Z=new Float32Array(W*H).fill(-1e9),wt=new Float32Array(W*H),F=G.body.filter(f=>f.every(i=>V[i[0]][1]>6.75));
  const UV=V.map(p=>uvOf(p)),T=[];for(const f of F){const q=f.map(c=>c[0]),u=q.map(i=>UV[i][0]);if(Math.max(...u)-Math.min(...u)>.5){for(const o of[0,1]){const e=q.map((i,k)=>{const n=V.length;V.push(V[i]);N.push(N[i]);UV.push([u[k]<.5?u[k]+o:u[k]-1+o,UV[i][1]]);return n});T.push([e[0],e[1],e[2]],[e[0],e[2],e[3]])}continue}T.push([q[0],q[1],q[2]],[q[0],q[2],q[3]])}
  const PT=V.map((p,i)=>[UV[i][0]*W,UV[i][1]*H,Math.hypot(p[0],p[2]-exports.C.zc)]);
  const hash=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
  R.draw(W,H,Z,PT,T,(i,t,a,b,c)=>{const p=[0,1,2].map(k=>V[t[0]][k]*a+V[t[1]][k]*b+V[t[2]][k]*c);let n=[0,1,2].map(k=>N[t[0]][k]*a+N[t[1]][k]*b+N[t[2]][k]*c);const l=Math.hypot(...n)||1;n=n.map(x=>x/l);
    const q=m1(p.slice(0,2)),c1=tone(get(A,q[0]*100,q[1]*100),g1),s=p[0]>=0?1:-1,pm=[Math.abs(p[0]),p[1],p[2]],nf=n[0]*s*dir[0]+n[1]*dir[1]+n[2]*dir[2],q3=fix(pr(pm)),c3=tone(get(B,q3[0]*100,q3[1]*100),g3);
    const ax=Math.abs(p[0]),low=ss(7.0,7.14,p[1])*ss(.62,.8,p[2]),lm=nm.lipMid.q[1];let w1=ss(.48,.76,n[2]);w1=Math.max(w1,ss(.66,.52,ax)*ss(.85,1,p[2]),ss(.70,.62,ax)*ss(8.36,8.44,p[1])*ss(8.78,8.68,p[1])*ss(.9,1.0,p[2]));w1*=low*(1-ss(8.35,8.55,p[1])*ss(.96,.84,p[2]))*Math.max(ss(-.75,-.35,n[1]),ss(7.6,7.7,p[1]));let w3=ss(.18,.45,nf)*ss(7.0,7.14,p[1])*ss(-.05,.2,p[2])*(1-.5*ss(.7,.5,p[2])*ss(8.85,8.7,p[1]))*ss(-.5,-.15,n[1]);w3*=1-w1;{const k2=ss(1.12,.97,p[2])*ss(.64,.73,ax)*ss(7.9,7.99,p[1])*ss(8.86,8.74,p[1]);w1*=1-k2;w3*=1-k2}w3*=1-Math.exp(-(((p[1]-7.92)/.07)**2)-(((p[2]-.98)/.14)**2));w1*=1-ss(.55,.67,ax)*ss(8.50,8.66,p[1]);w3*=Math.max(ss(7.98,7.9,p[1]),ss(.62,.55,p[2]))*.55;const rest=Math.max(0,1-w1-w3);
    /* where the photos do not reach: skin with the side beard and the short sides of the hair painted in */
    const px=i%W,py=(i/W)|0,h1=hash(px,(py/5)|0),h2=hash(px>>1,(py/9)|0)*.6+hash(px,py)*.4,bz=curve(BACK,p[1]),ck=curve(CHEEK,p[2]),bd=Math.min(ck-p[1],(p[2]-bz)*1.2),un=ss(-.1,-.45,n[1])*ss(.55,.75,p[2])*ss(6.98,7.08,p[1]);
    let be=Math.max(ss(-.05,.13,bd)*ss(6.98,7.1,p[1]),un);if(Math.abs(p[0])>.79&&p[1]>7.75)be=0;const ha=ss(-.04,.16,exports.hairCut(p)),fade=.80+.20*ss(8.6,9.1,p[1]),dk=clamp(Math.max(be*.97,ha*fade)*1.32-(h1*.6+h2*.4)*.34,0,.975),mott=.93+.14*h2*.5+.05*Math.sin(p[1]*9+p[2]*7);
    const hc=[.0135,.0108,.0092];const ph=[0,1,2].map(k=>c1[k]*w1+c3[k]*w3);{const sm=ss(.016,.004,Math.abs(p[1]-lm-.004))*ss(.27,.2,ax)*ss(.9,1.05,p[2]);for(let k=0;k<3;k++)ph[k]*=1-.72*sm}{const L=ph[0]*.3+ph[1]*.59+ph[2]*.11,W=w1+w3+1e-6,k=ss(.17,.05,L/W)*(p[1]<8?.52:.42);for(let e=0;e<3;e++)ph[e]=(ph[e]*(1-k)*.75+L*(1-k)*[1.1,.98,.9][e]*.25)}for(let k=0;k<3;k++){const bs=skin[k]*mott*(1-dk)+hc[k]*(.7+.7*h1)*dk,lum=ph[0]*.3+ph[1]*.59+ph[2]*.11,full=ss(.10,.30,bd)*ss(7.02,7.12,p[1])*(1-ss(.34,.24,ax)*ss(7.42,7.5,p[1])),sb=Math.max(be*ss(.9,.78,p[2]),full*.2*ss(.03,.09,lum)),pd=Math.max(Math.max(0,ha-.15)*.8,sb*clamp(1.15-(h1*.6+h2*.4)*.5,0,.95));o[i*3+k]=ph[k]*(1-pd)+hc[k]*(w1+w3)*pd+bs*rest}wt[i]=1-rest;return true});
  /* the eyes, straight from the front photo: whites calmed down, dark iris kept, soft shade under the upper lid */
  exports.eyes=(balls,dir)=>['L','R'].map(s=>{const{c,r}=balls[s],n=192,b=Buffer.alloc(n*n*3),nmE=k=>nm['eye'+k+s].q,x0=Math.min(nmE('Out')[0],nmE('In')[0]),x1=Math.max(nmE('Out')[0],nmE('In')[0]),yT=nm['lidTop'+s].q[1],yB=nm['lidBot'+s].q[1],cx=(x0+x1)/2,cy=(yT+yB)/2,hw=(x1-x0)/2,hh=(yT-yB)/2;
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){let x=c[0]+((i+.5)/n*2-1)*r,y=c[1]+(1-(j+.5)/n*2)*r;/* stay inside the opening of the lids */const u=(x-cx)/hw,v=(y-cy)/hh,m=Math.hypot(u,v),k=m>.9?.9/m:1;const q=m1([cx+u*k*hw,cy+v*k*hh]);const t=tone(get(A,q[0]*100,q[1]*100),g1),l=t[0]*.3+t[1]*.59+t[2]*.11,wh=ss(.05,.2,l),sh=1-.45*ss(.1,1,v);for(let e=0;e<3;e++){const w=mix3(l,[1.02,.97,.93][e],t[e],.35);b[(j*n+i)*3+e]=srgb(Math.min(.42,(w*wh+t[e]*.75*(1-wh))*sh))}}
    const f=file.replace('.png','-eye'+s+'.png');R.png(f,n,n,b);return f});
  exports.raw={W,H,o,Z,wt};const out=Buffer.alloc(W*H*3);for(let i=0;i<W*H;i++)for(let k=0;k<3;k++)out[i*3+k]=srgb(Z[i]<-1e8?skin[k]:o[i*3+k]);
  R.png(file,W,H,out);return{W,H,out}};

/* the swept-up hair on top: ribbons of strands growing from the scalp */
exports.quiff=(V,G,N)=>{let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*rnd(),nor=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const mid=[0,8.75,.42],rad=new Map(),key=(a,b)=>Math.round(a*14)+'_'+Math.round(b*14),ang=d=>[Math.atan2(d[0],d[2]),Math.asin(clamp(d[1],-1,1))];
  const F=G.body.map(f=>f.map(c=>c[0])).filter(f=>f.every(i=>V[i][1]>8.3)),near=d=>{let b=-2,r=1;for(const i of ids){const k=dt(DV[i],d);if(k>b){b=k;r=LV[i]}}return r},ids=[...new Set(F.flat())],DV={},LV={};for(const i of ids){const q=V[i].map((x,k)=>x-mid[k]);if(Math.hypot((V[i][1]-8.33)/.4,(V[i][2]-.4)/.3)<1.2&&Math.abs(V[i][0])>.6){ids[ids.indexOf(i)]=ids[0]}LV[i]=Math.hypot(...q);DV[i]=nor(q)}
  /* top zone: above a line that dips a little at the back */
  const zone=p=>Math.min(p[1]-(p[2]>.9?9.15:9.1-.42*ss(.45,-.3,p[2]))+.05*Math.sin(p[2]*17+p[0]*9),exports.hairCut(p)+.02),roots=[];for(const f of F){const q=f.map(i=>V[i]);if(q.every(p=>zone(p)<0))continue;const a=[0,1,2].map(k=>q[2][k]-q[0][k]),b=[0,1,2].map(k=>q[3][k]-q[1][k]),A=Math.hypot(...cr(a,b))/2;const n=A*760;for(let c=0;c<Math.floor(n+rnd());c++){const u=rnd(),v=rnd(),p=[0,1,2].map(k=>(q[0][k]*(1-u)+q[1][k]*u)*(1-v)+(q[3][k]*(1-u)+q[2][k]*u)*v);if(zone(p)>0)roots.push(p)}}
  const P=[],Q=[],NN=[],UV=[],CUT=[];for(const r of roots){const n=nor(r.map((x,k)=>x-mid[k])),front=ss(.55,1.05,r[2]),side=ss(.3,.62,Math.abs(r[0])),back=ss(.3,-.4,r[2]),cl=Math.sin(r[0]*13+r[2]*5)+.6*Math.sin(r[0]*7-r[2]*11+2),len=(.42+.24*front-.22*back-.20*side*(1-.5*front))*rr(.85,1.08)*(1+.12*cl);
    const flow=nor([r[0]*.35+.13+.16*cl,-.05+.12*front-1.5*back-.35*side,-1+.1*side+.55*back]),wave=rr(-.3,.3)+.3*cl,SG=7,wd=rr(.06,.1);let p=r.map((x,k)=>x-n[k]*.02),d=nor([n[0]*(.75-.6*side)+flow[0]*.3,n[1]*.9+.1*front+.12*side-.5*back,n[2]*.6+.42*front-.35*back-.2*(1-front)]),roll=rr(-.55,.55),ln=[];
    for(let i=0;i<=SG;i++){const t=i/SG;ln.push([p.slice(),d.slice()]);const pull=.24+.6*t,dd=nor([d[0]*(1-pull)+(flow[0]+wave*Math.sin(t*5+cl))*pull,d[1]*(1-pull)+(flow[1]-.75*ss(.4,1,t)*(1-.3*front))*pull,d[2]*(1-pull)+flow[2]*pull]);d=dd;p=p.map((x,k)=>x+d[k]*len/SG);const e=p.map((x,k)=>x-mid[k]),l=Math.hypot(...e),m=near(nor(e))+.035+.05*t*rnd();if(l<m)p=e.map((x,k)=>mid[k]+x/l*m)}
    const id=rnd();ln.forEach(([q,d],i)=>{const t=i/SG,o=nor(q.map((x,k)=>x-mid[k])),w0=nor(cr(d,o)),up=nor(cr(w0,d)),w1=w0.map((x,k)=>x*Math.cos(roll)+up[k]*Math.sin(roll)),h=wd*(1-.55*t*t)*(.75+.25*Math.min(1,t*5)),nn=nor(up.map((x,k)=>x*.65+o[k]*.5));
      for(const s of[-1,1]){P.push(q.map((x,k)=>x+w1[k]*h*s*.5));NN.push(nor(nn.map((x,k)=>x+w1[k]*s*.35)));UV.push([s*.5+.5,t]);CUT.push(id)}if(i<SG){const a=P.length-2;Q.push([a,a+1,a+3,a+2])}})}
  return{P,Q,N:NN,UV,CUT}};
