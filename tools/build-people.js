// Builds the game's people from the MakeHuman base mesh (CC0): shape, relaxed pose, skeleton weights, clothes, hair.
const fs=require('fs'),path=require('path'),FC=require('./face.js'),CL=require('./mhclo.js');const root=process.argv[2],out=process.argv[3];
const V0=[],VT=[],G={};{let g='';for(const l of fs.readFileSync(root+'/mh/base.obj','utf8').split('\n')){const p=l.trim().split(/\s+/);
  if(p[0]==='v')V0.push(p.slice(1,4).map(Number));else if(p[0]==='vt')VT.push(p.slice(1,3).map(Number));else if(p[0]==='g'){g=p[1];G[g]=G[g]||[]}else if(p[0]==='f')G[g].push(p.slice(1).map(x=>x.split('/').map(n=>+n-1)))}}
const add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],sub=(a,b)=>add(a,b,-1),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],len=a=>Math.sqrt(dot(a,a)),mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],nor=a=>mul(a,1/(len(a)||1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),ss=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t,mixv=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t));
const targets={},target=n=>{if(n in targets)return targets[n];const f=root+'/mh2/t/'+n+'.target';if(!fs.existsSync(f))return targets[n]=null;const t=[];for(const l of fs.readFileSync(f,'utf8').split('\n')){if(!l||l[0]==='#')continue;const p=l.trim().split(/\s+/).map(Number);if(p.length===4)t.push(p)}return targets[n]=t};
const missing=new Set();
const curve=(P,x)=>{if(x<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(x<=P[i][0]){const t=(x-P[i-1][0])/(P[i][0]-P[i-1][0]);return mix(P[i-1][1],P[i][1],t*t*(3-2*t))}return P[P.length-1][1]};
const normals=(V,F)=>{const N=V.map(()=>[0,0,0]);for(const f of F){const q=f.map(c=>Array.isArray(c)?c[0]:c),n=cross(sub(V[q[2]],V[q[0]]),sub(V[q[3]],V[q[1]]));for(const i of q)N[i]=add(N[i],n)}return N.map(nor)};
/* split every quad in four and relax the result: turns the coarse clothing shapes into smooth cloth */
function subdivide(V,F,relax=2){const P=V.map(v=>v.slice()),E=new Map(),Q=[];const mid=(a,b)=>{const k=a<b?a+'_'+b:b+'_'+a;if(!E.has(k)){E.set(k,P.length);P.push(mul(add(V[a],V[b]),.5))}return E.get(k)};
  for(const f of F){const c=P.length;P.push(mul(f.reduce((s,i)=>add(s,V[i]),[0,0,0]),.25));const m=f.map((a,i)=>mid(a,f[(i+1)%4]));f.forEach((a,i)=>Q.push([a,m[i],c,m[(i+3)%4]]))}return smooth(P,Q,relax)}
function smooth(P,Q,n,lock){const nb=P.map(()=>new Set()),cnt=new Map();for(const f of Q)f.forEach((a,i)=>{const b=f[(i+1)%4];nb[a].add(b);nb[b].add(a);const k=a<b?a+'_'+b:b+'_'+a;cnt.set(k,(cnt.get(k)||0)+1)});
  const edge=new Set();for(const[k,c]of cnt)if(c===1)k.split('_').forEach(i=>edge.add(+i));for(let r=0;r<n;r++){const O=P.map(v=>v.slice());P.forEach((v,i)=>{if(edge.has(i)||!nb[i].size)return;let s=[0,0,0];nb[i].forEach(j=>s=add(s,O[j]));P[i]=mixv(O[i],mul(s,1/nb[i].size),.5)})}return{V:P,F:Q}}
const compact=(V,F)=>{const M=new Map(),P=[],src=[];const Q=F.map(f=>f.map(c=>{const i=Array.isArray(c)?c[0]:c;if(!M.has(i)){M.set(i,P.length);P.push(V[i].slice());src.push(i)}return M.get(i)}));return{V:P,F:Q,src}};
const BONES=['hips','spine','neck','head','armR','foreR','handR','armL','foreL','handL','thighR','shinR','footR','thighL','shinL','footL'],PAR=[-1,0,1,2,1,4,5,1,7,8,0,10,11,0,13,14];

const MW=V0.map(()=>new Array(16).fill(0));{const w=JSON.parse(fs.readFileSync(root+'/mh2/default_weights.mhw','utf8')).weights;
  const bone=n=>{const L=n.endsWith('.L'),b=n.replace(/\.[LR]$/,'');if(/^(root|spine05|pelvis)/.test(b))return 0;if(/^(spine|breast|clavicle|shoulder)/.test(b))return 1;if(/^neck/.test(b))return 2;if(/^upperarm/.test(b))return L?7:4;if(/^lowerarm/.test(b))return L?8:5;if(/^(wrist|finger|metacarpal)/.test(b))return L?9:6;if(/^upperleg/.test(b))return L?13:10;if(/^lowerleg/.test(b))return L?14:11;if(/^(foot|toe)/.test(b))return L?15:12;return 3};
  for(const n in w){const b=bone(n);for(const[i,x]of w[n])MW[i][b]+=x}for(const a of MW){const t=a.reduce((x,y)=>x+y,0);if(t)a.forEach((x,i)=>a[i]=x/t);else a[0]=1}}
const SKJ=JSON.parse(fs.readFileSync(root+'/mh2/default.mhskel','utf8')).joints,RW=JSON.parse(fs.readFileSync(root+'/mh2/default_weights.mhw','utf8')).weights;
const spin=(p,c,u,a)=>{const v=sub(p,c),k=Math.cos(a),q=Math.sin(a);return add(c,add(add(mul(v,k),cross(u,v),q),u,dot(u,v)*(1-k)))};
const NB=Math.max(...G.body.flat().map(c=>c[0]))+1;const armOf=w=>w[4]+w[5]+w[6]+w[7]+w[8]+w[9];

function make(cfg){
  let V=V0.map(v=>v.slice());for(const n in cfg.shape){const t=target(n);if(!t){missing.add(n);continue}for(const[i,x,y,z]of t)V[i]=add(V[i],[x,y,z],cfg.shape[n])}
  if(cfg.stout){const k=cfg.stout,c=n=>{const s=new Set(G['joint-'+n].flat().map(q=>q[0]));let a=[0,0,0];s.forEach(i=>a=add(a,V[i]));return mul(a,1/s.size)},hp=c('pelvis'),nk=c('neck'),LB=[[4,'r-shoulder','r-elbow'],[5,'r-elbow','r-hand'],[7,'l-shoulder','l-elbow'],[8,'l-elbow','l-hand'],[10,'r-upper-leg','r-knee'],[11,'r-knee','r-ankle'],[13,'l-upper-leg','l-knee'],[14,'l-knee','l-ankle']].map(([b,a,e])=>[b,c(a),c(e)]);
    /* thicker arms and legs, wider chest, a little more at the waist */
    V=V.map((p,i)=>{let q=p;for(const[b,a,e]of LB){const w=MW[i][b];if(w<=0)continue;const d=nor(sub(e,a)),o=sub(p,a),t=dot(o,d),ax=add(a,d,t),f=b>=10?.05:.11*(1-.6*(b===5||b===8?ss(.4,1,t/len(sub(e,a))):0));q=add(q,sub(p,ax),f*w*k)}
      const v=ss(nk[1]+.1,nk[1]-1.3,p[1]),s=Math.sign(p[0]),tx=clamp(Math.abs(p[0])/1.9,0,1),by=Math.exp(-(((p[1]-hp[1]-1.5)/1.5)**2))*ss(1.7,.4,Math.abs(p[0]))*(1-armOf(MW[i]));return[q[0]+s*tx*.15*v*k+s*by*.1*Math.min(1,Math.abs(p[0]))*k,q[1],q[2]+by*(p[2]>.2?.24:-.06)*k]})}
  if(cfg.face)V=FC.warp(V,G,MW);
  const at=n=>mul(SKJ[n].reduce((a,i)=>add(a,V[i]),[0,0,0]),1/SKJ[n].length);
  /* relaxed hands: curl each finger joint a little towards the palm */
  for(const[s,S]of[[1,'L'],[-1,'R']]){const kn=nor(sub(at(`finger2-1.${S}____head`),at(`finger5-1.${S}____head`)));
    for(let f=2;f<=5;f++){const cum=new Map();for(let k=3;k>=1;k--){for(const[i,x]of RW[`finger${f}-${k}.${S}`])cum.set(i,(cum.get(i)||0)+x);const c=at(`finger${f}-${k}.${S}____head`),d=nor(sub(at(`finger${f}-${k}.${S}____tail`),c)),t=(cfg.curl??1.25)*[0,.26,.42,.3][k]*(1+(f-2)*.14);
      const sg=dot(cross(kn,d),[-s,-1,0])>0?1:-1;for(const[i,x]of cum)V[i]=spin(V[i],c,kn,sg*t*Math.min(x,1))}}}
  /* a small friendly lift at the corners of the mouth */
  const cor=mul(add(at('oris03.L____tail'),at('oris07.L____tail')),.5);if(cfg.smile)V=V.map(p=>{const q=[Math.abs(p[0]),p[1],p[2]],d=len(sub(q,cor)),w=1-ss(.02,.34,d);return w&&p[2]>.9?[p[0]*(1+.1*w*cfg.smile),p[1]+.07*w*cfg.smile,p[2]-.03*w*cfg.smile]:p});
  const J=n=>{const s=new Set();for(const f of G['joint-'+n])for(const c of f)s.add(c[0]);let a=[0,0,0];s.forEach(i=>a=add(a,V[i]));return mul(a,1/s.size)};
  const j={};for(const[k,n]of Object.entries({hips:'pelvis',spine:'spine-3',neck:'neck',head:'head',sR:'r-shoulder',eR:'r-elbow',hR:'r-hand',sL:'l-shoulder',eL:'l-elbow',hL:'l-hand',tR:'r-upper-leg',kR:'r-knee',aR:'r-ankle',tL:'l-upper-leg',kL:'l-knee',aL:'l-ankle',eyeL:'l-eye',eyeR:'r-eye',mouth:'mouth',ground:'ground'}))j[k]=J(n);
  if(cfg.head){const c=j.neck;const f=p=>{const w=ss(c[1]+.1,c[1]+.9,p[1])*(Math.abs(p[0])<1.6?1:0);return w?add(p,sub(p,c),(cfg.head-1)*w):p};V=V.map(f);for(const k of['head','eyeL','eyeR','mouth'])j[k]=f(j[k])}
  /* bring the arms down from the modelling pose to hang naturally */
  const rot=[];for(const[s,S,E]of[[-1,j.sR,j.eR],[1,j.sL,j.eL]]){const d=sub(E,S),a=Math.atan2(d[0]*s,-d[1]),t=(cfg.armOut||8)*Math.PI/180;rot.push([S,-(a-t)*s])}
  const turn=(p,[c,a],k)=>{const x=p[0]-c[0],y=p[1]-c[1],q=a*k;return[c[0]+x*Math.cos(q)-y*Math.sin(q),c[1]+x*Math.sin(q)+y*Math.cos(q),p[2]]};
  const pose=(p,w)=>{const a=w[4]+w[5]+w[6],b=w[7]+w[8]+w[9];return a>0?turn(p,rot[0],a):b>0?turn(p,rot[1],b):p};
  const LG=[['tR','kR','aR',-1,10],['tL','kL','aL',1,13]].map(([t,,a,s,b])=>{const d=sub(j[a],j[t]),x=Math.atan2(d[0]*s,-d[1]);return{c:j[t],a:-(x-.012)*s,b,an:j[a]}});
  const legs=(p,w)=>{for(const g of LG){const l=w[g.b]+w[g.b+1]+w[g.b+2];if(l<=0)continue;if(w[g.b+2])p=turn(p,[g.an,-g.a],w[g.b+2]);p=turn(p,[g.c,g.a],l)}return p};
  const JR=Object.fromEntries(Object.entries(j).map(([k,p])=>[k,p.slice()]));const WT=MW,R=V;V=V.map((p,i)=>legs(pose(p,WT[i]),WT[i]));for(const[i,g]of LG.entries())for(const k of i?['kL','aL']:['kR','aR'])j[k]=turn(j[k],[g.c,g.a],1);for(const k of['eR','hR'])j[k]=turn(j[k],rot[0],1);for(const k of['eL','hL'])j[k]=turn(j[k],rot[1],1);
  const WE=[],gone=new Set();if(cfg.wear){const w=cfg.wear,DP=root+'/mhpack/',jn=j.neck[1];for(const[kind,nm]of[['suit',w.suit],['shoe',w.shoe],['hairc',w.hair],['brow',w.brow],['lashc',w.lash]]){if(!nm)continue;const o=CL.load(DP+nm),f=CL.fit(o,R,MW);if(kind!=='suit'&&kind!=='shoe')f.W=f.W.map((q,i)=>{const z=new Array(16).fill(0),t=kind==='hairc'?ss(jn+.3,jn-1.1,f.P[i][1]):0;z[3]=1-t;z[1]=t;return z});
    if(kind==='brow')f.P=f.P.map(p=>[p[0],p[1]+.036*ss(.42,.08,Math.abs(p[0]))-.012*ss(.3,.6,Math.abs(p[0])),p[2]]);
    if(kind==='suit'&&w.drop){const pc=CL.pieces(o),lo={};pc.forEach((r,i)=>lo[r]=lo[r]===undefined?f.P[i][1]:Math.max(lo[r],f.P[i][1]));f.P=f.P.map((p,i)=>{if(armOf(f.W[i])>.3||lo[pc[i]]<j.hips[1]+2.5)return p;const t=ss(j.hips[1]+1.5,j.hips[1]-.1,p[1]),r=Math.hypot(p[0],p[2]-.2)||1;return[p[0]*(1+.07*t/r*1.7),p[1]-w.drop*t,p[2]+(p[2]-.2)/r*.09*t]})}
    const P=f.P.map((p,i)=>legs(pose(p,f.W[i]),f.W[i]));o.del.forEach(i=>gone.add(i));WE.push({kind,nm,o,R:f.P,P,W:f.W,N:normals(P,o.F)})}}
  const sole=WE.find(w=>w.kind==='shoe'),floor=sole?Math.min(...sole.P.map(p=>p[1])):Math.min(...G.body.flat().map(c=>V[c[0]][1]))-(cfg.pants?.16:0),top=Math.max(...G.body.flat().map(c=>V[c[0]][1])),k=cfg.height/(top-floor),M=p=>[p[0]*k,(p[1]-floor)*k,p[2]*k];
  const parts=[],N=normals(V,G.body);
  const put=(name,P,F,o)=>{ /* P posed points, F quads of [vertex,uvIndex] or indices */
    const map=new Map(),pos=[],nrm=[],uv=[],sk=[],sw=[],cut=[],idx=[];
    for(const f of F){const q=f.map(c=>{const i=Array.isArray(c)?c[0]:c,t=Array.isArray(c)&&!o.uv?c[1]:-1,key=i+'/'+t;if(!map.has(key)){map.set(key,pos.length/3);pos.push(...M(P[i]));nrm.push(...o.N[i]);uv.push(...(o.uv?o.uv[i]:(o.vt||VT)[t]));cut.push(o.cut?o.cut[i]:1);
        const w=o.W[i].map((x,b)=>[x,b]).sort((a,b)=>b[0]-a[0]).slice(0,4),z=w.reduce((s,x)=>s+x[0],0)||1;let left=255;w.forEach((x,n)=>{const v=n===3?left:Math.min(left,Math.round(x[0]/z*255));left-=v;sk.push(x[1]);sw.push(v)})}return map.get(key)});
      idx.push(q[0],q[1],q[2],q[0],q[2],q[3])}
    parts.push({name,mat:o.mat,n:pos.length/3,pos,nrm,uv,sk,sw,cut,idx,color:o.color,tex:o.tex})};

  /* ---- clothes ---- */
  const T=G['helper-tights'].map(f=>f.map(c=>c[0])),armA=(p)=>{const s=p[0]<0?-1:1,S=s<0?j.sR:j.sL;return S};
  const sho=(p)=>{const s=p[0]<0?0:1,S=s?j.sL:j.sR,E0=s?R_e.L:R_e.R,d=nor(sub(E0,S));return dot(sub(p,S),d)};
  const R_e={L:turn(j.eL,[rot[1][0],-rot[1][1]],1),R:turn(j.eR,[rot[0][0],-rot[0][1]],1)};
  let cover=null;
  for(const w of WE){const{o}=w,s={N:w.N,W:w.W,vt:o.vt,color:0xffffff};if(w.kind!=='suit'){put(w.kind,w.P,o.F,{...s,cut:w.kind==='shoe'&&!/elegant/.test(cfg.wear.suit)?w.R.map(p=>JR.aL[1]+.12-p[1]):null,mat:w.kind==='shoe'?'shoe':'strand',tex:w.nm});continue}
    /* shirt and trousers apart; the player's sleeves are rolled up to the elbow */
    const top=CL.isTop(o,w.R,j.hips[1]+.7),sl=cfg.wear.sleeve,cut=w.R.map((p,i)=>sl&&armOf(w.W[i])>.3?sl-sho(p):1),tx=cfg.wear.tex||w.nm,A=o.F.filter((_,i)=>top[i]),B=o.F.filter((_,i)=>!top[i]);
    put('shirt',w.P,A,{...s,cut,mat:'wear',tex:tx,color:cfg.wear.top??-1});put('low',w.P,B,{...s,mat:'wear',tex:w.nm,color:cfg.wear.low??-1});
    if(sl)for(const[a,b,h]of[[.5,-.06,.07],[.42,.06,.115]]){const c2=w.R.map((p,i)=>armOf(w.W[i])>.3?Math.min(sl-b*.5-sho(p),sho(p)-(sl-a)):-1),P2=w.P.map((p,i)=>add(p,w.N[i],h+.018*Math.sin(p[2]*9+p[1]*5)));put('cuff',P2,A.filter(f=>f.some(q=>c2[q[0]]>-.05)&&f.every(q=>armOf(w.W[q[0]])>.3)),{...s,cut:c2,mat:'wear',tex:tx,color:cfg.wear.top??-1})}}
  /* ---- skirt or sarong first, so the shirt can hang outside it ---- */
  const c=cfg.skirt||{end:'ankle'},s0=compact(R,G['helper-skirt'].map(f=>f.map(q=>q[0]))),q=subdivide(s0.V,s0.F,3),yt=Math.max(...q.V.map(p=>p[1])),yb=Math.min(...q.V.map(p=>p[1])),end=c.end==='ankle'?yb+.3:j.kL[1]+c.end;
  const cen=y=>[0,y,mix(.35,j.kL[2]*.6+.1,ss(yt,j.kL[1],y))],wide=c.wide??.8;
  const SP=q.V.map(p=>{const o=cen(p[1]),t=ss(yt,yb,p[1]),a=Math.atan2(p[0],p[2]-o[2]),r=(1+(c.fold||.05)*(.35+t)*Math.cos(a*(c.folds||9)+Math.sin(a*2)*1.5)*ss(yt,yt-2,p[1]));return[p[0]*mix(1.02,wide,t)*r,p[1],o[2]+(p[2]-o[2])*mix(1.04,1.02,t)*r]});
  const RP=new Map(),rk=(a,y)=>((Math.round((a/6.2832+1)*24)%24))+'_'+Math.round((yt-y)/.4);for(const p of SP){const o=cen(p[1]),a=Math.atan2(p[0],p[2]-o[2]),d=Math.hypot(p[0],p[2]-o[2]);for(const da of[-.2,0,.2])for(const dy of[-.35,0,.35]){const k=rk(a+da,p[1]+dy);RP.set(k,Math.max(RP.get(k)||0,d))}}
  const outside=(p,m)=>{if(cfg.pants||p[1]>yt+.4)return p;const o=cen(p[1]),a=Math.atan2(p[0],p[2]-o[2]),d=Math.hypot(p[0],p[2]-o[2]),t=(RP.get(rk(a,p[1]))||0)+m;return d<t?[p[0]*t/d,p[1],o[2]+(p[2]-o[2])*t/d]:p};
  if(cfg.shirt){const c=cfg.shirt,hem=j.hips[1]+(c.hem??-.4),q=compact(R,T.filter(f=>f.every(i=>R[i][1]>hem-1.2&&(armOf(MW[i])<.3||sho(R[i])<c.sleeve+1.3)))),n0=normals(q.V,q.F);
    const w=q.src.map(i=>{const a=MW[i].slice();a[0]+=a[10]+a[11]+a[12]+a[13]+a[14]+a[15];for(let k=10;k<16;k++)a[k]=0;if(cfg.pants){const h=ss(j.hips[1]+.2,hem-.3,R[i][1])*.42,L=ss(-.7,.7,R[i][0]);a[0]-=a[0]*h;a[10]=h*(1-L);a[13]=h*L}return a});
    const neckAt=p=>{const z=p[2]-j.neck[2]-.2,y=p[1]-(j.neck[1]+(c.neckUp??.12));const o=Math.hypot(p[0]*(c.nx||1),y>0?0:y*(z>0?.92:1.25),z*.9)-(c.neck||(c.collar?.64:.74));return c.open&&p[2]>j.neck[2]?Math.min(o,(Math.abs(p[0])-(p[1]-(j.neck[1]-c.open))*.36)*.94):o};
    const cut=q.V.map((p,i)=>{const ar=armOf(w[i]);return Math.min(ar>.3?c.sleeve-sho(p):9,ar>.3?9:p[1]-hem,p[1]>j.neck[1]-2?neckAt(p):9)});
    let P=q.V.map((p,i)=>{const ar=armOf(w[i]),b=ss(j.spine[1]+1,hem,p[1]);return add(p,n0[i],(c.loose??.12)+(1-ar)*b*(c.hang??.16)+ar*ss(0,c.sleeve,sho(p))*(c.flare??.2))});P=smooth(P,q.F,2).V;
    P=P.map((p,i)=>pose(p,w[i]));P=P.map((p,i)=>armOf(w[i])>.3?p:outside(p,.09));P=smooth(P,q.F,1).V;const nn=normals(P,q.F),uv=P.map((p,i)=>[(p[0]/9+.25+(nn[i][2]<0?.5:0)),(p[1]-hem)/8]);
    put('shirt',P,q.F,{N:nn,W:w,uv,cut,mat:'cloth',color:c.color,tex:c.tex});
    if(c.cuff){const P2=P.map((p,i)=>add(p,nn[i],.055+.03*Math.sin(sho(q.V[i])*9))),c2=q.V.map((p,i)=>armOf(w[i])>.3?Math.min(c.sleeve+.05-sho(p),sho(p)-(c.sleeve-c.cuff)):-1);put('cuff',P2,q.F.filter(f=>f.some(i=>c2[i]>-.15)&&f.every(i=>armOf(w[i])>.3)),{N:nn,W:w,uv:uv.map(()=>[.02,.02]),cut:c2,mat:'cloth',color:c.color,tex:c.tex})}
    if(c.collar){const ed=[];for(const f of q.F)f.forEach((a,i)=>{const b=f[(i+1)%4],A=neckAt(q.V[a]),B=neckAt(q.V[b]);if(A*B<0&&a<b)ed.push(mixv(P[a],P[b],A/(A-B)))});
      if(process.env.DBG)console.log(cfg.name,'tights top',Math.max(...q.V.map(p=>p[1])).toFixed(2),'back top',Math.max(...q.V.filter(p=>p[2]<j.neck[2]-.3).map(p=>p[1])).toFixed(2),'neck',j.neck.map(x=>x.toFixed(2)).join(),'edge pts',ed.map(p=>[Math.atan2(p[0],p[2]-j.neck[2]-.2).toFixed(1),p[1].toFixed(1)].join(':')).join(' '));const cz=ed.reduce((s,p)=>s+p[2],0)/ed.length,an=p=>Math.atan2(p[0],p[2]-cz);ed.sort((a,b)=>an(a)-an(b));const n=44,g=[],gw=[],gu=[],F=[];
      for(let i=0;i<=n;i++){const a0=c.open?.5:.05,t=mix(a0,6.2832-a0,i/n),pt=ss(1.25,.5,Math.min(t,6.2832-t)),u=t>Math.PI?t-6.2832:t;let sw=0,b=[0,0,0];for(const p of ed){let d=Math.abs(an(p)-u);d=Math.min(d,6.2832-d);const w=Math.exp(-d*d*60);sw+=w;b=add(b,p,w)}b=mul(b,1/sw);const o=nor([b[0],0,b[2]-cz]);
        (c.open?[[-.1,.03],[0,.02],[.09,.01],[.13,.03],[.115,.075],[.03,.13],[-.06-.06*pt,.17],[-.12-.24*pt,.2+.03*pt]]:[[-.09,.05],[.02,.04],[.13,-.01],[.25,-.05],[.26,-.08],[.12,-.06]]).forEach(([y,x],k)=>{g.push(add([b[0],b[1]+y*(1+.0*k),b[2]],o,x+.1*ss(.2,1,-Math.cos(t))));const w=new Array(16).fill(0);w[1]=.75;w[2]=.25;gw.push(w);gu.push([.02+k*.004,.02+i*.002]);const m=c.open?8:6;if(i<n&&k<m-1){const a=i*m+k;F.push([a,a+m,a+m+1,a+1])}})}
      put('collar',g,F,{N:normals(g,F),W:gw,uv:gu,mat:'cloth',color:c.open?0x131418:c.color,tex:'plain'})}
    cover={hem,sleeve:c.sleeve,neck:neckAt};
    if(cfg.drape){const d=cfg.drape,A=[j.sL[0]*.72,j.sL[1]+.35],B=[-1.55,j.hips[1]+.3],dir=nor([B[0]-A[0],B[1]-A[1],0]),pr=[dir[1],-dir[0]];
      const no=normals(P,q.F),D=smooth(P.map((p,i)=>add(p,no[i],.13)),q.F,3).V.map((p,i)=>armOf(w[i])>.3?p:outside(p,.17)),v=q.V.map((p,i)=>((p[0]-A[0])*pr[0]+(p[1]-A[1])*pr[1])/(d.width||.95)),ct=v.map((x,i)=>Math.min(1-Math.abs(x),armOf(w[i])>.6?-.2:9)*(d.width||.95));
      const uvd=D.map((p,i)=>[((p[0]-A[0])*dir[0]+(p[1]-A[1])*dir[1])/6,v[i]*.5+.5]);const F=q.F.filter(f=>f.some(i=>ct[i]>-.15));put('drape',D,F,{N:normals(D,q.F),W:w,uv:uvd,cut:ct,mat:'cloth',color:d.color,tex:d.tex});
      /* the loose end hanging down the back */
      const surf=[...P.map((p,i)=>p),...V.slice(0,13380)].filter(p=>p[2]<.6),nx=9,ny=30,g=[],gw=[],gu=[];let last=[];
      for(let y=0;y<=ny;y++)for(let x=0;x<=nx;x++){const px=mix(.35,1.75,x/nx),py=mix(j.sL[1]+.05,j.kL[1]+1.2,y/ny);let z=1e9;for(const s of surf)if(Math.abs(s[0]-px)<.3&&Math.abs(s[1]-py)<(y<4?.14:.34))z=Math.min(z,s[2]);z=(z===1e9?-.9:z)-mix(.17,.24,ss(0,6,y));if(y)z=Math.min(z,mix(last[x],z,.45));last[x]=z;const p=[px+Math.sin(y*.35+x)*.02,py,z+Math.cos(x*1.9)*.06*ss(0,10,y)];g.push(p);const w0=new Array(16).fill(0),t=ss(j.spine[1]+1,j.hips[1]-1,py);w0[1]=1-t;w0[0]=t;gw.push(w0);gu.push([y/ny*1.1,x/nx])}
      const gf=[];for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){const a=y*(nx+1)+x;gf.push([a,a+1,a+nx+2,a+nx+1])}const gs=smooth(g,gf,3).V;put('pallu',gs,gf,{N:normals(gs,gf).map(n=>n[2]>0?mul(n,-1):n),W:gw,uv:gu,mat:'cloth',color:d.color,tex:d.tex})}}
  if(cfg.skirt){let P=SP;
    const w=P.map(p=>{const z=new Array(16).fill(0),h=ss(yt-.6,j.kL[1]+.8,p[1])*.97,L=ss(-.95,.95,p[0]),kn=ss(j.kL[1]+.6,j.kL[1]-1.6,p[1])*.85;z[0]=1-h;z[10]=h*(1-L)*(1-kn);z[11]=h*(1-L)*kn;z[13]=h*L*(1-kn);z[14]=h*L*kn;return z}),n1=normals(P,q.F),flip=n1.reduce((s,n,i)=>s+(n[0]*P[i][0]>0?1:-1),0)<0;
    const uv=P.map(p=>{const a=Math.atan2(p[0],-(p[2]-cen(p[1])[2]));return[a/(2*Math.PI)+.5,(yt-p[1])/12]}),cut=P.map(p=>p[1]-end);
    /* cut the seam at the back so the pattern does not smear across it */
    const F=q.F.filter(f=>{const u=f.map(i=>uv[i][0]);return Math.max(...u)-Math.min(...u)<.5}),wrap=q.F.filter(f=>!F.includes(f)),P2=P.slice(),N2=n1.map(n=>flip?mul(n,-1):n),W2=w.slice(),U2=uv.slice(),C2=cut.slice();
    for(const f of wrap)F.push(f.map(i=>{if(uv[i][0]>.5)return i;P2.push(P[i]);N2.push(N2[i]);W2.push(w[i]);U2.push([uv[i][0]+1,uv[i][1]]);C2.push(cut[i]);return P2.length-1}));
    put('skirt',P2,F,{N:N2,W:W2,uv:U2,cut:C2,mat:'cloth',color:c.color,tex:c.tex});
    if(cfg.sash){const s=cfg.sash,c3=C2.map((x,i)=>Math.min(P2[i][1]-(yt-s.h),yt-P2[i][1]+.02)),P3=P2.map((p,i)=>add(p,N2[i],.1+.05*Math.sin((yt-p[1])*14)));put('sash',P3,F.filter(f=>f.some(i=>c3[i]>-.2)),{N:N2,W:W2,uv:U2.map(u=>[u[0],u[1]*6]),cut:c3,mat:'cloth',color:s.color,tex:s.tex})}
    cover={...(cover||{hem:1e9,sleeve:-9,neck:()=>-9}),skTop:yt-.9,skEnd:end}}
  /* ---- trousers and shoes for the students ---- */
  if(cfg.pants){const c=cfg.pants,waist=j.hips[1]+.95,an=JR.aR[1],kn=JR.kR[1],end=an-.42;
    const q=compact(R,T.filter(f=>f.every(i=>R[i][1]<waist+.9&&R[i][1]>end-.7&&armOf(MW[i])<.3))),n0=normals(q.V,q.F),w=q.src.map(i=>MW[i]);
    let P=q.V.map((p,i)=>{const L=p[0]>0,K=L?JR.kL:JR.kR,A=L?JR.aL:JR.aR,b=ss(kn+2.2,kn-.6,p[1]),t=clamp((K[1]-p[1])/(K[1]-A[1]),0,1);let o=add(p,n0[i],mix(c.loose??.1,.16,b));
      if(b>0){const cx=mix(K[0],A[0],t),cz=mix(K[2],A[2],t)-.05*t,dx=o[0]-cx,dz=o[2]-cz,d=Math.hypot(dx,dz)||1,m=mix(d,clamp(d,c.leg||.76,1.0),b);o=[cx+dx/d*m,o[1],cz+dz/d*m]}return o});
    P=smooth(P,q.F,4).V.map((p,i)=>legs(p,w[i]));const cut=q.V.map(p=>Math.min(waist-p[1],p[1]-end)),nn=normals(P,q.F);
    put('pants',P,q.F,{N:nn,W:w,uv:P.map((p,i)=>[p[0]/8+.5+(nn[i][2]<0?.5:0),(p[1]-floor)/10]),cut,mat:'cloth',color:c.color,tex:c.tex||'denim'});
    const fl=Math.min(...G.body.flat().map(c=>R[c[0]][1])),s=compact(R,T.filter(f=>f.every(i=>R[i][1]<an+.75)));console.log(cfg.name,'shoe faces',s.F.length,'tights bottom',Math.min(...s.V.map(p=>p[1])).toFixed(2),'floor',fl.toFixed(2));
    const m0=normals(s.V,s.F),sw=s.src.map(i=>MW[i]);let Q=smooth(s.V.map((p,i)=>add(p,m0[i],.16)),s.F,6).V.map((p,i)=>{const lo=1-ss(fl+.05,fl+.42,p[1]),o=nor([m0[i][0],0,m0[i][2]]);return[p[0]+o[0]*.07*lo,Math.max(p[1],fl-.15),p[2]+o[2]*.07*lo]}).map((p,i)=>legs(p,sw[i]));
    put('shoe',Q,s.F,{N:normals(Q,s.F),W:sw,uv:Q.map(p=>[p[2]/4,(p[1]-floor)/2]),cut:s.V.map(p=>an+.62-p[1]),mat:'shoe',color:c.shoe||0xe9e9e6});
    cover={...cover,skTop:waist-.35,skEnd:-99}}

  /* ---- skin, leaving out what clothes hide ---- */
  const hide=i=>{const p=R[i],ar=armOf(WT[i]);if(cfg.wear)return gone.has(i)&&!(cfg.wear.sleeve&&ar>.5&&sho(p)>cfg.wear.sleeve-1);if(ar<.3&&p[1]<cover.skTop&&p[1]>cover.skEnd+1.4)return true;if(!cfg.shirt)return false;return ar>.5?sho(p)<cover.sleeve-.9:p[1]>cover.hem+.7&&WT[i][2]+WT[i][3]<.25&&p[1]<j.neck[1]+.6&&cover.neck(p)>.5};
  const vis=G.body.map(f=>f.every(c=>hide(c[0]))?0:1),bits=[];vis.forEach((x,i)=>bits[i>>3]=(bits[i>>3]||0)|x<<(i&7));
  parts.push({name:'skin',mat:'skin',color:cfg.skin,body:V.slice(0,NB).flatMap(M),vis:bits,idx:{length:vis.reduce((a,b)=>a+b)*6}});
  for(const[s,g]of[['L','helper-l-eye'],['R','helper-r-eye']]){const c=j['eye'+s],F=G[g],P=V,ids=[...new Set(F.flat().map(c=>c[0]))],c0=mul(ids.reduce((a,i)=>add(a,V[i]),[0,0,0]),1/ids.length),r=Math.max(...ids.map(i=>len(sub(V[i],c0)))),uv=[],Nn=[],Wh=[];const h=new Array(16).fill(0);h[3]=1;ids.forEach(i=>{const d=mul(sub(V[i],c0),1/r);uv[i]=[d[0]*.5+.5,d[1]*.5+.5];Nn[i]=nor(d);Wh[i]=h});put('eye'+s,P,F.map(f=>f.map(c=>c[0])),{N:Nn,W:Wh,uv,mat:'eye',color:0xffffff})}
  {const F=(cfg.lash?['helper-l-eyelashes-1','helper-l-eyelashes-2','helper-r-eyelashes-1','helper-r-eyelashes-2']:[]).filter((g,i,a)=>{const m=n=>G[n].flat().reduce((s,c)=>s+V[c[0]][1],0)/G[n].flat().length;return m(g)>m(a[i^1])}).flatMap(g=>G[g]),Q=F.map(f=>f.map(c=>c[0]));if(F.length)put('lash',V,F,{N:normals(V,Q),W:WT,mat:'lash',color:0x0c0806})}
  /* ---- hair grows from the scalp ---- */
  const e=j.eyeL,hs=(top-e[1])/1.21,hy=p=>(p[1]-e[1])/hs,hz=p=>(p[2]-e[2])/hs+1.24,hx=p=>Math.abs(p[0])/hs;
  const line=[[-1,-.72],[-.35,-.66],[-.05,-.42],[.2,-.18],[.42,-.12],[.55,-.02],[.66,.32],[.82,.52],[1.02,.6],[1.25,.62]];
  const hc=V.map((p,i)=>{if(WT[i][3]<.35)return -1;if(cfg.face)return FC.hairCut(p);const z=hz(p),ear=Math.hypot((hy(p)+.12)/.36,(z-.3)/.24);let c=hy(p)-curve(line,z);if(hx(p)>.66&&ear<1.25)c=Math.min(c,(ear-1.1)*.4);return c*hs});
  const hf=G.body.filter(f=>f.some(c=>hc[c[0]]>-.03)&&f.every(c=>hc[c[0]]>-.3)),mid=[0,e[1]+.35*hs,e[2]-.85*hs];
  const hb=compact(V,hf),hq=hb,hn=normals(hq.V,hq.F),hcut=hq.V.map(p=>{if(cfg.face)return FC.hairCut(p);const z=hz(p),ear=Math.hypot((hy(p)+.12)/.36,(z-.3)/.24);let c=hy(p)-curve(line,z);if(hx(p)>.66&&ear<1.25)c=Math.min(c,(ear-1.1)*.4);return c*hs}),head=new Array(16).fill(0);head[3]=1;
  if(!cfg.wear||cfg.face)put('hair',hq.V,hq.F,{N:hn,W:hq.V.map(()=>head),uv:hq.V.map(p=>{const d=nor(sub(p,mid));return[Math.atan2(d[0],d[2])/6.283+.5,Math.asin(clamp(d[1],-1,1))/3.1416+.5]}),cut:hcut,mat:'hair',color:cfg.hair.color});
  let face=null;if(cfg.face){const lin=c=>[16,8,0].map(s=>{const v=((c>>s)&255)/255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)}),fl=path.join(require('os').tmpdir(),'uni-head.png');FC.bake(V,G,N,lin(cfg.skin),fl);const jpg=fl.replace('.png','.jpg');require('child_process').execFileSync('ffmpeg',['-v','error','-y','-i',fl,'-q:v','2','-frames:v','1',jpg]);
    const ball={};for(const[s,g]of[['L','helper-l-eye'],['R','helper-r-eye']]){const ids=[...new Set(G[g].flat().map(c=>c[0]))],c=mul(ids.reduce((a,i)=>add(a,V[i]),[0,0,0]),1/ids.length);ball[s]={c,r:Math.max(...ids.map(i=>len(sub(V[i],c))))}}
    const eyes=FC.eyes(ball).map(f=>{const d='data:image/png;base64,'+fs.readFileSync(f).toString('base64');fs.unlinkSync(f);return d});
    face={eyes,img:'data:image/jpeg;base64,'+fs.readFileSync(jpg).toString('base64'),k,floor,c:FC.C};fs.unlinkSync(fl);fs.unlinkSync(jpg);
    const nm=FC.named(),lm=nm.lipMid.q,H=V.map(()=>head),bc=V.map(p=>{if(p[2]<.45||p[1]<6.95||p[1]>8.5)return -1;const lip=Math.hypot(p[0]/.33,(p[1]-lm[1]+.01)/.1)-1;let c=Math.min(lip*.3,ss(1.05,.85,p[2])*.5+8.05-p[1],p[1]-6.98,(p[2]-.5)*1.5);return c}),bf=G.body.filter(f=>f.some(c=>bc[c[0]]>0)&&f.every(c=>bc[c[0]]>-.4)).map(f=>f.map(c=>c[0]));
    put('beard',V,bf,{N,W:WT,uv:V.map(p=>[0,0]),cut:bc,mat:'beard',color:cfg.hair.color});
    const q=FC.quiff(V,G,N);put('quiff',q.P,q.Q,{N:q.N,W:q.P.map(()=>head),uv:q.UV,cut:q.CUT,mat:'quiff',color:cfg.hair.color})}
  const jo=[j.hips,j.spine,j.neck,j.head,j.sR,j.eR,j.hR,j.sL,j.eL,j.hL,j.tR,j.kR,j.aR,j.tL,j.kL,j.aL].map(M);
  return{name:cfg.name,joints:jo,parts,face,cfg:{hair:cfg.hair,look:cfg.look||{}},marks:{lip:[V[5342][1]+.02,V[493][1],V[492][1]-.02,cor[1]+(cfg.smile||0)*.07,V[302][1]].map(y=>(y-j.eyeL[1])/hs).concat(cor[0]*(1+.1*(cfg.smile||0))/hs),eyeL:M(j.eyeL),eyeR:M(j.eyeR),mouth:M(j.mouth),mid:M(mid),top:(top-floor)*k,hs:hs*k,back:M([0,e[1]-.02*hs,Math.min(...V.filter((p,i)=>WT[i][3]>.9).map(p=>p[2]))])},scale:k}}

const sh=(sex,o)=>{const r={};for(const a in o){const k=[['caucasian',.6],['african',.4]].filter(([e])=>target(`${e}-${sex}-${a}`)),t=k.reduce((s,x)=>s+x[1],0);for(const[e,w]of k)r[`${e}-${sex}-${a}`]=w/t*o[a]};for(const a in o)r[`universal-${sex}-${a}-averagemuscle-averageweight`]=o[a];return r};
const W=(suit,shoe,hair,o)=>({suit,shoe,hair,brow:'eyebrow001',lash:'eyelashes01',...o});
const CH=[
 {name:'hero',height:1.76,smile:0,face:1,stout:1,shape:sh('male',{young:1}),skin:0xbd8f74,wear:{suit:'male_casualsuit03',tex:'mine',shoe:process.env.SHOE||'shoes05',sleeve:2.4,drop:.55,top:0x1b1c1f,low:0x17181d},hair:{color:0x0f0d0d,style:'mine',len:.007},look:{}},
 {name:'m1',sex:'m',height:1.71,smile:.7,shape:sh('male',{young:1}),skin:0x94613f,wear:W('male_casualsuit04','shoes01','short02')},
 {name:'m2',sex:'m',height:1.75,smile:.5,stout:.6,shape:sh('male',{young:.8,old:.2}),skin:0x9a6844,wear:W('male_casualsuit06','shoes02','short04',{brow:'eyebrow009'})},
 {name:'m3',sex:'m',height:1.68,smile:.8,shape:sh('male',{young:1}),skin:0xa9744f,wear:W('male_casualsuit03','shoes03','short01')},
 {name:'m4',sex:'m',height:1.73,smile:.5,stout:.3,shape:sh('male',{young:.7,old:.3}),skin:0x8d5c3c,wear:W('male_casualsuit01','shoes04','short02',{brow:'eyebrow009'})},
 {name:'f1',sex:'f',height:1.6,smile:1,shape:sh('female',{young:1}),skin:0xb07d59,wear:W('female_casualsuit01','shoes04','ponytail01')},
 {name:'f2',sex:'f',height:1.58,smile:.8,shape:sh('female',{young:.9,old:.1}),skin:0x9a6844,wear:W('female_elegantsuit01','shoes03','braid01')},
 {name:'f3',sex:'f',height:1.63,smile:.8,shape:sh('female',{young:1}),skin:0xb98a66,wear:W('female_casualsuit01','shoes02','long01')}];
for(const c of CH)c.hair=c.hair||{color:0x14100e,style:'cards',len:.01};
const data=CH.map(make);
const b64=(A,T)=>Buffer.from(T.from(A).buffer).toString('base64');let tot=0;
const pack4=ws=>{const sk=[],sw=[];for(const a of ws){const w=a.map((x,b)=>[x,b]).sort((x,y)=>y[0]-x[0]).slice(0,4),z=w.reduce((s,x)=>s+x[0],0)||1;let left=255;w.forEach((x,n)=>{const v=n===3?left:Math.min(left,Math.round(x[0]/z*255));left-=v;sk.push(x[1]);sw.push(v)})}return[sk,sw]};
const P16=a=>b64(a.map(x=>Math.round(clamp(x,-2,2)*16000)),Int16Array);
const js=data.map((d,i)=>({name:d.name,sex:CH[i].sex||'m',joints:d.joints,marks:d.marks,hair:d.cfg.hair,look:d.cfg.look,face:d.face,parts:d.parts.map(p=>{tot+=p.idx.length/3;if(p.body)return{name:p.name,mat:p.mat,color:p.color,body:P16(p.body),vis:b64(p.vis,Uint8Array)};
  return{name:p.name,mat:p.mat,color:p.color,tex:p.tex,n:p.n,pos:P16(p.pos),nrm:b64(p.nrm.map(x=>Math.round(clamp(x,-1,1)*127)),Int8Array),uv:b64(p.uv.map(x=>Math.round(clamp(x,-1,3)*8000)),Int16Array),sk:b64(p.sk,Uint8Array),sw:b64(p.sw,Uint8Array),cut:b64(p.cut.map(x=>Math.round(clamp(x,-3,3)*10000)),Int16Array),idx:b64(p.idx,Uint16Array)}})}));
const[bsk,bsw]=pack4(MW.slice(0,NB));
fs.writeFileSync(out,'/* People built from the MakeHuman base mesh (CC0, makehumancommunity.org). */\nwindow.PEOPLE='+JSON.stringify(js)+';\nwindow.BODY='+JSON.stringify({sk:b64(bsk,Uint8Array),sw:b64(bsw,Uint8Array),quads:b64(G.body.flatMap(f=>f.map(c=>c[0])),Uint16Array),uvi:b64(G.body.flatMap(f=>f.map(c=>c[1])),Uint16Array),vt:b64(VT.flat().map(x=>Math.round(clamp(x,-1,3)*8000)),Int16Array)})+';\n');
console.log('missing shapes:',[...missing].join(' '),'triangles',tot,'file KB',Math.round(fs.statSync(out).size/1024));
for(const d of data)console.log(d.name,'height',d.marks.top.toFixed(2),d.parts.map(p=>p.name+':'+p.idx.length/3).join(' '),'eye',d.marks.eyeL.map(x=>x.toFixed(3)).join(),'mouth',d.marks.mouth.map(x=>x.toFixed(3)).join());
