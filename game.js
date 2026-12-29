(()=>{var yd=0,_f=1,wd=2;var Ka=1,_d=2,Fi=3,si=0,wn=1,Ae=2;var es=0,yr=1,Mf=2,Ef=3,bf=4,Md=5,ws=100,Ed=101,bd=102,Sf=103,Tf=104,Sd=200,Td=201,Pd=202,Cd=203,ic=204,sc=205,Rd=206,Dd=207,Bd=208,Ld=209,Id=210,Hd=211,zd=212,Nd=213,Ud=214,Fd=0,Od=1,kd=2,va=3,Gd=4,Vd=5,Xd=6,Wd=7,ou=0,Qd=1,Jd=2,ns=0,Yd=1,qd=2,Kd=3,Zd=4,Vc=5,jd=6,Pf="attached",$d="detached",au=300,Mr=301,Er=302,ro=303,rc=304,Za=306,ri=1e3,On=1001,oc=1002,pn=1003,Cf=1004;var yl=1005;var Le=1006,tp=1007;var Ts=1008;var Yn=1009,ep=1010,np=1011,Xc=1012,lu=1013,Ti=1014,ki=1015,oi=1016,cu=1017,fu=1018,Ms=1020,ip=1021,zn=1023,sp=1024,rp=1025,Es=1026,br=1027,xo=1028,hu=1029,op=1030,uu=1031,du=1033,wl=33776,_l=33777,Ml=33778,El=33779,Rf=35840,Df=35841,Bf=35842,Lf=35843,pu=36196,If=37492,Hf=37496,zf=37808,Nf=37809,Uf=37810,Ff=37811,Of=37812,kf=37813,Gf=37814,Vf=37815,Xf=37816,Wf=37817,Qf=37818,Jf=37819,Yf=37820,qf=37821,bl=36492,Kf=36494,Zf=36495,ap=36283,jf=36284,$f=36285,th=36286;var xa=2300,ya=2301,Sl=2302,eh=2400,nh=2401,ih=2402;var mu=3e3,bs=3001,lp=3200,cp=3201,gu=0,fp=1,Qn="",Ve="srgb",Vi="srgb-linear",Wc="display-p3",ja="display-p3-linear",wa="linear",Oe="srgb",_a="rec709",Ma="p3";var $s=7680;var sh=519,hp=512,up=513,dp=514,Au=515,pp=516,mp=517,gp=518,Ap=519,Ea=35044,Qc=35048;var rh="300 es",ac=1035,Gi=2e3,ba=2001,is=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Tl=Math.PI/180,lc=180/Math.PI;function Is(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function cn(i,t,e){return Math.max(t,Math.min(e,i))}function vp(i,t){return(i%t+t)%t}function Pl(i,t,e){return(1-e)*i+e*t}function oh(i){return(i&i-1)===0&&i!==0}function cc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Hn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var At=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(cn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ue=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],m=n[7],p=n[2],A=n[5],g=n[8],h=s[0],u=s[3],d=s[6],x=s[1],v=s[4],y=s[7],E=s[2],S=s[5],T=s[8];return r[0]=o*h+a*x+l*E,r[3]=o*u+a*v+l*S,r[6]=o*d+a*y+l*T,r[1]=c*h+f*x+m*E,r[4]=c*u+f*v+m*S,r[7]=c*d+f*y+m*T,r[2]=p*h+A*x+g*E,r[5]=p*u+A*v+g*S,r[8]=p*d+A*y+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],m=f*o-a*c,p=a*l-f*r,A=c*r-o*l,g=e*m+n*p+s*A;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let h=1/g;return t[0]=m*h,t[1]=(s*c-f*n)*h,t[2]=(a*n-s*o)*h,t[3]=p*h,t[4]=(f*e-s*l)*h,t[5]=(s*r-a*e)*h,t[6]=A*h,t[7]=(n*l-c*e)*h,t[8]=(o*e-n*r)*h,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Cl.makeScale(t,e)),this}rotate(t){return this.premultiply(Cl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Cl=new ue;function vu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xp(){let i=Sa("canvas");return i.style.display="block",i}var ah={};function eo(i){i in ah||(ah[i]=!0,console.warn(i))}var lh=new ue().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ch=new ue().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Go={[Vi]:{transfer:wa,primaries:_a,toReference:i=>i,fromReference:i=>i},[Ve]:{transfer:Oe,primaries:_a,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ja]:{transfer:wa,primaries:Ma,toReference:i=>i.applyMatrix3(ch),fromReference:i=>i.applyMatrix3(lh)},[Wc]:{transfer:Oe,primaries:Ma,toReference:i=>i.convertSRGBToLinear().applyMatrix3(ch),fromReference:i=>i.applyMatrix3(lh).convertLinearToSRGB()}},yp=new Set([Vi,ja]),Be={enabled:!0,_workingColorSpace:Vi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!yp.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Go[t].toReference,s=Go[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Go[i].primaries},getTransfer:function(i){return i===Qn?wa:Go[i].transfer}};function wr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var tr,Ta=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{tr===void 0&&(tr=Sa("canvas")),tr.width=t.width,tr.height=t.height;let n=tr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=tr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Sa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wr(e[n]/255)*255):e[n]=wr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wp=0,Pa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Is(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Dl(s[o].image)):r.push(Dl(s[o]))}else r=Dl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Dl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _p=0,en=class i extends is{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=On,s=On,r=Le,o=Ts,a=zn,l=Yn,c=i.DEFAULT_ANISOTROPY,f=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Is(),this.name="",this.source=new Pa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof f=="string"?this.colorSpace=f:(eo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=f===bs?Ve:Qn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ri:t.x=t.x-Math.floor(t.x);break;case On:t.x=t.x<0?0:1;break;case oc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ri:t.y=t.y-Math.floor(t.y);break;case On:t.y=t.y<0?0:1;break;case oc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return eo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ve?bs:mu}set encoding(t){eo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===bs?Ve:Qn}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=au;en.DEFAULT_ANISOTROPY=1;var ke=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],m=l[8],p=l[1],A=l[5],g=l[9],h=l[2],u=l[6],d=l[10];if(Math.abs(f-p)<.01&&Math.abs(m-h)<.01&&Math.abs(g-u)<.01){if(Math.abs(f+p)<.1&&Math.abs(m+h)<.1&&Math.abs(g+u)<.1&&Math.abs(c+A+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(A+1)/2,E=(d+1)/2,S=(f+p)/4,T=(m+h)/4,C=(g+u)/4;return v>y&&v>E?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=T/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=C/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=T/r,s=C/r),this.set(n,s,r,e),this}let x=Math.sqrt((u-g)*(u-g)+(m-h)*(m-h)+(p-f)*(p-f));return Math.abs(x)<.001&&(x=1),this.x=(u-g)/x,this.y=(m-h)/x,this.z=(p-f)/x,this.w=Math.acos((c+A+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fc=class extends is{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(eo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===bs?Ve:Qn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new en(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Pa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends fc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ca=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ps=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],m=n[s+3],p=r[o+0],A=r[o+1],g=r[o+2],h=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=m;return}if(a===1){t[e+0]=p,t[e+1]=A,t[e+2]=g,t[e+3]=h;return}if(m!==h||l!==p||c!==A||f!==g){let u=1-a,d=l*p+c*A+f*g+m*h,x=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let E=Math.sqrt(v),S=Math.atan2(E,d*x);u=Math.sin(u*S)/E,a=Math.sin(a*S)/E}let y=a*x;if(l=l*u+p*y,c=c*u+A*y,f=f*u+g*y,m=m*u+h*y,u===1-a){let E=1/Math.sqrt(l*l+c*c+f*f+m*m);l*=E,c*=E,f*=E,m*=E}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],m=r[o],p=r[o+1],A=r[o+2],g=r[o+3];return t[e]=a*g+f*m+l*A-c*p,t[e+1]=l*g+f*p+c*m-a*A,t[e+2]=c*g+f*A+a*p-l*m,t[e+3]=f*g-a*m-l*p-c*A,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),m=a(r/2),p=l(n/2),A=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*f*m+c*A*g,this._y=c*A*m-p*f*g,this._z=c*f*g+p*A*m,this._w=c*f*m-p*A*g;break;case"YXZ":this._x=p*f*m+c*A*g,this._y=c*A*m-p*f*g,this._z=c*f*g-p*A*m,this._w=c*f*m+p*A*g;break;case"ZXY":this._x=p*f*m-c*A*g,this._y=c*A*m+p*f*g,this._z=c*f*g+p*A*m,this._w=c*f*m-p*A*g;break;case"ZYX":this._x=p*f*m-c*A*g,this._y=c*A*m+p*f*g,this._z=c*f*g-p*A*m,this._w=c*f*m+p*A*g;break;case"YZX":this._x=p*f*m+c*A*g,this._y=c*A*m+p*f*g,this._z=c*f*g-p*A*m,this._w=c*f*m-p*A*g;break;case"XZY":this._x=p*f*m-c*A*g,this._y=c*A*m-p*f*g,this._z=c*f*g+p*A*m,this._w=c*f*m+p*A*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],m=e[10],p=n+a+m;if(p>0){let A=.5/Math.sqrt(p+1);this._w=.25/A,this._x=(f-l)*A,this._y=(r-c)*A,this._z=(o-s)*A}else if(n>a&&n>m){let A=2*Math.sqrt(1+n-a-m);this._w=(f-l)/A,this._x=.25*A,this._y=(s+o)/A,this._z=(r+c)/A}else if(a>m){let A=2*Math.sqrt(1+a-n-m);this._w=(r-c)/A,this._x=(s+o)/A,this._y=.25*A,this._z=(l+f)/A}else{let A=2*Math.sqrt(1+m-n-a);this._w=(o-s)/A,this._x=(r+c)/A,this._y=(l+f)/A,this._z=.25*A}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(cn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let A=1-e;return this._w=A*o+e*this._w,this._x=A*n+e*this._x,this._y=A*s+e*this._y,this._z=A*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,a),m=Math.sin((1-e)*f)/c,p=Math.sin(e*f)/c;return this._w=o*m+this._w*p,this._x=n*m+this._x*p,this._y=s*m+this._y*p,this._z=r*m+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),f=2*(a*e-r*s),m=2*(r*n-o*e);return this.x=e+l*c+o*m-a*f,this.y=n+l*f+a*c-r*m,this.z=s+l*m+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bl.copy(this).projectOnVector(t),this.sub(Bl)}reflect(t){return this.sub(Bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(cn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bl=new F,fh=new nn,Pi=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vo.copy(n.boundingBox)),Vo.applyMatrix4(t.matrixWorld),this.union(Vo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qr),Xo.subVectors(this.max,qr),er.subVectors(t.a,qr),nr.subVectors(t.b,qr),ir.subVectors(t.c,qr),Ki.subVectors(nr,er),Zi.subVectors(ir,nr),gs.subVectors(er,ir);let e=[0,-Ki.z,Ki.y,0,-Zi.z,Zi.y,0,-gs.z,gs.y,Ki.z,0,-Ki.x,Zi.z,0,-Zi.x,gs.z,0,-gs.x,-Ki.y,Ki.x,0,-Zi.y,Zi.x,0,-gs.y,gs.x,0];return!Ll(e,er,nr,ir,Xo)||(e=[1,0,0,0,1,0,0,0,1],!Ll(e,er,nr,ir,Xo))?!1:(Wo.crossVectors(Ki,Zi),e=[Wo.x,Wo.y,Wo.z],Ll(e,er,nr,ir,Xo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ii=[new F,new F,new F,new F,new F,new F,new F,new F],ei=new F,Vo=new Pi,er=new F,nr=new F,ir=new F,Ki=new F,Zi=new F,gs=new F,qr=new F,Xo=new F,Wo=new F,As=new F;function Ll(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){As.fromArray(i,r);let a=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),l=t.dot(As),c=e.dot(As),f=n.dot(As);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var Mp=new Pi,Kr=new F,Il=new F,_n=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Mp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Kr.subVectors(t,this.center);let e=Kr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Kr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Il.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Kr.copy(t.center).add(Il)),this.expandByPoint(Kr.copy(t.center).sub(Il))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Hi=new F,Hl=new F,Qo=new F,ji=new F,zl=new F,Jo=new F,Nl=new F,oo=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Hl.copy(t).add(e).multiplyScalar(.5),Qo.copy(e).sub(t).normalize(),ji.copy(this.origin).sub(Hl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Qo),a=ji.dot(this.direction),l=-ji.dot(Qo),c=ji.lengthSq(),f=Math.abs(1-o*o),m,p,A,g;if(f>0)if(m=o*l-a,p=o*a-l,g=r*f,m>=0)if(p>=-g)if(p<=g){let h=1/f;m*=h,p*=h,A=m*(m+o*p+2*a)+p*(o*m+p+2*l)+c}else p=r,m=Math.max(0,-(o*p+a)),A=-m*m+p*(p+2*l)+c;else p=-r,m=Math.max(0,-(o*p+a)),A=-m*m+p*(p+2*l)+c;else p<=-g?(m=Math.max(0,-(-o*r+a)),p=m>0?-r:Math.min(Math.max(-r,-l),r),A=-m*m+p*(p+2*l)+c):p<=g?(m=0,p=Math.min(Math.max(-r,-l),r),A=p*(p+2*l)+c):(m=Math.max(0,-(o*r+a)),p=m>0?r:Math.min(Math.max(-r,-l),r),A=-m*m+p*(p+2*l)+c);else p=o>0?-r:r,m=Math.max(0,-(o*p+a)),A=-m*m+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Hl).addScaledVector(Qo,p),A}intersectSphere(t,e){Hi.subVectors(t.center,this.origin);let n=Hi.dot(this.direction),s=Hi.dot(Hi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),f>=0?(r=(t.min.y-p.y)*f,o=(t.max.y-p.y)*f):(r=(t.max.y-p.y)*f,o=(t.min.y-p.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-p.z)*m,l=(t.max.z-p.z)*m):(a=(t.max.z-p.z)*m,l=(t.min.z-p.z)*m),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,n,s,r){zl.subVectors(e,t),Jo.subVectors(n,t),Nl.crossVectors(zl,Jo);let o=this.direction.dot(Nl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ji.subVectors(this.origin,t);let l=a*this.direction.dot(Jo.crossVectors(ji,Jo));if(l<0)return null;let c=a*this.direction.dot(zl.cross(ji));if(c<0||l+c>o)return null;let f=-a*ji.dot(Nl);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class i{constructor(t,e,n,s,r,o,a,l,c,f,m,p,A,g,h,u){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,f,m,p,A,g,h,u)}set(t,e,n,s,r,o,a,l,c,f,m,p,A,g,h,u){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=f,d[10]=m,d[14]=p,d[3]=A,d[7]=g,d[11]=h,d[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/sr.setFromMatrixColumn(t,0).length(),r=1/sr.setFromMatrixColumn(t,1).length(),o=1/sr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let p=o*f,A=o*m,g=a*f,h=a*m;e[0]=l*f,e[4]=-l*m,e[8]=c,e[1]=A+g*c,e[5]=p-h*c,e[9]=-a*l,e[2]=h-p*c,e[6]=g+A*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*f,A=l*m,g=c*f,h=c*m;e[0]=p+h*a,e[4]=g*a-A,e[8]=o*c,e[1]=o*m,e[5]=o*f,e[9]=-a,e[2]=A*a-g,e[6]=h+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*f,A=l*m,g=c*f,h=c*m;e[0]=p-h*a,e[4]=-o*m,e[8]=g+A*a,e[1]=A+g*a,e[5]=o*f,e[9]=h-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*f,A=o*m,g=a*f,h=a*m;e[0]=l*f,e[4]=g*c-A,e[8]=p*c+h,e[1]=l*m,e[5]=h*c+p,e[9]=A*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,A=o*c,g=a*l,h=a*c;e[0]=l*f,e[4]=h-p*m,e[8]=g*m+A,e[1]=m,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=A*m+g,e[10]=p-h*m}else if(t.order==="XZY"){let p=o*l,A=o*c,g=a*l,h=a*c;e[0]=l*f,e[4]=-m,e[8]=c*f,e[1]=p*m+h,e[5]=o*f,e[9]=A*m-g,e[2]=g*m-A,e[6]=a*f,e[10]=h*m+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ep,t,bp)}lookAt(t,e,n){let s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),$i.crossVectors(n,Un),$i.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),$i.crossVectors(n,Un)),$i.normalize(),Yo.crossVectors(Un,$i),s[0]=$i.x,s[4]=Yo.x,s[8]=Un.x,s[1]=$i.y,s[5]=Yo.y,s[9]=Un.y,s[2]=$i.z,s[6]=Yo.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],m=n[5],p=n[9],A=n[13],g=n[2],h=n[6],u=n[10],d=n[14],x=n[3],v=n[7],y=n[11],E=n[15],S=s[0],T=s[4],C=s[8],w=s[12],_=s[1],I=s[5],N=s[9],tt=s[13],B=s[2],L=s[6],H=s[10],V=s[14],X=s[3],Y=s[7],lt=s[11],rt=s[15];return r[0]=o*S+a*_+l*B+c*X,r[4]=o*T+a*I+l*L+c*Y,r[8]=o*C+a*N+l*H+c*lt,r[12]=o*w+a*tt+l*V+c*rt,r[1]=f*S+m*_+p*B+A*X,r[5]=f*T+m*I+p*L+A*Y,r[9]=f*C+m*N+p*H+A*lt,r[13]=f*w+m*tt+p*V+A*rt,r[2]=g*S+h*_+u*B+d*X,r[6]=g*T+h*I+u*L+d*Y,r[10]=g*C+h*N+u*H+d*lt,r[14]=g*w+h*tt+u*V+d*rt,r[3]=x*S+v*_+y*B+E*X,r[7]=x*T+v*I+y*L+E*Y,r[11]=x*C+v*N+y*H+E*lt,r[15]=x*w+v*tt+y*V+E*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],m=t[6],p=t[10],A=t[14],g=t[3],h=t[7],u=t[11],d=t[15];return g*(+r*l*m-s*c*m-r*a*p+n*c*p+s*a*A-n*l*A)+h*(+e*l*A-e*c*p+r*o*p-s*o*A+s*c*f-r*l*f)+u*(+e*c*m-e*a*A-r*o*m+n*o*A+r*a*f-n*c*f)+d*(-s*a*f-e*l*m+e*a*p+s*o*m-n*o*p+n*l*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],m=t[9],p=t[10],A=t[11],g=t[12],h=t[13],u=t[14],d=t[15],x=m*u*c-h*p*c+h*l*A-a*u*A-m*l*d+a*p*d,v=g*p*c-f*u*c-g*l*A+o*u*A+f*l*d-o*p*d,y=f*h*c-g*m*c+g*a*A-o*h*A-f*a*d+o*m*d,E=g*m*l-f*h*l-g*a*p+o*h*p+f*a*u-o*m*u,S=e*x+n*v+s*y+r*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return t[0]=x*T,t[1]=(h*p*r-m*u*r-h*s*A+n*u*A+m*s*d-n*p*d)*T,t[2]=(a*u*r-h*l*r+h*s*c-n*u*c-a*s*d+n*l*d)*T,t[3]=(m*l*r-a*p*r-m*s*c+n*p*c+a*s*A-n*l*A)*T,t[4]=v*T,t[5]=(f*u*r-g*p*r+g*s*A-e*u*A-f*s*d+e*p*d)*T,t[6]=(g*l*r-o*u*r-g*s*c+e*u*c+o*s*d-e*l*d)*T,t[7]=(o*p*r-f*l*r+f*s*c-e*p*c-o*s*A+e*l*A)*T,t[8]=y*T,t[9]=(g*m*r-f*h*r-g*n*A+e*h*A+f*n*d-e*m*d)*T,t[10]=(o*h*r-g*a*r+g*n*c-e*h*c-o*n*d+e*a*d)*T,t[11]=(f*a*r-o*m*r-f*n*c+e*m*c+o*n*A-e*a*A)*T,t[12]=E*T,t[13]=(f*h*s-g*m*s+g*n*p-e*h*p-f*n*u+e*m*u)*T,t[14]=(g*a*s-o*h*s-g*n*l+e*h*l+o*n*u-e*a*u)*T,t[15]=(o*m*s-f*a*s+f*n*l-e*m*l-o*n*p+e*a*p)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,m=a+a,p=r*c,A=r*f,g=r*m,h=o*f,u=o*m,d=a*m,x=l*c,v=l*f,y=l*m,E=n.x,S=n.y,T=n.z;return s[0]=(1-(h+d))*E,s[1]=(A+y)*E,s[2]=(g-v)*E,s[3]=0,s[4]=(A-y)*S,s[5]=(1-(p+d))*S,s[6]=(u+x)*S,s[7]=0,s[8]=(g+v)*T,s[9]=(u-x)*T,s[10]=(1-(p+h))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=sr.set(s[0],s[1],s[2]).length(),o=sr.set(s[4],s[5],s[6]).length(),a=sr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ni.copy(this);let c=1/r,f=1/o,m=1/a;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=f,ni.elements[5]*=f,ni.elements[6]*=f,ni.elements[8]*=m,ni.elements[9]*=m,ni.elements[10]*=m,e.setFromRotationMatrix(ni),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Gi){let l=this.elements,c=2*r/(e-t),f=2*r/(n-s),m=(e+t)/(e-t),p=(n+s)/(n-s),A,g;if(a===Gi)A=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ba)A=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=A,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Gi){let l=this.elements,c=1/(e-t),f=1/(n-s),m=1/(o-r),p=(e+t)*c,A=(n+s)*f,g,h;if(a===Gi)g=(o+r)*m,h=-2*m;else if(a===ba)g=r*m,h=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-A,l[2]=0,l[6]=0,l[10]=h,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},sr=new F,ni=new ae,Ep=new F(0,0,0),bp=new F(1,1,1),$i=new F,Yo=new F,Un=new F,hh=new ae,uh=new nn,ai=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],m=s[2],p=s[6],A=s[10];switch(e){case"XYZ":this._y=Math.asin(cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,A),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-cn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,A),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(cn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,A),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-cn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,A),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(cn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,A));break;case"XZY":this._z=Math.asin(-cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,A),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uh.setFromEuler(this),this.setFromQuaternion(uh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var Ra=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sp=0,dh=new F,rr=new nn,zi=new ae,qo=new F,Zr=new F,Tp=new F,Pp=new nn,ph=new F(1,0,0),mh=new F(0,1,0),gh=new F(0,0,1),Cp={type:"added"},Rp={type:"removed"},Mn=class i extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new ai,n=new nn,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new ue}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.multiply(rr),this}rotateOnWorldAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.premultiply(rr),this}rotateX(t){return this.rotateOnAxis(ph,t)}rotateY(t){return this.rotateOnAxis(mh,t)}rotateZ(t){return this.rotateOnAxis(gh,t)}translateOnAxis(t,e){return dh.copy(t).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ph,t)}translateY(t){return this.translateOnAxis(mh,t)}translateZ(t){return this.translateOnAxis(gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qo.copy(t):qo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(Zr,qo,this.up):zi.lookAt(qo,Zr,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(zi),this.quaternion.premultiply(rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Cp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rp)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,Tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,Pp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),m=o(t.shapes),p=o(t.skeletons),A=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),m.length>0&&(n.shapes=m),p.length>0&&(n.skeletons=p),A.length>0&&(n.animations=A),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Mn.DEFAULT_UP=new F(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new F,Ni=new F,Ul=new F,Ui=new F,or=new F,ar=new F,Ah=new F,Fl=new F,Ol=new F,kl=new F,Ko=!1,gr=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ii.subVectors(t,e),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ii.subVectors(s,e),Ni.subVectors(n,e),Ul.subVectors(t,e);let o=ii.dot(ii),a=ii.dot(Ni),l=ii.dot(Ul),c=Ni.dot(Ni),f=Ni.dot(Ul),m=o*c-a*a;if(m===0)return r.set(0,0,0),null;let p=1/m,A=(c*l-a*f)*p,g=(o*f-a*l)*p;return r.set(1-A-g,g,A)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getUV(t,e,n,s,r,o,a,l){return Ko===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ko=!0),this.getInterpolation(t,e,n,s,r,o,a,l)}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(o,Ui.y),l.addScaledVector(a,Ui.z),l)}static isFrontFacing(t,e,n,s){return ii.subVectors(n,e),Ni.subVectors(t,e),ii.cross(Ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ii.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Ko===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ko=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;or.subVectors(s,n),ar.subVectors(r,n),Fl.subVectors(t,n);let l=or.dot(Fl),c=ar.dot(Fl);if(l<=0&&c<=0)return e.copy(n);Ol.subVectors(t,s);let f=or.dot(Ol),m=ar.dot(Ol);if(f>=0&&m<=f)return e.copy(s);let p=l*m-f*c;if(p<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(n).addScaledVector(or,o);kl.subVectors(t,r);let A=or.dot(kl),g=ar.dot(kl);if(g>=0&&A<=g)return e.copy(r);let h=A*c-l*g;if(h<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(ar,a);let u=f*g-A*m;if(u<=0&&m-f>=0&&A-g>=0)return Ah.subVectors(r,s),a=(m-f)/(m-f+(A-g)),e.copy(s).addScaledVector(Ah,a);let d=1/(u+h+p);return o=h*d,a=p*d,e.copy(n).addScaledVector(or,o).addScaledVector(ar,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},Zo={h:0,s:0,l:0};function Gl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Be.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Be.workingColorSpace){return this.r=t,this.g=e,this.b=n,Be.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Be.workingColorSpace){if(t=vp(t,1),e=cn(e,0,1),n=cn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Gl(o,r,t+1/3),this.g=Gl(o,r,t),this.b=Gl(o,r,t-1/3)}return Be.toWorkingColorSpace(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=xu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wr(t.r),this.g=wr(t.g),this.b=wr(t.b),this}copyLinearToSRGB(t){return this.r=Rl(t.r),this.g=Rl(t.g),this.b=Rl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return Be.fromWorkingColorSpace(xn.copy(this),t),Math.round(cn(xn.r*255,0,255))*65536+Math.round(cn(xn.g*255,0,255))*256+Math.round(cn(xn.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Be.workingColorSpace){Be.fromWorkingColorSpace(xn.copy(this),e);let n=xn.r,s=xn.g,r=xn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let m=o-a;switch(c=f<=.5?m/(o+a):m/(2-o-a),o){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=Be.workingColorSpace){return Be.fromWorkingColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=Ve){Be.fromWorkingColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,s=xn.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ts),this.setHSL(ts.h+t,ts.s+e,ts.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ts),t.getHSL(Zo);let n=Pl(ts.h,Zo.h,e),s=Pl(ts.s,Zo.s,e),r=Pl(ts.l,Zo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new jt;jt.NAMES=xu;var Dp=0,Ci=class extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Is(),this.name="",this.type="Material",this.blending=yr,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ic,this.blendDst=sc,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=va,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$s,this.stencilZFail=$s,this.stencilZPass=$s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==yr&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ic&&(n.blendSrc=this.blendSrc),this.blendDst!==sc&&(n.blendDst=this.blendDst),this.blendEquation!==ws&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==va&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Da=class extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qe=new F,jo=new At,He=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ea,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ki,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)jo.fromBufferAttribute(this,e),jo.applyMatrix3(t),this.setXY(e,jo.x,jo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Yr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Hn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array),s=Hn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array),s=Hn(s,this.array),r=Hn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ea&&(t.usage=this.usage),t}};var Ba=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var La=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}};var Bp=0,Wn=new ae,Vl=new Mn,lr=new F,Fn=new Pi,jr=new Pi,ln=new F,ve=class i extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vu(t)?La:Ba)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return Vl.lookAt(t),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new $t(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];jr.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(Fn.min,jr.min),Fn.expandByPoint(ln),ln.addVectors(Fn.max,jr.max),Fn.expandByPoint(ln)):(Fn.expandByPoint(jr.min),Fn.expandByPoint(jr.max))}Fn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ln.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ln));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)ln.fromBufferAttribute(a,c),l&&(lr.fromBufferAttribute(t,c),ln.add(lr)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],f=[];for(let _=0;_<a;_++)c[_]=new F,f[_]=new F;let m=new F,p=new F,A=new F,g=new At,h=new At,u=new At,d=new F,x=new F;function v(_,I,N){m.fromArray(s,_*3),p.fromArray(s,I*3),A.fromArray(s,N*3),g.fromArray(o,_*2),h.fromArray(o,I*2),u.fromArray(o,N*2),p.sub(m),A.sub(m),h.sub(g),u.sub(g);let tt=1/(h.x*u.y-u.x*h.y);isFinite(tt)&&(d.copy(p).multiplyScalar(u.y).addScaledVector(A,-h.y).multiplyScalar(tt),x.copy(A).multiplyScalar(h.x).addScaledVector(p,-u.x).multiplyScalar(tt),c[_].add(d),c[I].add(d),c[N].add(d),f[_].add(x),f[I].add(x),f[N].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:n.length}]);for(let _=0,I=y.length;_<I;++_){let N=y[_],tt=N.start,B=N.count;for(let L=tt,H=tt+B;L<H;L+=3)v(n[L+0],n[L+1],n[L+2])}let E=new F,S=new F,T=new F,C=new F;function w(_){T.fromArray(r,_*3),C.copy(T);let I=c[_];E.copy(I),E.sub(T.multiplyScalar(T.dot(I))).normalize(),S.crossVectors(C,I);let tt=S.dot(f[_])<0?-1:1;l[_*4]=E.x,l[_*4+1]=E.y,l[_*4+2]=E.z,l[_*4+3]=tt}for(let _=0,I=y.length;_<I;++_){let N=y[_],tt=N.start,B=N.count;for(let L=tt,H=tt+B;L<H;L+=3)w(n[L+0]),w(n[L+1]),w(n[L+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,A=n.count;p<A;p++)n.setXYZ(p,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,f=new F,m=new F;if(t)for(let p=0,A=t.count;p<A;p+=3){let g=t.getX(p+0),h=t.getX(p+1),u=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,h),o.fromBufferAttribute(e,u),f.subVectors(o,r),m.subVectors(s,r),f.cross(m),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,h),c.fromBufferAttribute(n,u),a.add(f),l.add(f),c.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(h,l.x,l.y,l.z),n.setXYZ(u,c.x,c.y,c.z)}else for(let p=0,A=e.count;p<A;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),f.subVectors(o,r),m.subVectors(s,r),f.cross(m),n.setXYZ(p+0,f.x,f.y,f.z),n.setXYZ(p+1,f.x,f.y,f.z),n.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,m=a.normalized,p=new c.constructor(l.length*f),A=0,g=0;for(let h=0,u=l.length;h<u;h++){a.isInterleavedBufferAttribute?A=l[h]*a.data.stride+a.offset:A=l[h]*f;for(let d=0;d<f;d++)p[g++]=c[A++]}return new He(p,f,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,m=c.length;f<m;f++){let p=c[f],A=t(p,n);l.push(A)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let m=0,p=c.length;m<p;m++){let A=c[m];f.push(A.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],m=r[c];for(let p=0,A=m.length;p<A;p++)f.push(m[p].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vh=new ae,vs=new oo,$o=new _n,xh=new F,cr=new F,fr=new F,hr=new F,Xl=new F,ta=new F,ea=new At,na=new At,ia=new At,yh=new F,wh=new F,_h=new F,sa=new F,ra=new F,se=class extends Mn{constructor(t=new ve,e=new Da){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ta.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=a[l],m=r[l];f!==0&&(Xl.fromBufferAttribute(m,t),o?ta.addScaledVector(Xl,f):ta.addScaledVector(Xl.sub(e),f))}e.add(ta)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!($o.containsPoint(vs.origin)===!1&&(vs.intersectSphere($o,xh)===null||vs.origin.distanceToSquared(xh)>(t.far-t.near)**2))&&(vh.copy(r).invert(),vs.copy(t.ray).applyMatrix4(vh),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,m=r.attributes.normal,p=r.groups,A=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,h=p.length;g<h;g++){let u=p[g],d=o[u.materialIndex],x=Math.max(u.start,A.start),v=Math.min(a.count,Math.min(u.start+u.count,A.start+A.count));for(let y=x,E=v;y<E;y+=3){let S=a.getX(y),T=a.getX(y+1),C=a.getX(y+2);s=oa(this,d,t,n,c,f,m,S,T,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let g=Math.max(0,A.start),h=Math.min(a.count,A.start+A.count);for(let u=g,d=h;u<d;u+=3){let x=a.getX(u),v=a.getX(u+1),y=a.getX(u+2);s=oa(this,o,t,n,c,f,m,x,v,y),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,h=p.length;g<h;g++){let u=p[g],d=o[u.materialIndex],x=Math.max(u.start,A.start),v=Math.min(l.count,Math.min(u.start+u.count,A.start+A.count));for(let y=x,E=v;y<E;y+=3){let S=y,T=y+1,C=y+2;s=oa(this,d,t,n,c,f,m,S,T,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let g=Math.max(0,A.start),h=Math.min(l.count,A.start+A.count);for(let u=g,d=h;u<d;u+=3){let x=u,v=u+1,y=u+2;s=oa(this,o,t,n,c,f,m,x,v,y),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}};function Lp(i,t,e,n,s,r,o,a){let l;if(t.side===wn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===si,a),l===null)return null;ra.copy(a),ra.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ra);return c<e.near||c>e.far?null:{distance:c,point:ra.clone(),object:i}}function oa(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,cr),i.getVertexPosition(l,fr),i.getVertexPosition(c,hr);let f=Lp(i,t,e,n,cr,fr,hr,sa);if(f){s&&(ea.fromBufferAttribute(s,a),na.fromBufferAttribute(s,l),ia.fromBufferAttribute(s,c),f.uv=gr.getInterpolation(sa,cr,fr,hr,ea,na,ia,new At)),r&&(ea.fromBufferAttribute(r,a),na.fromBufferAttribute(r,l),ia.fromBufferAttribute(r,c),f.uv1=gr.getInterpolation(sa,cr,fr,hr,ea,na,ia,new At),f.uv2=f.uv1),o&&(yh.fromBufferAttribute(o,a),wh.fromBufferAttribute(o,l),_h.fromBufferAttribute(o,c),f.normal=gr.getInterpolation(sa,cr,fr,hr,yh,wh,_h,new F),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new F,materialIndex:0};gr.getNormal(cr,fr,hr,m.normal),f.face=m}return f}var kn=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],m=[],p=0,A=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(m,2));function g(h,u,d,x,v,y,E,S,T,C,w){let _=y/T,I=E/C,N=y/2,tt=E/2,B=S/2,L=T+1,H=C+1,V=0,X=0,Y=new F;for(let lt=0;lt<H;lt++){let rt=lt*I-tt;for(let pt=0;pt<L;pt++){let q=pt*_-N;Y[h]=q*x,Y[u]=rt*v,Y[d]=B,c.push(Y.x,Y.y,Y.z),Y[h]=0,Y[u]=0,Y[d]=S>0?1:-1,f.push(Y.x,Y.y,Y.z),m.push(pt/T),m.push(1-lt/C),V+=1}}for(let lt=0;lt<C;lt++)for(let rt=0;rt<T;rt++){let pt=p+rt+L*lt,q=p+rt+L*(lt+1),O=p+(rt+1)+L*(lt+1),vt=p+(rt+1)+L*lt;l.push(pt,q,vt),l.push(q,O,vt),X+=6}a.addGroup(A,X,w),A+=X,p+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Sr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Cn(i){let t={};for(let e=0;e<i.length;e++){let n=Sr(i[e]);for(let s in n)t[s]=n[s]}return t}function Ip(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yu(i){return i.getRenderTarget()===null?i.outputColorSpace:Be.workingColorSpace}var Hp={clone:Sr,merge:Cn},zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Np=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zp,this.fragmentShader=Np,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Sr(t.uniforms),this.uniformsGroups=Ip(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ia=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Gi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yn=class extends Ia{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Tl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lc*2*Math.atan(Math.tan(Tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Tl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ur=-90,dr=1,ao=class extends Mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(ur,dr,t,e);s.layers=this.layers,this.add(s);let r=new yn(ur,dr,t,e);r.layers=this.layers,this.add(r);let o=new yn(ur,dr,t,e);o.layers=this.layers,this.add(o);let a=new yn(ur,dr,t,e);a.layers=this.layers,this.add(a);let l=new yn(ur,dr,t,e);l.layers=this.layers,this.add(l);let c=new yn(ur,dr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ba)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,m=t.getRenderTarget(),p=t.getActiveCubeFace(),A=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let h=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=h,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(m,p,A),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ha=class extends en{constructor(t,e,n,s,r,o,a,l,c,f){t=t!==void 0?t:[],e=e!==void 0?e:Mr,super(t,e,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},lo=class extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(eo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===bs?Ve:Qn),this.texture=new Ha(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Le}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new kn(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:Sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:es});r.uniforms.tEquirect.value=e;let o=new se(s,r),a=e.minFilter;return e.minFilter===Ts&&(e.minFilter=Le),new ao(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Wl=new F,Up=new F,Fp=new ue,Oi=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Wl.subVectors(n,e).cross(Up.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Wl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Fp.getNormalMatrix(t),s=this.coplanarPoint(Wl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},xs=new _n,aa=new F,Cs=class{constructor(t=new Oi,e=new Oi,n=new Oi,s=new Oi,r=new Oi,o=new Oi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],f=s[5],m=s[6],p=s[7],A=s[8],g=s[9],h=s[10],u=s[11],d=s[12],x=s[13],v=s[14],y=s[15];if(n[0].setComponents(l-r,p-c,u-A,y-d).normalize(),n[1].setComponents(l+r,p+c,u+A,y+d).normalize(),n[2].setComponents(l+o,p+f,u+g,y+x).normalize(),n[3].setComponents(l-o,p-f,u-g,y-x).normalize(),n[4].setComponents(l-a,p-m,u-h,y-v).normalize(),e===Gi)n[5].setComponents(l+a,p+m,u+h,y+v).normalize();else if(e===ba)n[5].setComponents(a,m,h,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){return xs.center.set(0,0,0),xs.radius=.7071067811865476,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(aa.x=s.normal.x>0?t.max.x:t.min.x,aa.y=s.normal.y>0?t.max.y:t.min.y,aa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(aa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function wu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Op(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,f){let m=c.array,p=c.usage,A=m.byteLength,g=i.createBuffer();i.bindBuffer(f,g),i.bufferData(f,m,p),c.onUploadCallback();let h;if(m instanceof Float32Array)h=i.FLOAT;else if(m instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)h=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else h=i.UNSIGNED_SHORT;else if(m instanceof Int16Array)h=i.SHORT;else if(m instanceof Uint32Array)h=i.UNSIGNED_INT;else if(m instanceof Int32Array)h=i.INT;else if(m instanceof Int8Array)h=i.BYTE;else if(m instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:g,type:h,bytesPerElement:m.BYTES_PER_ELEMENT,version:c.version,size:A}}function r(c,f,m){let p=f.array,A=f._updateRange,g=f.updateRanges;if(i.bindBuffer(m,c),A.count===-1&&g.length===0&&i.bufferSubData(m,0,p),g.length!==0){for(let h=0,u=g.length;h<u;h++){let d=g[h];e?i.bufferSubData(m,d.start*p.BYTES_PER_ELEMENT,p,d.start,d.count):i.bufferSubData(m,d.start*p.BYTES_PER_ELEMENT,p.subarray(d.start,d.start+d.count))}f.clearUpdateRanges()}A.count!==-1&&(e?i.bufferSubData(m,A.offset*p.BYTES_PER_ELEMENT,p,A.offset,A.count):i.bufferSubData(m,A.offset*p.BYTES_PER_ELEMENT,p.subarray(A.offset,A.offset+A.count)),A.count=-1),f.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let f=n.get(c);f&&(i.deleteBuffer(f.buffer),n.delete(c))}function l(c,f){if(c.isGLBufferAttribute){let p=n.get(c);(!p||p.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let m=n.get(c);if(m===void 0)n.set(c,s(c,f));else if(m.version<c.version){if(m.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,c,f),m.version=c.version}}return{get:o,remove:a,update:l}}var fn=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,m=t/a,p=e/l,A=[],g=[],h=[],u=[];for(let d=0;d<f;d++){let x=d*p-o;for(let v=0;v<c;v++){let y=v*m-r;g.push(y,-x,0),h.push(0,0,1),u.push(v/a),u.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<a;x++){let v=x+c*d,y=x+c*(d+1),E=x+1+c*(d+1),S=x+1+c*d;A.push(v,y,S),A.push(y,E,S)}this.setIndex(A),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Qp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qp=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Zp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$p=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,t0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,e0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,f0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,h0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,u0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A0="gl_FragColor = linearToOutputTexel( gl_FragColor );",v0=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,x0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,w0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,E0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,T0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,P0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,C0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,R0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,I0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,H0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,O0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,k0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,G0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,V0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,X0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,J0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,K0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Z0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,em=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,nm=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,sm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,bm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Pm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Im=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Hm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,km=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Jm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Ym=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,qm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$m=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,eg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ng=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ig=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,rg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,og=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ag=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,hg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ug=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,mg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ag=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,vg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,le={alphahash_fragment:kp,alphahash_pars_fragment:Gp,alphamap_fragment:Vp,alphamap_pars_fragment:Xp,alphatest_fragment:Wp,alphatest_pars_fragment:Qp,aomap_fragment:Jp,aomap_pars_fragment:Yp,batching_pars_vertex:qp,batching_vertex:Kp,begin_vertex:Zp,beginnormal_vertex:jp,bsdfs:$p,iridescence_fragment:t0,bumpmap_pars_fragment:e0,clipping_planes_fragment:n0,clipping_planes_pars_fragment:i0,clipping_planes_pars_vertex:s0,clipping_planes_vertex:r0,color_fragment:o0,color_pars_fragment:a0,color_pars_vertex:l0,color_vertex:c0,common:f0,cube_uv_reflection_fragment:h0,defaultnormal_vertex:u0,displacementmap_pars_vertex:d0,displacementmap_vertex:p0,emissivemap_fragment:m0,emissivemap_pars_fragment:g0,colorspace_fragment:A0,colorspace_pars_fragment:v0,envmap_fragment:x0,envmap_common_pars_fragment:y0,envmap_pars_fragment:w0,envmap_pars_vertex:_0,envmap_physical_pars_fragment:I0,envmap_vertex:M0,fog_vertex:E0,fog_pars_vertex:b0,fog_fragment:S0,fog_pars_fragment:T0,gradientmap_pars_fragment:P0,lightmap_fragment:C0,lightmap_pars_fragment:R0,lights_lambert_fragment:D0,lights_lambert_pars_fragment:B0,lights_pars_begin:L0,lights_toon_fragment:H0,lights_toon_pars_fragment:z0,lights_phong_fragment:N0,lights_phong_pars_fragment:U0,lights_physical_fragment:F0,lights_physical_pars_fragment:O0,lights_fragment_begin:k0,lights_fragment_maps:G0,lights_fragment_end:V0,logdepthbuf_fragment:X0,logdepthbuf_pars_fragment:W0,logdepthbuf_pars_vertex:Q0,logdepthbuf_vertex:J0,map_fragment:Y0,map_pars_fragment:q0,map_particle_fragment:K0,map_particle_pars_fragment:Z0,metalnessmap_fragment:j0,metalnessmap_pars_fragment:$0,morphcolor_vertex:tm,morphnormal_vertex:em,morphtarget_pars_vertex:nm,morphtarget_vertex:im,normal_fragment_begin:sm,normal_fragment_maps:rm,normal_pars_fragment:om,normal_pars_vertex:am,normal_vertex:lm,normalmap_pars_fragment:cm,clearcoat_normal_fragment_begin:fm,clearcoat_normal_fragment_maps:hm,clearcoat_pars_fragment:um,iridescence_pars_fragment:dm,opaque_fragment:pm,packing:mm,premultiplied_alpha_fragment:gm,project_vertex:Am,dithering_fragment:vm,dithering_pars_fragment:xm,roughnessmap_fragment:ym,roughnessmap_pars_fragment:wm,shadowmap_pars_fragment:_m,shadowmap_pars_vertex:Mm,shadowmap_vertex:Em,shadowmask_pars_fragment:bm,skinbase_vertex:Sm,skinning_pars_vertex:Tm,skinning_vertex:Pm,skinnormal_vertex:Cm,specularmap_fragment:Rm,specularmap_pars_fragment:Dm,tonemapping_fragment:Bm,tonemapping_pars_fragment:Lm,transmission_fragment:Im,transmission_pars_fragment:Hm,uv_pars_fragment:zm,uv_pars_vertex:Nm,uv_vertex:Um,worldpos_vertex:Fm,background_vert:Om,background_frag:km,backgroundCube_vert:Gm,backgroundCube_frag:Vm,cube_vert:Xm,cube_frag:Wm,depth_vert:Qm,depth_frag:Jm,distanceRGBA_vert:Ym,distanceRGBA_frag:qm,equirect_vert:Km,equirect_frag:Zm,linedashed_vert:jm,linedashed_frag:$m,meshbasic_vert:tg,meshbasic_frag:eg,meshlambert_vert:ng,meshlambert_frag:ig,meshmatcap_vert:sg,meshmatcap_frag:rg,meshnormal_vert:og,meshnormal_frag:ag,meshphong_vert:lg,meshphong_frag:cg,meshphysical_vert:fg,meshphysical_frag:hg,meshtoon_vert:ug,meshtoon_frag:dg,points_vert:pg,points_frag:mg,shadow_vert:gg,shadow_frag:Ag,sprite_vert:vg,sprite_frag:xg},St={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},Si={basic:{uniforms:Cn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Cn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new jt(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Cn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Cn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Cn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new jt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Cn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Cn([St.points,St.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Cn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Cn([St.common,St.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Cn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Cn([St.sprite,St.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:Cn([St.common,St.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:Cn([St.lights,St.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Si.physical={uniforms:Cn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var la={r:0,b:0,g:0};function yg(i,t,e,n,s,r,o){let a=new jt(0),l=r===!0?0:1,c,f,m=null,p=0,A=null;function g(u,d){let x=!1,v=d.isScene===!0?d.background:null;v&&v.isTexture&&(v=(d.backgroundBlurriness>0?e:t).get(v)),v===null?h(a,l):v&&v.isColor&&(h(v,1),x=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Za)?(f===void 0&&(f=new se(new kn(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:Sr(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(E,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),f.material.uniforms.envMap.value=v,f.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,f.material.toneMapped=Be.getTransfer(v.colorSpace)!==Oe,(m!==v||p!==v.version||A!==i.toneMapping)&&(f.material.needsUpdate=!0,m=v,p=v.version,A=i.toneMapping),f.layers.enableAll(),u.unshift(f,f.geometry,f.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new se(new fn(2,2),new Rn({name:"BackgroundMaterial",uniforms:Sr(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=Be.getTransfer(v.colorSpace)!==Oe,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(m!==v||p!==v.version||A!==i.toneMapping)&&(c.material.needsUpdate=!0,m=v,p=v.version,A=i.toneMapping),c.layers.enableAll(),u.unshift(c,c.geometry,c.material,0,0,null))}function h(u,d){u.getRGB(la,yu(i)),n.buffers.color.setClear(la.r,la.g,la.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(u,d=1){a.set(u),l=d,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(u){l=u,h(a,l)},render:g}}function wg(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=u(null),c=l,f=!1;function m(B,L,H,V,X){let Y=!1;if(o){let lt=h(V,H,L);c!==lt&&(c=lt,A(c.object)),Y=d(B,V,H,X),Y&&x(B,V,H,X)}else{let lt=L.wireframe===!0;(c.geometry!==V.id||c.program!==H.id||c.wireframe!==lt)&&(c.geometry=V.id,c.program=H.id,c.wireframe=lt,Y=!0)}X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(Y||f)&&(f=!1,C(B,L,H,V),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function p(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function A(B){return n.isWebGL2?i.bindVertexArray(B):r.bindVertexArrayOES(B)}function g(B){return n.isWebGL2?i.deleteVertexArray(B):r.deleteVertexArrayOES(B)}function h(B,L,H){let V=H.wireframe===!0,X=a[B.id];X===void 0&&(X={},a[B.id]=X);let Y=X[L.id];Y===void 0&&(Y={},X[L.id]=Y);let lt=Y[V];return lt===void 0&&(lt=u(p()),Y[V]=lt),lt}function u(B){let L=[],H=[],V=[];for(let X=0;X<s;X++)L[X]=0,H[X]=0,V[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:H,attributeDivisors:V,object:B,attributes:{},index:null}}function d(B,L,H,V){let X=c.attributes,Y=L.attributes,lt=0,rt=H.getAttributes();for(let pt in rt)if(rt[pt].location>=0){let O=X[pt],vt=Y[pt];if(vt===void 0&&(pt==="instanceMatrix"&&B.instanceMatrix&&(vt=B.instanceMatrix),pt==="instanceColor"&&B.instanceColor&&(vt=B.instanceColor)),O===void 0||O.attribute!==vt||vt&&O.data!==vt.data)return!0;lt++}return c.attributesNum!==lt||c.index!==V}function x(B,L,H,V){let X={},Y=L.attributes,lt=0,rt=H.getAttributes();for(let pt in rt)if(rt[pt].location>=0){let O=Y[pt];O===void 0&&(pt==="instanceMatrix"&&B.instanceMatrix&&(O=B.instanceMatrix),pt==="instanceColor"&&B.instanceColor&&(O=B.instanceColor));let vt={};vt.attribute=O,O&&O.data&&(vt.data=O.data),X[pt]=vt,lt++}c.attributes=X,c.attributesNum=lt,c.index=V}function v(){let B=c.newAttributes;for(let L=0,H=B.length;L<H;L++)B[L]=0}function y(B){E(B,0)}function E(B,L){let H=c.newAttributes,V=c.enabledAttributes,X=c.attributeDivisors;H[B]=1,V[B]===0&&(i.enableVertexAttribArray(B),V[B]=1),X[B]!==L&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](B,L),X[B]=L)}function S(){let B=c.newAttributes,L=c.enabledAttributes;for(let H=0,V=L.length;H<V;H++)L[H]!==B[H]&&(i.disableVertexAttribArray(H),L[H]=0)}function T(B,L,H,V,X,Y,lt){lt===!0?i.vertexAttribIPointer(B,L,H,X,Y):i.vertexAttribPointer(B,L,H,V,X,Y)}function C(B,L,H,V){if(n.isWebGL2===!1&&(B.isInstancedMesh||V.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let X=V.attributes,Y=H.getAttributes(),lt=L.defaultAttributeValues;for(let rt in Y){let pt=Y[rt];if(pt.location>=0){let q=X[rt];if(q===void 0&&(rt==="instanceMatrix"&&B.instanceMatrix&&(q=B.instanceMatrix),rt==="instanceColor"&&B.instanceColor&&(q=B.instanceColor)),q!==void 0){let O=q.normalized,vt=q.itemSize,Pt=e.get(q);if(Pt===void 0)continue;let Et=Pt.buffer,Ft=Pt.type,Lt=Pt.bytesPerElement,Dt=n.isWebGL2===!0&&(Ft===i.INT||Ft===i.UNSIGNED_INT||q.gpuType===lu);if(q.isInterleavedBufferAttribute){let st=q.data,D=st.stride,j=q.offset;if(st.isInstancedInterleavedBuffer){for(let K=0;K<pt.locationSize;K++)E(pt.location+K,st.meshPerAttribute);B.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let K=0;K<pt.locationSize;K++)y(pt.location+K);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let K=0;K<pt.locationSize;K++)T(pt.location+K,vt/pt.locationSize,Ft,O,D*Lt,(j+vt/pt.locationSize*K)*Lt,Dt)}else{if(q.isInstancedBufferAttribute){for(let st=0;st<pt.locationSize;st++)E(pt.location+st,q.meshPerAttribute);B.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let st=0;st<pt.locationSize;st++)y(pt.location+st);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let st=0;st<pt.locationSize;st++)T(pt.location+st,vt/pt.locationSize,Ft,O,vt*Lt,vt/pt.locationSize*st*Lt,Dt)}}else if(lt!==void 0){let O=lt[rt];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(pt.location,O);break;case 3:i.vertexAttrib3fv(pt.location,O);break;case 4:i.vertexAttrib4fv(pt.location,O);break;default:i.vertexAttrib1fv(pt.location,O)}}}}S()}function w(){N();for(let B in a){let L=a[B];for(let H in L){let V=L[H];for(let X in V)g(V[X].object),delete V[X];delete L[H]}delete a[B]}}function _(B){if(a[B.id]===void 0)return;let L=a[B.id];for(let H in L){let V=L[H];for(let X in V)g(V[X].object),delete V[X];delete L[H]}delete a[B.id]}function I(B){for(let L in a){let H=a[L];if(H[B.id]===void 0)continue;let V=H[B.id];for(let X in V)g(V[X].object),delete V[X];delete H[B.id]}}function N(){tt(),f=!0,c!==l&&(c=l,A(c.object))}function tt(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:m,reset:N,resetDefaultState:tt,dispose:w,releaseStatesOfGeometry:_,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:y,disableUnusedAttributes:S}}function _g(i,t,e,n){let s=n.isWebGL2,r;function o(f){r=f}function a(f,m){i.drawArrays(r,f,m),e.update(m,r,1)}function l(f,m,p){if(p===0)return;let A,g;if(s)A=i,g="drawArraysInstanced";else if(A=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",A===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}A[g](r,f,m,p),e.update(m,r,p)}function c(f,m,p){if(p===0)return;let A=t.get("WEBGL_multi_draw");if(A===null)for(let g=0;g<p;g++)this.render(f[g],m[g]);else{A.multiDrawArraysWEBGL(r,f,0,m,0,p);let g=0;for(let h=0;h<p;h++)g+=m[h];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Mg(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),f=e.logarithmicDepthBuffer===!0,m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),u=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=p>0,y=o||t.has("OES_texture_float"),E=v&&y,S=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:f,maxTextures:m,maxVertexTextures:p,maxTextureSize:A,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:u,maxVaryings:d,maxFragmentUniforms:x,vertexTextures:v,floatFragmentTextures:y,floatVertexTextures:E,maxSamples:S}}function Eg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Oi,a=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let A=m.length!==0||p||n!==0||s;return s=p,n=m.length,A},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,p){e=f(m,p,0)},this.setState=function(m,p,A){let g=m.clippingPlanes,h=m.clipIntersection,u=m.clipShadows,d=i.get(m);if(!s||g===null||g.length===0||r&&!u)r?f(null):c();else{let x=r?0:n,v=x*4,y=d.clippingState||null;l.value=y,y=f(g,p,v,A);for(let E=0;E!==v;++E)y[E]=e[E];d.clippingState=y,this.numIntersection=h?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(m,p,A,g){let h=m!==null?m.length:0,u=null;if(h!==0){if(u=l.value,g!==!0||u===null){let d=A+h*4,x=p.matrixWorldInverse;a.getNormalMatrix(x),(u===null||u.length<d)&&(u=new Float32Array(d));for(let v=0,y=A;v!==h;++v,y+=4)o.copy(m[v]).applyMatrix4(x,a),o.normal.toArray(u,y),u[y+3]=o.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=h,t.numIntersection=0,u}}function bg(i){let t=new WeakMap;function e(o,a){return a===ro?o.mapping=Mr:a===rc&&(o.mapping=Er),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ro||a===rc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new lo(l.height/2);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Tr=class extends Ia{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ar=4,Mh=[.125,.215,.35,.446,.526,.582],_s=20,Ql=new Tr,Eh=new jt,Jl=null,Yl=0,ql=0,ys=(1+Math.sqrt(5))/2,pr=1/ys,bh=[new F(1,1,1),new F(-1,1,1),new F(1,1,-1),new F(-1,1,-1),new F(0,ys,pr),new F(0,ys,-pr),new F(pr,0,ys),new F(-pr,0,ys),new F(ys,pr,0),new F(-ys,pr,0)],Pr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Jl=this._renderer.getRenderTarget(),Yl=this._renderer.getActiveCubeFace(),ql=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ph(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Jl,Yl,ql),t.scissorTest=!1,ca(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Mr||t.mapping===Er?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Jl=this._renderer.getRenderTarget(),Yl=this._renderer.getActiveCubeFace(),ql=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Le,minFilter:Le,generateMipmaps:!1,type:oi,format:zn,colorSpace:Vi,depthBuffer:!1},s=Sh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sg(r)),this._blurMaterial=Tg(r,t,e)}return s}_compileMaterial(t){let e=new se(this._lodPlanes[0],t);this._renderer.compile(e,Ql)}_sceneToCubeUV(t,e,n,s){let a=new yn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,m=f.autoClear,p=f.toneMapping;f.getClearColor(Eh),f.toneMapping=ns,f.autoClear=!1;let A=new Da({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),g=new se(new kn,A),h=!1,u=t.background;u?u.isColor&&(A.color.copy(u),t.background=null,h=!0):(A.color.copy(Eh),h=!0);for(let d=0;d<6;d++){let x=d%3;x===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):x===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let v=this._cubeSize;ca(s,x*v,d>2?v:0,v,v),f.setRenderTarget(s),h&&f.render(g,a),f.render(t,a)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=p,f.autoClear=m,t.background=u}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Mr||t.mapping===Er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ph()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Th());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new se(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ca(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ql)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=bh[(s-1)%bh.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,m=new se(this._lodPlanes[s],c),p=c.uniforms,A=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*A):2*Math.PI/(2*_s-1),h=r/g,u=isFinite(r)?1+Math.floor(f*h):_s;u>_s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${_s}`);let d=[],x=0;for(let T=0;T<_s;++T){let C=T/h,w=Math.exp(-C*C/2);d.push(w),T===0?x+=w:T<u&&(x+=2*w)}for(let T=0;T<d.length;T++)d[T]=d[T]/x;p.envMap.value=t.texture,p.samples.value=u,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:v}=this;p.dTheta.value=g,p.mipInt.value=v-n;let y=this._sizeLods[s],E=3*y*(s>v-Ar?s-v+Ar:0),S=4*(this._cubeSize-y);ca(e,E,S,3*y,2*y),l.setRenderTarget(e),l.render(m,Ql)}};function Sg(i){let t=[],e=[],n=[],s=i,r=i-Ar+1+Mh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ar?l=Mh[o-i+Ar-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),f=-c,m=1+c,p=[f,f,m,f,m,m,f,f,m,m,f,m],A=6,g=6,h=3,u=2,d=1,x=new Float32Array(h*g*A),v=new Float32Array(u*g*A),y=new Float32Array(d*g*A);for(let S=0;S<A;S++){let T=S%3*2/3-1,C=S>2?0:-1,w=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];x.set(w,h*g*S),v.set(p,u*g*S);let _=[S,S,S,S,S,S];y.set(_,d*g*S)}let E=new ve;E.setAttribute("position",new He(x,h)),E.setAttribute("uv",new He(v,u)),E.setAttribute("faceIndex",new He(y,d)),t.push(E),s>Ar&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Sh(i,t,e){let n=new Nn(i,t,e);return n.texture.mapping=Za,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ca(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Tg(i,t,e){let n=new Float32Array(_s),s=new F(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function Th(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function Ph(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function Jc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Pg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ro||l===rc,f=l===Mr||l===Er;if(c||f)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let m=t.get(a);return e===null&&(e=new Pr(i)),m=c?e.fromEquirectangular(a,m):e.fromCubemap(a,m),t.set(a,m),m.texture}else{if(t.has(a))return t.get(a).texture;{let m=a.image;if(c&&m&&m.height>0||f&&m&&s(m)){e===null&&(e=new Pr(i));let p=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,p),a.addEventListener("dispose",r),p.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Cg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Rg(i,t,e,n){let s={},r=new WeakMap;function o(m){let p=m.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);for(let g in p.morphAttributes){let h=p.morphAttributes[g];for(let u=0,d=h.length;u<d;u++)t.remove(h[u])}p.removeEventListener("dispose",o),delete s[p.id];let A=r.get(p);A&&(t.remove(A),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(m,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(m){let p=m.attributes;for(let g in p)t.update(p[g],i.ARRAY_BUFFER);let A=m.morphAttributes;for(let g in A){let h=A[g];for(let u=0,d=h.length;u<d;u++)t.update(h[u],i.ARRAY_BUFFER)}}function c(m){let p=[],A=m.index,g=m.attributes.position,h=0;if(A!==null){let x=A.array;h=A.version;for(let v=0,y=x.length;v<y;v+=3){let E=x[v+0],S=x[v+1],T=x[v+2];p.push(E,S,S,T,T,E)}}else if(g!==void 0){let x=g.array;h=g.version;for(let v=0,y=x.length/3-1;v<y;v+=3){let E=v+0,S=v+1,T=v+2;p.push(E,S,S,T,T,E)}}else return;let u=new(vu(p)?La:Ba)(p,1);u.version=h;let d=r.get(m);d&&t.remove(d),r.set(m,u)}function f(m){let p=r.get(m);if(p){let A=m.index;A!==null&&p.version<A.version&&c(m)}else c(m);return r.get(m)}return{get:a,update:l,getWireframeAttribute:f}}function Dg(i,t,e,n){let s=n.isWebGL2,r;function o(A){r=A}let a,l;function c(A){a=A.type,l=A.bytesPerElement}function f(A,g){i.drawElements(r,g,a,A*l),e.update(g,r,1)}function m(A,g,h){if(h===0)return;let u,d;if(s)u=i,d="drawElementsInstanced";else if(u=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",u===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[d](r,g,a,A*l,h),e.update(g,r,h)}function p(A,g,h){if(h===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<h;d++)this.render(A[d]/l,g[d]);else{u.multiDrawElementsWEBGL(r,g,0,a,A,0,h);let d=0;for(let x=0;x<h;x++)d+=g[x];e.update(d,r,1)}}this.setMode=o,this.setIndex=c,this.render=f,this.renderInstances=m,this.renderMultiDraw=p}function Bg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Lg(i,t){return i[0]-t[0]}function Ig(i,t){return Math.abs(t[1])-Math.abs(i[1])}function Hg(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new ke,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,f,m){let p=c.morphTargetInfluences;if(t.isWebGL2===!0){let A=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,g=A!==void 0?A.length:0,h=r.get(f);if(h===void 0||h.count!==g){let B=function(){N.dispose(),r.delete(f),f.removeEventListener("dispose",B)};h!==void 0&&h.texture.dispose();let x=f.morphAttributes.position!==void 0,v=f.morphAttributes.normal!==void 0,y=f.morphAttributes.color!==void 0,E=f.morphAttributes.position||[],S=f.morphAttributes.normal||[],T=f.morphAttributes.color||[],C=0;x===!0&&(C=1),v===!0&&(C=2),y===!0&&(C=3);let w=f.attributes.position.count*C,_=1;w>t.maxTextureSize&&(_=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let I=new Float32Array(w*_*4*g),N=new Ca(I,w,_,g);N.type=ki,N.needsUpdate=!0;let tt=C*4;for(let L=0;L<g;L++){let H=E[L],V=S[L],X=T[L],Y=w*_*4*L;for(let lt=0;lt<H.count;lt++){let rt=lt*tt;x===!0&&(o.fromBufferAttribute(H,lt),I[Y+rt+0]=o.x,I[Y+rt+1]=o.y,I[Y+rt+2]=o.z,I[Y+rt+3]=0),v===!0&&(o.fromBufferAttribute(V,lt),I[Y+rt+4]=o.x,I[Y+rt+5]=o.y,I[Y+rt+6]=o.z,I[Y+rt+7]=0),y===!0&&(o.fromBufferAttribute(X,lt),I[Y+rt+8]=o.x,I[Y+rt+9]=o.y,I[Y+rt+10]=o.z,I[Y+rt+11]=X.itemSize===4?o.w:1)}}h={count:g,texture:N,size:new At(w,_)},r.set(f,h),f.addEventListener("dispose",B)}let u=0;for(let x=0;x<p.length;x++)u+=p[x];let d=f.morphTargetsRelative?1:1-u;m.getUniforms().setValue(i,"morphTargetBaseInfluence",d),m.getUniforms().setValue(i,"morphTargetInfluences",p),m.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),m.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}else{let A=p===void 0?0:p.length,g=n[f.id];if(g===void 0||g.length!==A){g=[];for(let v=0;v<A;v++)g[v]=[v,0];n[f.id]=g}for(let v=0;v<A;v++){let y=g[v];y[0]=v,y[1]=p[v]}g.sort(Ig);for(let v=0;v<8;v++)v<A&&g[v][1]?(a[v][0]=g[v][0],a[v][1]=g[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(Lg);let h=f.morphAttributes.position,u=f.morphAttributes.normal,d=0;for(let v=0;v<8;v++){let y=a[v],E=y[0],S=y[1];E!==Number.MAX_SAFE_INTEGER&&S?(h&&f.getAttribute("morphTarget"+v)!==h[E]&&f.setAttribute("morphTarget"+v,h[E]),u&&f.getAttribute("morphNormal"+v)!==u[E]&&f.setAttribute("morphNormal"+v,u[E]),s[v]=S,d+=S):(h&&f.hasAttribute("morphTarget"+v)===!0&&f.deleteAttribute("morphTarget"+v),u&&f.hasAttribute("morphNormal"+v)===!0&&f.deleteAttribute("morphNormal"+v),s[v]=0)}let x=f.morphTargetsRelative?1:1-d;m.getUniforms().setValue(i,"morphTargetBaseInfluence",x),m.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function zg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,f=l.geometry,m=t.get(l,f);if(s.get(m)!==c&&(t.update(m),s.set(m,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return m}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Cr=class extends en{constructor(t,e,n,s,r,o,a,l,c,f){if(f=f!==void 0?f:Es,f!==Es&&f!==br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Es&&(n=Ti),n===void 0&&f===br&&(n=Ms),super(null,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:pn,this.minFilter=l!==void 0?l:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},_u=new en,Mu=new Cr(1,1);Mu.compareFunction=Au;var Eu=new Ca,bu=new Ps,Su=new Ha,Ch=[],Rh=[],Dh=new Float32Array(16),Bh=new Float32Array(9),Lh=new Float32Array(4);function Nr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ch[s];if(r===void 0&&(r=new Float32Array(s),Ch[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $a(i,t){let e=Rh[t];e===void 0&&(e=new Int32Array(t),Rh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ng(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function kg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Lh.set(n),i.uniformMatrix2fv(this.addr,!1,Lh),rn(e,n)}}function Gg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Bh.set(n),i.uniformMatrix3fv(this.addr,!1,Bh),rn(e,n)}}function Vg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Dh.set(n),i.uniformMatrix4fv(this.addr,!1,Dh),rn(e,n)}}function Xg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function Yg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Mu:_u;e.setTexture2D(t||r,s)}function $g(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bu,s)}function tA(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Su,s)}function eA(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Eu,s)}function nA(i){switch(i){case 5126:return Ng;case 35664:return Ug;case 35665:return Fg;case 35666:return Og;case 35674:return kg;case 35675:return Gg;case 35676:return Vg;case 5124:case 35670:return Xg;case 35667:case 35671:return Wg;case 35668:case 35672:return Qg;case 35669:case 35673:return Jg;case 5125:return Yg;case 36294:return qg;case 36295:return Kg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return tA;case 36289:case 36303:case 36311:case 36292:return eA}}function iA(i,t){i.uniform1fv(this.addr,t)}function sA(i,t){let e=Nr(t,this.size,2);i.uniform2fv(this.addr,e)}function rA(i,t){let e=Nr(t,this.size,3);i.uniform3fv(this.addr,e)}function oA(i,t){let e=Nr(t,this.size,4);i.uniform4fv(this.addr,e)}function aA(i,t){let e=Nr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function lA(i,t){let e=Nr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cA(i,t){let e=Nr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fA(i,t){i.uniform1iv(this.addr,t)}function hA(i,t){i.uniform2iv(this.addr,t)}function uA(i,t){i.uniform3iv(this.addr,t)}function dA(i,t){i.uniform4iv(this.addr,t)}function pA(i,t){i.uniform1uiv(this.addr,t)}function mA(i,t){i.uniform2uiv(this.addr,t)}function gA(i,t){i.uniform3uiv(this.addr,t)}function AA(i,t){i.uniform4uiv(this.addr,t)}function vA(i,t,e){let n=this.cache,s=t.length,r=$a(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||_u,r[o])}function xA(i,t,e){let n=this.cache,s=t.length,r=$a(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||bu,r[o])}function yA(i,t,e){let n=this.cache,s=t.length,r=$a(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Su,r[o])}function wA(i,t,e){let n=this.cache,s=t.length,r=$a(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Eu,r[o])}function _A(i){switch(i){case 5126:return iA;case 35664:return sA;case 35665:return rA;case 35666:return oA;case 35674:return aA;case 35675:return lA;case 35676:return cA;case 5124:case 35670:return fA;case 35667:case 35671:return hA;case 35668:case 35672:return uA;case 35669:case 35673:return dA;case 5125:return pA;case 36294:return mA;case 36295:return gA;case 36296:return AA;case 35678:case 36198:case 36298:case 36306:case 35682:return vA;case 35679:case 36299:case 36307:return xA;case 35680:case 36300:case 36308:case 36293:return yA;case 36289:case 36303:case 36311:case 36292:return wA}}var hc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=nA(e.type)}},uc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_A(e.type)}},dc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Kl=/(\w+)(\])?(\[|\.)?/g;function Ih(i,t){i.seq.push(t),i.map[t.id]=t}function MA(i,t,e){let n=i.name,s=n.length;for(Kl.lastIndex=0;;){let r=Kl.exec(n),o=Kl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ih(e,c===void 0?new hc(a,i,t):new uc(a,i,t));break}else{let m=e.map[a];m===void 0&&(m=new dc(a),Ih(e,m)),e=m}}}var _r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);MA(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Hh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var EA=37297,bA=0;function SA(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function TA(i){let t=Be.getPrimaries(Be.workingColorSpace),e=Be.getPrimaries(i),n;switch(t===e?n="":t===Ma&&e===_a?n="LinearDisplayP3ToLinearSRGB":t===_a&&e===Ma&&(n="LinearSRGBToLinearDisplayP3"),i){case Vi:case ja:return[n,"LinearTransferOETF"];case Ve:case Wc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function zh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+SA(i.getShaderSource(t),o)}else return s}function PA(i,t){let e=TA(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function CA(i,t){let e;switch(t){case Yd:e="Linear";break;case qd:e="Reinhard";break;case Kd:e="OptimizedCineon";break;case Zd:e="ACESFilmic";break;case jd:e="AgX";break;case Vc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function RA(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(vr).join(`
`)}function DA(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(vr).join(`
`)}function BA(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function LA(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function vr(i){return i!==""}function Nh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Uh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var IA=/^[ \t]*#include +<([\w\d./]+)>/gm;function pc(i){return i.replace(IA,zA)}var HA=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function zA(i,t){let e=le[t];if(e===void 0){let n=HA.get(t);if(n!==void 0)e=le[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return pc(e)}var NA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fh(i){return i.replace(NA,UA)}function UA(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Oh(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function FA(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ka?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===_d?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fi&&(t="SHADOWMAP_TYPE_VSM"),t}function OA(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Mr:case Er:t="ENVMAP_TYPE_CUBE";break;case Za:t="ENVMAP_TYPE_CUBE_UV";break}return t}function kA(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Er&&(t="ENVMAP_MODE_REFRACTION"),t}function GA(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ou:t="ENVMAP_BLENDING_MULTIPLY";break;case Qd:t="ENVMAP_BLENDING_MIX";break;case Jd:t="ENVMAP_BLENDING_ADD";break}return t}function VA(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function XA(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=FA(e),c=OA(e),f=kA(e),m=GA(e),p=VA(e),A=e.isWebGL2?"":RA(e),g=DA(e),h=BA(r),u=s.createProgram(),d,x,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(vr).join(`
`),d.length>0&&(d+=`
`),x=[A,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(vr).join(`
`),x.length>0&&(x+=`
`)):(d=[Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),x=[A,Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+m:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ns?"#define TONE_MAPPING":"",e.toneMapping!==ns?le.tonemapping_pars_fragment:"",e.toneMapping!==ns?CA("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,PA("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vr).join(`
`)),o=pc(o),o=Nh(o,e),o=Uh(o,e),a=pc(a),a=Nh(a,e),a=Uh(a,e),o=Fh(o),a=Fh(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,d=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,x=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=v+d+o,E=v+x+a,S=Hh(s,s.VERTEX_SHADER,y),T=Hh(s,s.FRAGMENT_SHADER,E);s.attachShader(u,S),s.attachShader(u,T),e.index0AttributeName!==void 0?s.bindAttribLocation(u,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function C(N){if(i.debug.checkShaderErrors){let tt=s.getProgramInfoLog(u).trim(),B=s.getShaderInfoLog(S).trim(),L=s.getShaderInfoLog(T).trim(),H=!0,V=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,u,S,T);else{let X=zh(s,S,"vertex"),Y=zh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Program Info Log: `+tt+`
`+X+`
`+Y)}else tt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",tt):(B===""||L==="")&&(V=!1);V&&(N.diagnostics={runnable:H,programLog:tt,vertexShader:{log:B,prefix:d},fragmentShader:{log:L,prefix:x}})}s.deleteShader(S),s.deleteShader(T),w=new _r(s,u),_=LA(s,u)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let _;this.getAttributes=function(){return _===void 0&&C(this),_};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(u,EA)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bA++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=S,this.fragmentShader=T,this}var WA=0,mc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new gc(t),e.set(t,n)),n}},gc=class{constructor(t){this.id=WA++,this.code=t,this.usedTimes=0}};function QA(i,t,e,n,s,r,o){let a=new Ra,l=new mc,c=[],f=s.isWebGL2,m=s.logarithmicDepthBuffer,p=s.vertexTextures,A=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(w){return w===0?"uv":`uv${w}`}function u(w,_,I,N,tt){let B=N.fog,L=tt.geometry,H=w.isMeshStandardMaterial?N.environment:null,V=(w.isMeshStandardMaterial?e:t).get(w.envMap||H),X=V&&V.mapping===Za?V.image.height:null,Y=g[w.type];w.precision!==null&&(A=s.getMaxPrecision(w.precision),A!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",A,"instead."));let lt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,rt=lt!==void 0?lt.length:0,pt=0;L.morphAttributes.position!==void 0&&(pt=1),L.morphAttributes.normal!==void 0&&(pt=2),L.morphAttributes.color!==void 0&&(pt=3);let q,O,vt,Pt;if(Y){let an=Si[Y];q=an.vertexShader,O=an.fragmentShader}else q=w.vertexShader,O=w.fragmentShader,l.update(w),vt=l.getVertexShaderID(w),Pt=l.getFragmentShaderID(w);let Et=i.getRenderTarget(),Ft=tt.isInstancedMesh===!0,Lt=tt.isBatchedMesh===!0,Dt=!!w.map,st=!!w.matcap,D=!!V,j=!!w.aoMap,K=!!w.lightMap,et=!!w.bumpMap,z=!!w.normalMap,Q=!!w.displacementMap,J=!!w.emissiveMap,b=!!w.metalnessMap,M=!!w.roughnessMap,G=w.anisotropy>0,nt=w.clearcoat>0,at=w.iridescence>0,ut=w.sheen>0,wt=w.transmission>0,gt=G&&!!w.anisotropyMap,mt=nt&&!!w.clearcoatMap,Mt=nt&&!!w.clearcoatNormalMap,Ht=nt&&!!w.clearcoatRoughnessMap,dt=at&&!!w.iridescenceMap,Qt=at&&!!w.iridescenceThicknessMap,Jt=ut&&!!w.sheenColorMap,Gt=ut&&!!w.sheenRoughnessMap,Ut=!!w.specularMap,It=!!w.specularColorMap,Zt=!!w.specularIntensityMap,Ee=wt&&!!w.transmissionMap,Ue=wt&&!!w.thicknessMap,Vt=!!w.gradientMap,_t=!!w.alphaMap,k=w.alphaTest>0,xt=!!w.alphaHash,bt=!!w.extensions,Ot=!!L.attributes.uv1,kt=!!L.attributes.uv2,he=!!L.attributes.uv3,xe=ns;return w.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(xe=i.toneMapping),{isWebGL2:f,shaderID:Y,shaderType:w.type,shaderName:w.name,vertexShader:q,fragmentShader:O,defines:w.defines,customVertexShaderID:vt,customFragmentShaderID:Pt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:A,batching:Lt,instancing:Ft,instancingColor:Ft&&tt.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:Vi,map:Dt,matcap:st,envMap:D,envMapMode:D&&V.mapping,envMapCubeUVHeight:X,aoMap:j,lightMap:K,bumpMap:et,normalMap:z,displacementMap:p&&Q,emissiveMap:J,normalMapObjectSpace:z&&w.normalMapType===fp,normalMapTangentSpace:z&&w.normalMapType===gu,metalnessMap:b,roughnessMap:M,anisotropy:G,anisotropyMap:gt,clearcoat:nt,clearcoatMap:mt,clearcoatNormalMap:Mt,clearcoatRoughnessMap:Ht,iridescence:at,iridescenceMap:dt,iridescenceThicknessMap:Qt,sheen:ut,sheenColorMap:Jt,sheenRoughnessMap:Gt,specularMap:Ut,specularColorMap:It,specularIntensityMap:Zt,transmission:wt,transmissionMap:Ee,thicknessMap:Ue,gradientMap:Vt,opaque:w.transparent===!1&&w.blending===yr,alphaMap:_t,alphaTest:k,alphaHash:xt,combine:w.combine,mapUv:Dt&&h(w.map.channel),aoMapUv:j&&h(w.aoMap.channel),lightMapUv:K&&h(w.lightMap.channel),bumpMapUv:et&&h(w.bumpMap.channel),normalMapUv:z&&h(w.normalMap.channel),displacementMapUv:Q&&h(w.displacementMap.channel),emissiveMapUv:J&&h(w.emissiveMap.channel),metalnessMapUv:b&&h(w.metalnessMap.channel),roughnessMapUv:M&&h(w.roughnessMap.channel),anisotropyMapUv:gt&&h(w.anisotropyMap.channel),clearcoatMapUv:mt&&h(w.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&h(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ht&&h(w.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&h(w.iridescenceMap.channel),iridescenceThicknessMapUv:Qt&&h(w.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&h(w.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&h(w.sheenRoughnessMap.channel),specularMapUv:Ut&&h(w.specularMap.channel),specularColorMapUv:It&&h(w.specularColorMap.channel),specularIntensityMapUv:Zt&&h(w.specularIntensityMap.channel),transmissionMapUv:Ee&&h(w.transmissionMap.channel),thicknessMapUv:Ue&&h(w.thicknessMap.channel),alphaMapUv:_t&&h(w.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(z||G),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,vertexUv1s:Ot,vertexUv2s:kt,vertexUv3s:he,pointsUvs:tt.isPoints===!0&&!!L.attributes.uv&&(Dt||_t),fog:!!B,useFog:w.fog===!0,fogExp2:B&&B.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:m,skinning:tt.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:pt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Dt&&w.map.isVideoTexture===!0&&Be.getTransfer(w.map.colorSpace)===Oe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ae,flipSided:w.side===wn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:bt&&w.extensions.derivatives===!0,extensionFragDepth:bt&&w.extensions.fragDepth===!0,extensionDrawBuffers:bt&&w.extensions.drawBuffers===!0,extensionShaderTextureLOD:bt&&w.extensions.shaderTextureLOD===!0,extensionClipCullDistance:bt&&w.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:f||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()}}function d(w){let _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)_.push(I),_.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(x(_,w),v(_,w),_.push(i.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function x(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function v(w,_){a.disableAll(),_.isWebGL2&&a.enable(0),_.supportsVertexTextures&&a.enable(1),_.instancing&&a.enable(2),_.instancingColor&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),w.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.skinning&&a.enable(4),_.morphTargets&&a.enable(5),_.morphNormals&&a.enable(6),_.morphColors&&a.enable(7),_.premultipliedAlpha&&a.enable(8),_.shadowMapEnabled&&a.enable(9),_.useLegacyLights&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),w.push(a.mask)}function y(w){let _=g[w.type],I;if(_){let N=Si[_];I=Hp.clone(N.uniforms)}else I=w.uniforms;return I}function E(w,_){let I;for(let N=0,tt=c.length;N<tt;N++){let B=c[N];if(B.cacheKey===_){I=B,++I.usedTimes;break}}return I===void 0&&(I=new XA(i,_,w,r),c.push(I)),I}function S(w){if(--w.usedTimes===0){let _=c.indexOf(w);c[_]=c[c.length-1],c.pop(),w.destroy()}}function T(w){l.remove(w)}function C(){l.dispose()}return{getParameters:u,getProgramCacheKey:d,getUniforms:y,acquireProgram:E,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:C}}function JA(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function YA(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function kh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(m,p,A,g,h,u){let d=i[t];return d===void 0?(d={id:m.id,object:m,geometry:p,material:A,groupOrder:g,renderOrder:m.renderOrder,z:h,group:u},i[t]=d):(d.id=m.id,d.object=m,d.geometry=p,d.material=A,d.groupOrder=g,d.renderOrder=m.renderOrder,d.z=h,d.group=u),t++,d}function a(m,p,A,g,h,u){let d=o(m,p,A,g,h,u);A.transmission>0?n.push(d):A.transparent===!0?s.push(d):e.push(d)}function l(m,p,A,g,h,u){let d=o(m,p,A,g,h,u);A.transmission>0?n.unshift(d):A.transparent===!0?s.unshift(d):e.unshift(d)}function c(m,p){e.length>1&&e.sort(m||YA),n.length>1&&n.sort(p||kh),s.length>1&&s.sort(p||kh)}function f(){for(let m=t,p=i.length;m<p;m++){let A=i[m];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:f,sort:c}}function qA(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Gh,i.set(n,[o])):s>=r.length?(o=new Gh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function KA(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new jt};break;case"SpotLight":e={position:new F,direction:new F,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function ZA(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var jA=0;function $A(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function t1(i,t){let e=new KA,n=ZA(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)s.probe.push(new F);let r=new F,o=new ae,a=new ae;function l(f,m){let p=0,A=0,g=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let h=0,u=0,d=0,x=0,v=0,y=0,E=0,S=0,T=0,C=0,w=0;f.sort($A);let _=m===!0?Math.PI:1;for(let N=0,tt=f.length;N<tt;N++){let B=f[N],L=B.color,H=B.intensity,V=B.distance,X=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)p+=L.r*H*_,A+=L.g*H*_,g+=L.b*H*_;else if(B.isLightProbe){for(let Y=0;Y<9;Y++)s.probe[Y].addScaledVector(B.sh.coefficients[Y],H);w++}else if(B.isDirectionalLight){let Y=e.get(B);if(Y.color.copy(B.color).multiplyScalar(B.intensity*_),B.castShadow){let lt=B.shadow,rt=n.get(B);rt.shadowBias=lt.bias,rt.shadowNormalBias=lt.normalBias,rt.shadowRadius=lt.radius,rt.shadowMapSize=lt.mapSize,s.directionalShadow[h]=rt,s.directionalShadowMap[h]=X,s.directionalShadowMatrix[h]=B.shadow.matrix,y++}s.directional[h]=Y,h++}else if(B.isSpotLight){let Y=e.get(B);Y.position.setFromMatrixPosition(B.matrixWorld),Y.color.copy(L).multiplyScalar(H*_),Y.distance=V,Y.coneCos=Math.cos(B.angle),Y.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),Y.decay=B.decay,s.spot[d]=Y;let lt=B.shadow;if(B.map&&(s.spotLightMap[T]=B.map,T++,lt.updateMatrices(B),B.castShadow&&C++),s.spotLightMatrix[d]=lt.matrix,B.castShadow){let rt=n.get(B);rt.shadowBias=lt.bias,rt.shadowNormalBias=lt.normalBias,rt.shadowRadius=lt.radius,rt.shadowMapSize=lt.mapSize,s.spotShadow[d]=rt,s.spotShadowMap[d]=X,S++}d++}else if(B.isRectAreaLight){let Y=e.get(B);Y.color.copy(L).multiplyScalar(H),Y.halfWidth.set(B.width*.5,0,0),Y.halfHeight.set(0,B.height*.5,0),s.rectArea[x]=Y,x++}else if(B.isPointLight){let Y=e.get(B);if(Y.color.copy(B.color).multiplyScalar(B.intensity*_),Y.distance=B.distance,Y.decay=B.decay,B.castShadow){let lt=B.shadow,rt=n.get(B);rt.shadowBias=lt.bias,rt.shadowNormalBias=lt.normalBias,rt.shadowRadius=lt.radius,rt.shadowMapSize=lt.mapSize,rt.shadowCameraNear=lt.camera.near,rt.shadowCameraFar=lt.camera.far,s.pointShadow[u]=rt,s.pointShadowMap[u]=X,s.pointShadowMatrix[u]=B.shadow.matrix,E++}s.point[u]=Y,u++}else if(B.isHemisphereLight){let Y=e.get(B);Y.skyColor.copy(B.color).multiplyScalar(H*_),Y.groundColor.copy(B.groundColor).multiplyScalar(H*_),s.hemi[v]=Y,v++}}x>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=St.LTC_FLOAT_1,s.rectAreaLTC2=St.LTC_FLOAT_2):(s.rectAreaLTC1=St.LTC_HALF_1,s.rectAreaLTC2=St.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=St.LTC_FLOAT_1,s.rectAreaLTC2=St.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=St.LTC_HALF_1,s.rectAreaLTC2=St.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=p,s.ambient[1]=A,s.ambient[2]=g;let I=s.hash;(I.directionalLength!==h||I.pointLength!==u||I.spotLength!==d||I.rectAreaLength!==x||I.hemiLength!==v||I.numDirectionalShadows!==y||I.numPointShadows!==E||I.numSpotShadows!==S||I.numSpotMaps!==T||I.numLightProbes!==w)&&(s.directional.length=h,s.spot.length=d,s.rectArea.length=x,s.point.length=u,s.hemi.length=v,s.directionalShadow.length=y,s.directionalShadowMap.length=y,s.pointShadow.length=E,s.pointShadowMap.length=E,s.spotShadow.length=S,s.spotShadowMap.length=S,s.directionalShadowMatrix.length=y,s.pointShadowMatrix.length=E,s.spotLightMatrix.length=S+T-C,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=C,s.numLightProbes=w,I.directionalLength=h,I.pointLength=u,I.spotLength=d,I.rectAreaLength=x,I.hemiLength=v,I.numDirectionalShadows=y,I.numPointShadows=E,I.numSpotShadows=S,I.numSpotMaps=T,I.numLightProbes=w,s.version=jA++)}function c(f,m){let p=0,A=0,g=0,h=0,u=0,d=m.matrixWorldInverse;for(let x=0,v=f.length;x<v;x++){let y=f[x];if(y.isDirectionalLight){let E=s.directional[p];E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),p++}else if(y.isSpotLight){let E=s.spot[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),g++}else if(y.isRectAreaLight){let E=s.rectArea[h];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(d),a.identity(),o.copy(y.matrixWorld),o.premultiply(d),a.extractRotation(o),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),h++}else if(y.isPointLight){let E=s.point[A];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(d),A++}else if(y.isHemisphereLight){let E=s.hemi[u];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(d),u++}}}return{setup:l,setupView:c,state:s}}function Vh(i,t){let e=new t1(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(m){n.push(m)}function a(m){s.push(m)}function l(m){e.setup(n,m)}function c(m){e.setupView(n,m)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function e1(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),l;return a===void 0?(l=new Vh(i,t),e.set(r,[l])):o>=a.length?(l=new Vh(i,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var Ac=class extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},vc=class extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},n1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function s1(i,t,e){let n=new Cs,s=new At,r=new At,o=new ke,a=new Ac({depthPacking:cp}),l=new vc,c={},f=e.maxTextureSize,m={[si]:wn,[wn]:si,[Ae]:Ae},p=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:n1,fragmentShader:i1}),A=p.clone();A.defines.HORIZONTAL_PASS=1;let g=new ve;g.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new se(g,p),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ka;let d=this.type;this.render=function(S,T,C){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||S.length===0)return;let w=i.getRenderTarget(),_=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(es),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let tt=d!==Fi&&this.type===Fi,B=d===Fi&&this.type!==Fi;for(let L=0,H=S.length;L<H;L++){let V=S[L],X=V.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let Y=X.getFrameExtents();if(s.multiply(Y),r.copy(X.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Y.x),s.x=r.x*Y.x,X.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Y.y),s.y=r.y*Y.y,X.mapSize.y=r.y)),X.map===null||tt===!0||B===!0){let rt=this.type!==Fi?{minFilter:pn,magFilter:pn}:{};X.map!==null&&X.map.dispose(),X.map=new Nn(s.x,s.y,rt),X.map.texture.name=V.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let lt=X.getViewportCount();for(let rt=0;rt<lt;rt++){let pt=X.getViewport(rt);o.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),N.viewport(o),X.updateMatrices(V,rt),n=X.getFrustum(),y(T,C,X.camera,V,this.type)}X.isPointLightShadow!==!0&&this.type===Fi&&x(X,C),X.needsUpdate=!1}d=this.type,u.needsUpdate=!1,i.setRenderTarget(w,_,I)};function x(S,T){let C=t.update(h);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,A.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,A.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Nn(s.x,s.y)),p.uniforms.shadow_pass.value=S.map.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,C,p,h,null),A.uniforms.shadow_pass.value=S.mapPass.texture,A.uniforms.resolution.value=S.mapSize,A.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,C,A,h,null)}function v(S,T,C,w){let _=null,I=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)_=I;else if(_=C.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let N=_.uuid,tt=T.uuid,B=c[N];B===void 0&&(B={},c[N]=B);let L=B[tt];L===void 0&&(L=_.clone(),B[tt]=L,T.addEventListener("dispose",E)),_=L}if(_.visible=T.visible,_.wireframe=T.wireframe,w===Fi?_.side=T.shadowSide!==null?T.shadowSide:T.side:_.side=T.shadowSide!==null?T.shadowSide:m[T.side],_.alphaMap=T.alphaMap,_.alphaTest=T.alphaTest,_.map=T.map,_.clipShadows=T.clipShadows,_.clippingPlanes=T.clippingPlanes,_.clipIntersection=T.clipIntersection,_.displacementMap=T.displacementMap,_.displacementScale=T.displacementScale,_.displacementBias=T.displacementBias,_.wireframeLinewidth=T.wireframeLinewidth,_.linewidth=T.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let N=i.properties.get(_);N.light=C}return _}function y(S,T,C,w,_){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===Fi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let tt=t.update(S),B=S.material;if(Array.isArray(B)){let L=tt.groups;for(let H=0,V=L.length;H<V;H++){let X=L[H],Y=B[X.materialIndex];if(Y&&Y.visible){let lt=v(S,Y,w,_);S.onBeforeShadow(i,S,T,C,tt,lt,X),i.renderBufferDirect(C,null,tt,lt,S,X),S.onAfterShadow(i,S,T,C,tt,lt,X)}}}else if(B.visible){let L=v(S,B,w,_);S.onBeforeShadow(i,S,T,C,tt,L,null),i.renderBufferDirect(C,null,tt,L,S,null),S.onAfterShadow(i,S,T,C,tt,L,null)}}let N=S.children;for(let tt=0,B=N.length;tt<B;tt++)y(N[tt],T,C,w,_)}function E(S){S.target.removeEventListener("dispose",E);for(let C in c){let w=c[C],_=S.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}function r1(i,t,e){let n=e.isWebGL2;function s(){let k=!1,xt=new ke,bt=null,Ot=new ke(0,0,0,0);return{setMask:function(kt){bt!==kt&&!k&&(i.colorMask(kt,kt,kt,kt),bt=kt)},setLocked:function(kt){k=kt},setClear:function(kt,he,xe,ze,an){an===!0&&(kt*=ze,he*=ze,xe*=ze),xt.set(kt,he,xe,ze),Ot.equals(xt)===!1&&(i.clearColor(kt,he,xe,ze),Ot.copy(xt))},reset:function(){k=!1,bt=null,Ot.set(-1,0,0,0)}}}function r(){let k=!1,xt=null,bt=null,Ot=null;return{setTest:function(kt){kt?Lt(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(kt){xt!==kt&&!k&&(i.depthMask(kt),xt=kt)},setFunc:function(kt){if(bt!==kt){switch(kt){case Fd:i.depthFunc(i.NEVER);break;case Od:i.depthFunc(i.ALWAYS);break;case kd:i.depthFunc(i.LESS);break;case va:i.depthFunc(i.LEQUAL);break;case Gd:i.depthFunc(i.EQUAL);break;case Vd:i.depthFunc(i.GEQUAL);break;case Xd:i.depthFunc(i.GREATER);break;case Wd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=kt}},setLocked:function(kt){k=kt},setClear:function(kt){Ot!==kt&&(i.clearDepth(kt),Ot=kt)},reset:function(){k=!1,xt=null,bt=null,Ot=null}}}function o(){let k=!1,xt=null,bt=null,Ot=null,kt=null,he=null,xe=null,ze=null,an=null;return{setTest:function(ye){k||(ye?Lt(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(ye){xt!==ye&&!k&&(i.stencilMask(ye),xt=ye)},setFunc:function(ye,je,dn){(bt!==ye||Ot!==je||kt!==dn)&&(i.stencilFunc(ye,je,dn),bt=ye,Ot=je,kt=dn)},setOp:function(ye,je,dn){(he!==ye||xe!==je||ze!==dn)&&(i.stencilOp(ye,je,dn),he=ye,xe=je,ze=dn)},setLocked:function(ye){k=ye},setClear:function(ye){an!==ye&&(i.clearStencil(ye),an=ye)},reset:function(){k=!1,xt=null,bt=null,Ot=null,kt=null,he=null,xe=null,ze=null,an=null}}}let a=new s,l=new r,c=new o,f=new WeakMap,m=new WeakMap,p={},A={},g=new WeakMap,h=[],u=null,d=!1,x=null,v=null,y=null,E=null,S=null,T=null,C=null,w=new jt(0,0,0),_=0,I=!1,N=null,tt=null,B=null,L=null,H=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,Y=0,lt=i.getParameter(i.VERSION);lt.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(lt)[1]),X=Y>=1):lt.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(lt)[1]),X=Y>=2);let rt=null,pt={},q=i.getParameter(i.SCISSOR_BOX),O=i.getParameter(i.VIEWPORT),vt=new ke().fromArray(q),Pt=new ke().fromArray(O);function Et(k,xt,bt,Ot){let kt=new Uint8Array(4),he=i.createTexture();i.bindTexture(k,he),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xe=0;xe<bt;xe++)n&&(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)?i.texImage3D(xt,0,i.RGBA,1,1,Ot,0,i.RGBA,i.UNSIGNED_BYTE,kt):i.texImage2D(xt+xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,kt);return he}let Ft={};Ft[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),Ft[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ft[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ft[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Lt(i.DEPTH_TEST),l.setFunc(va),J(!1),b(_f),Lt(i.CULL_FACE),z(es);function Lt(k){p[k]!==!0&&(i.enable(k),p[k]=!0)}function Dt(k){p[k]!==!1&&(i.disable(k),p[k]=!1)}function st(k,xt){return A[k]!==xt?(i.bindFramebuffer(k,xt),A[k]=xt,n&&(k===i.DRAW_FRAMEBUFFER&&(A[i.FRAMEBUFFER]=xt),k===i.FRAMEBUFFER&&(A[i.DRAW_FRAMEBUFFER]=xt)),!0):!1}function D(k,xt){let bt=h,Ot=!1;if(k)if(bt=g.get(xt),bt===void 0&&(bt=[],g.set(xt,bt)),k.isWebGLMultipleRenderTargets){let kt=k.texture;if(bt.length!==kt.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let he=0,xe=kt.length;he<xe;he++)bt[he]=i.COLOR_ATTACHMENT0+he;bt.length=kt.length,Ot=!0}}else bt[0]!==i.COLOR_ATTACHMENT0&&(bt[0]=i.COLOR_ATTACHMENT0,Ot=!0);else bt[0]!==i.BACK&&(bt[0]=i.BACK,Ot=!0);Ot&&(e.isWebGL2?i.drawBuffers(bt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(bt))}function j(k){return u!==k?(i.useProgram(k),u=k,!0):!1}let K={[ws]:i.FUNC_ADD,[Ed]:i.FUNC_SUBTRACT,[bd]:i.FUNC_REVERSE_SUBTRACT};if(n)K[Sf]=i.MIN,K[Tf]=i.MAX;else{let k=t.get("EXT_blend_minmax");k!==null&&(K[Sf]=k.MIN_EXT,K[Tf]=k.MAX_EXT)}let et={[Sd]:i.ZERO,[Td]:i.ONE,[Pd]:i.SRC_COLOR,[ic]:i.SRC_ALPHA,[Id]:i.SRC_ALPHA_SATURATE,[Bd]:i.DST_COLOR,[Rd]:i.DST_ALPHA,[Cd]:i.ONE_MINUS_SRC_COLOR,[sc]:i.ONE_MINUS_SRC_ALPHA,[Ld]:i.ONE_MINUS_DST_COLOR,[Dd]:i.ONE_MINUS_DST_ALPHA,[Hd]:i.CONSTANT_COLOR,[zd]:i.ONE_MINUS_CONSTANT_COLOR,[Nd]:i.CONSTANT_ALPHA,[Ud]:i.ONE_MINUS_CONSTANT_ALPHA};function z(k,xt,bt,Ot,kt,he,xe,ze,an,ye){if(k===es){d===!0&&(Dt(i.BLEND),d=!1);return}if(d===!1&&(Lt(i.BLEND),d=!0),k!==Md){if(k!==x||ye!==I){if((v!==ws||S!==ws)&&(i.blendEquation(i.FUNC_ADD),v=ws,S=ws),ye)switch(k){case yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mf:i.blendFunc(i.ONE,i.ONE);break;case Ef:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mf:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ef:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,E=null,T=null,C=null,w.set(0,0,0),_=0,x=k,I=ye}return}kt=kt||xt,he=he||bt,xe=xe||Ot,(xt!==v||kt!==S)&&(i.blendEquationSeparate(K[xt],K[kt]),v=xt,S=kt),(bt!==y||Ot!==E||he!==T||xe!==C)&&(i.blendFuncSeparate(et[bt],et[Ot],et[he],et[xe]),y=bt,E=Ot,T=he,C=xe),(ze.equals(w)===!1||an!==_)&&(i.blendColor(ze.r,ze.g,ze.b,an),w.copy(ze),_=an),x=k,I=!1}function Q(k,xt){k.side===Ae?Dt(i.CULL_FACE):Lt(i.CULL_FACE);let bt=k.side===wn;xt&&(bt=!bt),J(bt),k.blending===yr&&k.transparent===!1?z(es):z(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),l.setFunc(k.depthFunc),l.setTest(k.depthTest),l.setMask(k.depthWrite),a.setMask(k.colorWrite);let Ot=k.stencilWrite;c.setTest(Ot),Ot&&(c.setMask(k.stencilWriteMask),c.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),c.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),G(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Lt(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(k){N!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),N=k)}function b(k){k!==yd?(Lt(i.CULL_FACE),k!==tt&&(k===_f?i.cullFace(i.BACK):k===wd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),tt=k}function M(k){k!==B&&(X&&i.lineWidth(k),B=k)}function G(k,xt,bt){k?(Lt(i.POLYGON_OFFSET_FILL),(L!==xt||H!==bt)&&(i.polygonOffset(xt,bt),L=xt,H=bt)):Dt(i.POLYGON_OFFSET_FILL)}function nt(k){k?Lt(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function at(k){k===void 0&&(k=i.TEXTURE0+V-1),rt!==k&&(i.activeTexture(k),rt=k)}function ut(k,xt,bt){bt===void 0&&(rt===null?bt=i.TEXTURE0+V-1:bt=rt);let Ot=pt[bt];Ot===void 0&&(Ot={type:void 0,texture:void 0},pt[bt]=Ot),(Ot.type!==k||Ot.texture!==xt)&&(rt!==bt&&(i.activeTexture(bt),rt=bt),i.bindTexture(k,xt||Ft[k]),Ot.type=k,Ot.texture=xt)}function wt(){let k=pt[rt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function gt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function mt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Mt(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ht(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Qt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Jt(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Gt(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ut(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function It(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Zt(k){vt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),vt.copy(k))}function Ee(k){Pt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Pt.copy(k))}function Ue(k,xt){let bt=m.get(xt);bt===void 0&&(bt=new WeakMap,m.set(xt,bt));let Ot=bt.get(k);Ot===void 0&&(Ot=i.getUniformBlockIndex(xt,k.name),bt.set(k,Ot))}function Vt(k,xt){let Ot=m.get(xt).get(k);f.get(xt)!==Ot&&(i.uniformBlockBinding(xt,Ot,k.__bindingPointIndex),f.set(xt,Ot))}function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},rt=null,pt={},A={},g=new WeakMap,h=[],u=null,d=!1,x=null,v=null,y=null,E=null,S=null,T=null,C=null,w=new jt(0,0,0),_=0,I=!1,N=null,tt=null,B=null,L=null,H=null,vt.set(0,0,i.canvas.width,i.canvas.height),Pt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Lt,disable:Dt,bindFramebuffer:st,drawBuffers:D,useProgram:j,setBlending:z,setMaterial:Q,setFlipSided:J,setCullFace:b,setLineWidth:M,setPolygonOffset:G,setScissorTest:nt,activeTexture:at,bindTexture:ut,unbindTexture:wt,compressedTexImage2D:gt,compressedTexImage3D:mt,texImage2D:Ut,texImage3D:It,updateUBOMapping:Ue,uniformBlockBinding:Vt,texStorage2D:Jt,texStorage3D:Gt,texSubImage2D:Mt,texSubImage3D:Ht,compressedTexSubImage2D:dt,compressedTexSubImage3D:Qt,scissor:Zt,viewport:Ee,reset:_t}}function o1(i,t,e,n,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new WeakMap,m,p=new WeakMap,A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,M){return A?new OffscreenCanvas(b,M):Sa("canvas")}function h(b,M,G,nt){let at=1;if((b.width>nt||b.height>nt)&&(at=nt/Math.max(b.width,b.height)),at<1||M===!0)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap){let ut=M?cc:Math.floor,wt=ut(at*b.width),gt=ut(at*b.height);m===void 0&&(m=g(wt,gt));let mt=G?g(wt,gt):m;return mt.width=wt,mt.height=gt,mt.getContext("2d").drawImage(b,0,0,wt,gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+wt+"x"+gt+")."),mt}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),b;return b}function u(b){return oh(b.width)&&oh(b.height)}function d(b){return a?!1:b.wrapS!==On||b.wrapT!==On||b.minFilter!==pn&&b.minFilter!==Le}function x(b,M){return b.generateMipmaps&&M&&b.minFilter!==pn&&b.minFilter!==Le}function v(b){i.generateMipmap(b)}function y(b,M,G,nt,at=!1){if(a===!1)return M;if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ut=M;if(M===i.RED&&(G===i.FLOAT&&(ut=i.R32F),G===i.HALF_FLOAT&&(ut=i.R16F),G===i.UNSIGNED_BYTE&&(ut=i.R8)),M===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(ut=i.R8UI),G===i.UNSIGNED_SHORT&&(ut=i.R16UI),G===i.UNSIGNED_INT&&(ut=i.R32UI),G===i.BYTE&&(ut=i.R8I),G===i.SHORT&&(ut=i.R16I),G===i.INT&&(ut=i.R32I)),M===i.RG&&(G===i.FLOAT&&(ut=i.RG32F),G===i.HALF_FLOAT&&(ut=i.RG16F),G===i.UNSIGNED_BYTE&&(ut=i.RG8)),M===i.RGBA){let wt=at?wa:Be.getTransfer(nt);G===i.FLOAT&&(ut=i.RGBA32F),G===i.HALF_FLOAT&&(ut=i.RGBA16F),G===i.UNSIGNED_BYTE&&(ut=wt===Oe?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function E(b,M,G){return x(b,G)===!0||b.isFramebufferTexture&&b.minFilter!==pn&&b.minFilter!==Le?Math.log2(Math.max(M.width,M.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?M.mipmaps.length:1}function S(b){return b===pn||b===Cf||b===yl?i.NEAREST:i.LINEAR}function T(b){let M=b.target;M.removeEventListener("dispose",T),w(M),M.isVideoTexture&&f.delete(M)}function C(b){let M=b.target;M.removeEventListener("dispose",C),I(M)}function w(b){let M=n.get(b);if(M.__webglInit===void 0)return;let G=b.source,nt=p.get(G);if(nt){let at=nt[M.__cacheKey];at.usedTimes--,at.usedTimes===0&&_(b),Object.keys(nt).length===0&&p.delete(G)}n.remove(b)}function _(b){let M=n.get(b);i.deleteTexture(M.__webglTexture);let G=b.source,nt=p.get(G);delete nt[M.__cacheKey],o.memory.textures--}function I(b){let M=b.texture,G=n.get(b),nt=n.get(M);if(nt.__webglTexture!==void 0&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(G.__webglFramebuffer[at]))for(let ut=0;ut<G.__webglFramebuffer[at].length;ut++)i.deleteFramebuffer(G.__webglFramebuffer[at][ut]);else i.deleteFramebuffer(G.__webglFramebuffer[at]);G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer[at])}else{if(Array.isArray(G.__webglFramebuffer))for(let at=0;at<G.__webglFramebuffer.length;at++)i.deleteFramebuffer(G.__webglFramebuffer[at]);else i.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&i.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let at=0;at<G.__webglColorRenderbuffer.length;at++)G.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(G.__webglColorRenderbuffer[at]);G.__webglDepthRenderbuffer&&i.deleteRenderbuffer(G.__webglDepthRenderbuffer)}if(b.isWebGLMultipleRenderTargets)for(let at=0,ut=M.length;at<ut;at++){let wt=n.get(M[at]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),o.memory.textures--),n.remove(M[at])}n.remove(M),n.remove(b)}let N=0;function tt(){N=0}function B(){let b=N;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),N+=1,b}function L(b){let M=[];return M.push(b.wrapS),M.push(b.wrapT),M.push(b.wrapR||0),M.push(b.magFilter),M.push(b.minFilter),M.push(b.anisotropy),M.push(b.internalFormat),M.push(b.format),M.push(b.type),M.push(b.generateMipmaps),M.push(b.premultiplyAlpha),M.push(b.flipY),M.push(b.unpackAlignment),M.push(b.colorSpace),M.join()}function H(b,M){let G=n.get(b);if(b.isVideoTexture&&Q(b),b.isRenderTargetTexture===!1&&b.version>0&&G.__version!==b.version){let nt=b.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{vt(G,b,M);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+M)}function V(b,M){let G=n.get(b);if(b.version>0&&G.__version!==b.version){vt(G,b,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+M)}function X(b,M){let G=n.get(b);if(b.version>0&&G.__version!==b.version){vt(G,b,M);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+M)}function Y(b,M){let G=n.get(b);if(b.version>0&&G.__version!==b.version){Pt(G,b,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+M)}let lt={[ri]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[oc]:i.MIRRORED_REPEAT},rt={[pn]:i.NEAREST,[Cf]:i.NEAREST_MIPMAP_NEAREST,[yl]:i.NEAREST_MIPMAP_LINEAR,[Le]:i.LINEAR,[tp]:i.LINEAR_MIPMAP_NEAREST,[Ts]:i.LINEAR_MIPMAP_LINEAR},pt={[hp]:i.NEVER,[Ap]:i.ALWAYS,[up]:i.LESS,[Au]:i.LEQUAL,[dp]:i.EQUAL,[gp]:i.GEQUAL,[pp]:i.GREATER,[mp]:i.NOTEQUAL};function q(b,M,G){if(G?(i.texParameteri(b,i.TEXTURE_WRAP_S,lt[M.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,lt[M.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,lt[M.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,rt[M.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,rt[M.minFilter])):(i.texParameteri(b,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(b,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(M.wrapS!==On||M.wrapT!==On)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(b,i.TEXTURE_MAG_FILTER,S(M.magFilter)),i.texParameteri(b,i.TEXTURE_MIN_FILTER,S(M.minFilter)),M.minFilter!==pn&&M.minFilter!==Le&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,pt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let nt=t.get("EXT_texture_filter_anisotropic");if(M.magFilter===pn||M.minFilter!==yl&&M.minFilter!==Ts||M.type===ki&&t.has("OES_texture_float_linear")===!1||a===!1&&M.type===oi&&t.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||n.get(M).__currentAnisotropy)&&(i.texParameterf(b,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy)}}function O(b,M){let G=!1;b.__webglInit===void 0&&(b.__webglInit=!0,M.addEventListener("dispose",T));let nt=M.source,at=p.get(nt);at===void 0&&(at={},p.set(nt,at));let ut=L(M);if(ut!==b.__cacheKey){at[ut]===void 0&&(at[ut]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),at[ut].usedTimes++;let wt=at[b.__cacheKey];wt!==void 0&&(at[b.__cacheKey].usedTimes--,wt.usedTimes===0&&_(M)),b.__cacheKey=ut,b.__webglTexture=at[ut].texture}return G}function vt(b,M,G){let nt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(nt=i.TEXTURE_3D);let at=O(b,M),ut=M.source;e.bindTexture(nt,b.__webglTexture,i.TEXTURE0+G);let wt=n.get(ut);if(ut.version!==wt.__version||at===!0){e.activeTexture(i.TEXTURE0+G);let gt=Be.getPrimaries(Be.workingColorSpace),mt=M.colorSpace===Qn?null:Be.getPrimaries(M.colorSpace),Mt=M.colorSpace===Qn||gt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let Ht=d(M)&&u(M.image)===!1,dt=h(M.image,Ht,!1,s.maxTextureSize);dt=J(M,dt);let Qt=u(dt)||a,Jt=r.convert(M.format,M.colorSpace),Gt=r.convert(M.type),Ut=y(M.internalFormat,Jt,Gt,M.colorSpace,M.isVideoTexture);q(nt,M,Qt);let It,Zt=M.mipmaps,Ee=a&&M.isVideoTexture!==!0&&Ut!==pu,Ue=wt.__version===void 0||at===!0,Vt=E(M,dt,Qt);if(M.isDepthTexture)Ut=i.DEPTH_COMPONENT,a?M.type===ki?Ut=i.DEPTH_COMPONENT32F:M.type===Ti?Ut=i.DEPTH_COMPONENT24:M.type===Ms?Ut=i.DEPTH24_STENCIL8:Ut=i.DEPTH_COMPONENT16:M.type===ki&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===Es&&Ut===i.DEPTH_COMPONENT&&M.type!==Xc&&M.type!==Ti&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=Ti,Gt=r.convert(M.type)),M.format===br&&Ut===i.DEPTH_COMPONENT&&(Ut=i.DEPTH_STENCIL,M.type!==Ms&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=Ms,Gt=r.convert(M.type))),Ue&&(Ee?e.texStorage2D(i.TEXTURE_2D,1,Ut,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Ut,dt.width,dt.height,0,Jt,Gt,null));else if(M.isDataTexture)if(Zt.length>0&&Qt){Ee&&Ue&&e.texStorage2D(i.TEXTURE_2D,Vt,Ut,Zt[0].width,Zt[0].height);for(let _t=0,k=Zt.length;_t<k;_t++)It=Zt[_t],Ee?e.texSubImage2D(i.TEXTURE_2D,_t,0,0,It.width,It.height,Jt,Gt,It.data):e.texImage2D(i.TEXTURE_2D,_t,Ut,It.width,It.height,0,Jt,Gt,It.data);M.generateMipmaps=!1}else Ee?(Ue&&e.texStorage2D(i.TEXTURE_2D,Vt,Ut,dt.width,dt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt.width,dt.height,Jt,Gt,dt.data)):e.texImage2D(i.TEXTURE_2D,0,Ut,dt.width,dt.height,0,Jt,Gt,dt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ee&&Ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,Ut,Zt[0].width,Zt[0].height,dt.depth);for(let _t=0,k=Zt.length;_t<k;_t++)It=Zt[_t],M.format!==zn?Jt!==null?Ee?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,It.width,It.height,dt.depth,Jt,It.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,Ut,It.width,It.height,dt.depth,0,It.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,It.width,It.height,dt.depth,Jt,Gt,It.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,Ut,It.width,It.height,dt.depth,0,Jt,Gt,It.data)}else{Ee&&Ue&&e.texStorage2D(i.TEXTURE_2D,Vt,Ut,Zt[0].width,Zt[0].height);for(let _t=0,k=Zt.length;_t<k;_t++)It=Zt[_t],M.format!==zn?Jt!==null?Ee?e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,It.width,It.height,Jt,It.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,Ut,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?e.texSubImage2D(i.TEXTURE_2D,_t,0,0,It.width,It.height,Jt,Gt,It.data):e.texImage2D(i.TEXTURE_2D,_t,Ut,It.width,It.height,0,Jt,Gt,It.data)}else if(M.isDataArrayTexture)Ee?(Ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,Ut,dt.width,dt.height,dt.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Jt,Gt,dt.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,dt.width,dt.height,dt.depth,0,Jt,Gt,dt.data);else if(M.isData3DTexture)Ee?(Ue&&e.texStorage3D(i.TEXTURE_3D,Vt,Ut,dt.width,dt.height,dt.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Jt,Gt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,dt.width,dt.height,dt.depth,0,Jt,Gt,dt.data);else if(M.isFramebufferTexture){if(Ue)if(Ee)e.texStorage2D(i.TEXTURE_2D,Vt,Ut,dt.width,dt.height);else{let _t=dt.width,k=dt.height;for(let xt=0;xt<Vt;xt++)e.texImage2D(i.TEXTURE_2D,xt,Ut,_t,k,0,Jt,Gt,null),_t>>=1,k>>=1}}else if(Zt.length>0&&Qt){Ee&&Ue&&e.texStorage2D(i.TEXTURE_2D,Vt,Ut,Zt[0].width,Zt[0].height);for(let _t=0,k=Zt.length;_t<k;_t++)It=Zt[_t],Ee?e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Jt,Gt,It):e.texImage2D(i.TEXTURE_2D,_t,Ut,Jt,Gt,It);M.generateMipmaps=!1}else Ee?(Ue&&e.texStorage2D(i.TEXTURE_2D,Vt,Ut,dt.width,dt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Jt,Gt,dt)):e.texImage2D(i.TEXTURE_2D,0,Ut,Jt,Gt,dt);x(M,Qt)&&v(nt),wt.__version=ut.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function Pt(b,M,G){if(M.image.length!==6)return;let nt=O(b,M),at=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+G);let ut=n.get(at);if(at.version!==ut.__version||nt===!0){e.activeTexture(i.TEXTURE0+G);let wt=Be.getPrimaries(Be.workingColorSpace),gt=M.colorSpace===Qn?null:Be.getPrimaries(M.colorSpace),mt=M.colorSpace===Qn||wt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Mt=M.isCompressedTexture||M.image[0].isCompressedTexture,Ht=M.image[0]&&M.image[0].isDataTexture,dt=[];for(let _t=0;_t<6;_t++)!Mt&&!Ht?dt[_t]=h(M.image[_t],!1,!0,s.maxCubemapSize):dt[_t]=Ht?M.image[_t].image:M.image[_t],dt[_t]=J(M,dt[_t]);let Qt=dt[0],Jt=u(Qt)||a,Gt=r.convert(M.format,M.colorSpace),Ut=r.convert(M.type),It=y(M.internalFormat,Gt,Ut,M.colorSpace),Zt=a&&M.isVideoTexture!==!0,Ee=ut.__version===void 0||nt===!0,Ue=E(M,Qt,Jt);q(i.TEXTURE_CUBE_MAP,M,Jt);let Vt;if(Mt){Zt&&Ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,It,Qt.width,Qt.height);for(let _t=0;_t<6;_t++){Vt=dt[_t].mipmaps;for(let k=0;k<Vt.length;k++){let xt=Vt[k];M.format!==zn?Gt!==null?Zt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,k,0,0,xt.width,xt.height,Gt,xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,k,It,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,k,0,0,xt.width,xt.height,Gt,Ut,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,k,It,xt.width,xt.height,0,Gt,Ut,xt.data)}}}else{Vt=M.mipmaps,Zt&&Ee&&(Vt.length>0&&Ue++,e.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,It,dt[0].width,dt[0].height));for(let _t=0;_t<6;_t++)if(Ht){Zt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,dt[_t].width,dt[_t].height,Gt,Ut,dt[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,It,dt[_t].width,dt[_t].height,0,Gt,Ut,dt[_t].data);for(let k=0;k<Vt.length;k++){let bt=Vt[k].image[_t].image;Zt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,k+1,0,0,bt.width,bt.height,Gt,Ut,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,k+1,It,bt.width,bt.height,0,Gt,Ut,bt.data)}}else{Zt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Gt,Ut,dt[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,It,Gt,Ut,dt[_t]);for(let k=0;k<Vt.length;k++){let xt=Vt[k];Zt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,k+1,0,0,Gt,Ut,xt.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,k+1,It,Gt,Ut,xt.image[_t])}}}x(M,Jt)&&v(i.TEXTURE_CUBE_MAP),ut.__version=at.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function Et(b,M,G,nt,at,ut){let wt=r.convert(G.format,G.colorSpace),gt=r.convert(G.type),mt=y(G.internalFormat,wt,gt,G.colorSpace);if(!n.get(M).__hasExternalTextures){let Ht=Math.max(1,M.width>>ut),dt=Math.max(1,M.height>>ut);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,ut,mt,Ht,dt,M.depth,0,wt,gt,null):e.texImage2D(at,ut,mt,Ht,dt,0,wt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),z(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,at,n.get(G).__webglTexture,0,et(M)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,at,n.get(G).__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(b,M,G){if(i.bindRenderbuffer(i.RENDERBUFFER,b),M.depthBuffer&&!M.stencilBuffer){let nt=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(G||z(M)){let at=M.depthTexture;at&&at.isDepthTexture&&(at.type===ki?nt=i.DEPTH_COMPONENT32F:at.type===Ti&&(nt=i.DEPTH_COMPONENT24));let ut=et(M);z(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,nt,M.width,M.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,nt,M.width,M.height)}else i.renderbufferStorage(i.RENDERBUFFER,nt,M.width,M.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,b)}else if(M.depthBuffer&&M.stencilBuffer){let nt=et(M);G&&z(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,i.DEPTH24_STENCIL8,M.width,M.height):z(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt,i.DEPTH24_STENCIL8,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,b)}else{let nt=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let at=0;at<nt.length;at++){let ut=nt[at],wt=r.convert(ut.format,ut.colorSpace),gt=r.convert(ut.type),mt=y(ut.internalFormat,wt,gt,ut.colorSpace),Mt=et(M);G&&z(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,mt,M.width,M.height):z(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,mt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,mt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(b,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),H(M.depthTexture,0);let nt=n.get(M.depthTexture).__webglTexture,at=et(M);if(M.depthTexture.format===Es)z(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(M.depthTexture.format===br)z(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Dt(b){let M=n.get(b),G=b.isWebGLCubeRenderTarget===!0;if(b.depthTexture&&!M.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Lt(M.__webglFramebuffer,b)}else if(G){M.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[nt]),M.__webglDepthbuffer[nt]=i.createRenderbuffer(),Ft(M.__webglDepthbuffer[nt],b,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=i.createRenderbuffer(),Ft(M.__webglDepthbuffer,b,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(b,M,G){let nt=n.get(b);M!==void 0&&Et(nt.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Dt(b)}function D(b){let M=b.texture,G=n.get(b),nt=n.get(M);b.addEventListener("dispose",C),b.isWebGLMultipleRenderTargets!==!0&&(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=M.version,o.memory.textures++);let at=b.isWebGLCubeRenderTarget===!0,ut=b.isWebGLMultipleRenderTargets===!0,wt=u(b)||a;if(at){G.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(a&&M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer[gt]=[];for(let mt=0;mt<M.mipmaps.length;mt++)G.__webglFramebuffer[gt][mt]=i.createFramebuffer()}else G.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(a&&M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer=[];for(let gt=0;gt<M.mipmaps.length;gt++)G.__webglFramebuffer[gt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ut)if(s.drawBuffers){let gt=b.texture;for(let mt=0,Mt=gt.length;mt<Mt;mt++){let Ht=n.get(gt[mt]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&b.samples>0&&z(b)===!1){let gt=ut?M:[M];G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let mt=0;mt<gt.length;mt++){let Mt=gt[mt];G.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[mt]);let Ht=r.convert(Mt.format,Mt.colorSpace),dt=r.convert(Mt.type),Qt=y(Mt.internalFormat,Ht,dt,Mt.colorSpace,b.isXRRenderTarget===!0),Jt=et(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,Qt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,G.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(G.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),q(i.TEXTURE_CUBE_MAP,M,wt);for(let gt=0;gt<6;gt++)if(a&&M.mipmaps&&M.mipmaps.length>0)for(let mt=0;mt<M.mipmaps.length;mt++)Et(G.__webglFramebuffer[gt][mt],b,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,mt);else Et(G.__webglFramebuffer[gt],b,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);x(M,wt)&&v(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ut){let gt=b.texture;for(let mt=0,Mt=gt.length;mt<Mt;mt++){let Ht=gt[mt],dt=n.get(Ht);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture),q(i.TEXTURE_2D,Ht,wt),Et(G.__webglFramebuffer,b,Ht,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),x(Ht,wt)&&v(i.TEXTURE_2D)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(a?gt=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(gt,nt.__webglTexture),q(gt,M,wt),a&&M.mipmaps&&M.mipmaps.length>0)for(let mt=0;mt<M.mipmaps.length;mt++)Et(G.__webglFramebuffer[mt],b,M,i.COLOR_ATTACHMENT0,gt,mt);else Et(G.__webglFramebuffer,b,M,i.COLOR_ATTACHMENT0,gt,0);x(M,wt)&&v(gt),e.unbindTexture()}b.depthBuffer&&Dt(b)}function j(b){let M=u(b)||a,G=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let nt=0,at=G.length;nt<at;nt++){let ut=G[nt];if(x(ut,M)){let wt=b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,gt=n.get(ut).__webglTexture;e.bindTexture(wt,gt),v(wt),e.unbindTexture()}}}function K(b){if(a&&b.samples>0&&z(b)===!1){let M=b.isWebGLMultipleRenderTargets?b.texture:[b.texture],G=b.width,nt=b.height,at=i.COLOR_BUFFER_BIT,ut=[],wt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(b),mt=b.isWebGLMultipleRenderTargets===!0;if(mt)for(let Mt=0;Mt<M.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Mt=0;Mt<M.length;Mt++){ut.push(i.COLOR_ATTACHMENT0+Mt),b.depthBuffer&&ut.push(wt);let Ht=gt.__ignoreDepthValues!==void 0?gt.__ignoreDepthValues:!1;if(Ht===!1&&(b.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),mt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[Mt]),Ht===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[wt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[wt])),mt){let dt=n.get(M[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,dt,0)}i.blitFramebuffer(0,0,G,nt,0,0,G,nt,at,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ut)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let Mt=0;Mt<M.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,gt.__webglColorRenderbuffer[Mt]);let Ht=n.get(M[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,Ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}}function et(b){return Math.min(s.maxSamples,b.samples)}function z(b){let M=n.get(b);return a&&b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Q(b){let M=o.render.frame;f.get(b)!==M&&(f.set(b,M),b.update())}function J(b,M){let G=b.colorSpace,nt=b.format,at=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||b.format===ac||G!==Vi&&G!==Qn&&(Be.getTransfer(G)===Oe?a===!1?t.has("EXT_sRGB")===!0&&nt===zn?(b.format=ac,b.minFilter=Le,b.generateMipmaps=!1):M=Ta.sRGBToLinear(M):(nt!==zn||at!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),M}this.allocateTextureUnit=B,this.resetTextureUnits=tt,this.setTexture2D=H,this.setTexture2DArray=V,this.setTexture3D=X,this.setTextureCube=Y,this.rebindTextures=st,this.setupRenderTarget=D,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=z}function a1(i,t,e){let n=e.isWebGL2;function s(r,o=Qn){let a,l=Be.getTransfer(o);if(r===Yn)return i.UNSIGNED_BYTE;if(r===cu)return i.UNSIGNED_SHORT_4_4_4_4;if(r===fu)return i.UNSIGNED_SHORT_5_5_5_1;if(r===ep)return i.BYTE;if(r===np)return i.SHORT;if(r===Xc)return i.UNSIGNED_SHORT;if(r===lu)return i.INT;if(r===Ti)return i.UNSIGNED_INT;if(r===ki)return i.FLOAT;if(r===oi)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===ip)return i.ALPHA;if(r===zn)return i.RGBA;if(r===sp)return i.LUMINANCE;if(r===rp)return i.LUMINANCE_ALPHA;if(r===Es)return i.DEPTH_COMPONENT;if(r===br)return i.DEPTH_STENCIL;if(r===ac)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===xo)return i.RED;if(r===hu)return i.RED_INTEGER;if(r===op)return i.RG;if(r===uu)return i.RG_INTEGER;if(r===du)return i.RGBA_INTEGER;if(r===wl||r===_l||r===Ml||r===El)if(l===Oe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===wl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===_l)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ml)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===El)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===wl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===_l)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ml)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===El)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Rf||r===Df||r===Bf||r===Lf)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Rf)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Df)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Bf)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Lf)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===pu)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===If||r===Hf)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===If)return l===Oe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Hf)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===zf||r===Nf||r===Uf||r===Ff||r===Of||r===kf||r===Gf||r===Vf||r===Xf||r===Wf||r===Qf||r===Jf||r===Yf||r===qf)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===zf)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Nf)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Uf)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ff)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Of)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===kf)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Gf)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Vf)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Xf)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Wf)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Qf)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Jf)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Yf)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===qf)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===bl||r===Kf||r===Zf)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===bl)return l===Oe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Kf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Zf)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===ap||r===jf||r===$f||r===th)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===bl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===jf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===$f)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===th)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ms?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var xc=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Jn=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},l1={type:"move"},no=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let h of t.hand.values()){let u=e.getJointPose(h,n),d=this._getHandJoint(c,h);u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=u.radius),d.visible=u!==null}let f=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],p=f.position.distanceTo(m.position),A=.02,g=.005;c.inputState.pinching&&p>A+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=A-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(l1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Jn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yc=class extends is{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,m=null,p=null,A=null,g=null,h=e.getContextAttributes(),u=null,d=null,x=[],v=[],y=new At,E=null,S=new yn;S.layers.enable(1),S.viewport=new ke;let T=new yn;T.layers.enable(2),T.viewport=new ke;let C=[S,T],w=new xc;w.layers.enable(1),w.layers.enable(2);let _=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let O=x[q];return O===void 0&&(O=new no,x[q]=O),O.getTargetRaySpace()},this.getControllerGrip=function(q){let O=x[q];return O===void 0&&(O=new no,x[q]=O),O.getGripSpace()},this.getHand=function(q){let O=x[q];return O===void 0&&(O=new no,x[q]=O),O.getHandSpace()};function N(q){let O=v.indexOf(q.inputSource);if(O===-1)return;let vt=x[O];vt!==void 0&&(vt.update(q.inputSource,q.frame,c||o),vt.dispatchEvent({type:q.type,data:q.inputSource}))}function tt(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",B);for(let q=0;q<x.length;q++){let O=v[q];O!==null&&(v[q]=null,x[q].disconnect(O))}_=null,I=null,t.setRenderTarget(u),A=null,p=null,m=null,s=null,d=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(y.width,y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return p!==null?p:A},this.getBinding=function(){return m},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",B),h.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(y),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let O={antialias:s.renderState.layers===void 0?h.antialias:!0,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:r};A=new XRWebGLLayer(s,e,O),s.updateRenderState({baseLayer:A}),t.setPixelRatio(1),t.setSize(A.framebufferWidth,A.framebufferHeight,!1),d=new Nn(A.framebufferWidth,A.framebufferHeight,{format:zn,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:h.stencil})}else{let O=null,vt=null,Pt=null;h.depth&&(Pt=h.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,O=h.stencil?br:Es,vt=h.stencil?Ms:Ti);let Et={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:r};m=new XRWebGLBinding(s,e),p=m.createProjectionLayer(Et),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),d=new Nn(p.textureWidth,p.textureHeight,{format:zn,type:Yn,depthTexture:new Cr(p.textureWidth,p.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:h.stencil,colorSpace:t.outputColorSpace,samples:h.antialias?4:0});let Ft=t.properties.get(d);Ft.__ignoreDepthValues=p.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function B(q){for(let O=0;O<q.removed.length;O++){let vt=q.removed[O],Pt=v.indexOf(vt);Pt>=0&&(v[Pt]=null,x[Pt].disconnect(vt))}for(let O=0;O<q.added.length;O++){let vt=q.added[O],Pt=v.indexOf(vt);if(Pt===-1){for(let Ft=0;Ft<x.length;Ft++)if(Ft>=v.length){v.push(vt),Pt=Ft;break}else if(v[Ft]===null){v[Ft]=vt,Pt=Ft;break}if(Pt===-1)break}let Et=x[Pt];Et&&Et.connect(vt)}}let L=new F,H=new F;function V(q,O,vt){L.setFromMatrixPosition(O.matrixWorld),H.setFromMatrixPosition(vt.matrixWorld);let Pt=L.distanceTo(H),Et=O.projectionMatrix.elements,Ft=vt.projectionMatrix.elements,Lt=Et[14]/(Et[10]-1),Dt=Et[14]/(Et[10]+1),st=(Et[9]+1)/Et[5],D=(Et[9]-1)/Et[5],j=(Et[8]-1)/Et[0],K=(Ft[8]+1)/Ft[0],et=Lt*j,z=Lt*K,Q=Pt/(-j+K),J=Q*-j;O.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(J),q.translateZ(Q),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();let b=Lt+Q,M=Dt+Q,G=et-J,nt=z+(Pt-J),at=st*Dt/M*b,ut=D*Dt/M*b;q.projectionMatrix.makePerspective(G,nt,at,ut,b,M),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function X(q,O){O===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(O.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;w.near=T.near=S.near=q.near,w.far=T.far=S.far=q.far,(_!==w.near||I!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),_=w.near,I=w.far);let O=q.parent,vt=w.cameras;X(w,O);for(let Pt=0;Pt<vt.length;Pt++)X(vt[Pt],O);vt.length===2?V(w,S,T):w.projectionMatrix.copy(S.projectionMatrix),Y(q,w,O)};function Y(q,O,vt){vt===null?q.matrix.copy(O.matrixWorld):(q.matrix.copy(vt.matrixWorld),q.matrix.invert(),q.matrix.multiply(O.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(O.projectionMatrix),q.projectionMatrixInverse.copy(O.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=lc*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(p===null&&A===null))return l},this.setFoveation=function(q){l=q,p!==null&&(p.fixedFoveation=q),A!==null&&A.fixedFoveation!==void 0&&(A.fixedFoveation=q)};let lt=null;function rt(q,O){if(f=O.getViewerPose(c||o),g=O,f!==null){let vt=f.views;A!==null&&(t.setRenderTargetFramebuffer(d,A.framebuffer),t.setRenderTarget(d));let Pt=!1;vt.length!==w.cameras.length&&(w.cameras.length=0,Pt=!0);for(let Et=0;Et<vt.length;Et++){let Ft=vt[Et],Lt=null;if(A!==null)Lt=A.getViewport(Ft);else{let st=m.getViewSubImage(p,Ft);Lt=st.viewport,Et===0&&(t.setRenderTargetTextures(d,st.colorTexture,p.ignoreDepthValues?void 0:st.depthStencilTexture),t.setRenderTarget(d))}let Dt=C[Et];Dt===void 0&&(Dt=new yn,Dt.layers.enable(Et),Dt.viewport=new ke,C[Et]=Dt),Dt.matrix.fromArray(Ft.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(Ft.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),Et===0&&(w.matrix.copy(Dt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Pt===!0&&w.cameras.push(Dt)}}for(let vt=0;vt<x.length;vt++){let Pt=v[vt],Et=x[vt];Pt!==null&&Et!==void 0&&Et.update(Pt,O,c||o)}lt&&lt(q,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),g=null}let pt=new wu;pt.setAnimationLoop(rt),this.setAnimationLoop=function(q){lt=q},this.dispose=function(){}}};function c1(i,t){function e(u,d){u.matrixAutoUpdate===!0&&u.updateMatrix(),d.value.copy(u.matrix)}function n(u,d){d.color.getRGB(u.fogColor.value,yu(i)),d.isFog?(u.fogNear.value=d.near,u.fogFar.value=d.far):d.isFogExp2&&(u.fogDensity.value=d.density)}function s(u,d,x,v,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(u,d):d.isMeshToonMaterial?(r(u,d),m(u,d)):d.isMeshPhongMaterial?(r(u,d),f(u,d)):d.isMeshStandardMaterial?(r(u,d),p(u,d),d.isMeshPhysicalMaterial&&A(u,d,y)):d.isMeshMatcapMaterial?(r(u,d),g(u,d)):d.isMeshDepthMaterial?r(u,d):d.isMeshDistanceMaterial?(r(u,d),h(u,d)):d.isMeshNormalMaterial?r(u,d):d.isLineBasicMaterial?(o(u,d),d.isLineDashedMaterial&&a(u,d)):d.isPointsMaterial?l(u,d,x,v):d.isSpriteMaterial?c(u,d):d.isShadowMaterial?(u.color.value.copy(d.color),u.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(u,d){u.opacity.value=d.opacity,d.color&&u.diffuse.value.copy(d.color),d.emissive&&u.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(u.map.value=d.map,e(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,e(d.alphaMap,u.alphaMapTransform)),d.bumpMap&&(u.bumpMap.value=d.bumpMap,e(d.bumpMap,u.bumpMapTransform),u.bumpScale.value=d.bumpScale,d.side===wn&&(u.bumpScale.value*=-1)),d.normalMap&&(u.normalMap.value=d.normalMap,e(d.normalMap,u.normalMapTransform),u.normalScale.value.copy(d.normalScale),d.side===wn&&u.normalScale.value.negate()),d.displacementMap&&(u.displacementMap.value=d.displacementMap,e(d.displacementMap,u.displacementMapTransform),u.displacementScale.value=d.displacementScale,u.displacementBias.value=d.displacementBias),d.emissiveMap&&(u.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,u.emissiveMapTransform)),d.specularMap&&(u.specularMap.value=d.specularMap,e(d.specularMap,u.specularMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest);let x=t.get(d).envMap;if(x&&(u.envMap.value=x,u.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.reflectivity.value=d.reflectivity,u.ior.value=d.ior,u.refractionRatio.value=d.refractionRatio),d.lightMap){u.lightMap.value=d.lightMap;let v=i._useLegacyLights===!0?Math.PI:1;u.lightMapIntensity.value=d.lightMapIntensity*v,e(d.lightMap,u.lightMapTransform)}d.aoMap&&(u.aoMap.value=d.aoMap,u.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,u.aoMapTransform))}function o(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,d.map&&(u.map.value=d.map,e(d.map,u.mapTransform))}function a(u,d){u.dashSize.value=d.dashSize,u.totalSize.value=d.dashSize+d.gapSize,u.scale.value=d.scale}function l(u,d,x,v){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.size.value=d.size*x,u.scale.value=v*.5,d.map&&(u.map.value=d.map,e(d.map,u.uvTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,e(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function c(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.rotation.value=d.rotation,d.map&&(u.map.value=d.map,e(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,e(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function f(u,d){u.specular.value.copy(d.specular),u.shininess.value=Math.max(d.shininess,1e-4)}function m(u,d){d.gradientMap&&(u.gradientMap.value=d.gradientMap)}function p(u,d){u.metalness.value=d.metalness,d.metalnessMap&&(u.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,u.metalnessMapTransform)),u.roughness.value=d.roughness,d.roughnessMap&&(u.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,u.roughnessMapTransform)),t.get(d).envMap&&(u.envMapIntensity.value=d.envMapIntensity)}function A(u,d,x){u.ior.value=d.ior,d.sheen>0&&(u.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),u.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(u.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,u.sheenColorMapTransform)),d.sheenRoughnessMap&&(u.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,u.sheenRoughnessMapTransform))),d.clearcoat>0&&(u.clearcoat.value=d.clearcoat,u.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(u.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,u.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(u.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===wn&&u.clearcoatNormalScale.value.negate())),d.iridescence>0&&(u.iridescence.value=d.iridescence,u.iridescenceIOR.value=d.iridescenceIOR,u.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(u.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,u.iridescenceMapTransform)),d.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),d.transmission>0&&(u.transmission.value=d.transmission,u.transmissionSamplerMap.value=x.texture,u.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(u.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,u.transmissionMapTransform)),u.thickness.value=d.thickness,d.thicknessMap&&(u.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=d.attenuationDistance,u.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(u.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(u.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=d.specularIntensity,u.specularColor.value.copy(d.specularColor),d.specularColorMap&&(u.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,u.specularColorMapTransform)),d.specularIntensityMap&&(u.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,u.specularIntensityMapTransform))}function g(u,d){d.matcap&&(u.matcap.value=d.matcap)}function h(u,d){let x=t.get(d).light;u.referencePosition.value.setFromMatrixPosition(x.matrixWorld),u.nearDistance.value=x.shadow.camera.near,u.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f1(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(x,v){let y=v.program;n.uniformBlockBinding(x,y)}function c(x,v){let y=s[x.id];y===void 0&&(g(x),y=f(x),s[x.id]=y,x.addEventListener("dispose",u));let E=v.program;n.updateUBOMapping(x,E);let S=t.render.frame;r[x.id]!==S&&(p(x),r[x.id]=S)}function f(x){let v=m();x.__bindingPointIndex=v;let y=i.createBuffer(),E=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,E,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function m(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(x){let v=s[x.id],y=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,T=y.length;S<T;S++){let C=Array.isArray(y[S])?y[S]:[y[S]];for(let w=0,_=C.length;w<_;w++){let I=C[w];if(A(I,S,w,E)===!0){let N=I.__offset,tt=Array.isArray(I.value)?I.value:[I.value],B=0;for(let L=0;L<tt.length;L++){let H=tt[L],V=h(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,N+B,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,B),B+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function A(x,v,y,E){let S=x.value,T=v+"_"+y;if(E[T]===void 0)return typeof S=="number"||typeof S=="boolean"?E[T]=S:E[T]=S.clone(),!0;{let C=E[T];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return E[T]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function g(x){let v=x.uniforms,y=0,E=16;for(let T=0,C=v.length;T<C;T++){let w=Array.isArray(v[T])?v[T]:[v[T]];for(let _=0,I=w.length;_<I;_++){let N=w[_],tt=Array.isArray(N.value)?N.value:[N.value];for(let B=0,L=tt.length;B<L;B++){let H=tt[B],V=h(H),X=y%E;X!==0&&E-X<V.boundary&&(y+=E-X),N.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=V.storage}}}let S=y%E;return S>0&&(y+=E-S),x.__size=y,x.__cache={},this}function h(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function u(x){let v=x.target;v.removeEventListener("dispose",u);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var co=class{constructor(t={}){let{canvas:e=xp(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1}=t;this.isWebGLRenderer=!0;let p;n!==null?p=n.getContextAttributes().alpha:p=o;let A=new Uint32Array(4),g=new Int32Array(4),h=null,u=null,d=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ve,this._useLegacyLights=!1,this.toneMapping=ns,this.toneMappingExposure=1;let v=this,y=!1,E=0,S=0,T=null,C=-1,w=null,_=new ke,I=new ke,N=null,tt=new jt(0),B=0,L=e.width,H=e.height,V=1,X=null,Y=null,lt=new ke(0,0,L,H),rt=new ke(0,0,L,H),pt=!1,q=new Cs,O=!1,vt=!1,Pt=null,Et=new ae,Ft=new At,Lt=new F,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function st(){return T===null?V:1}let D=n;function j(R,W){for(let it=0;it<R.length;it++){let ot=R[it],Z=e.getContext(ot,W);if(Z!==null)return Z}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",k,!1),e.addEventListener("webglcontextcreationerror",xt,!1),D===null){let W=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&W.shift(),D=j(W,R),D===null)throw j(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&D instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),D.getShaderPrecisionFormat===void 0&&(D.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let K,et,z,Q,J,b,M,G,nt,at,ut,wt,gt,mt,Mt,Ht,dt,Qt,Jt,Gt,Ut,It,Zt,Ee;function Ue(){K=new Cg(D),et=new Mg(D,K,t),K.init(et),It=new a1(D,K,et),z=new r1(D,K,et),Q=new Bg(D),J=new JA,b=new o1(D,K,z,J,et,It,Q),M=new bg(v),G=new Pg(v),nt=new Op(D,et),Zt=new wg(D,K,nt,et),at=new Rg(D,nt,Q,Zt),ut=new zg(D,at,nt,Q),Jt=new Hg(D,et,b),Ht=new Eg(J),wt=new QA(v,M,G,K,et,Zt,Ht),gt=new c1(v,J),mt=new qA,Mt=new e1(K,et),Qt=new yg(v,M,G,z,ut,p,l),dt=new s1(v,ut,et),Ee=new f1(D,Q,et,z),Gt=new _g(D,K,Q,et),Ut=new Dg(D,K,Q,et),Q.programs=wt.programs,v.capabilities=et,v.extensions=K,v.properties=J,v.renderLists=mt,v.shadowMap=dt,v.state=z,v.info=Q}Ue();let Vt=new yc(v,D);this.xr=Vt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let R=K.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=K.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(R){R!==void 0&&(V=R,this.setSize(L,H,!1))},this.getSize=function(R){return R.set(L,H)},this.setSize=function(R,W,it=!0){if(Vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=R,H=W,e.width=Math.floor(R*V),e.height=Math.floor(W*V),it===!0&&(e.style.width=R+"px",e.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(L*V,H*V).floor()},this.setDrawingBufferSize=function(R,W,it){L=R,H=W,V=it,e.width=Math.floor(R*it),e.height=Math.floor(W*it),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(_)},this.getViewport=function(R){return R.copy(lt)},this.setViewport=function(R,W,it,ot){R.isVector4?lt.set(R.x,R.y,R.z,R.w):lt.set(R,W,it,ot),z.viewport(_.copy(lt).multiplyScalar(V).floor())},this.getScissor=function(R){return R.copy(rt)},this.setScissor=function(R,W,it,ot){R.isVector4?rt.set(R.x,R.y,R.z,R.w):rt.set(R,W,it,ot),z.scissor(I.copy(rt).multiplyScalar(V).floor())},this.getScissorTest=function(){return pt},this.setScissorTest=function(R){z.setScissorTest(pt=R)},this.setOpaqueSort=function(R){X=R},this.setTransparentSort=function(R){Y=R},this.getClearColor=function(R){return R.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor.apply(Qt,arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha.apply(Qt,arguments)},this.clear=function(R=!0,W=!0,it=!0){let ot=0;if(R){let Z=!1;if(T!==null){let Tt=T.texture.format;Z=Tt===du||Tt===uu||Tt===hu}if(Z){let Tt=T.texture.type,Rt=Tt===Yn||Tt===Ti||Tt===Xc||Tt===Ms||Tt===cu||Tt===fu,Xt=Qt.getClearColor(),Yt=Qt.getClearAlpha(),re=Xt.r,ie=Xt.g,oe=Xt.b;Rt?(A[0]=re,A[1]=ie,A[2]=oe,A[3]=Yt,D.clearBufferuiv(D.COLOR,0,A)):(g[0]=re,g[1]=ie,g[2]=oe,g[3]=Yt,D.clearBufferiv(D.COLOR,0,g))}else ot|=D.COLOR_BUFFER_BIT}W&&(ot|=D.DEPTH_BUFFER_BIT),it&&(ot|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",k,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),mt.dispose(),Mt.dispose(),J.dispose(),M.dispose(),G.dispose(),ut.dispose(),Zt.dispose(),Ee.dispose(),wt.dispose(),Vt.dispose(),Vt.removeEventListener("sessionstart",an),Vt.removeEventListener("sessionend",ye),Pt&&(Pt.dispose(),Pt=null),je.stop()};function _t(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function k(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let R=Q.autoReset,W=dt.enabled,it=dt.autoUpdate,ot=dt.needsUpdate,Z=dt.type;Ue(),Q.autoReset=R,dt.enabled=W,dt.autoUpdate=it,dt.needsUpdate=ot,dt.type=Z}function xt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function bt(R){let W=R.target;W.removeEventListener("dispose",bt),Ot(W)}function Ot(R){kt(R),J.remove(R)}function kt(R){let W=J.get(R).programs;W!==void 0&&(W.forEach(function(it){wt.releaseProgram(it)}),R.isShaderMaterial&&wt.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,it,ot,Z,Tt){W===null&&(W=Dt);let Rt=Z.isMesh&&Z.matrixWorld.determinant()<0,Xt=Ks(R,W,it,ot,Z);z.setMaterial(ot,Rt);let Yt=it.index,re=1;if(ot.wireframe===!0){if(Yt=at.getWireframeAttribute(it),Yt===void 0)return;re=2}let ie=it.drawRange,oe=it.attributes.position,Pe=ie.start*re,$e=(ie.start+ie.count)*re;Tt!==null&&(Pe=Math.max(Pe,Tt.start*re),$e=Math.min($e,(Tt.start+Tt.count)*re)),Yt!==null?(Pe=Math.max(Pe,0),$e=Math.min($e,Yt.count)):oe!=null&&(Pe=Math.max(Pe,0),$e=Math.min($e,oe.count));let Xe=$e-Pe;if(Xe<0||Xe===1/0)return;Zt.setup(Z,ot,Xt,it,Yt);let $n,Ne=Gt;if(Yt!==null&&($n=nt.get(Yt),Ne=Ut,Ne.setIndex($n)),Z.isMesh)ot.wireframe===!0?(z.setLineWidth(ot.wireframeLinewidth*st()),Ne.setMode(D.LINES)):Ne.setMode(D.TRIANGLES);else if(Z.isLine){let P=ot.linewidth;P===void 0&&(P=1),z.setLineWidth(P*st()),Z.isLineSegments?Ne.setMode(D.LINES):Z.isLineLoop?Ne.setMode(D.LINE_LOOP):Ne.setMode(D.LINE_STRIP)}else Z.isPoints?Ne.setMode(D.POINTS):Z.isSprite&&Ne.setMode(D.TRIANGLES);if(Z.isBatchedMesh)Ne.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else if(Z.isInstancedMesh)Ne.renderInstances(Pe,Xe,Z.count);else if(it.isInstancedBufferGeometry){let P=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,$=Math.min(it.instanceCount,P);Ne.renderInstances(Pe,Xe,$)}else Ne.render(Pe,Xe)};function he(R,W,it){R.transparent===!0&&R.side===Ae&&R.forceSinglePass===!1?(R.side=wn,R.needsUpdate=!0,ms(R,W,it),R.side=si,R.needsUpdate=!0,ms(R,W,it),R.side=Ae):ms(R,W,it)}this.compile=function(R,W,it=null){it===null&&(it=R),u=Mt.get(it),u.init(),x.push(u),it.traverseVisible(function(Z){Z.isLight&&Z.layers.test(W.layers)&&(u.pushLight(Z),Z.castShadow&&u.pushShadow(Z))}),R!==it&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(W.layers)&&(u.pushLight(Z),Z.castShadow&&u.pushShadow(Z))}),u.setupLights(v._useLegacyLights);let ot=new Set;return R.traverse(function(Z){let Tt=Z.material;if(Tt)if(Array.isArray(Tt))for(let Rt=0;Rt<Tt.length;Rt++){let Xt=Tt[Rt];he(Xt,it,Z),ot.add(Xt)}else he(Tt,it,Z),ot.add(Tt)}),x.pop(),u=null,ot},this.compileAsync=function(R,W,it=null){let ot=this.compile(R,W,it);return new Promise(Z=>{function Tt(){if(ot.forEach(function(Rt){J.get(Rt).currentProgram.isReady()&&ot.delete(Rt)}),ot.size===0){Z(R);return}setTimeout(Tt,10)}K.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let xe=null;function ze(R){xe&&xe(R)}function an(){je.stop()}function ye(){je.start()}let je=new wu;je.setAnimationLoop(ze),typeof self<"u"&&je.setContext(self),this.setAnimationLoop=function(R){xe=R,Vt.setAnimationLoop(R),R===null?je.stop():je.start()},Vt.addEventListener("sessionstart",an),Vt.addEventListener("sessionend",ye),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Vt.enabled===!0&&Vt.isPresenting===!0&&(Vt.cameraAutoUpdate===!0&&Vt.updateCamera(W),W=Vt.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,W,T),u=Mt.get(R,x.length),u.init(),x.push(u),Et.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),q.setFromProjectionMatrix(Et),vt=this.localClippingEnabled,O=Ht.init(this.clippingPlanes,vt),h=mt.get(R,d.length),h.init(),d.push(h),dn(R,W,0,v.sortObjects),h.finish(),v.sortObjects===!0&&h.sort(X,Y),this.info.render.frame++,O===!0&&Ht.beginShadows();let it=u.state.shadowsArray;if(dt.render(it,R,W),O===!0&&Ht.endShadows(),this.info.autoReset===!0&&this.info.reset(),Qt.render(h,R),u.setupLights(v._useLegacyLights),W.isArrayCamera){let ot=W.cameras;for(let Z=0,Tt=ot.length;Z<Tt;Z++){let Rt=ot[Z];Li(h,R,Rt,Rt.viewport)}}else Li(h,R,W);T!==null&&(b.updateMultisampleRenderTarget(T),b.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(v,R,W),Zt.resetDefaultState(),C=-1,w=null,x.pop(),x.length>0?u=x[x.length-1]:u=null,d.pop(),d.length>0?h=d[d.length-1]:h=null};function dn(R,W,it,ot){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)it=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)u.pushLight(R),R.castShadow&&u.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||q.intersectsSprite(R)){ot&&Lt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Et);let Rt=ut.update(R),Xt=R.material;Xt.visible&&h.push(R,Rt,Xt,it,Lt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||q.intersectsObject(R))){let Rt=ut.update(R),Xt=R.material;if(ot&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Lt.copy(R.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Lt.copy(Rt.boundingSphere.center)),Lt.applyMatrix4(R.matrixWorld).applyMatrix4(Et)),Array.isArray(Xt)){let Yt=Rt.groups;for(let re=0,ie=Yt.length;re<ie;re++){let oe=Yt[re],Pe=Xt[oe.materialIndex];Pe&&Pe.visible&&h.push(R,Rt,Pe,it,Lt.z,oe)}}else Xt.visible&&h.push(R,Rt,Xt,it,Lt.z,null)}}let Tt=R.children;for(let Rt=0,Xt=Tt.length;Rt<Xt;Rt++)dn(Tt[Rt],W,it,ot)}function Li(R,W,it,ot){let Z=R.opaque,Tt=R.transmissive,Rt=R.transparent;u.setupLightsView(it),O===!0&&Ht.setGlobalState(v.clippingPlanes,it),Tt.length>0&&No(Z,Tt,W,it),ot&&z.viewport(_.copy(ot)),Z.length>0&&ps(Z,W,it),Tt.length>0&&ps(Tt,W,it),Rt.length>0&&ps(Rt,W,it),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function No(R,W,it,ot){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;let Tt=et.isWebGL2;Pt===null&&(Pt=new Nn(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")?oi:Yn,minFilter:Ts,samples:Tt?4:0})),v.getDrawingBufferSize(Ft),Tt?Pt.setSize(Ft.x,Ft.y):Pt.setSize(cc(Ft.x),cc(Ft.y));let Rt=v.getRenderTarget();v.setRenderTarget(Pt),v.getClearColor(tt),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear();let Xt=v.toneMapping;v.toneMapping=ns,ps(R,it,ot),b.updateMultisampleRenderTarget(Pt),b.updateRenderTargetMipmap(Pt);let Yt=!1;for(let re=0,ie=W.length;re<ie;re++){let oe=W[re],Pe=oe.object,$e=oe.geometry,Xe=oe.material,$n=oe.group;if(Xe.side===Ae&&Pe.layers.test(ot.layers)){let Ne=Xe.side;Xe.side=wn,Xe.needsUpdate=!0,qi(Pe,it,ot,$e,Xe,$n),Xe.side=Ne,Xe.needsUpdate=!0,Yt=!0}}Yt===!0&&(b.updateMultisampleRenderTarget(Pt),b.updateRenderTargetMipmap(Pt)),v.setRenderTarget(Rt),v.setClearColor(tt,B),v.toneMapping=Xt}function ps(R,W,it){let ot=W.isScene===!0?W.overrideMaterial:null;for(let Z=0,Tt=R.length;Z<Tt;Z++){let Rt=R[Z],Xt=Rt.object,Yt=Rt.geometry,re=ot===null?Rt.material:ot,ie=Rt.group;Xt.layers.test(it.layers)&&qi(Xt,W,it,Yt,re,ie)}}function qi(R,W,it,ot,Z,Tt){R.onBeforeRender(v,W,it,ot,Z,Tt),R.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(v,W,it,ot,R,Tt),Z.transparent===!0&&Z.side===Ae&&Z.forceSinglePass===!1?(Z.side=wn,Z.needsUpdate=!0,v.renderBufferDirect(it,W,ot,Z,R,Tt),Z.side=si,Z.needsUpdate=!0,v.renderBufferDirect(it,W,ot,Z,R,Tt),Z.side=Ae):v.renderBufferDirect(it,W,ot,Z,R,Tt),R.onAfterRender(v,W,it,ot,Z,Tt)}function ms(R,W,it){W.isScene!==!0&&(W=Dt);let ot=J.get(R),Z=u.state.lights,Tt=u.state.shadowsArray,Rt=Z.state.version,Xt=wt.getParameters(R,Z.state,Tt,W,it),Yt=wt.getProgramCacheKey(Xt),re=ot.programs;ot.environment=R.isMeshStandardMaterial?W.environment:null,ot.fog=W.fog,ot.envMap=(R.isMeshStandardMaterial?G:M).get(R.envMap||ot.environment),re===void 0&&(R.addEventListener("dispose",bt),re=new Map,ot.programs=re);let ie=re.get(Yt);if(ie!==void 0){if(ot.currentProgram===ie&&ot.lightsStateVersion===Rt)return Te(R,Xt),ie}else Xt.uniforms=wt.getUniforms(R),R.onBuild(it,Xt,v),R.onBeforeCompile(Xt,v),ie=wt.acquireProgram(Xt,Yt),re.set(Yt,ie),ot.uniforms=Xt.uniforms;let oe=ot.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(oe.clippingPlanes=Ht.uniform),Te(R,Xt),ot.needsLights=vl(R),ot.lightsStateVersion=Rt,ot.needsLights&&(oe.ambientLightColor.value=Z.state.ambient,oe.lightProbe.value=Z.state.probe,oe.directionalLights.value=Z.state.directional,oe.directionalLightShadows.value=Z.state.directionalShadow,oe.spotLights.value=Z.state.spot,oe.spotLightShadows.value=Z.state.spotShadow,oe.rectAreaLights.value=Z.state.rectArea,oe.ltc_1.value=Z.state.rectAreaLTC1,oe.ltc_2.value=Z.state.rectAreaLTC2,oe.pointLights.value=Z.state.point,oe.pointLightShadows.value=Z.state.pointShadow,oe.hemisphereLights.value=Z.state.hemi,oe.directionalShadowMap.value=Z.state.directionalShadowMap,oe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,oe.spotShadowMap.value=Z.state.spotShadowMap,oe.spotLightMatrix.value=Z.state.spotLightMatrix,oe.spotLightMap.value=Z.state.spotLightMap,oe.pointShadowMap.value=Z.state.pointShadowMap,oe.pointShadowMatrix.value=Z.state.pointShadowMatrix),ot.currentProgram=ie,ot.uniformsList=null,ie}function Uo(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=_r.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function Te(R,W){let it=J.get(R);it.outputColorSpace=W.outputColorSpace,it.batching=W.batching,it.instancing=W.instancing,it.instancingColor=W.instancingColor,it.skinning=W.skinning,it.morphTargets=W.morphTargets,it.morphNormals=W.morphNormals,it.morphColors=W.morphColors,it.morphTargetsCount=W.morphTargetsCount,it.numClippingPlanes=W.numClippingPlanes,it.numIntersection=W.numClipIntersection,it.vertexAlphas=W.vertexAlphas,it.vertexTangents=W.vertexTangents,it.toneMapping=W.toneMapping}function Ks(R,W,it,ot,Z){W.isScene!==!0&&(W=Dt),b.resetTextureUnits();let Tt=W.fog,Rt=ot.isMeshStandardMaterial?W.environment:null,Xt=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Vi,Yt=(ot.isMeshStandardMaterial?G:M).get(ot.envMap||Rt),re=ot.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,ie=!!it.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),oe=!!it.morphAttributes.position,Pe=!!it.morphAttributes.normal,$e=!!it.morphAttributes.color,Xe=ns;ot.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Xe=v.toneMapping);let $n=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Ne=$n!==void 0?$n.length:0,P=J.get(ot),$=u.state.lights;if(O===!0&&(vt===!0||R!==w)){let tn=R===w&&ot.id===C;Ht.setState(ot,R,tn)}let ct=!1;ot.version===P.__version?(P.needsLights&&P.lightsStateVersion!==$.state.version||P.outputColorSpace!==Xt||Z.isBatchedMesh&&P.batching===!1||!Z.isBatchedMesh&&P.batching===!0||Z.isInstancedMesh&&P.instancing===!1||!Z.isInstancedMesh&&P.instancing===!0||Z.isSkinnedMesh&&P.skinning===!1||!Z.isSkinnedMesh&&P.skinning===!0||Z.isInstancedMesh&&P.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&P.instancingColor===!1&&Z.instanceColor!==null||P.envMap!==Yt||ot.fog===!0&&P.fog!==Tt||P.numClippingPlanes!==void 0&&(P.numClippingPlanes!==Ht.numPlanes||P.numIntersection!==Ht.numIntersection)||P.vertexAlphas!==re||P.vertexTangents!==ie||P.morphTargets!==oe||P.morphNormals!==Pe||P.morphColors!==$e||P.toneMapping!==Xe||et.isWebGL2===!0&&P.morphTargetsCount!==Ne)&&(ct=!0):(ct=!0,P.__version=ot.version);let ft=P.currentProgram;ct===!0&&(ft=ms(ot,W,Z));let yt=!1,Nt=!1,ne=!1,qt=ft.getUniforms(),Fe=P.uniforms;if(z.useProgram(ft.program)&&(yt=!0,Nt=!0,ne=!0),ot.id!==C&&(C=ot.id,Nt=!0),yt||w!==R){qt.setValue(D,"projectionMatrix",R.projectionMatrix),qt.setValue(D,"viewMatrix",R.matrixWorldInverse);let tn=qt.map.cameraPosition;tn!==void 0&&tn.setValue(D,Lt.setFromMatrixPosition(R.matrixWorld)),et.logarithmicDepthBuffer&&qt.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&qt.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,Nt=!0,ne=!0)}if(Z.isSkinnedMesh){qt.setOptional(D,Z,"bindMatrix"),qt.setOptional(D,Z,"bindMatrixInverse");let tn=Z.skeleton;tn&&(et.floatVertexTextures?(tn.boneTexture===null&&tn.computeBoneTexture(),qt.setValue(D,"boneTexture",tn.boneTexture,b)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Z.isBatchedMesh&&(qt.setOptional(D,Z,"batchingTexture"),qt.setValue(D,"batchingTexture",Z._matricesTexture,b));let An=it.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0&&et.isWebGL2===!0)&&Jt.update(Z,it,ft),(Nt||P.receiveShadow!==Z.receiveShadow)&&(P.receiveShadow=Z.receiveShadow,qt.setValue(D,"receiveShadow",Z.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(Fe.envMap.value=Yt,Fe.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1),Nt&&(qt.setValue(D,"toneMappingExposure",v.toneMappingExposure),P.needsLights&&Al(Fe,ne),Tt&&ot.fog===!0&&gt.refreshFogUniforms(Fe,Tt),gt.refreshMaterialUniforms(Fe,ot,V,H,Pt),_r.upload(D,Uo(P),Fe,b)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(_r.upload(D,Uo(P),Fe,b),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&qt.setValue(D,"center",Z.center),qt.setValue(D,"modelViewMatrix",Z.modelViewMatrix),qt.setValue(D,"normalMatrix",Z.normalMatrix),qt.setValue(D,"modelMatrix",Z.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){let tn=ot.uniformsGroups;for(let ti=0,_i=tn.length;ti<_i;ti++)if(et.isWebGL2){let Zs=tn[ti];Ee.update(Zs,ft),Ee.bind(Zs,ft)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ft}function Al(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function vl(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,W,it){J.get(R.texture).__webglTexture=W,J.get(R.depthTexture).__webglTexture=it;let ot=J.get(R);ot.__hasExternalTextures=!0,ot.__hasExternalTextures&&(ot.__autoAllocateDepthBuffer=it===void 0,ot.__autoAllocateDepthBuffer||K.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ot.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,W){let it=J.get(R);it.__webglFramebuffer=W,it.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,it=0){T=R,E=W,S=it;let ot=!0,Z=null,Tt=!1,Rt=!1;if(R){let Yt=J.get(R);Yt.__useDefaultFramebuffer!==void 0?(z.bindFramebuffer(D.FRAMEBUFFER,null),ot=!1):Yt.__webglFramebuffer===void 0?b.setupRenderTarget(R):Yt.__hasExternalTextures&&b.rebindTextures(R,J.get(R.texture).__webglTexture,J.get(R.depthTexture).__webglTexture);let re=R.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Rt=!0);let ie=J.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ie[W])?Z=ie[W][it]:Z=ie[W],Tt=!0):et.isWebGL2&&R.samples>0&&b.useMultisampledRTT(R)===!1?Z=J.get(R).__webglMultisampledFramebuffer:Array.isArray(ie)?Z=ie[it]:Z=ie,_.copy(R.viewport),I.copy(R.scissor),N=R.scissorTest}else _.copy(lt).multiplyScalar(V).floor(),I.copy(rt).multiplyScalar(V).floor(),N=pt;if(z.bindFramebuffer(D.FRAMEBUFFER,Z)&&et.drawBuffers&&ot&&z.drawBuffers(R,Z),z.viewport(_),z.scissor(I),z.setScissorTest(N),Tt){let Yt=J.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+W,Yt.__webglTexture,it)}else if(Rt){let Yt=J.get(R.texture),re=W||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Yt.__webglTexture,it||0,re)}C=-1},this.readRenderTargetPixels=function(R,W,it,ot,Z,Tt,Rt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=J.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(Xt=Xt[Rt]),Xt){z.bindFramebuffer(D.FRAMEBUFFER,Xt);try{let Yt=R.texture,re=Yt.format,ie=Yt.type;if(re!==zn&&It.convert(re)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let oe=ie===oi&&(K.has("EXT_color_buffer_half_float")||et.isWebGL2&&K.has("EXT_color_buffer_float"));if(ie!==Yn&&It.convert(ie)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ie===ki&&(et.isWebGL2||K.has("OES_texture_float")||K.has("WEBGL_color_buffer_float")))&&!oe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-ot&&it>=0&&it<=R.height-Z&&D.readPixels(W,it,ot,Z,It.convert(re),It.convert(ie),Tt)}finally{let Yt=T!==null?J.get(T).__webglFramebuffer:null;z.bindFramebuffer(D.FRAMEBUFFER,Yt)}}},this.copyFramebufferToTexture=function(R,W,it=0){let ot=Math.pow(2,-it),Z=Math.floor(W.image.width*ot),Tt=Math.floor(W.image.height*ot);b.setTexture2D(W,0),D.copyTexSubImage2D(D.TEXTURE_2D,it,0,0,R.x,R.y,Z,Tt),z.unbindTexture()},this.copyTextureToTexture=function(R,W,it,ot=0){let Z=W.image.width,Tt=W.image.height,Rt=It.convert(it.format),Xt=It.convert(it.type);b.setTexture2D(it,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,it.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,it.unpackAlignment),W.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ot,R.x,R.y,Z,Tt,Rt,Xt,W.image.data):W.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ot,R.x,R.y,W.mipmaps[0].width,W.mipmaps[0].height,Rt,W.mipmaps[0].data):D.texSubImage2D(D.TEXTURE_2D,ot,R.x,R.y,Rt,Xt,W.image),ot===0&&it.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),z.unbindTexture()},this.copyTextureToTexture3D=function(R,W,it,ot,Z=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Tt=R.max.x-R.min.x+1,Rt=R.max.y-R.min.y+1,Xt=R.max.z-R.min.z+1,Yt=It.convert(ot.format),re=It.convert(ot.type),ie;if(ot.isData3DTexture)b.setTexture3D(ot,0),ie=D.TEXTURE_3D;else if(ot.isDataArrayTexture||ot.isCompressedArrayTexture)b.setTexture2DArray(ot,0),ie=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,ot.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ot.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,ot.unpackAlignment);let oe=D.getParameter(D.UNPACK_ROW_LENGTH),Pe=D.getParameter(D.UNPACK_IMAGE_HEIGHT),$e=D.getParameter(D.UNPACK_SKIP_PIXELS),Xe=D.getParameter(D.UNPACK_SKIP_ROWS),$n=D.getParameter(D.UNPACK_SKIP_IMAGES),Ne=it.isCompressedTexture?it.mipmaps[Z]:it.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,Ne.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ne.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,R.min.x),D.pixelStorei(D.UNPACK_SKIP_ROWS,R.min.y),D.pixelStorei(D.UNPACK_SKIP_IMAGES,R.min.z),it.isDataTexture||it.isData3DTexture?D.texSubImage3D(ie,Z,W.x,W.y,W.z,Tt,Rt,Xt,Yt,re,Ne.data):it.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),D.compressedTexSubImage3D(ie,Z,W.x,W.y,W.z,Tt,Rt,Xt,Yt,Ne.data)):D.texSubImage3D(ie,Z,W.x,W.y,W.z,Tt,Rt,Xt,Yt,re,Ne),D.pixelStorei(D.UNPACK_ROW_LENGTH,oe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Pe),D.pixelStorei(D.UNPACK_SKIP_PIXELS,$e),D.pixelStorei(D.UNPACK_SKIP_ROWS,Xe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,$n),Z===0&&ot.generateMipmaps&&D.generateMipmap(ie),z.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?b.setTextureCube(R,0):R.isData3DTexture?b.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?b.setTexture2DArray(R,0):b.setTexture2D(R,0),z.unbindTexture()},this.resetState=function(){E=0,S=0,T=null,z.reset(),Zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Wc?"display-p3":"srgb",e.unpackColorSpace=Be.workingColorSpace===ja?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ve?bs:mu}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===bs?Ve:Vi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},wc=class extends co{};wc.prototype.isWebGL1Renderer=!0;var za=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new jt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Rr=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var Xh=new F,Wh=new ke,Qh=new ke,h1=new F,Jh=new ae,fa=new F,Zl=new _n,Yh=new ae,jl=new oo,Na=class extends se{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Pf,this.bindMatrix=new ae,this.bindMatrixInverse=new ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,fa),this.boundingBox.expandByPoint(fa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _n),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,fa),this.boundingSphere.expandByPoint(fa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zl.copy(this.boundingSphere),Zl.applyMatrix4(s),t.ray.intersectsSphere(Zl)!==!1&&(Yh.copy(s).invert(),jl.copy(t.ray).applyMatrix4(Yh),!(this.boundingBox!==null&&jl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,jl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ke,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Pf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$d?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Wh.fromBufferAttribute(s.attributes.skinIndex,t),Qh.fromBufferAttribute(s.attributes.skinWeight,t),Xh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Qh.getComponent(r);if(o!==0){let a=Wh.getComponent(r);Jh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(h1.copy(Xh).applyMatrix4(Jh),o)}}return e.applyMatrix4(this.bindMatrixInverse)}boneTransform(t,e){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(t,e)}},fo=class extends Mn{constructor(){super(),this.isBone=!0,this.type="Bone"}},li=class extends en{constructor(t=null,e=1,n=1,s,r,o,a,l,c=pn,f=pn,m,p){super(null,o,a,l,c,f,s,r,m,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},qh=new ae,u1=new ae,Ua=class i{constructor(t=[],e=[]){this.uuid=Is(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ae)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ae;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:u1;qh.multiplyMatrices(a,e[r]),qh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new li(e,t,t,zn,ki);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new fo),this.bones.push(o),this.boneInverses.push(new ae().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Dr=class extends He{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},mr=new ae,Kh=new ae,ha=[],Zh=new Pi,d1=new ae,$r=new se,to=new _n,Gn=class extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Dr(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,d1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,mr),Zh.copy(t.boundingBox).applyMatrix4(mr),this.boundingBox.union(Zh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,mr),to.copy(t.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(to)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(n),t.ray.intersectsSphere(to)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mr),Kh.multiplyMatrices(n,mr),$r.matrixWorld=Kh,$r.raycast(t,ha);for(let o=0,a=ha.length;o<a;o++){let l=ha[o];l.instanceId=r,l.object=this,e.push(l)}ha.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Dr(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var _c=class extends Ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jh=new ae,Mc=new oo,ua=new _n,da=new F,Fa=class extends Mn{constructor(t=new ve,e=new _c){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(s),ua.radius+=r,t.ray.intersectsSphere(ua)===!1)return;jh.copy(s).invert(),Mc.copy(t.ray).applyMatrix4(jh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,m=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),A=Math.min(c.count,o.start+o.count);for(let g=p,h=A;g<h;g++){let u=c.getX(g);da.fromBufferAttribute(m,u),$h(da,u,l,s,t,e,this)}}else{let p=Math.max(0,o.start),A=Math.min(m.count,o.start+o.count);for(let g=p,h=A;g<h;g++)da.fromBufferAttribute(m,g),$h(da,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $h(i,t,e,n,s,r,o){let a=Mc.distanceSqToPoint(i);if(a<e){let l=new F;Mc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}var Oa=class extends en{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let f=n[s],p=n[s+1]-f,A=(o-f)/p;return(s+A)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new At:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new F,s=[],r=[],o=[],a=new F,l=new ae;for(let A=0;A<=t;A++){let g=A/t;s[A]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),m=Math.abs(s[0].y),p=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let A=1;A<=t;A++){if(r[A]=r[A-1].clone(),o[A]=o[A-1].clone(),a.crossVectors(s[A-1],s[A]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(cn(s[A-1].dot(s[A]),-1,1));r[A].applyMatrix4(l.makeRotationAxis(a,g))}o[A].crossVectors(s[A],r[A])}if(e===!0){let A=Math.acos(cn(r[0].dot(r[t]),-1,1));A/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(A=-A);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],A*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ho=class extends qn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e){let n=e||new At,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),m=Math.sin(this.aRotation),p=l-this.aX,A=c-this.aY;l=p*f-A*m+this.aX,c=p*m+A*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ec=class extends ho{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Yc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,m){let p=(o-r)/c-(a-r)/(c+f)+(a-o)/f,A=(a-o)/f-(l-o)/(f+m)+(l-a)/m;p*=f,A*=f,s(o,a,p,A)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var pa=new F,$l=new Yc,tc=new Yc,ec=new Yc,Br=class extends qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(pa.subVectors(s[0],s[1]).add(s[0]),c=pa);let m=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(pa.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=pa),this.curveType==="centripetal"||this.curveType==="chordal"){let A=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(m),A),h=Math.pow(m.distanceToSquared(p),A),u=Math.pow(p.distanceToSquared(f),A);h<1e-4&&(h=1),g<1e-4&&(g=h),u<1e-4&&(u=h),$l.initNonuniformCatmullRom(c.x,m.x,p.x,f.x,g,h,u),tc.initNonuniformCatmullRom(c.y,m.y,p.y,f.y,g,h,u),ec.initNonuniformCatmullRom(c.z,m.z,p.z,f.z,g,h,u)}else this.curveType==="catmullrom"&&($l.initCatmullRom(c.x,m.x,p.x,f.x,this.tension),tc.initCatmullRom(c.y,m.y,p.y,f.y,this.tension),ec.initCatmullRom(c.z,m.z,p.z,f.z,this.tension));return n.set($l.calc(l),tc.calc(l),ec.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function tu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function p1(i,t){let e=1-i;return e*e*t}function m1(i,t){return 2*(1-i)*i*t}function g1(i,t){return i*i*t}function io(i,t,e,n){return p1(i,t)+m1(i,e)+g1(i,n)}function A1(i,t){let e=1-i;return e*e*e*t}function v1(i,t){let e=1-i;return 3*e*e*i*t}function x1(i,t){return 3*(1-i)*i*i*t}function y1(i,t){return i*i*i*t}function so(i,t,e,n,s){return A1(i,t)+v1(i,e)+x1(i,n)+y1(i,s)}var ka=class extends qn{constructor(t=new At,e=new At,n=new At,s=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(so(t,s.x,r.x,o.x,a.x),so(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bc=class extends qn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(so(t,s.x,r.x,o.x,a.x),so(t,s.y,r.y,o.y,a.y),so(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ga=class extends qn{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sc=class extends qn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Va=class extends qn{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(io(t,s.x,r.x,o.x),io(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends qn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(io(t,s.x,r.x,o.x),io(t,s.y,r.y,o.y),io(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wa=class extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],m=s[o>s.length-3?s.length-1:o+2];return n.set(tu(a,l.x,c.x,f.x,m.x),tu(a,l.y,c.y,f.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new At().fromArray(s))}return this}},Qa=Object.freeze({__proto__:null,ArcCurve:Ec,CatmullRomCurve3:Br,CubicBezierCurve:ka,CubicBezierCurve3:bc,EllipseCurve:ho,LineCurve:Ga,LineCurve3:Sc,QuadraticBezierCurve:Va,QuadraticBezierCurve3:Xa,SplineCurve:Wa}),Tc=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Qa[s.type]().fromJSON(s))}return this}},Ja=class extends Tc{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ga(this.currentPoint.clone(),new At(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Va(this.currentPoint.clone(),new At(t,e),new At(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ka(this.currentPoint.clone(),new At(t,e),new At(n,s),new At(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Wa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new ho(t,e,n,s,r,o,a,l);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Lr=class i extends ve{constructor(t=[new At(0,-.5),new At(.5,0),new At(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=cn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],f=1/e,m=new F,p=new At,A=new F,g=new F,h=new F,u=0,d=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:u=t[x+1].x-t[x].x,d=t[x+1].y-t[x].y,A.x=d*1,A.y=-u,A.z=d*0,h.copy(A),A.normalize(),l.push(A.x,A.y,A.z);break;case t.length-1:l.push(h.x,h.y,h.z);break;default:u=t[x+1].x-t[x].x,d=t[x+1].y-t[x].y,A.x=d*1,A.y=-u,A.z=d*0,g.copy(A),A.x+=h.x,A.y+=h.y,A.z+=h.z,A.normalize(),l.push(A.x,A.y,A.z),h.copy(g)}for(let x=0;x<=e;x++){let v=n+x*f*s,y=Math.sin(v),E=Math.cos(v);for(let S=0;S<=t.length-1;S++){m.x=t[S].x*y,m.y=t[S].y,m.z=t[S].x*E,o.push(m.x,m.y,m.z),p.x=x/e,p.y=S/(t.length-1),a.push(p.x,p.y);let T=l[3*S+0]*y,C=l[3*S+1],w=l[3*S+0]*E;c.push(T,C,w)}}for(let x=0;x<e;x++)for(let v=0;v<t.length-1;v++){let y=v+x*t.length,E=y,S=y+t.length,T=y+t.length+1,C=y+1;r.push(E,S,C),r.push(T,C,S)}this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Xi=class i extends ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new F,f=new At;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let m=0,p=3;m<=e;m++,p+=3){let A=n+m/e*s;c.x=t*Math.cos(A),c.y=t*Math.sin(A),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[p]/t+1)/2,f.y=(o[p+1]/t+1)/2,l.push(f.x,f.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},on=class i extends ve{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],m=[],p=[],A=[],g=0,h=[],u=n/2,d=0;x(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(f),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(p,3)),this.setAttribute("uv",new $t(A,2));function x(){let y=new F,E=new F,S=0,T=(e-t)/n;for(let C=0;C<=r;C++){let w=[],_=C/r,I=_*(e-t)+t;for(let N=0;N<=s;N++){let tt=N/s,B=tt*l+a,L=Math.sin(B),H=Math.cos(B);E.x=I*L,E.y=-_*n+u,E.z=I*H,m.push(E.x,E.y,E.z),y.set(L,T,H).normalize(),p.push(y.x,y.y,y.z),A.push(tt,1-_),w.push(g++)}h.push(w)}for(let C=0;C<s;C++)for(let w=0;w<r;w++){let _=h[w][C],I=h[w+1][C],N=h[w+1][C+1],tt=h[w][C+1];f.push(_,I,tt),f.push(I,N,tt),S+=6}c.addGroup(d,S,0),d+=S}function v(y){let E=g,S=new At,T=new F,C=0,w=y===!0?t:e,_=y===!0?1:-1;for(let N=1;N<=s;N++)m.push(0,u*_,0),p.push(0,_,0),A.push(.5,.5),g++;let I=g;for(let N=0;N<=s;N++){let B=N/s*l+a,L=Math.cos(B),H=Math.sin(B);T.x=w*H,T.y=u*_,T.z=w*L,m.push(T.x,T.y,T.z),p.push(0,_,0),S.x=L*.5+.5,S.y=H*.5*_+.5,A.push(S.x,S.y),g++}for(let N=0;N<s;N++){let tt=E+N,B=I+N;y===!0?f.push(B,B+1,tt):f.push(B+1,B,tt),C+=3}c.addGroup(d,C,y===!0?1:2),d+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Rs=class extends Ja{constructor(t){super(t),this.uuid=Is(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ja().fromJSON(s))}return this}},w1={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Tu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,f,m,p,A;if(n&&(r=S1(i,t,r,e)),i.length>80*e){a=c=i[0],l=f=i[1];for(let g=e;g<s;g+=e)m=i[g],p=i[g+1],m<a&&(a=m),p<l&&(l=p),m>c&&(c=m),p>f&&(f=p);A=Math.max(c-a,f-l),A=A!==0?32767/A:0}return uo(r,o,e,a,l,A,0),o}};function Tu(i,t,e,n,s){let r,o;if(s===N1(i,t,e,n)>0)for(r=t;r<e;r+=n)o=eu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=eu(r,i[r],i[r+1],o);return o&&tl(o,o.next)&&(mo(o),o=o.next),o}function Ds(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(tl(e,e.next)||We(e.prev,e,e.next)===0)){if(mo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function uo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&D1(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?M1(i,n,s,r):_1(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),mo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=E1(Ds(i),t,e),uo(i,t,e,n,s,r,2)):o===2&&b1(i,t,e,n,s,r):uo(Ds(i),t,e,n,s,r,1);break}}}function _1(i){let t=i.prev,e=i,n=i.next;if(We(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,f=s<r?s<o?s:o:r<o?r:o,m=a<l?a<c?a:c:l<c?l:c,p=s>r?s>o?s:o:r>o?r:o,A=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=f&&g.x<=p&&g.y>=m&&g.y<=A&&xr(s,a,r,l,o,c,g.x,g.y)&&We(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function M1(i,t,e,n){let s=i.prev,r=i,o=i.next;if(We(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,f=s.y,m=r.y,p=o.y,A=a<l?a<c?a:c:l<c?l:c,g=f<m?f<p?f:p:m<p?m:p,h=a>l?a>c?a:c:l>c?l:c,u=f>m?f>p?f:p:m>p?m:p,d=Pc(A,g,t,e,n),x=Pc(h,u,t,e,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=d&&y&&y.z<=x;){if(v.x>=A&&v.x<=h&&v.y>=g&&v.y<=u&&v!==s&&v!==o&&xr(a,f,l,m,c,p,v.x,v.y)&&We(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=A&&y.x<=h&&y.y>=g&&y.y<=u&&y!==s&&y!==o&&xr(a,f,l,m,c,p,y.x,y.y)&&We(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=d;){if(v.x>=A&&v.x<=h&&v.y>=g&&v.y<=u&&v!==s&&v!==o&&xr(a,f,l,m,c,p,v.x,v.y)&&We(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=x;){if(y.x>=A&&y.x<=h&&y.y>=g&&y.y<=u&&y!==s&&y!==o&&xr(a,f,l,m,c,p,y.x,y.y)&&We(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function E1(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!tl(s,r)&&Pu(s,n,n.next,r)&&po(s,r)&&po(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),mo(n),mo(n.next),n=i=r),n=n.next}while(n!==i);return Ds(n)}function b1(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&I1(o,a)){let l=Cu(o,a);o=Ds(o,o.next),l=Ds(l,l.next),uo(o,t,e,n,s,r,0),uo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function S1(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Tu(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(L1(c));for(s.sort(T1),r=0;r<s.length;r++)e=P1(s[r],e);return e}function T1(i,t){return i.x-t.x}function P1(i,t){let e=C1(i,t);if(!e)return t;let n=Cu(e,i);return Ds(n,n.next),Ds(e,e.next)}function C1(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let p=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,f=1/0,m;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&xr(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(m=Math.abs(o-e.y)/(r-e.x),po(e,i)&&(m<f||m===f&&(e.x>s.x||e.x===s.x&&R1(s,e)))&&(s=e,f=m)),e=e.next;while(e!==a);return s}function R1(i,t){return We(i.prev,i,t.prev)<0&&We(t.next,i,i.next)<0}function D1(i,t,e,n){let s=i;do s.z===0&&(s.z=Pc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,B1(s)}function B1(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Pc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function L1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function xr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function I1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!H1(i,t)&&(po(i,t)&&po(t,i)&&z1(i,t)&&(We(i.prev,i,t.prev)||We(i,t.prev,t))||tl(i,t)&&We(i.prev,i,i.next)>0&&We(t.prev,t,t.next)>0)}function We(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function tl(i,t){return i.x===t.x&&i.y===t.y}function Pu(i,t,e,n){let s=ga(We(i,t,e)),r=ga(We(i,t,n)),o=ga(We(e,n,i)),a=ga(We(e,n,t));return!!(s!==r&&o!==a||s===0&&ma(i,e,t)||r===0&&ma(i,n,t)||o===0&&ma(e,i,n)||a===0&&ma(e,t,n))}function ma(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ga(i){return i>0?1:i<0?-1:0}function H1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Pu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function po(i,t){return We(i.prev,i,i.next)<0?We(i,t,i.next)>=0&&We(i,i.prev,t)>=0:We(i,t,i.prev)<0||We(i,i.next,t)<0}function z1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Cu(i,t){let e=new Cc(i.i,i.x,i.y),n=new Cc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function eu(i,t,e,n){let s=new Cc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function mo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function N1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ss=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];nu(t),iu(n,t);let o=t.length;e.forEach(nu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,iu(n,e[l]);let a=w1.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function nu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function iu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ir=class i extends ve{constructor(t=new Rs([new At(.5,.5),new At(-.5,.5),new At(-.5,-.5),new At(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,A=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:A-.1,h=e.bevelOffset!==void 0?e.bevelOffset:0,u=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:U1,v,y=!1,E,S,T,C;d&&(v=d.getSpacedPoints(f),y=!0,p=!1,E=d.computeFrenetFrames(f,!1),S=new F,T=new F,C=new F),p||(u=0,A=0,g=0,h=0);let w=a.extractPoints(c),_=w.shape,I=w.holes;if(!Ss.isClockWise(_)){_=_.reverse();for(let D=0,j=I.length;D<j;D++){let K=I[D];Ss.isClockWise(K)&&(I[D]=K.reverse())}}let tt=Ss.triangulateShape(_,I),B=_;for(let D=0,j=I.length;D<j;D++){let K=I[D];_=_.concat(K)}function L(D,j,K){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(j,K)}let H=_.length,V=tt.length;function X(D,j,K){let et,z,Q,J=D.x-j.x,b=D.y-j.y,M=K.x-D.x,G=K.y-D.y,nt=J*J+b*b,at=J*G-b*M;if(Math.abs(at)>Number.EPSILON){let ut=Math.sqrt(nt),wt=Math.sqrt(M*M+G*G),gt=j.x-b/ut,mt=j.y+J/ut,Mt=K.x-G/wt,Ht=K.y+M/wt,dt=((Mt-gt)*G-(Ht-mt)*M)/(J*G-b*M);et=gt+J*dt-D.x,z=mt+b*dt-D.y;let Qt=et*et+z*z;if(Qt<=2)return new At(et,z);Q=Math.sqrt(Qt/2)}else{let ut=!1;J>Number.EPSILON?M>Number.EPSILON&&(ut=!0):J<-Number.EPSILON?M<-Number.EPSILON&&(ut=!0):Math.sign(b)===Math.sign(G)&&(ut=!0),ut?(et=-b,z=J,Q=Math.sqrt(nt)):(et=J,z=b,Q=Math.sqrt(nt/2))}return new At(et/Q,z/Q)}let Y=[];for(let D=0,j=B.length,K=j-1,et=D+1;D<j;D++,K++,et++)K===j&&(K=0),et===j&&(et=0),Y[D]=X(B[D],B[K],B[et]);let lt=[],rt,pt=Y.concat();for(let D=0,j=I.length;D<j;D++){let K=I[D];rt=[];for(let et=0,z=K.length,Q=z-1,J=et+1;et<z;et++,Q++,J++)Q===z&&(Q=0),J===z&&(J=0),rt[et]=X(K[et],K[Q],K[J]);lt.push(rt),pt=pt.concat(rt)}for(let D=0;D<u;D++){let j=D/u,K=A*Math.cos(j*Math.PI/2),et=g*Math.sin(j*Math.PI/2)+h;for(let z=0,Q=B.length;z<Q;z++){let J=L(B[z],Y[z],et);Et(J.x,J.y,-K)}for(let z=0,Q=I.length;z<Q;z++){let J=I[z];rt=lt[z];for(let b=0,M=J.length;b<M;b++){let G=L(J[b],rt[b],et);Et(G.x,G.y,-K)}}}let q=g+h;for(let D=0;D<H;D++){let j=p?L(_[D],pt[D],q):_[D];y?(T.copy(E.normals[0]).multiplyScalar(j.x),S.copy(E.binormals[0]).multiplyScalar(j.y),C.copy(v[0]).add(T).add(S),Et(C.x,C.y,C.z)):Et(j.x,j.y,0)}for(let D=1;D<=f;D++)for(let j=0;j<H;j++){let K=p?L(_[j],pt[j],q):_[j];y?(T.copy(E.normals[D]).multiplyScalar(K.x),S.copy(E.binormals[D]).multiplyScalar(K.y),C.copy(v[D]).add(T).add(S),Et(C.x,C.y,C.z)):Et(K.x,K.y,m/f*D)}for(let D=u-1;D>=0;D--){let j=D/u,K=A*Math.cos(j*Math.PI/2),et=g*Math.sin(j*Math.PI/2)+h;for(let z=0,Q=B.length;z<Q;z++){let J=L(B[z],Y[z],et);Et(J.x,J.y,m+K)}for(let z=0,Q=I.length;z<Q;z++){let J=I[z];rt=lt[z];for(let b=0,M=J.length;b<M;b++){let G=L(J[b],rt[b],et);y?Et(G.x,G.y+v[f-1].y,v[f-1].x+K):Et(G.x,G.y,m+K)}}}O(),vt();function O(){let D=s.length/3;if(p){let j=0,K=H*j;for(let et=0;et<V;et++){let z=tt[et];Ft(z[2]+K,z[1]+K,z[0]+K)}j=f+u*2,K=H*j;for(let et=0;et<V;et++){let z=tt[et];Ft(z[0]+K,z[1]+K,z[2]+K)}}else{for(let j=0;j<V;j++){let K=tt[j];Ft(K[2],K[1],K[0])}for(let j=0;j<V;j++){let K=tt[j];Ft(K[0]+H*f,K[1]+H*f,K[2]+H*f)}}n.addGroup(D,s.length/3-D,0)}function vt(){let D=s.length/3,j=0;Pt(B,j),j+=B.length;for(let K=0,et=I.length;K<et;K++){let z=I[K];Pt(z,j),j+=z.length}n.addGroup(D,s.length/3-D,1)}function Pt(D,j){let K=D.length;for(;--K>=0;){let et=K,z=K-1;z<0&&(z=D.length-1);for(let Q=0,J=f+u*2;Q<J;Q++){let b=H*Q,M=H*(Q+1),G=j+et+b,nt=j+z+b,at=j+z+M,ut=j+et+M;Lt(G,nt,at,ut)}}}function Et(D,j,K){l.push(D),l.push(j),l.push(K)}function Ft(D,j,K){Dt(D),Dt(j),Dt(K);let et=s.length/3,z=x.generateTopUV(n,s,et-3,et-2,et-1);st(z[0]),st(z[1]),st(z[2])}function Lt(D,j,K,et){Dt(D),Dt(j),Dt(et),Dt(j),Dt(K),Dt(et);let z=s.length/3,Q=x.generateSideWallUV(n,s,z-6,z-3,z-2,z-1);st(Q[0]),st(Q[1]),st(Q[3]),st(Q[1]),st(Q[2]),st(Q[3])}function Dt(D){s.push(l[D*3+0]),s.push(l[D*3+1]),s.push(l[D*3+2])}function st(D){r.push(D.x),r.push(D.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return F1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Qa[s.type]().fromJSON(s)),new i(n,t.options)}},U1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],f=t[s*3+1];return[new At(r,o),new At(a,l),new At(c,f)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],f=t[n*3+1],m=t[n*3+2],p=t[s*3],A=t[s*3+1],g=t[s*3+2],h=t[r*3],u=t[r*3+1],d=t[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new At(o,1-l),new At(c,1-m),new At(p,1-g),new At(h,1-d)]:[new At(a,1-l),new At(f,1-m),new At(A,1-g),new At(u,1-d)]}};function F1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ci=class i extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],m=new F,p=new F,A=[],g=[],h=[],u=[];for(let d=0;d<=n;d++){let x=[],v=d/n,y=0;d===0&&o===0?y=.5/e:d===n&&l===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){let S=E/e;m.x=-t*Math.cos(s+S*r)*Math.sin(o+v*a),m.y=t*Math.cos(o+v*a),m.z=t*Math.sin(s+S*r)*Math.sin(o+v*a),g.push(m.x,m.y,m.z),p.copy(m).normalize(),h.push(p.x,p.y,p.z),u.push(S+y,1-v),x.push(c++)}f.push(x)}for(let d=0;d<n;d++)for(let x=0;x<e;x++){let v=f[d][x+1],y=f[d][x],E=f[d+1][x],S=f[d+1][x+1];(d!==0||o>0)&&A.push(v,y,S),(d!==n-1||l<Math.PI)&&A.push(y,E,S)}this.setIndex(A),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var go=class i extends ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],f=new F,m=new F,p=new F;for(let A=0;A<=n;A++)for(let g=0;g<=s;g++){let h=g/s*r,u=A/n*Math.PI*2;m.x=(t+e*Math.cos(u))*Math.cos(h),m.y=(t+e*Math.cos(u))*Math.sin(h),m.z=e*Math.sin(u),a.push(m.x,m.y,m.z),f.x=t*Math.cos(h),f.y=t*Math.sin(h),p.subVectors(m,f).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(A/n)}for(let A=1;A<=n;A++)for(let g=1;g<=s;g++){let h=(s+1)*A+g-1,u=(s+1)*(A-1)+g-1,d=(s+1)*(A-1)+g,x=(s+1)*A+g;o.push(h,u,x),o.push(u,d,x)}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ao=class i extends ve{constructor(t=new Xa(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new At,f=new F,m=[],p=[],A=[],g=[];h(),this.setIndex(g),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(p,3)),this.setAttribute("uv",new $t(A,2));function h(){for(let v=0;v<e;v++)u(v);u(r===!1?e:0),x(),d()}function u(v){f=t.getPointAt(v/e,f);let y=o.normals[v],E=o.binormals[v];for(let S=0;S<=s;S++){let T=S/s*Math.PI*2,C=Math.sin(T),w=-Math.cos(T);l.x=w*y.x+C*E.x,l.y=w*y.y+C*E.y,l.z=w*y.z+C*E.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=f.x+n*l.x,a.y=f.y+n*l.y,a.z=f.z+n*l.z,m.push(a.x,a.y,a.z)}}function d(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let E=(s+1)*(v-1)+(y-1),S=(s+1)*v+(y-1),T=(s+1)*v+y,C=(s+1)*(v-1)+y;g.push(E,S,C),g.push(S,T,C)}}function x(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)c.x=v/e,c.y=y/s,A.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Qa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ee=class extends Ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gu,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ya=class extends ee{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new At(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return cn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Aa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function O1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Hr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rc=class extends Hr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nh:r=t,a=2*e-n;break;case ih:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nh:o=t,l=2*n-e;break;case ih:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,m=this._offsetNext,p=this._weightPrev,A=this._weightNext,g=(n-e)/(s-e),h=g*g,u=h*g,d=-p*u+2*p*h-p*g,x=(1+p)*u+(-1.5-2*p)*h+(-.5+p)*g+1,v=(-1-A)*u+(1.5+A)*h+.5*g,y=A*u-A*h;for(let E=0;E!==a;++E)r[E]=d*o[f+E]+x*o[c+E]+v*o[l+E]+y*o[m+E];return r}},Dc=class extends Hr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(n-e)/(s-e),m=1-f;for(let p=0;p!==a;++p)r[p]=o[c+p]*m+o[l+p]*f;return r}},Bc=class extends Hr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Aa(e,this.TimeBufferType),this.values=Aa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Aa(t.times,Array),values:Aa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case xa:e=this.InterpolantFactoryMethodDiscrete;break;case ya:e=this.InterpolantFactoryMethodLinear;break;case Sl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xa;case this.InterpolantFactoryMethodLinear:return ya;case this.InterpolantFactoryMethodSmooth:return Sl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&O1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(s)l=!0;else{let m=a*n,p=m-n,A=m+n;for(let g=0;g!==n;++g){let h=e[m+g];if(h!==e[p+g]||h!==e[A+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let m=a*n,p=o*n;for(let A=0;A!==n;++A)e[p+A]=e[m+A]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=ya;var Bs=class extends fi{};Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=xa;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends fi{};Lc.prototype.ValueTypeName="color";var Ic=class extends fi{};Ic.prototype.ValueTypeName="number";var Hc=class extends Hr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let f=c+a;c!==f;c+=4)nn.slerpFlat(r,0,o,c-a,o,c,l);return r}},vo=class extends fi{InterpolantFactoryMethodLinear(t){return new Hc(this.times,this.values,this.getValueSize(),t)}};vo.prototype.ValueTypeName="quaternion";vo.prototype.DefaultInterpolation=ya;vo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends fi{};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=xa;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends fi{};zc.prototype.ValueTypeName="vector";var Nc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,m){return c.push(f,m),this},this.removeHandler=function(f){let m=c.indexOf(f);return m!==-1&&c.splice(m,2),this},this.getHandler=function(f){for(let m=0,p=c.length;m<p;m+=2){let A=c[m],g=c[m+1];if(A.global&&(A.lastIndex=0),A.test(f))return g}return null}}},k1=new Nc,Uc=class{constructor(t){this.manager=t!==void 0?t:k1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Uc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fc=class extends Mn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}};var nc=new ae,su=new F,ru=new F,Oc=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;su.setFromMatrixPosition(t.matrixWorld),e.position.copy(su),ru.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ru),e.updateMatrixWorld(),nc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var kc=class extends Oc{constructor(){super(new Tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zr=class extends Fc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new kc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var qa=class extends ve{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var qc="\\[\\]\\.:\\/",G1=new RegExp("["+qc+"]","g"),Kc="[^"+qc+"]",V1="[^"+qc.replace("\\.","")+"]",X1=/((?:WC+[\/:])*)/.source.replace("WC",Kc),W1=/(WCOD+)?/.source.replace("WCOD",V1),Q1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kc),J1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kc),Y1=new RegExp("^"+X1+W1+Q1+J1+"$"),q1=["material","materials","bones","map"],Gc=class{constructor(t,e,n){let s=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(G1,"")}static parseTrackName(t){let e=Y1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);q1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Gc;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function Ke(i,t,e=0){let n=t+1563,s=(i-705)/(.00185*n)-2.1,r=638.3-147e4/n,o=(193-e)/193;return[-2.1+(s- -2.1)*o,134+(r-134)*o]}var Wt=(i,t=0)=>i.map(e=>Ke(e[0],e[1],t));function hn(i,t=!1,e=1.5){let n=i.length,s=[],r=o=>t?i[(o+n)%n]:i[Math.max(0,Math.min(n-1,o))];for(let o=0;o<(t?n:n-1);o++){let a=r(o-1),l=r(o),c=r(o+1),f=r(o+2),m=Math.hypot(c[0]-l[0],c[1]-l[1]),p=Math.max(1,Math.round(m/e));for(let A=0;A<p;A++){let g=A/p,h=g*g,u=h*g;s.push([0,1].map(d=>.5*(2*l[d]+(c[d]-a[d])*g+(2*a[d]-5*l[d]+4*c[d]-f[d])*h+(3*l[d]-a[d]-3*c[d]+f[d])*u)))}}return t||s.push(i[n-1]),s}var Ce=(i,t,e,n,s,r)=>Array.from({length:r+1},(o,a)=>{let l=(n+(s-n)*a/r)*Math.PI/180;return[i+Math.sin(l)*e,t-Math.cos(l)*e]}),K1=Wt([[262,1335],[260,1290],[262,1260],[270,1215],[282,1172],[297,1137],[310,1110],[327,1085],[345,1062],[362,1040],[380,1017],[395,993],[407,970],[415,945],[424,920],[427,895],[427,872],[425,847],[422,827],[418,805],[415,770],[416,745],[422,705],[440,670]]),Z1=[[-62,-29],[-54,-42],[-42,-52],[-26,-59],[-6,-62],[14,-60],[30,-54],[44,-45],[55,-32],[61,-17],[63,-3]],j1=Wt([[982,777],[965,807],[945,837],[927,862],[918,884],[912,907],[909,932],[912,960],[917,1e3],[930,1035],[952,1070],[978,1105],[1e3,1135],[1022,1170],[1040,1210],[1050,1250],[1053,1300],[1050,1345]]),En=[{p:hn([...K1,...Z1,...j1]),w:10,walk:3,dash:1,edge:1,name:"loop"},{p:hn([...Wt([[338,1072],[315,1052],[245,990],[185,935],[135,885],[108,830],[100,740],[102,670],[110,600],[118,550],[137,505],[165,480]]),[-128,-112],[-97,-141],[-55,-157],[-10,-163],[28,-158],...Wt([[890,316],[930,323],[980,336],[1030,351],[1080,370],[1130,397],[1180,433],[1228,480],[1262,520],[1275,545]])]),w:7.5,walk:1.6,dash:1,edge:1,name:"back"},{p:hn(Wt([[112,893],[100,940],[84,1e3],[77,1040],[84,1090],[94,1135],[104,1180],[116,1255],[126,1330],[141,1400],[164,1490],[180,1560],[198,1630],[220,1700],[238,1790],[245,1870]])),w:6.5,walk:0,edge:1,name:"service"},{p:Wt([[105,1195],[170,1180],[270,1167]]),w:6,walk:0},{p:Wt([[190,1600],[260,1565],[330,1525]]),w:7,walk:0},{p:hn(Wt([[978,690],[1020,690],[1060,706],[1110,748],[1160,780],[1220,805],[1268,822]])),w:7,walk:1.6,edge:1,name:"staff"},{p:hn(Wt([[1118,765],[1120,810],[1108,850],[1078,872],[1046,886]])),w:6,walk:0},{p:hn(Wt([[948,610],[985,590],[1020,566],[1040,540]])),w:9,walk:1.5},{p:[[-320,214.5],[420,214.5]],w:14,walk:5,dash:1,edge:1,name:"street"},{p:Wt([[588,1700],[588,1870]]),w:6.6,walk:0},{p:Wt([[690,1700],[690,1870]]),w:6.6,walk:0},{p:Wt([[850,1725],[1135,1468]]),w:8.5,walk:0},{p:Wt([[1015,1640],[1100,1775]]),w:8,walk:0}],$1=[[1024,1290],[1023,1320],[1018,1345],[1010,1380],[995,1408],[975,1425],[950,1434],[925,1433],[900,1425],[875,1405],[850,1385],[825,1365],[790,1350],[740,1340],[700,1337],[663,1336],[600,1338],[580,1340],[545,1345],[500,1360],[460,1382],[430,1405],[400,1428],[375,1440],[352,1442],[330,1430],[310,1405],[297,1370],[290,1320],[289,1285]],Qi=[Wt([[232,1285],[232,1315],[237,1360],[250,1410],[262,1460],[280,1490],[302,1522],[345,1555],[370,1575],[400,1605],[450,1635],[500,1660],[530,1685],[545,1712],[745,1712],[760,1685],[800,1660],[850,1630],[890,1602],[905,1596],[930,1602],[955,1632],[1e3,1625],[1022,1601],[990,1595],[972,1570],[967,1545],[980,1525],[1010,1495],[1050,1450],[1075,1400],[1085,1350],[1083,1290],...$1]),Ce(0,0,27,0,360,72),Wt([[770,812],[806,806],[838,850],[866,872],[905,862],[905,925],[880,930],[862,903],[832,876],[800,845],[760,832]]),Wt([[-90,1602],[138,1602],[166,1800],[172,1885],[-90,1885]]),Wt([[1240,500],[1290,520],[1300,575],[1262,575],[1235,545]])],Fr=hn(Wt([[437,1430],[460,1410],[490,1390],[530,1375],[575,1366],[630,1362],[705,1365],[770,1377],[820,1400],[855,1430],[865,1460],[855,1485],[830,1500],[800,1502],[770,1495],[730,1480],[680,1472],[630,1470],[580,1475],[530,1490],[490,1502],[460,1497],[437,1475],[430,1455]]),!0),wo=(()=>{let i=Ke(646,1567);return Array.from({length:48},(t,e)=>{let n=e/48*Math.PI*2;return[i[0]+Math.cos(n)*18.4,i[1]+Math.sin(n)*7.2]})})(),tv={r:12.7,rim:18},Zc=hn(Wt([[612,1782],[672,1782],[674,1830],[660,1850],[643,1855],[625,1850],[611,1830]]),!0),el=[Fr,wo,Ce(0,0,tv.rim,0,360,72),Zc],Wi={c:Ke(725,1165),r:12.4},yo=(i,t,e)=>({p:Wt([i,t]),w:e}),nl=[{poly:Ce(0,0,31.5,0,360,72)},{poly:[...Ce(0,0,69,-29,14,20),...Ce(0,0,77,14,-29,20)]},{poly:Wt([[1070,1148],[1500,1150],[1545,1190],[1140,1190],[1085,1165]])},{poly:Wt([[1085,1150],[1145,1180],[1172,1370],[1192,1525],[1165,1525],[1140,1440],[1070,1450],[1090,1420],[1130,1410]])},{poly:Wt([[285,1805],[577,1790],[560,1860],[285,1860]])},{poly:Wt([[707,1785],[775,1785],[800,1835],[960,1840],[960,1860],[715,1860]])},{poly:Wt([[380,1590],[430,1618],[490,1650],[545,1710],[480,1700],[480,1660],[390,1640]])},{poly:Wt([[745,1710],[800,1660],[905,1598],[900,1620],[800,1700],[770,1720]])},{poly:Ce(...Wi.c,20,-45,130,20).concat([Wi.c])},{poly:Ce(...Wi.c,Wi.r,0,360,48)},{poly:Wt([[430,1322],[600,1322],[600,1342],[545,1345],[500,1352]])},{poly:Wt([[663,1322],[870,1325],[830,1368],[740,1342],[663,1338]])},{poly:[...Ce(0,0,76,-71,-41,10),...Ce(0,0,84,-41,-71,10)]},{poly:Wt([[606,1708],[680,1708],[680,1784],[606,1784]])},yo([692,1e3],[692,1075],4.5),yo([285,700],[385,775],3),yo([1062,1445],[1140,1452],4)],il=[yo([505,1e3],[886,996],5.2),yo([810,1185],[975,1164],5),{poly:Wt([[800,1190],[880,1185],[850,1240],[800,1240]])},{poly:Wt([[432,1e3],[436,1212],[385,1216],[335,1180],[330,1100],[365,1050],[402,1008]])},{poly:Wt([[115,650],[215,660],[225,740],[250,765],[335,870],[310,905],[250,930],[180,905],[130,850],[115,800]])},{poly:Wt([[600,740],[690,836],[620,930],[596,930]])},{poly:Wt([[950,968],[1050,970],[1050,1012],[965,1012]])},{poly:Wt([[1e3,560],[1095,480],[1130,500],[1060,560],[1010,600]])},{poly:Wt([[940,270],[1110,330],[1120,370],[1070,340],[1e3,315],[940,300]])},{poly:Wt([[960,1630],[1110,1470],[1150,1500],[1160,1700],[1130,1780],[1050,1800],[880,1790],[850,1760]])},{poly:Wt([[215,1640],[340,1655],[335,1770],[270,1770],[250,1720]])},{poly:Wt([[95,1080],[290,1060],[280,1110],[100,1130]])},{poly:Wt([[1040,880],[1170,880],[1450,905],[1460,945],[1170,945],[1060,945]])}],sl=Wt([[1146,1190],[1530,1190],[1712,1775],[1236,1775]]),Hs=Wt([[1172,1232],[1503,1234],[1650,1748],[1258,1740]]),me={},Kt=(i,t,e,n={})=>me[i]={id:i,h:t,p:Array.isArray(e[0])?n.world?e:Wt(e,t):e,...n};Kt("A1",7.5,[[430,1233],[857,1232],[862,1303],[427,1303]]);Kt("AH",13,[[456,1108],[592,1108],[585,1246],[450,1244]]);Kt("AN",9,[[440,980],[480,980],[480,1022],[592,1020],[592,1077],[465,1077],[462,1140],[427,1140],[430,1056],[438,1050]]);Kt("PORCH",5.5,[[600,1312],[665,1312],[663,1350],[600,1348]]);Kt("B1",17,[[495,742],[592,742],[597,945],[551,945],[551,930],[472,930],[470,880],[482,850],[490,820]]);Kt("B2",25,[...Ce(0,0,31,-36,-90,8),...Ce(0,0,50,-90,-36,13)],{world:1});Kt("BN",21,[...Ce(0,0,30,19,-31,7),...Ce(0,0,44,-31,19,10)],{world:1});Kt("B3",25,[...Ce(0,0,30,128,37,13),...Ce(0,0,46,37,128,20)],{world:1});Kt("C2A",22,[[175,395],[250,352],[335,315],[370,347],[300,400],[250,422],[225,445]]);Kt("C2B",17,[[307,400],[385,365],[440,420],[360,470]]);Kt("C2C",17,[...Wt([[265,556],[325,495],[390,450],[460,417],[480,439]],17),...Ce(0,0,88,-40,-69,8),...Wt([[305,567]],17)],{world:1});var ss={r:83.5,a0:-71,a1:-45.2,d0:-65,d1:-53},jc=(i,t,e,n,s)=>[...Ce(0,0,i,e,n,s),...Ce(0,0,t,n,e,s)];Kt("C2FL",6.2,jc(ss.r,89,ss.a0,ss.d0,3),{world:1});Kt("C2FR",6.2,jc(ss.r,89,ss.d1,ss.a1,4),{world:1});Kt("C2T",21,jc(84.1,94,-52.3,-45.2,3),{world:1});Kt("B1P",5.2,[...Ce(0,0,27.3,-122,-157,5),[-21.4,36.5],[-25.4,36.5],[-26.6,14.6]],{world:1});Kt("C2D",15,[[122,592],[175,527],[262,557],[225,610]]);Kt("C1A",20,[[425,282],[500,264],[572,252],[585,292],[515,325],[455,350],[430,345]]);Kt("C1B",18,[[452,355],[540,325],[557,392],[495,408]]);Kt("C1C",20,[[650,245],[843,250],[845,305],[655,307]]);Kt("C1D",18,[[745,304],[868,308],[838,385],[738,368]]);Kt("C1E",16,[...Ce(0,0,82,17,-25,16),...Ce(0,0,100,-25,17,16)],{world:1});Kt("C1F",6.5,[...Ce(0,0,76,13,-28,14),...Ce(0,0,82,-28,13,14)],{world:1});Kt("C3A",18,[[917,335],[965,343],[922,440],[878,425]]);Kt("C3B",18,[[1040,370],[1082,392],[1002,462],[960,437]]);Kt("C3C",18,[[855,460],[884,417],[986,438],[987,462],[965,502],[853,474]]);for(let i of["C3A","C3B","C3C"])me[i].p=me[i].p.map(t=>[t[0]+3.6,t[1]-4.8]);var Ur=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e];{let i=me.C3A.p,t=me.C3B.p;Kt("C3M",14,[Ur(i[1],i[2],.42),Ur(t[0],t[3],.42),Ur(t[0],t[3],.62),Ur(i[1],i[2],.62)],{world:1})}Kt("D1A",28,[[1e3,58],[1055,80],[1e3,178],[942,174]]);Kt("D1B",28,[[1128,97],[1185,97],[1100,208],[1043,185]]);{let i=me.D1A.p,t=me.D1B.p;Kt("D1R",5,[i[1],t[0],Ur(t[0],t[3],.36),Ur(i[1],i[2],.36)],{world:1})}Kt("D1C",6,[[994,251],[1030,254],[1050,294],[1037,308],[957,287],[963,276]]);Kt("SAIL",7,[[1152,252],[1180,255],[1215,338],[1198,359],[1102,312]]);Kt("CANT",5,[[1055,515],[1150,472],[1168,500],[1080,552]]);Kt("CAN2",4,[[1e3,590],[1065,572],[1080,590],[1010,612]]);Kt("E1W",11,[[1060,873],[1162,873],[1172,1043],[1095,1043],[1062,950]]);Kt("E1G",14,[[1168,943],[1422,943],[1448,1045],[1187,1045]]);Kt("E1T",12,[[1100,1043],[1152,1045],[1157,1100],[1102,1100]]);Kt("E1S",13,[[1152,1045],[1467,1045],[1492,1115],[1152,1115]]);Kt("D2N",22,[[1322,752],[1522,752],[1560,770],[1558,820],[1490,795],[1328,795]]);Kt("D2W",22,[[1328,795],[1366,795],[1350,832],[1316,832]]);Kt("D2E",22,[[1490,795],[1558,820],[1585,918],[1530,905]]);Kt("D2F",22,[[1455,898],[1582,915],[1597,987],[1480,985]]);Kt("GL",4.4,[[525,1717],[566,1717],[566,1775],[525,1775]]);Kt("GR",4.4,[[720,1717],[765,1717],[765,1775],[720,1775]]);Kt("GO",5,[[345,1612],[385,1612],[382,1665],[477,1667],[477,1755],[335,1755]]);Kt("SH1",4.5,[[217,1640],[305,1597],[332,1655],[247,1702]]);Kt("SM1",4,[[192,685],[225,695],[187,752],[150,745]]);Kt("SM2",4,[[92,1017],[140,1015],[142,1060],[97,1062]]);Kt("SM3",4,[[180,1015],[225,1012],[228,1045],[183,1050]]);Kt("SH2",4,[[145,1330],[180,1325],[190,1390],[155,1397]]);Kt("SH3",4,[[163,1418],[200,1412],[218,1490],[180,1500]]);var Qe={x0:-190,z0:-240,w:420,d:480};var mn=(typeof window<"u"&&window.LITE)|0,de=(i,t,e=t)=>mn>1?e:mn?t:i;var hi=le,ol=new F(.55,.62,.6).normalize(),rs={uVis:{value:null},uV0:{value:new F},uV1:{value:new F(1,1,1)},uSunDir:{value:ol},uFogSun:{value:new F(.98,.94,.86)},uBounce:{value:new F(.17,.155,.125)},uTime:{value:0},tN:{value:null},tN3:{value:null}},Ru=function(i){Object.assign(i.uniforms,rs)};Ci.prototype.onBeforeCompile=Ru;hi.common+=`
varying vec3 vWPos;
`;hi.project_vertex+=`
{ vec4 wp_ = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
  wp_ = instanceMatrix * wp_;
#endif
  vWPos = ( modelMatrix * wp_ ).xyz; }
`;hi.fog_pars_fragment+=`
uniform highp sampler3D uVis; uniform vec3 uV0; uniform vec3 uV1; uniform vec3 uSunDir; uniform vec3 uFogSun; uniform vec3 uBounce;
float skyVis( vec3 p, vec3 n ) { vec3 q = ( p + n * 1.7 - uV0 ) / uV1; q.y = clamp( q.y, 0.04, 0.96 );
  if ( q.x < 0.0 || q.z < 0.0 || q.x > 1.0 || q.z > 1.0 ) return 1.0; return texture( uVis, vec3( q.x, q.z, q.y ) ).r; }
`;hi.fog_fragment=`
#ifdef USE_FOG
{ vec3 fd = vWPos - cameraPosition; float fl = length( fd ); fd /= max( fl, 0.001 );
  float ff = 1.0 - exp( - max( fl - 25.0, 0.0 ) * fogDensity );
  gl_FragColor.rgb = mix( gl_FragColor.rgb, mix( fogColor, uFogSun, pow( max( dot( fd, uSunDir ), 0.0 ), 6.0 ) * 0.55 ), ff ); }
#endif
`;hi.aomap_fragment+=`
#ifdef STANDARD
{ vec3 nW_ = inverseTransformDirection( geometryNormal, viewMatrix ); float sv = skyVis( vWPos, nW_ );
  reflectedLight.indirectDiffuse *= mix( 0.14, 1.0, sv );
  reflectedLight.indirectDiffuse += diffuseColor.rgb * uBounce * ( 0.55 - 0.45 * nW_.y ) * ( 0.35 + 0.65 * sv );
  reflectedLight.indirectSpecular *= 0.12 + 0.88 * smoothstep( 0.05, 0.85, sv ); }
#endif
`;hi.shadowmap_pars_fragment=hi.shadowmap_pars_fragment.replace("float texture2DCompare(",`
${mn?"#define SOFT4":""}
float sunPcf( sampler2D m, vec2 sz, float bias, vec4 c ) { vec3 q = c.xyz / c.w; q.z += bias;
  if ( q.x <= 0.0 || q.y <= 0.0 || q.x >= 1.0 || q.y >= 1.0 || q.z > 1.0 ) return 1.0;
#ifdef SOFT4
  /* phones: four reads instead of nine */
  vec2 p = q.xy * sz - 0.5, i = floor( p ), f = p - i;
  vec4 d = vec4( unpackRGBAToDepth( textureLod( m, ( i + 0.5 ) / sz, 0.0 ) ), unpackRGBAToDepth( textureLod( m, ( i + vec2( 1.5, 0.5 ) ) / sz, 0.0 ) ), unpackRGBAToDepth( textureLod( m, ( i + vec2( 0.5, 1.5 ) ) / sz, 0.0 ) ), unpackRGBAToDepth( textureLod( m, ( i + 1.5 ) / sz, 0.0 ) ) ); d = step( vec4( q.z ), d );
  return mix( mix( d.x, d.y, f.x ), mix( d.z, d.w, f.x ), f.y );
#else
  vec2 p = q.xy * sz, i = floor( p ), f = p - i; float s = 0.0;
  for ( int y = -1; y <= 1; y ++ ) for ( int x = -1; x <= 1; x ++ ) {
    float w = ( x < 0 ? 1.0 - f.x : ( x > 0 ? f.x : 1.0 ) ) * ( y < 0 ? 1.0 - f.y : ( y > 0 ? f.y : 1.0 ) );
    s += w * step( q.z, unpackRGBAToDepth( textureLod( m, ( i + vec2( float( x ), float( y ) ) + 0.5 ) / sz, 0.0 ) ) ); }
  return s * 0.25;
#endif
}
float texture2DCompare(`);{let i=hi.lights_fragment_begin,t=i.indexOf("#pragma unroll_loop_start",i.indexOf("DirectionalLightShadow directionalLightShadow;")),e="#pragma unroll_loop_end",n=i.indexOf(e,t)+e.length;hi.lights_fragment_begin=i.slice(0,t)+`
	directionalLight = directionalLights[ 0 ];
	getDirectionalLightInfo( directionalLight, directLight );
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 1
	if ( receiveShadow && dot( geometryNormal, directLight.direction ) > 0.0 ) {
		float sh_ = 1.0;
		#if NUM_DIR_LIGHT_SHADOWS > 2
		vec3 mq_ = vDirectionalShadowCoord[ 2 ].xyz / vDirectionalShadowCoord[ 2 ].w; float mw_ = smoothstep( 0.495, 0.43, max( abs( mq_.x - 0.5 ), abs( mq_.y - 0.5 ) ) );
		if ( mw_ < 1.0 ) sh_ = sunPcf( directionalShadowMap[ 0 ], directionalLightShadows[ 0 ].shadowMapSize, directionalLightShadows[ 0 ].shadowBias, vDirectionalShadowCoord[ 0 ] );
		if ( mw_ > 0.0 ) sh_ = mix( sh_, sunPcf( directionalShadowMap[ 2 ], directionalLightShadows[ 2 ].shadowMapSize, directionalLightShadows[ 2 ].shadowBias, vDirectionalShadowCoord[ 2 ] ), mw_ );
		#else
		sh_ = sunPcf( directionalShadowMap[ 0 ], directionalLightShadows[ 0 ].shadowMapSize, directionalLightShadows[ 0 ].shadowBias, vDirectionalShadowCoord[ 0 ] );
		#endif
		sh_ = min( sh_, sunPcf( directionalShadowMap[ 1 ], directionalLightShadows[ 1 ].shadowMapSize, directionalLightShadows[ 1 ].shadowBias, vDirectionalShadowCoord[ 1 ] ) );
		directLight.color *= sh_;
	}
	#endif
	RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
`+i.slice(n)}hi.tonemapping_pars_fragment=hi.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`
vec3 CustomToneMapping( vec3 color ) { color = max( AgXToneMapping( color ), vec3( 0.0 ) );
  float l = dot( color, vec3( 0.2126, 0.7152, 0.0722 ) ); color = max( mix( vec3( l ), color, 1.32 ), vec3( 0.0 ) );
  return clamp( pow( color, vec3( 1.16 ) ) * 1.12, 0.0, 1.0 ); }`);var ev=`
uniform sampler2D tN; uniform highp sampler3D tN3; uniform float uTime;
/* zT: same look as zF but read from a small stored cube, much cheaper; use zF where bumps are made from it */
float zS( vec3 x ) { vec3 i = floor( x ), f = x - i; f = f * f * ( 3.0 - 2.0 * f ); return texture( tN3, ( i + f + 0.5 ) / 32.0 ).r; }
float zT( vec3 p ) { return 0.6 * zS( p ) + 0.4 * zS( p * 2.17 + 3.1 ); }
float zh3( vec3 p ) { p = fract( p * 0.3183099 + 0.1 ); p *= 17.0; return fract( p.x * p.y * p.z * ( p.x + p.y + p.z ) ); }
${mn?`float zN( vec3 x ) { return zS( x ); }
float zNslow`:"float zN"}( vec3 x ) { vec3 i = floor( x ), f = fract( x ); f = f * f * ( 3.0 - 2.0 * f );
  return mix( mix( mix( zh3( i ), zh3( i + vec3( 1, 0, 0 ) ), f.x ), mix( zh3( i + vec3( 0, 1, 0 ) ), zh3( i + vec3( 1, 1, 0 ) ), f.x ), f.y ),
    mix( mix( zh3( i + vec3( 0, 0, 1 ) ), zh3( i + vec3( 1, 0, 1 ) ), f.x ), mix( zh3( i + vec3( 0, 1, 1 ) ), zh3( i + vec3( 1, 1, 1 ) ), f.x ), f.y ), f.z ); }
float zF( vec3 p ) { return 0.6 * zN( p ) + 0.4 * zN( p * 2.17 + 3.1 ); }
`;function we(i,t,e={}){return i.onBeforeCompile=n=>{Ru(n),Object.assign(n.uniforms,e.uniforms||{});let s=e.vars||"";n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+s+(e.vertPars||"")),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+ev+s+(e.fragPars||""));let r=o=>"#include <"+o+">";for(let[o,a]of e.vert||[])n.vertexShader=n.vertexShader.replace(r(o),()=>a.includes("@")?a.replace("@",r(o)):r(o)+`
{
`+a+`
}
`);for(let[o,a]of e.frag||[])n.fragmentShader=n.fragmentShader.replace(r(o),()=>a.includes("@")?a.replace("@",r(o)):r(o)+`
{
`+a+`
}
`)},i.customProgramCacheKey=()=>t,i}var rl=7,te=()=>(rl=rl*16807%2147483647,(rl-1)/2147483646),ht=(i,t)=>i+(t-i)*te(),Du=i=>rl=i,_e=(i,t,e)=>Math.min(e,Math.max(t,i)),Kn=(i,t,e)=>i+(t-i)*e,ui=(i,t,e)=>{let n=_e((e-i)/(t-i),0,1);return n*n*(3-2*n)};function Dn(i,t,e,n={}){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d",{willReadFrequently:!!n.read}),i,t,s);let r=new Oa(s);return n.linear||(r.colorSpace=Ve),r.anisotropy=de(n.aniso??8,2),r.onUpdate=()=>{r.image=null,s.width=s.height=1},n.repeat!==!1&&(r.wrapS=r.wrapT=ri),r}function nv(i,t){let e=Float32Array.from({length:t*t},te),n=new Float32Array(i*i);for(let s=0;s<i;s++)for(let r=0;r<i;r++){let o=r/i*t,a=s/i*t,l=o|0,c=a|0,f=o-l,m=a-c;f=f*f*(3-2*f),m=m*m*(3-2*m);let p=(A,g)=>e[(c+g)%t*t+(l+A)%t];n[s*i+r]=Kn(Kn(p(0,0),p(1,0),f),Kn(p(0,1),p(1,1),f),m)}return n}function Bu(){let t=new Uint8Array(262144),e=(...a)=>{let l=a.map(m=>nv(256,m)),c=a.map((m,p)=>.55**p),f=c.reduce((m,p)=>m+p);return m=>l.reduce((p,A,g)=>p+A[m]*c[g],0)/f},n=[e(32,64,128),e(16,32,64,128),e(6,12,24,48),e(64,128)];for(let a=0;a<256*256;a++)for(let l=0;l<4;l++)t[a*4+l]=_e((n[l](a)-.5)*1.7+.5,0,1)*255;let s=new li(t,256,256);s.wrapS=s.wrapT=ri,s.magFilter=Le,s.minFilter=Ts,s.generateMipmaps=!0,s.anisotropy=de(4,1),s.needsUpdate=!0,s.onUpdate=()=>s.image=null,rs.tN.value=s;let r=new Uint8Array(32768);for(let a=0;a<32768;a++)r[a]=te()*255;let o=new Ps(r,32,32,32);return o.format=xo,o.type=Yn,o.minFilter=o.magFilter=Le,o.wrapS=o.wrapT=o.wrapR=ri,o.unpackAlignment=1,o.needsUpdate=!0,o.onUpdate=()=>o.image=null,rs.tN3.value=o,s}var $c={};function Me(i,t){let e=i+!!t;if($c[e])return $c[e];let n=$c[e]=new en;return n.onUpdate=()=>n.image=null,n.wrapS=n.wrapT=ri,n.anisotropy=de(8,2),t&&(n.colorSpace=Ve),n.ready=new Promise(s=>{let r=new Image;r.onload=()=>{n.image=r,n.needsUpdate=!0,s(n)},r.onerror=()=>s(n),r.src=window.TEX[i]}),Me.all.push(n.ready),n}Me.all=[];function Lu(i,t,e,n,s,r,o){i.save(),i.translate(t,e),i.rotate(r);let a=i.createLinearGradient(0,-s,0,s);a.addColorStop(0,o[0]),a.addColorStop(.48,o[1]),a.addColorStop(.52,o[2]),a.addColorStop(1,o[0]),i.fillStyle=a,i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(n*.25,-s,n*.7,-s*.85,n,0),i.bezierCurveTo(n*.7,s*.85,n*.25,s,0,0),i.fill(),i.strokeStyle="rgba(225,235,160,.35)",i.lineWidth=Math.max(1,s*.07),i.beginPath(),i.moveTo(0,0),i.lineTo(n*.95,0),i.stroke(),i.restore()}var tf=(i,t,e)=>{let n=s=>`hsl(${i+ht(-7,7)},${t}%,${_e(e+s,4,80)}%)`;return[n(-4),n(0),n(4)]},Or=(i,t,e,n=95,s=74,r=19)=>Dn(de(512,256),de(512,256),o=>{mn&&o.scale(.5,.5);for(let a=0;a<n;a++){let l=a/n,c=ht(0,6.28),f=Math.sqrt(te())*175;Lu(o,256+Math.cos(c)*f,256+Math.sin(c)*f,ht(.75,1.1)*s,ht(.8,1.15)*r,c+ht(-1.1,1.1),tf(i,t,e-9+l*15))}},{repeat:!1}),Iu=()=>Dn(512,512,i=>{for(let t=0;t<26;t++){let e=ht(20,492),n=-5,s=ht(200,500),r=0;for(;n<s;){let o=e+ht(-5,5),a=n+ht(10,17);i.strokeStyle="#3c4a22",i.lineWidth=2,i.beginPath(),i.moveTo(e,n),i.lineTo(o,a),i.stroke(),e=o,n=a,Lu(i,e,n,ht(20,34),ht(7,11),(r++%2?.5:2.6)+ht(-.5,.5),tf(92,44,24+ht(-7,9)))}}},{repeat:!1}),Hu=()=>Dn(256,1024,i=>{for(let t=0;t<78;t++){let e=t/78,n=1010-e*985,s=235*Math.sin(Math.PI*Math.min(1,.16+e*.86))**.7+14,r=tf(82,38,25+ht(-5,8));i.strokeStyle=r[1],i.lineWidth=6.5,i.lineCap="round",i.beginPath(),i.moveTo(2,n),i.quadraticCurveTo(s*.55,n-22,s,n-6+ht(-10,26)),i.stroke()}i.fillStyle="#8b8a4c",i.fillRect(0,0,7,1024)},{repeat:!1});var di=.35,{x0:Ji,z0:Fs,w:os,d:Us}=Qe,Re=Math.round(os/di),Di=Math.round(Us/di),pi=Re*Di,as=1e6;function Ns(i){let t=document.createElement("canvas");t.width=Re,t.height=Di;let e=t.getContext("2d",{willReadFrequently:!0});e.scale(1/di,1/di),e.translate(-Ji,-Fs),e.fillStyle=e.strokeStyle="#fff",e.lineJoin=e.lineCap="round",i({q:e,poly:(r,o)=>{e.globalCompositeOperation=o?"destination-out":"source-over",e.beginPath(),r.forEach((a,l)=>l?e.lineTo(a[0],a[1]):e.moveTo(a[0],a[1])),e.closePath(),e.fill(),e.globalCompositeOperation="source-over"},line:(r,o,a)=>{e.lineWidth=o,e.lineCap=a||"butt",e.beginPath(),r.forEach((l,c)=>c?e.lineTo(l[0],l[1]):e.moveTo(l[0],l[1])),e.stroke()}});let n=e.getImageData(0,0,Re,Di).data;t.width=t.height=1;let s=new Float32Array(pi);for(let r=0;r<pi;r++)s[r]=n[r*4+3]/255;return s}function zu(i){let t=Math.max(Re,Di),e=new Int32Array(t),n=new Float32Array(t+1),s=new Float32Array(t),r=(o,a,l)=>{for(let f=0;f<o;f++)s[f]=a(f);let c=0;e[0]=0,n[0]=-as*as,n[1]=as*as;for(let f=1;f<o;f++){let m;do{let p=e[c];m=(s[f]+f*f-s[p]-p*p)/(2*f-2*p)}while(m<=n[c]&&--c>-1);c++,e[c]=f,n[c]=m,n[c+1]=as*as}c=0;for(let f=0;f<o;f++){for(;n[c+1]<f;)c++;l(f,(f-e[c])**2+s[e[c]])}};for(let o=0;o<Re;o++)r(Di,a=>i[a*Re+o],(a,l)=>i[a*Re+o]=l);for(let o=0;o<Di;o++)r(Re,a=>i[o*Re+a],(a,l)=>i[o*Re+a]=l);return i}function ef(i){let t=new Float32Array(pi);for(let e=0;e<2;e++){for(let n=1;n<pi-1;n++)t[n]=(i[n-1]+2*i[n]+i[n+1])/4;for(let n=Re;n<pi-Re;n++)i[n]=(t[n-Re]+2*t[n]+t[n+Re])/4}return i}function _o(i){let t=new Float32Array(pi),e=new Float32Array(pi);for(let n=0;n<pi;n++)t[n]=i[n]>.5?0:as,e[n]=i[n]>.5?as:0;zu(t),zu(e);for(let n=0;n<pi;n++)t[n]=_e((Math.sqrt(t[n])-Math.sqrt(e[n])+(i[n]>.5?.5:-.5))*di,-30,30);return ef(t)}var kr=i=>{let t=Int16Array.from(i,e=>e*1e3);return(e,n)=>{let s=_e((e-Ji)/di-.5,0,Re-1.01),r=_e((n-Fs)/di-.5,0,Di-1.01),o=s|0,a=r|0,l=s-o,c=r-a,f=a*Re+o;return Kn(Kn(t[f],t[f+1],l),Kn(t[f+Re],t[f+Re+1],l),c)/1e3}};function Nu(i,t){let e=_o(Ns(st=>{En.forEach(D=>st.line(D.p,D.w)),Qi.forEach(D=>st.poly(D)),el.forEach(D=>st.poly(D,!0))})),n=_o(Ns(st=>{En.forEach(j=>j.walk&&st.line(j.p,j.w+j.walk*2)),nl.forEach(j=>j.poly?st.poly(j.poly):st.line(j.p,j.w));let D=Qi[0];st.q.lineWidth=5,st.q.beginPath(),D.forEach((j,K)=>K?st.q.lineTo(...j):st.q.moveTo(...j)),st.q.closePath(),st.q.stroke(),[Fr,wo,Zc].forEach(j=>st.poly(j,!0))})),s=_o(Ns(st=>il.forEach(D=>D.poly?st.poly(D.poly):st.line(D.p,D.w)))),r=_o(Ns(st=>st.poly(sl))),o=new Set(["PORCH","SAIL","SH1","SH2","SH3","CAN2"]),a=_o(Ns(st=>{for(let D in me)o.has(D)||st.poly(me[D].p)})),l=Ns(st=>{En.forEach(D=>D.edge&&st.line(D.p,D.w+3)),st.poly(Qi[0]),st.q.lineWidth=3;for(let D of[Fr,Qi[0]])st.q.beginPath(),D.forEach((j,K)=>K?st.q.lineTo(...j):st.q.moveTo(...j)),st.q.closePath(),st.q.stroke();st.poly(Ce(0,0,29,0,360,48),!0)}),c=Ns(st=>{st.q.fillRect(Ji,Fs,os,Us),st.poly(hn([...En[1].p.filter((D,j)=>j%12===0),Ke(1300,640),Ke(1640,720),Ke(1660,1080),Ke(1730,1790),Ke(200,1810),Ke(160,1500),Ke(100,1200),Ke(70,1e3)],!0,6),!0)});ef(c),ef(c);let f=st=>_e(st/12+.5,0,1)*255,m=(...st)=>{let D=new Uint8Array(pi*4);for(let K=0;K<pi;K++)for(let et=0;et<4;et++)D[K*4+et]=st[et](K);let j=new li(D,Re,Di);return j.magFilter=j.minFilter=Le,j.needsUpdate=!0,j.onUpdate=()=>j.image=null,j},p=m(st=>f(e[st]),st=>f(n[st]),st=>f(s[st]),st=>f(r[st])),A=m(st=>f(a[st]),st=>l[st]*255,st=>c[st]*255,()=>255),g={uT1:{value:p},uT2:{value:A},uB0:{value:new At(Ji,Fs)},uBS:{value:new At(os,Us)}},h={road:kr(e),cream:kr(n),cob:kr(s),field:kr(r),bld:kr(a),wild:kr(c),U:g,levels:[]};h.up=(st,D)=>{let j=0;for(let K of h.levels){let et=K(st,D);et>j&&(j=et)}return j};let u=Me("pave",1),d=Me("paveN"),x=Me("asphalt2",1),v=Me("asphalt2N"),y=Me("moss",1),E=Me("grass",1),S=Me("grassN"),T=Me("asphalt",1),C=Me("asphaltN"),w=Me("soil",1),_=`uniform sampler2D uT1; uniform sampler2D uT2; uniform vec2 uB0; uniform vec2 uBS;
    vec4 sd( sampler2D t, vec2 p ) { return texture2D( t, ( p - uB0 ) / uBS ); }
    vec3 two( sampler2D t, vec2 u, float n ) { return mix( texture2D( t, u ).rgb, texture2D( t, mat2( 0.8, 0.6, -0.6, 0.8 ) * u * 0.73 + 0.37 ).rgb, smoothstep( 0.35, 0.65, n ) ); }
    vec3 slabs( sampler2D t, vec2 p ) { return texture2D( t, p / 2.4 ).rgb; }
`,I="{ vec3 nw = normalize( vec3( gN.x * gK, 1.0, - gN.y * gK ) ); normal = normalize( ( viewMatrix * vec4( nw, 0.0 ) ).xyz ); }",N=we(new ee({roughness:.9}),"road",{uniforms:{...g,tA:{value:T},tAN:{value:C},tP:{value:u},tA2:{value:x},tA2N:{value:v}},fragPars:_+"uniform sampler2D tA2; uniform sampler2D tA2N; uniform sampler2D tA; uniform sampler2D tAN; uniform sampler2D tP; float gR; vec2 gN; float gK;",frag:[["map_fragment",`vec2 p = vWPos.xz; vec4 a = sd( uT1, p ) * 12.0 - 6.0, b = sd( uT2, p ); vec4 n = texture2D( tN, p / 23.0 ), n2 = texture2D( tN, p / 5.0 );
      vec3 c = two( tA, p / 2.6, n.r ); c = mix( c, vec3( dot( c, vec3( 0.333 ) ) ), 0.6 ) * vec3( 0.50, 0.485, 0.485 ) * ( 0.8 + 0.4 * n.b ) ; c *= 0.93 + 0.14 * smoothstep( 0.3, 0.7, n.g );
      float rd = - a.r; mat2 rq = mat2( 0.94, 0.34, -0.34, 0.94 ); vec2 q2 = rq * p / 7.5; float ck = texture2D( tA2, q2 ).g / 0.031, ck2 = texture2D( tA2, p.yx / 3.1 + 0.4 ).g / 0.031, wear = smoothstep( 0.38, 0.66, n.b );
      c *= mix( 1.0, ck, 0.35 + 0.65 * wear ) * mix( 1.0, ck2, 0.45 );
      /* repaired patches, wheel tracks, drips of oil */
      vec2 pc_ = p / vec2( 13.0, 17.0 ), pi_ = floor( pc_ ), pf_ = ( fract( pc_ ) - 0.5 ) * vec2( 13.0, 17.0 ); float h1 = zh3( vec3( pi_, 1.3 ) ), h2 = zh3( vec3( pi_, 5.1 ) ), h3 = zh3( vec3( pi_, 8.7 ) ); vec2 ph = abs( pf_ - ( vec2( h2, h3 ) - 0.5 ) * 6.0 ) - vec2( 0.5 + 1.1 * h3, 0.6 + 1.6 * h2 ); float pd = max( ph.x, ph.y ) + ( n2.g - 0.5 ) * 0.12, patchy = step( 0.66, h1 ) * step( 0.7, rd );
      c *= 1.0 - patchy * ( 0.30 * smoothstep( 0.02, -0.02, pd ) + 0.45 * smoothstep( 0.05, 0.0, abs( pd ) ) );
      c *= 1.0 - 0.13 * ( exp( - pow( ( rd - 1.15 ) * 2.4, 2.0 ) ) + exp( - pow( ( rd - 2.75 ) * 2.4, 2.0 ) ) ) * ( 0.5 + n2.r ); c *= 1.0 - 0.4 * smoothstep( 0.70, 0.86, n2.b ) * smoothstep( 0.4, 0.7, n.r );
      c *= 1.0 - 0.28 * smoothstep( 0.7, 0.0, rd ) * ( 0.5 + n2.g );
      float ew = fwidth( rd ) + 0.004, ln = smoothstep( 0.42 - ew, 0.42 + ew, rd ) * smoothstep( 0.55 + ew, 0.55 - ew, rd ) * step( 0.5, b.g ) * smoothstep( 0.18, 0.42, n2.r + 0.12 );
      float ct = smoothstep( 28.4, 27.6, length( p ) ); vec3 pv = slabs( tP, p ) * vec3( 0.40, 0.385, 0.385 ); c = mix( c, pv, ct ); ln *= 1.0 - ct;
      gN = texture2D( tAN, p / 2.6 ).xy * 2.0 - 1.0; vec2 cn = texture2D( tA2N, q2 ).xy * 2.0 - 1.0; gN += ( cn * rq ) * 1.3 * ( 1.0 - ct ); gK = 0.95 * ( 1.0 - ln * 0.6 ) * ( 1.0 - smoothstep( 15.0, 60.0, length( vViewPosition ) ) ); gR = 0.92 - 0.12 * n.g - 0.2 * ln;
      diffuseColor.rgb = mix( c, vec3( 0.78 ), ln * 0.86 );`],["roughnessmap_fragment",`@
roughnessFactor = gR;`],["normal_fragment_maps",I]]});h.pave=[u,d];let tt=we(new ee({roughness:.95}),"land",{uniforms:{...g,tMo:{value:y},tG:{value:E},tGN:{value:S},tP:{value:u},tPN:{value:d},tS:{value:w}},fragPars:_+"uniform sampler2D tMo; uniform sampler2D tG; uniform sampler2D tGN; uniform sampler2D tP; uniform sampler2D tPN; uniform sampler2D tS; float gO; float gR; vec2 gN; float gK;",frag:[["map_fragment",`vec2 p = vWPos.xz; vec4 a = sd( uT1, p ) * 12.0 - 6.0, b = sd( uT2, p ); bool inB = all( greaterThan( p, uB0 + 0.5 ) ) && all( lessThan( p, uB0 + uBS - 0.5 ) );
      if ( inB && a.r < 0.0 ) discard; gO = inB ? 0.0 : 1.0; if ( ! inB ) { a = vec4( 9.0 ); b = vec4( 1.0, 0.0, 1.0, 1.0 ); } float bd = b.r * 12.0 - 6.0;
      vec4 n = texture2D( tN, p / 31.0 ), n2 = texture2D( tN, p / 3.7 ), n3 = texture2D( tN, p / 140.0 ); float far = smoothstep( 25.0, 90.0, length( vViewPosition ) );
      vec3 g = two( tG, p / 1.9, n.r ); float gl = dot( g, vec3( 0.3, 0.6, 0.1 ) ); vec3 lawn = mix( vec3( 0.17, 0.235, 0.05 ), vec3( 0.30, 0.255, 0.105 ), smoothstep( 0.44, 0.74, n.b * 0.6 + n3.b * 0.35 + n2.g * 0.16 ) ) * ( 0.35 + mix( gl * 3.4, 0.62, far * 0.75 ) );
      vec3 so = two( tS, p / 2.8, n.g ); vec3 fieldC = mix( lawn * vec3( 1.25, 0.95, 0.9 ), so * vec3( 0.95, 0.78, 0.62 ) + 0.02, 0.42 + 0.5 * smoothstep( 0.4, 0.66, n.b * 0.5 + n3.r * 0.4 + n2.b * 0.2 ) );
      vec3 wild = mix( lawn * vec3( 0.85, 0.95, 0.8 ), vec3( 0.36, 0.27, 0.10 ) * ( 0.6 + gl * 1.6 ), smoothstep( 0.45, 0.62, n3.b ) );
      vec2 cell = abs( fract( p / vec2( 34.0, 26.0 ) + 0.03 * n3.rg ) - 0.5 ); float bund = smoothstep( 0.485, 0.47, max( cell.x, cell.y ) ); wild = mix( wild, wild * vec3( 0.55, 0.8, 0.4 ), ( 1.0 - bund ) * smoothstep( 0.45, 0.6, n3.b ) );
      vec3 mo = texture2D( tMo, p / 4.3 ).rgb; float ml = dot( mo, vec3( 0.3, 0.6, 0.1 ) ); mo = mix( vec3( ml ), mo, 0.72 ) * vec3( 0.62, 0.60, 0.72 ); lawn = mix( lawn, mo * 0.85, ( 0.16 + 0.55 * smoothstep( 0.55, 0.75, n.r * 0.6 + n2.b * 0.4 ) ) * ( 1.0 - 0.6 * far ) ); wild = mix( wild, mo * vec3( 0.95, 0.9, 0.8 ), 0.5 * ( 1.0 - far ) );
      vec3 c = mix( lawn, wild, b.b ); float e = ( n2.g - 0.5 ) * 0.28, fw = fwidth( p.x ) + 0.02;
      c = mix( c, fieldC, smoothstep( 0.6, -0.6, a.a + e * 5.0 ) );
      c = mix( so * 0.55, c, smoothstep( 0.02, 0.38 + e, bd ) );
      float kc = smoothstep( fw, - fw, a.g + e * 0.35 ), kd = smoothstep( fw, - fw, a.b + e * 0.3 ) * ( 1.0 - kc ), pave = max( kc, kd );
      vec3 pc = slabs( tP, p ); pc = mix( pc, vec3( 0.55, 0.49, 0.42 ), far * 0.7 ); pc *= ( 0.74 + 0.4 * n.g ) * ( 0.85 + 0.25 * n3.g ); vec3 dk = pc * vec3( 0.46, 0.435, 0.42 );
      c = mix( c, pc * 0.86, kc ); c = mix( c, dk, kd );
      float edge = smoothstep( 0.16 + fw, 0.16, abs( a.g - 0.08 ) ) * step( 0.6, a.b ) + 0.0; c = mix( c, vec3( 0.42, 0.40, 0.37 ) * ( 0.8 + 0.4 * n2.r ), edge * 0.8 * ( 1.0 - b.b ) );
      c *= 0.62 + 0.38 * smoothstep( 0.0, 1.3, bd );
      gN = mix( texture2D( tGN, p / 1.9 ).xy, texture2D( tPN, p / 2.4 ).xy, pave ) * 2.0 - 1.0; gK = mix( 1.1, 1.0, pave ) * ( 1.0 - far ); gR = mix( 0.97, 0.8 + 0.12 * n2.r, pave ); diffuseColor.rgb = c;`],["roughnessmap_fragment",`@
roughnessFactor = gR;`],["normal_fragment_maps","if ( gO < 0.5 ) "+I]]}),B=(st,D,j,K,et,z)=>{let Q=new fn(j,K);Q.rotateX(-Math.PI/2),Q.translate(et,D,z);let J=new se(Q,st);return J.receiveShadow=!0,J.renderOrder=2,i.add(J),J},L=Ji+os/2,H=Fs+Us/2;B(N,0,os,Us,L,H),B(tt,.15,os,Us,L,H);{let st=new fn(2600,2600,100,100);st.rotateX(-Math.PI/2);let D=st.attributes.position;for(let K=0;K<D.count;K++){let et=D.getX(K)+L,z=D.getZ(K)+H,Q=Math.max(Math.abs(et-L)-os/2,Math.abs(z-H)-Us/2),J=Math.max(Q,0),b=ui(180,1200,J);D.setXYZ(K,et,Q<40?-.35+.5*ui(-5,25,Q):.15+b*(26+34*Math.sin(et*.0041+1)*Math.cos(z*.0037)+16*Math.sin(et*.011+z*.009)),z)}st.computeVertexNormals();let j=new se(st,tt);j.receiveShadow=!0,i.add(j)}for(let st of[-1,1]){let D=new ee({color:5591631,roughness:.95});B(D,.19,600,14,st<0?Ji-300:Ji+os+300,214.5)}let V=e,X=new Map,Y=new Map,lt=(st,D,j)=>(D*Re+st)*2+j,rt=(st,D,j)=>{let K=lt(st,D,j);if(!Y.has(K)){let et=V[D*Re+st],z=j?V[(D+1)*Re+st]:V[D*Re+st+1],Q=et/(et-z);Y.set(K,[Ji+(st+.5+(j?0:Q))*di,Fs+(D+.5+(j?Q:0))*di])}return K};for(let st=2;st<Di-3;st++)for(let D=2;D<Re-3;D++){let j=st*Re+D,K=V[j]<0,et=V[j+1]<0,z=V[j+Re+1]<0,Q=V[j+Re]<0;if(K===et&&et===z&&z===Q)continue;let J=()=>rt(D,st,0),b=()=>rt(D+1,st,1),M=()=>rt(D,st+1,0),G=()=>rt(D,st,1),nt=(ut,wt)=>X.set(ut,wt),at=K*8+et*4+z*2+Q*1;({1:()=>nt(G(),M()),2:()=>nt(M(),b()),3:()=>nt(G(),b()),4:()=>nt(b(),J()),5:()=>{nt(b(),J()),nt(G(),M())},6:()=>nt(M(),J()),7:()=>nt(G(),J()),8:()=>nt(J(),G()),9:()=>nt(J(),M()),10:()=>{nt(J(),G()),nt(M(),b())},11:()=>nt(J(),b()),12:()=>nt(b(),G()),13:()=>nt(b(),M()),14:()=>nt(M(),G())})[at]()}let pt=[],q=[],O=[],vt=[],Pt=new Set(X.keys()),Et=new Set(X.values()),Ft=[...[...Pt].filter(st=>!Et.has(st)),...Pt];for(let st of Ft){if(!X.has(st))continue;let D=st,j=[Y.get(D)];for(;X.has(D);){let Q=X.get(D);X.delete(D),D=Q,j.push(Y.get(D))}if(j.length<8)continue;let K=D===st,et=[];for(let Q=0;Q<j.length;Q+=2)et.push(j[Q]);et[et.length-1]!==j[j.length-1]&&et.push(j[j.length-1]);for(let Q=0;Q<2;Q++)et=et.map((J,b)=>b&&b<et.length-1?[(et[b-1][0]+2*J[0]+et[b+1][0])/4,(et[b-1][1]+2*J[1]+et[b+1][1])/4]:J);K&&(et[et.length-1]=et[0]);let z=0;for(let Q=0;Q<et.length;Q++){let J=et[Math.max(0,Q-1)],b=et[Math.min(et.length-1,Q+1)],M=b[0]-J[0],G=b[1]-J[1],nt=Math.hypot(M,G)||1,at=G/nt,ut=-M/nt,wt=et[Q];h.road(wt[0]+at*.4,wt[1]+ut*.4)<h.road(wt[0]-at*.4,wt[1]-ut*.4)&&(at=-at,ut=-ut),Q&&(z+=Math.hypot(wt[0]-et[Q-1][0],wt[1]-et[Q-1][1]));let gt=pt.length/3;for(let[mt,Mt,Ht,dt]of[[-.05,-.02,-1,0],[-.03,.15,-1,.2],[-.02,.165,-.4,1],[.16,.165,0,1],[.17,.1,1,.3]]){pt.push(wt[0]+at*mt,Mt,wt[1]+ut*mt);let Qt=Math.hypot(Ht,dt);q.push(at*Ht/Qt,dt/Qt,ut*Ht/Qt),O.push(z,l[_e(Math.round((wt[1]-Fs)/di),0,Di-1)*Re+_e(Math.round((wt[0]-Ji)/di),0,Re-1)])}if(Q)for(let mt=0;mt<4;mt++){let Mt=gt+mt,Ht=Mt-5;vt.push(Ht,Ht+1,Mt,Mt,Ht+1,Mt+1)}}}let Lt=new ve;Lt.setAttribute("position",new $t(pt,3)),Lt.setAttribute("normal",new $t(q,3)),Lt.setAttribute("uv",new $t(O,2)),Lt.setIndex(vt);let Dt=new se(Lt,we(new ee({roughness:.85,side:Ae}),"kerb",{uniforms:{tC:{value:Me("conc",1)}},fragPars:"uniform sampler2D tC;",vars:"varying vec2 vK;",vert:[["begin_vertex","vK = uv;"]],frag:[["map_fragment","float n = zT( vWPos * 9.0 ), q = fract( vK.x / 1.2 ), w = fwidth( vK.x ) + 0.01; float bw = smoothstep( 0.0, w, q ) * smoothstep( 0.5 + w, 0.5, q ); vec3 c = mix( vec3( 0.42, 0.40, 0.38 ), mix( vec3( 0.045 ), vec3( 0.74 ), bw ), step( 0.5, vK.y ) ); vec3 cc = texture2D( tC, vec2( vK.x * 0.45, ( vWPos.y + vWPos.x * 0.2 ) * 0.45 ) ).rgb / vec3( 0.315, 0.296, 0.248 ); float chip = smoothstep( 0.60, 0.72, zT( vWPos * 5.0 + 9.0 ) ) * step( 0.5, vK.y ); c = mix( c, vec3( 0.36, 0.34, 0.31 ), chip * 0.7 ); diffuseColor.rgb = c * mix( vec3( 1.0 ), cc, 0.8 ) * ( 0.72 + 0.4 * n ) + 0.008;"],["normal_fragment_begin",`@
normal = normalize( vNormal );`]]}));Dt.receiveShadow=!0,i.add(Dt);{let st=[],D=[];for(let et of En){if(!et.dash)continue;let z=0;for(let Q=1;Q<et.p.length;Q++){let J=et.p[Q-1],b=et.p[Q],M=Math.hypot(b[0]-J[0],b[1]-J[1]),G=Math.ceil(M/.75),nt=(b[0]-J[0])/M,at=(b[1]-J[1])/M;for(let ut=0;ut<G;ut++){let wt=M*ut/G,gt=M*(ut+1)/G;if((z+wt)%6<2.6||Math.hypot(J[0],J[1])<72){let mt=st.length/3;for(let[Mt,Ht]of[[wt,-.07],[wt,.07],[gt+.01,.07],[gt+.01,-.07]])st.push(J[0]+nt*Mt-at*Ht,.012,J[1]+at*Mt+nt*Ht);D.push(mt,mt+1,mt+2,mt,mt+2,mt+3)}}z+=M}}let j=new ve;j.setAttribute("position",new $t(st,3)),j.setAttribute("normal",new $t(st.map((et,z)=>z%3===1?1:0),3)),j.setIndex(D);let K=new se(j,new ee({color:13223874,roughness:.75,side:Ae,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));K.receiveShadow=!0,i.add(K)}return e=n=s=r=a=l=c=V=null,X.clear(),Y.clear(),h}var Je=(i,t,e)=>[i,t,e],al=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Uu=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],iv=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],U={white:[.8,.795,.775],cream:[.66,.625,.57],grey:[.36,.345,.33],dark:[.105,.1,.105],mid:[.22,.212,.212],lime:[.3,.5,.035],stone:[.27,.255,.235],conc:[.47,.45,.42],frame:[.72,.72,.71],black:[.02,.02,.022],teal:[.05,.16,.15],wood:[.2,.105,.05],blue:[.02,.1,.55],green:[.16,.26,.215],roofw:[.74,.745,.74],slate:[.27,.32,.36],step:[.115,.115,.12],royal:[.01,.04,.2],limeb:[.4,.6,.01],aqua:[.004,.33,.32],awn:[.004,.16,.075],tile:[.17,.235,.125],brick:[.27,.075,.045],blueg:[.03,.075,.17],block:[.37,.355,.335],cap:[.64,.61,.55],rubble:Object.assign([1,1,1],{mat:"stone"})},ks=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}quad(t,e,n,s,r,o,a){let l=this.p.length/3,c=iv(Uu(al(e,t),al(n,t)),r)>0;this.p.push(...t,...e,...n,...s);for(let f=0;f<4;f++)this.n.push(...r),this.c.push(...a||U.white);this.u.push(...o||[0,0,1,0,1,1,0,1]),c?this.i.push(l,l+1,l+2,l,l+2,l+3):this.i.push(l,l+2,l+1,l,l+3,l+2)}geo(){let t=new ve;return t.setAttribute("position",new $t(this.p,3)),t.setAttribute("normal",new $t(this.n,3)),t.setAttribute("uv",new $t(this.u,2)),t.setAttribute("color",new $t(this.c,3)),t.setIndex(this.i),t}},Gs=class{constructor(){this.wall=new ks,this.glass=new ks,this.lawn=new ks,this.metal=new ks,this.stone=new ks}},Ln={},Fu=i=>Ln[i]||(Ln[i]=new Gs),Vn=[],Mo=[];function Ct(i,t,e,n,s,r,o,a,l=0,c=a&&a.mat||"wall"){let f=Math.cos(l),m=Math.sin(l),p=(d,x,v)=>Je(t+d*f+v*m,e+x,n-d*m+v*f),A=(d,x,v)=>Je(d*f+v*m,x,-d*m+v*f),g=s/2,h=o/2,u=i[c];u.quad(p(-g,0,h),p(g,0,h),p(g,r,h),p(-g,r,h),A(0,0,1),[0,0,s,0,s,r,0,r],a),u.quad(p(-g,0,-h),p(g,0,-h),p(g,r,-h),p(-g,r,-h),A(0,0,-1),[0,0,s,0,s,r,0,r],a),u.quad(p(g,0,-h),p(g,0,h),p(g,r,h),p(g,r,-h),A(1,0,0),[0,0,o,0,o,r,0,r],a),u.quad(p(-g,0,-h),p(-g,0,h),p(-g,r,h),p(-g,r,-h),A(-1,0,0),[0,0,o,0,o,r,0,r],a),u.quad(p(-g,r,-h),p(g,r,-h),p(g,r,h),p(-g,r,h),A(0,1,0),[0,0,s,0,s,o,0,o],a),e>.3&&u.quad(p(-g,0,-h),p(g,0,-h),p(g,0,h),p(-g,0,h),A(0,-1,0),[0,0,s,0,s,o,0,o],a)}function bn(i,t,e,n,s="wall",r=1){let o=typeof e=="function"?e:()=>e,a=Ss.triangulateShape(t.map(c=>new At(c[0],c[1])),[]),l=i[s];for(let c of a){let[f,m,p]=c.map(h=>Je(t[h][0],o(t[h][0],t[h][1]),t[h][1])),A=Uu(al(m,f),al(p,f)),g=Math.hypot(...A)||1;A=A.map(h=>h/g),A[1]*r<0&&(A=A.map(h=>-h)),l.quad(f,m,p,p,A,[f[0],f[2],m[0],m[2],p[0],p[2],p[0],p[2]],n)}}function fe(i,t,e,n,s,r,o,a,l,c){let f=Math.PI/180,m=Math.max(1,Math.ceil((r-s)/4)),p=i[l&&l.mat||"wall"],A=c?i[c]:p,g=(h,u,d)=>Je(t[0]+Math.sin(u*f)*h,d,t[1]-Math.cos(u*f)*h);for(let h=0;h<m;h++){let u=s+(r-s)*h/m,d=s+(r-s)*(h+1)/m,x=(u+d)/2*f,v=Je(Math.sin(x),0,-Math.cos(x)),y=Je(-v[0],0,-v[2]),E=u*f*e,S=d*f*e,T=u*f*n,C=d*f*n;p.quad(g(e,u,o),g(e,d,o),g(e,d,a),g(e,u,a),y,[E,o,S,o,S,a,E,a],l),p.quad(g(n,u,o),g(n,d,o),g(n,d,a),g(n,u,a),v,[T,o,C,o,C,a,T,a],l),A.quad(g(e,u,a),g(e,d,a),g(n,d,a),g(n,u,a),Je(0,1,0),[E,0,S,0,C,n-e,T,n-e],l),o>.3&&p.quad(g(e,u,o),g(e,d,o),g(n,d,o),g(n,u,o),Je(0,-1,0),[E,0,S,0,C,n-e,T,n-e],l)}for(let[h,u]of[[s,-1],[r,1]])p.quad(g(e,h,o),g(n,h,o),g(n,h,a),g(e,h,a),Je(Math.cos(h*f)*u,0,Math.sin(h*f)*u),[e,o,n,o,n,a,e,a],l)}function mi(i,t,e){let n=t[0]-i[0],s=t[1]-i[1],r=Math.hypot(n,s),o=[n/r,s/r],a=[o[1],-o[0]];return{a:i,b:t,len:r,d:o,n:a,z:e,m:[(i[0]+t[0])/2,(i[1]+t[1])/2],P:(l,c,f=0)=>Je(i[0]+o[0]*l+a[0]*f,c,i[1]+o[1]*l+a[1]*f)}}var Bn=(i,t,e,n,s,r,o,a=o&&o.mat||"wall")=>e-t>.005&&s-n>.005&&i.z[a].quad(i.P(t,n,r),i.P(e,n,r),i.P(e,s,r),i.P(t,s,r),Je(i.n[0],0,i.n[1]),[t,n,e,n,e,s,t,s],o);function zt(i,t,e,n,s,r,o,a){let l=i.z[a&&a.mat||"wall"],c=Je(i.n[0],0,i.n[1]),f=Je(i.d[0],0,i.d[1]),m=f.map(h=>-h),p=e-t,A=s-n,g=o-r;Bn(i,t,e,n,s,o,a),l.quad(i.P(t,s,r),i.P(e,s,r),i.P(e,s,o),i.P(t,s,o),Je(0,1,0),[0,0,p,0,p,g,0,g],a),l.quad(i.P(t,n,r),i.P(e,n,r),i.P(e,n,o),i.P(t,n,o),Je(0,-1,0),[0,0,p,0,p,g,0,g],a),l.quad(i.P(t,n,r),i.P(t,n,o),i.P(t,s,o),i.P(t,s,r),m,[0,n,g,n,g,s,0,s],a),l.quad(i.P(e,n,r),i.P(e,n,o),i.P(e,s,o),i.P(e,s,r),f,[0,n,g,n,g,s,0,s],a)}function sv(i,t,e,n,s,r,o){let a=i.z.wall,l=Je(i.d[0],0,i.d[1]),c=l.map(u=>-u),f=o.rev||o.col,m=e-t;if(a.quad(i.P(t,n,0),i.P(t,n,-r),i.P(t,s,-r),i.P(t,s,0),l,[0,n,r,n,r,s,0,s],f),a.quad(i.P(e,n,0),i.P(e,n,-r),i.P(e,s,-r),i.P(e,s,0),c,[0,n,r,n,r,s,0,s],f),a.quad(i.P(t,n,0),i.P(e,n,0),i.P(e,n,-r),i.P(t,n,-r),Je(0,1,0),[0,0,m,0,m,r,0,r],o.sill||f),a.quad(i.P(t,s,0),i.P(e,s,0),i.P(e,s,-r),i.P(t,s,-r),Je(0,-1,0),[0,0,m,0,m,r,0,r],f),o.solid)return Bn(i,t,e,n,s,-r,o.solid);Bn(i,t,e,n,s,-r,U.teal,"glass");let p=o.fr||U.frame,A=.05,g=o.mull||9,h=Math.max(1,Math.round(m/g));if(!(m<.7)){for(let u=0;u<=h;u++){let d=t+m*u/h;Bn(i,Math.max(t,d-A),Math.min(e,d+A),n,s,-r+.05,p)}Bn(i,t,e,n,n+.08,-r+.05,p),Bn(i,t,e,s-.08,s,-r+.05,p),o.trans&&Bn(i,t,e,n+o.trans-.04,n+o.trans+.04,-r+.05,p)}}var Os={blank:()=>[],grooves:(i,t,e,n)=>{for(let s of[.32,.4,.48])Bn(i,0,i.len,e+n*s,e+n*s+.05,.006,[.45,.44,.43]);return[]},slots:(i,t,e,n)=>{let s=[],r=Math.max(1,Math.floor((i.len-.8)/5.2)),o=i.len/r;for(let a=0;a<r;a++){let l=Math.min(4,Math.max(1,Math.floor((o-.7)/.95)));for(let c=0;c<l;c++){let f=o*(a+.5)+(c-(l-1)/2)*.95;s.push([f-.26,f+.26,1.05,2.45])}}return s},small:(i,t,e,n)=>{let s=Math.floor((i.len-.5)/2.9),r=i.len/Math.max(1,s),o=[];for(let a=0;a<s;a++){let l=r*(a+.5);o.push([l-.42,l+.42,1.05,2.3])}return o},hostel:(i,t,e,n)=>{let s=Math.max(1,Math.floor(i.len/3.4)),r=i.len/s,o=[];for(let a=0;a<s;a++){let l=r*(a+.5);o.push([l-.95,l+.25,.9,2.3],[l+.55,l+.95,1.35,2.3]),zt(i,l-1.15,l+1.2,e+2.42,e+2.52,0,.55,U.white)}return o},ribbon:(i,t,e,n)=>(zt(i,0,i.len,e+n*.74,e+n*.74+.14,0,.75,U.white),[[0,i.len,1,n*.74]]),curtain:(i,t,e,n)=>(zt(i,0,i.len,e-.14,e+.16,-.05,.1,U.white),[[.02,i.len-.02,.16,n-.14]]),balcony:(i,t,e,n)=>{if(t===0)return i.len>1.6?[[.5,i.len-.5,.1,2.7]]:[];zt(i,0,i.len,e-.22,e,-.1,1.25,U.white),zt(i,0,i.len,e,e+.62,1.02,1.3,U.white),i.z.lawn.quad(i.P(0,e+.6,.75),i.P(i.len,e+.6,.75),i.P(i.len,e+.6,1.05),i.P(0,e+.6,1.05),Je(0,1,0),null,[.1,.13,.04]);for(let s=.4;s<i.len;s+=.62)Vn.push({p:i.P(s,e+.72,1.33),n:i.n,s:ht(.8,1.25)});return[[Math.min(.3,i.len*.1),i.len-Math.min(.3,i.len*.1),.02,n-.5]]},fins:(i,t,e,n)=>(i.len>2&&zt(i,i.len*.12,i.len*.88,e+2.55,e+2.72,0,.95,U.white),Os.small(i,t,e,n)),arcade:(i,t,e,n)=>[[.02,i.len-.02,0,n-.55]],sq:(i,t,e,n)=>{zt(i,0,i.len,e-.1,e+.12,0,.42,U.white);let s=Math.max(1,Math.round(i.len/3.1)),r=i.len/s,o=[];for(let a=0;a<s;a++){let l=r*(a+.5),c=(a*5+t*3)%4,f=c===0?.95:c===3?.42:.62;r>2*f+.2&&o.push([l-f,l+f,1.05,2.45])}return o},bays:(i,t,e,n)=>{Os.grooves(i,t,e,n);let s=Math.max(1,Math.round(i.len/6.4)),r=i.len/s,o=[];for(let a=0;a<s;a++){let l=r*a+.5,c=r*(a+1)-.5;if(a%3===0&&s>1){o.push([l+.6,l+1.2,1.1,2.4]);continue}for(let f of[l,(l+c)/2,c])zt(i,f-.12,f+.12,e,e+n,0,.75,U.grey);if(zt(i,l,c,e-.12,e+.14,0,.8,U.grey),t)for(let f=l+.3;f<c;f+=.5)Vn.push({p:i.P(f,e+ht(.7,1.1),.82),n:i.n,s:ht(.8,1.25)});o.push([l+.15,c-.15,.5,n-.5])}return o},flats:(i,t,e,n)=>{let s=Math.max(1,Math.round(i.len/4.9)),r=i.len/s,o=[];for(let a=0;a<s;a++){let l=r*a,c=l+.35,f=c+Math.min(2.5,r*.55);zt(i,c-.1,f+.1,e-.1,e+.08,0,1,U.white),t&&(zt(i,c-.1,f+.1,e+.95,e+1.02,.93,1,U.grey),zt(i,c-.1,f+.1,e+.5,e+.54,.95,.99,U.grey)),o.push([c,f,.1,2.45]),r>4&&o.push([f+.6,f+1.25,1.3,2.2])}return o},tints:(i,t,e,n)=>{let s=Math.max(1,Math.floor(i.len/3.4)),r=i.len/s,o=[],a=[[.62,.23,.06],[.6,.19,.15],[.66,.42,.08],U.white];for(let l=0;l<s;l++){let c=r*(l+.5);o.push([c-.95,c+.25,.9,2.3],[c+.55,c+.95,1.35,2.3]),zt(i,c-1.3,c+1.3,e+2.42,e+2.62,0,.8,a[(Math.floor(l/3)*2+t*3+(l%3?0:1))%4])}return o},punched:(i,t,e,n)=>{Os.grooves(i,t,e,n);let s=Math.max(1,Math.floor(i.len/2.4)),r=i.len/s,o=[];for(let a=0;a<s;a++){let l=r*(a+.5);o.push([l-.3,l+.3,1.35,2.55])}return o},stack:(i,t,e,n)=>{for(let s=0;s<6;s++)zt(i,.7,i.len-.7,e+1+s*.32,e+1.06+s*.32,-.12,-.05,U.frame);return i.len>2.4?[[.7,i.len-.7,.95,2.9]]:[]},framed:(i,t,e,n)=>{let s=Math.max(1,Math.round(i.len/3.6)),r=i.len/s;zt(i,0,i.len,e-.3,e+.12,0,1.3,U.white);for(let o=0;o<=s;o++){let a=Math.min(i.len-.2,Math.max(.2,r*o));zt(i,a-.2,a+.2,e,e+n,.85,1.3,U.block)}if(zt(i,0,i.len,e+n-.42,e+n,.85,1.3,U.block),t)for(let o of[.5,.95])zt(i,0,i.len,e+o,e+o+.05,1.05,1.1,U.grey);return Array.from({length:s},(o,a)=>[r*a+.35,r*(a+1)-.35,.15,n-.7])},planted:(i,t,e,n)=>{if(!t)return Os.wide(i,t,e,n);for(let s=.3;s<i.len;s+=.5)Vn.push({p:i.P(s,e+.78,1.38),n:i.n,s:ht(.95,1.4)}),te()<.5&&Vn.push({p:i.P(s,e+.95,1.3),n:i.n,s:ht(.8,1.1)});return zt(i,0,i.len,e,e+.6,1.02,1.32,U.white),Os.framed(i,t,e,n)},slats:(i,t,e,n)=>{if(!t)return Os.wide(i,t,e,n);for(let s of[-.25,.32,.9])zt(i,0,i.len,e+s,e+s+.3,0,1.35,U.white);if(zt(i,0,i.len,e+1.5,e+1.55,1.25,1.3,U.grey),t%2||t>2)for(let s=.3;s<i.len;s+=.55)Vn.push({p:i.P(s,e+1.15,1.42),n:i.n,s:ht(.75,1.05)});return i.len>3?[[.8,i.len*.45,1.3,3.1],[i.len*.6,i.len-.6,1.3,3.1]]:[]},ledge:(i,t,e,n)=>{let s=Math.max(1,Math.round(i.len/3.6)),r=i.len/s,o=[];for(let a=0;a<s;a++){let l=r*(a+.5);zt(i,l-1.45,l+1.45,e+3,e+3.16,0,.75,U.cap),o.push([l-1.15,l-.1,.95,2.75],[l+.1,l+1.15,.95,2.75])}return o},base:(i,t,e,n)=>{let s=Math.max(1,Math.round(i.len/2.6)),r=i.len/s;return Array.from({length:s},(o,a)=>[r*(a+.5)-.42,r*(a+.5)+.42,1.1,2.7])},wide:(i,t,e,n)=>i.len>2?[[.5,i.len-.5,.5,n-.9]]:[],doors:(i,t,e,n)=>[[.15,i.len-.15,1.05,n-.55]],doorsH:(i,t,e,n)=>[[.15,i.len-.15,1.5,n-.3]],lobby:(i,t,e,n)=>[[2.2,i.len-2.2,.12,3.6]],panels:(i,t,e,n)=>{let s=Math.max(1,Math.round(i.len/5.2)),r=i.len/s;return Array.from({length:s},(o,a)=>[r*a+.7,r*(a+1)-.7,t?.5:.15,n-.35])},shopwin:i=>[[.5,i.len-.4,.35,2.95]],cube:i=>[[.9,i.len-.9,.15,3.3]],door1:i=>[[i.len*.3,i.len*.3+1.5,.15,2.6]]},rv={balcony:1.1,curtain:.16,arcade:2.6,ribbon:.22,stack:.22,framed:.25,planted:.25,slats:.3,doors:.3,doorsH:.3,lobby:1.2,panels:.3,shopwin:.8,cube:1.5,wide:.35,base:.28,bays:.35,flats:.9},ov={bays:1.3,flats:1.25,curtain:1.5,ribbon:1.25,balcony:1.4,arcade:1.4,framed:1.3,planted:1.3,doors:1.4,doorsH:1.4,lobby:3.4,shopwin:3.4,cube:1.1,wide:1.3,panels:2.4,door1:.75};function av(i,t,e,n,s,r=0){let o=t/e;for(let a=0;a<e;a++){let l=typeof n=="function"?n(a,i):n,c=a*o,f=typeof s=="function"?s(a,i):s,m=0,p=Os[l](i,a,c,o).sort((g,h)=>g[0]-h[0]),A=a?c:r;for(let[g,h,u,d]of p)Bn(i,m,g,A,c+o,0,f),Bn(i,g,h,A,c+u,0,f),Bn(i,g,h,c+d,c+o,0,f),sv(i,g,h,c+u,c+d,rv[l]||.2,{col:f,rev:l==="cube"||l==="base"?U.white:f.mat?U.cap:f,mull:ov[l]||9,trans:l==="curtain"?o*.62:l==="cube"?1.6:0,fr:l==="arcade"||l==="lobby"?U.black:U.frame}),m=h;Bn(i,m,i.len,A,c+o,0,f)}}var Ou=i=>{let t=0;return i.forEach((e,n)=>{let s=i[(n+1)%i.length];t+=e[0]*s[1]-s[0]*e[1]}),t>0?i:i.slice().reverse()};function pe(i,t){let e=me[i],n=Fu(t.zone),s=Ou(e.p),r=e.h,o=t.para??.95,a=s.map((c,f)=>mi(c,s[(f+1)%s.length],n)).filter(c=>c.len>.05);for(let c of a){let f=t.style?t.style(c):"small",m=t.col?t.col(c):U.white;av(c,r,t.floors,f||"grooves",m,-.1);let p=typeof m=="function"?U.white:m;Bn(c,0,c.len,r,r+o,0,p),zt(c,-.02,c.len+.02,r+o,r+o+.1,-.32,.07,U.white);{let A=Je(-c.n[0],0,-c.n[1]);n.wall.quad(c.P(0,r,-.3),c.P(c.len,r,-.3),c.P(c.len,r+o,-.3),c.P(0,r+o,-.3),A,[0,0,c.len,0,c.len,o,0,o],p)}if(t.plinth&&zt(c,-.05,c.len+.05,-.1,t.plinth,0,.12,U.rubble),t.bush&&t.bush(c))for(let A=.4;A<c.len;A+=.7)Mo.push({p:c.P(A,r+o+.05,-.1),s:ht(.45,.75)}),te()<.55&&Vn.push({p:c.P(A,r+o+.12,.12),n:c.n,s:ht(.5,.85)})}let l=t.roof||"conc";bn(n,s,r,l==="conc"?U.conc:l==="white"?U.roofw:l==="green"?U.green:void 0,l==="lawn"?"lawn":l==="white"||l==="green"?"metal":"wall");for(let[c,f,m,p,A,g]of t.tops||[])Ct(n,c,r,f,m,A,p,U.white,g),Ct(n,c,r+A,f,m+.3,.12,p+.3,U.white,g);return{b:e,es:a,z:n}}function Eo(i,t){let e=me[i],n=Fu(t.zone),s=Ou(e.p),r=t.y||(()=>e.h),o=t.col||U.green;bn(n,s,r,o,"metal"),bn(n,s,(a,l)=>r(a,l)-.22,U.white,"wall",-1),s.forEach((a,l)=>{let c=s[(l+1)%s.length],f=mi(a,c,n),m=r(...a),p=r(...c);n.wall.quad(f.P(0,m-.22,0),f.P(f.len,p-.22,0),f.P(f.len,p,0),f.P(0,m,0),Je(f.n[0],0,f.n[1]),null,U.white);let A=Math.max(1,Math.round(f.len/(t.post||6)));for(let g=0;g<A;g++){let[h,,u]=f.P(f.len*g/A+.35,0,-.45);bo.push([h,u,.22]),Ct(n,h,0,u,.24,r(h,u)-.15,.24,U.white)}})}var bo=[];function gi(i,t,e,n,s,r,o,a="#e9e4d8",l){let f=document.createElement("canvas").getContext("2d");f.font='600 128px "Segoe UI",Arial';let m=Math.ceil(f.measureText(t).width)+30,p=l?330:170,A=Dn(m,p,h=>{h.textAlign="center",h.textBaseline="middle",h.font='600 128px "Segoe UI",Arial',h.fillStyle="rgba(0,0,0,.5)",h.fillText(t,m/2+5,92),h.fillStyle=a,h.fillText(t,m/2,86),l&&(h.fillStyle="rgba(0,0,0,.5)",h.fillText(l,m/2+5,246),h.fillStyle=a,h.fillText(l,m/2,240))},{repeat:!1}),g=new se(new fn(o*m/170,o*p/170),new ee({map:A,transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));return g.position.set(e,n,s),g.rotation.y=r,i.add(g),g}function lv(i){let t=we(new ee({vertexColors:!0,roughness:.86}),"wall",{uniforms:{tPl:{value:Me("plaster",1)},tPlN:{value:Me("plasterN")},tCo:{value:Me("conc",1)},tC2:{value:Me("conc2",1)}},fragPars:"uniform sampler2D tPl; uniform sampler2D tPlN; uniform sampler2D tCo; uniform sampler2D tC2; float gH; float gW; vec3 gT; vec3 gB; vec2 gTN;",frag:[["color_fragment",`vec3 wp = vWPos; float up = inverseTransformDirection( normalize( vNormal ), viewMatrix ).y; float s = zT( vec3( wp.x * 1.7, wp.y * 0.16, wp.z * 1.7 ) ), g = zT( wp * 0.55 ), fine = zN( wp * 28.0 ), nr = 1.0 - smoothstep( 6.0, 30.0, length( vViewPosition ) );
      float drt = smoothstep( 0.42, 0.9, s ) * 0.17 + smoothstep( 0.5, 0.9, g ) * 0.10; drt += 0.30 * exp( - max( wp.y - 0.1, 0.0 ) * 2.6 ) * ( 0.4 + s ); if ( up > 0.6 ) drt = 0.10 + 0.34 * smoothstep( 0.35, 0.75, zT( wp * 0.35 + 7.0 ) );
      diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( 0.50, 0.45, 0.37 ), clamp( drt, 0.0, 0.75 ) ) * ( 1.0 + ( fine - 0.5 ) * 0.07 * nr ); float cs = zF( wp * 6.5 ), hair = smoothstep( 0.035, 0.0, abs( zF( vec3( wp.xz * 0.9, wp.y * 0.7 ) + 11.0 ) - 0.5 ) ) * smoothstep( 0.55, 0.75, g ) * nr; diffuseColor.rgb *= ( 0.955 + 0.09 * cs ) * ( 1.0 - 0.22 * hair );
      /* photographed plaster on walls, weathered concrete on roofs, ledges and floors */
      vec3 nW = inverseTransformDirection( normalize( vNormal ), viewMatrix ); bool fl = abs( up ) > 0.6; gT = fl ? vec3( 1.0, 0.0, 0.0 ) : normalize( vec3( nW.z, 0.0, - nW.x ) ); gB = fl ? vec3( 0.0, 0.0, -1.0 ) : vec3( 0.0, 1.0, 0.0 ); vec2 u1 = vec2( dot( wp, gT ), dot( wp, gB ) ); float br = smoothstep( 0.4, 0.6, zT( wp * 0.33 + 2.0 ) );
      vec3 pl = texture2D( tPl, u1 / 2.7 ).rgb / vec3( 0.514, 0.519, 0.497 ), co = texture2D( tCo, u1 / 3.3 ).rgb / vec3( 0.315, 0.296, 0.248 ), c2 = texture2D( tC2, u1 / 6.1 + 0.3 ).rgb / 0.481; float dk = 1.0 - smoothstep( 0.10, 0.5, dot( vColor, vec3( 0.333 ) ) );
      vec3 wt = mix( vec3( 1.0 ), pl, 0.95 ) * mix( vec3( 1.0 ), c2, 0.55 + 0.35 * br ); wt = mix( wt, co, fl ? 0.62 : 0.30 * dk + 0.30 * smoothstep( 0.55, 0.85, s ) ); wt = pow( max( wt, vec3( 0.02 ) ), vec3( 1.25 ) ); diffuseColor.rgb *= clamp( wt, 0.25, 1.6 );
      gTN = ( texture2D( tPlN, u1 / 2.7 ).xy * 2.0 - 1.0 ) * ( 1.0 - smoothstep( 25.0, 90.0, length( vViewPosition ) ) ); gW = clamp( 0.84 + ( cs - 0.5 ) * 0.22 + drt * 0.25, 0.5, 1.0 ); gH = ( fine + cs * 2.2 - hair * 1.5 ) * nr;`],["roughnessmap_fragment",`@
roughnessFactor = gW;`],["normal_fragment_maps","normal = normalize( normal + ( viewMatrix * vec4( gT * gTN.x + gB * gTN.y, 0.0 ) ).xyz * 0.95 ); vec3 px = dFdx( - vViewPosition ), py = dFdy( - vViewPosition ), r1 = cross( py, normal ), r2 = cross( normal, px ); float dt = dot( px, r1 ); vec3 gr = sign( dt ) * ( dFdx( gH ) * r1 + dFdy( gH ) * r2 ) * 0.0016; vec3 q = abs( dt ) * normal - gr; if ( dot( q, q ) > 1e-18 ) normal = normalize( q );"]]}),e=we(new ee({color:726035,roughness:.05,metalness:0,envMapIntensity:1.5}),"glass",{vars:"varying vec2 vM; varying vec3 vNw;",vert:[["begin_vertex","vM = uv; vNw = normalize( mat3( modelMatrix ) * objectNormal );"]],frag:[["emissivemap_fragment",`vec3 Vw = normalize( vWPos - cameraPosition ), Nw = normalize( vNw ), Tw = normalize( cross( Nw, vec3( 0.0, 1.0, 0.0 ) ) ); vec3 d = vec3( dot( Vw, Tw ), Vw.y, max( - dot( Vw, Nw ), 0.02 ) );
      vec3 rm = vec3( 4.4, 3.6, 5.5 ); vec2 cl = vM / rm.xy, id = floor( cl ), f = cl - id; vec3 o = vec3( f * rm.xy, 0.0 ); float tx = ( d.x > 0.0 ? rm.x - o.x : - o.x ) / ( abs( d.x ) < 1e-4 ? 1e-4 : d.x ), ty = ( d.y > 0.0 ? rm.y - o.y : - o.y ) / ( abs( d.y ) < 1e-4 ? 1e-4 : d.y ), tz = rm.z / d.z; float t = min( min( tx, ty ), tz ); vec3 h = o + d * t;
      float r = zh3( vec3( id, 3.7 ) ), r2 = zh3( vec3( id, 9.1 ) ); vec3 c = t == tz ? vec3( 0.30, 0.29, 0.26 ) : ( t == ty ? ( d.y > 0.0 ? vec3( 0.36 ) : vec3( 0.17, 0.14, 0.11 ) ) : vec3( 0.25, 0.25, 0.235 ) );
      if ( t == ty && d.y > 0.0 ) { vec2 q = abs( fract( h.xz / vec2( 2.2, 1.8 ) ) - 0.5 ); c += vec3( 1.5, 1.45, 1.3 ) * step( q.x, 0.30 ) * step( q.y, 0.09 ) * step( 0.45, r ); }
      if ( t == tz ) c *= 0.75 + 0.5 * step( 0.5, fract( h.x * 0.6 + r ) ) * step( h.y, 2.1 ); c *= ( 0.35 + 0.65 * exp( - h.z * 0.32 ) ) * mix( 0.35, 1.0, r );
      float bl = step( 1.0 - r2 * 0.75 * step( 0.45, r2 ), f.y + 0.02 ); c = mix( c, vec3( 0.42, 0.41, 0.38 ) * ( 0.85 + 0.15 * step( 0.5, fract( vM.y * 9.0 ) ) ), bl );
      float fr = pow( clamp( 1.0 - dot( - Vw, Nw ), 0.0, 1.0 ), 4.0 ); totalEmissiveRadiance += c * vec3( 0.62, 0.86, 0.80 ) * 0.42 * ( 1.0 - fr ) * ( 0.4 + 0.6 * skyVis( vWPos, Nw ) );`]]}),n=we(new ee({roughness:1,color:16777215}),"rooflawn",{uniforms:{tG:{value:Me("grass",1)}},fragPars:"uniform sampler2D tG;",frag:[["map_fragment","vec2 p = vWPos.xz; vec3 g = texture2D( tG, p / 1.7 ).rgb; float l = dot( g, vec3( 0.3, 0.6, 0.1 ) ), n = zT( vWPos * 0.4 ); diffuseColor.rgb = mix( vec3( 0.19, 0.25, 0.055 ), vec3( 0.32, 0.25, 0.11 ), smoothstep( 0.35, 0.7, n ) ) * ( 0.35 + l * 3.0 );"]]}),s=we(new ee({vertexColors:!0,roughness:.48,metalness:.25,side:Ae}),"metal",{uniforms:{tC2:{value:Me("conc2",1)}},fragPars:"uniform sampler2D tC2;",frag:[["color_fragment","vec3 mt = texture2D( tC2, vec2( vWPos.x + vWPos.y, vWPos.z ) / 4.7 ).rgb / 0.481; diffuseColor.rgb *= ( 0.86 + 0.2 * zT( vWPos * 0.5 ) ) * pow( mt, vec3( 1.6 ) ); float rs = smoothstep( 0.62, 0.8, zF( vec3( vWPos.x * 1.3, vWPos.y * 0.3, vWPos.z * 1.3 ) + 5.0 ) ); diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * vec3( 0.62, 0.45, 0.32 ), rs * 0.5 );"],["normal_fragment_maps","float k = cos( ( vWPos.x * 0.96 + vWPos.z * 0.28 ) * 21.0 ) * 0.22 * ( 1.0 - smoothstep( 20.0, 80.0, length( vViewPosition ) ) ); normal = normalize( normal + ( viewMatrix * vec4( k * 0.96, 0.0, k * 0.28, 0.0 ) ).xyz );"]]}),r=Me("stone",1),o=Me("stoneN");r.repeat.set(1/2.5,1/2.5),o.repeat.set(1/2.5,1/2.5);let a=we(new ee({map:r,normalMap:o,normalScale:new At(1.5,1.5),vertexColors:!0,roughness:.92}),"stone",{frag:[["color_fragment","float n = zT( vWPos * 0.8 ), l = dot( diffuseColor.rgb, vec3( 0.3, 0.6, 0.1 ) ); diffuseColor.rgb = mix( vec3( l ), diffuseColor.rgb, 0.5 ) * vec3( 1.02, 1.0, 1.0 ); diffuseColor.rgb *= ( 0.78 + 0.42 * n ) * ( 1.0 - 0.28 * exp( - max( vWPos.y - 0.1, 0.0 ) * 3.0 ) );"]]});return{wall:t,glass:e,lawn:n,metal:s,stone:a}}function ku(i){let t=lv(),e={M:t,meshes:[]};for(let n in Ln)for(let s of["wall","glass","lawn","metal","stone"])if(Ln[n][s].i.length){let r=new se(Ln[n][s].geo(),t[s]);r.castShadow=s!=="glass",r.receiveShadow=!0,r.userData.m=s,i.add(r),e.meshes.push(r)}for(let n in Ln)delete Ln[n];return e}var So=Ke,In=Math.PI,Ie=In/180,ge=[0,0],be=(i,t)=>[Math.sin(t*Ie)*i,-Math.cos(t*Ie)*i],Zn=i=>Ln[i]||(Ln[i]=new Gs),Vs=(i,t=.85,e={})=>new ee({color:i,roughness:t,...e}),Xs=[],Co=[],Gr=i=>Math.atan2(i.m[0],-i.m[1])/Ie,Se=(i,t,e)=>bo.push([i,t,e]),Po=(i,t,e,n)=>{let s=Math.max(1,Math.ceil((e-t)*Ie*i/(n*1.2)));for(let r=0;r<=s;r++)Se(...be(i,t+(e-t)*r/s),n)},sf=(i,t,e,n)=>{let[s,r]=be(i,t);Vn.push({p:[s,e,r],n:[-Math.sin(t*Ie),Math.cos(t*Ie)],s:n})},To=i=>Math.atan2(i.n[0],i.n[1]),Vr=(i,t,e,n,s,r)=>(o,a)=>{let l=o-i[0],c=a-i[1],f=Math.hypot(l,c);if(f<t||f>e)return 0;let m=Math.atan2(l,-c)/Ie;for(;m<n;)m+=360;for(;m>=n+360;)m-=360;return m<=s?r(f,m):0};function Xu(i,t,e,n,s,r,o,a,l=.15){for(let c=0;c<o;c++)fe(t,ge,e+c*a,n,s,r,.1,.15+l*(c+1),U.step);i.levels.push(Vr(ge,e,n,s,r,c=>.15+l*Math.min(o,Math.floor((c-e)/a)+1)))}var rf=(i,t,e,n)=>{let[s,r]=be(t,e);Ct(i,s,n,r,.16,.42,.16,U.black,-e*Ie)},of=(i,t,e,n,s,r,o,a,l=4)=>{Ct(i,t,e,n,s,r,o,U.rubble,a),Ct(i,t,e+r,n,s+.24,.1,o+.24,U.cap,a);for(let c=0;c<l;c++){let f=(c/Math.max(1,l-1)-.5)*(s-.7),m=ht(-.2,.2)*o;Co.push([t+Math.cos(a)*f+Math.sin(a)*m,n-Math.sin(a)*f+Math.cos(a)*m,e+r+.22])}};function Gu(i,t,e,n,s,r,o,a,l){let c=Zn("ring");fe(c,ge,26.9,27.5,t,e,0,r,U.mid),fe(c,ge,26.9,27.5,n,s,0,r,U.mid),fe(c,ge,26.9,27.5,e,n,3.9,r,U.mid),Po(27.2,t,e-.6,.42),Po(27.2,n+.6,s,.42),Xu(i,c,27.55,31.2,e,n,6,.29),Wu(c,t,s,27.5,31,4.5),rf(c,27.62,e+.8,2.9),rf(c,27.62,n-.8,2.9);let f=be(26.78,l);gi(c.scene,o,f[0],3.25,f[1],-l*Ie,.58,"#f0eee8",a)}function Wu(i,t,e,n,s,r){let o=Math.max(1,Math.round((e-t)/6));for(let a=0;a<o;a++){let l=t+(e-t)*a/o,c=t+(e-t)*(a+1)/o;for(let f=0;f<7;f++){let m=(A,g)=>be(n+(s-n)*g,A),p=[m(l,f/7),m(c,f/7),m(c,(f+.55)/7),m(l,(f+.55)/7)];bn(i,p,r,[.55,.66,.66],"metal"),bn(i,p,r-.06,[.4,.5,.5],"metal",-1)}}}function ll(i,t,e,n){fe(i,ge,27.3,27.75,t,e,n-.75,n,U.mid),Wu(i,t,e,27.75,31,n-.1);let s=Math.max(1,Math.round((e-t)/7));for(let r=0;r<=s;r++){let o=t+(e-t)*r/s,[a,l]=be(27.55,o);Ct(i,a,0,l,.42,n-.7,.5,U.mid,-o*Ie),Se(a,l,.36);let c=be(29.3,o);Ct(i,c[0],n-.55,c[1],.16,.4,3.1,U.mid,-o*Ie)}}function nf(i,t,e,n){for(let s=t;s<=e+.01;s+=(e-t)/8){let[r,o]=be(28.3,s);Ct(i,r,.3,o,.05,n-.4,.05,U.black,-s*Ie)}for(let s=.5;s<n-.2;s+=.5)fe(i,ge,28.27,28.32,t,e,s,s+.04,U.black);for(let s=0;s<(e-t)*7;s++)sf(28.2,ht(t,e),ht(1.3,n),ht(.7,1));Po(28.3,t,e,.3)}function Qu(i,t){let e=Zn("ring");e.scene=i,Gu(t,-64,-58,-39,-27,5.6,"LIBRARY","B2",-32.5),Gu(t,60,65,85,97,5.6,"ADMINISTRATION","B3",91),ll(e,-91,-64,4.5),ll(e,-27,19,4.5),ll(e,37,60,4.5),ll(e,97,128,4.5),nf(e,-24,-16,4),nf(e,100,107,4),nf(e,114,121,4);{let p=be(26.55,-139.5);gi(i,"STUDENT CENTER",p[0],4.42,p[1],139.5*Ie,.56,"#f0eee8","B1");for(let A of[-150.2,-143,-136,-128.8]){let[g,h]=be(27.05,A);Ct(e,g,0,h,.7,3.4,.35,U.white,-A*Ie),Se(g,h,.45),rf(e,26.85,A,2.4)}fe(e,ge,26.7,27.4,-157,-122,3.35,5.35,U.mid)}for(let[p,A]of[[-90,-66],[-15,12],[38,58],[122,128]]){fe(e,ge,26.75,27.25,p,A,0,.62,U.rubble),fe(e,ge,26.68,27.3,p,A,.62,.7,U.cap),Po(27,p,A,.4);for(let g=p+1;g<A;g+=1.9)Xs.push([...be(27,g),.95,.8])}let n=.9,s=194,r=234,o=p=>.15+(n-.15)*_e((18-p)/4.2,0,1),a=new Lr([[18.05,.08],[17.95,.16],[13.8,n],[13.2,n]].map(p=>new At(...p)),120,-14*Ie,320*Ie),l=a.attributes.uv,c=a.attributes.position;for(let p=0;p<c.count;p++)l.setXY(p,c.getX(p)/2.4,c.getZ(p)/2.4);let f=new se(a,Vs(11905692,.88,{map:t.pave[0],side:Ae}));f.castShadow=!1,f.receiveShadow=!0,i.add(f),f.material.color.setRGB(.9,.88,.86);for(let p=0;p<5;p++)fe(e,ge,13.2,17.7-p*.42,s,r,.1,.15+.15*(p+1),p===4?U.conc:U.step);t.levels.push(Vr(ge,12,18,s,r,p=>.15+.15*Math.min(5,Math.max(0,Math.floor((17.7-p)/.42)+1))),Vr(ge,12,18,r-360,s,o));let m=we(Vs(16777215,.55),"granite",{frag:[["color_fragment","float n = zF( vWPos * 2.3 ), m = zN( vWPos * 60.0 ); diffuseColor.rgb = mix( vec3( 0.36, 0.35, 0.34 ), vec3( 0.74, 0.73, 0.71 ), smoothstep( 0.28, 0.62, n ) ) * ( 0.86 + 0.2 * m );"]]});for(let p of[189,239]){fe(e,ge,13.9,17.9,p-5,p+5,0,1.35,U.rubble),fe(e,ge,13.8,18,p-5.4,p+5.4,1.35,1.47,U.cap);let[A,g]=be(15.9,p),h=new se(new ci(1.15,48,32),m);h.position.set(A,2.55,g),h.castShadow=h.receiveShadow=!0,i.add(h);for(let u of[14.9,16.9])Se(...be(u,p),1.4)}for(let p of[18,52,86,120,152,262,296,330]){let[A,g]=be(16.4,p);of(e,A,.1,g,2.6,1,1.5,-p*Ie),Se(A,g,1.25),Se(...be(16.4,p-3),.8),Se(...be(16.4,p+3),.8)}for(let p of[35,70,104,170,278,313]){let[A,g]=be(13.65,p);Ct(e,A,.9,g,.5,.08,.35,U.cap,-p*Ie),Ct(e,A,.98,g,.16,.2,.2,U.black,-p*Ie+.5)}}var Ju=[.05,.08,.02];function Yu(i,t){let e=ss,n=Zn("c2"),s=o=>(o.n[0]*-o.m[0]+o.n[1]*-o.m[1])/Math.hypot(...o.m)>.8,r=o=>a=>!s(a)&&Math.abs(Gr(a)-o)<1.2?U.aqua:U.mid;pe("C2FL",{zone:"c2",floors:1,roof:"conc",para:.1,style:o=>s(o)&&Gr(o)>-69&&Gr(o)<-66.5?"wide":"blank",col:r(e.d0)}),pe("C2FR",{zone:"c2",floors:1,roof:"conc",para:.1,style:o=>s(o)&&Gr(o)<-51?"wide":"blank",col:r(e.d1)}),fe(n,ge,e.r,84.15,e.d0,e.d1,4.4,6.4,U.mid),fe(n,ge,84.1,89,e.d0,e.d1,6,6.3,U.white),Xu(t,n,78.98,88.2,e.d0,e.d1,9,.48);for(let o of[-61.2,-57]){let[a,l]=be(83.95,o);Ct(n,a,0,l,.85,4.45,.85,U.white,-o*Ie),Se(a,l,.62)}for(let o of[-62.8,-59.1,-55.4]){let[a,l]=be(87.6,o),c=Math.cos(o*Ie),f=Math.sin(o*Ie);for(let m of[-1.15,1.15])Ct(n,a+c*m,1.5,l+f*m,.4,2.5,.5,U.block,-o*Ie);Ct(n,a,3.6,l,2.7,.42,.5,U.block,-o*Ie)}fe(n,ge,78.7,83.4,e.d0-.5,e.d0,0,1.75,U.rubble),fe(n,ge,78.6,83.4,e.d0-.6,e.d0+.1,1.75,1.87,U.cap),fe(n,ge,79.4,83.4,e.d1,e.d1+2.2,0,1.35,U.rubble),fe(n,ge,79.3,83.4,e.d1,e.d1+2.3,1.35,1.45,U.cap);for(let o=79;o<83.4;o+=.7)Se(...be(o,e.d0-.25),.4);for(let o of[80.4,82.2])for(let a of[.7,1.6])Se(...be(o,e.d1+a),.95),Co.push([...be(o,e.d1+a),1.7]);for(let o of[1.75,2.25])fe(n,ge,80.6,80.65,e.a0+.5,e.d0-.6,o-.75,o-.7,U.frame);fe(n,ge,85.5,85.8,-70,-63.4,6.2,9.6,Ju);for(let o=0;o<95;o++)sf(85.42,ht(-69.8,-63.6),ht(7.5,9.9),ht(.9,1.25));fe(n,ge,85.2,88.6,-70.2,-52.3,9.6,11.3,U.white);for(let o of[6.9,7.3])fe(n,ge,84.4,84.45,-63.2,-52.4,o,o+.05,U.frame);pe("C2T",{zone:"c2",floors:5,roof:"conc",style:o=>s(o)?"blank":"punched",col:()=>U.white,para:.6}),fe(n,ge,84.02,84.12,-52.2,-45.3,17.2,18.7,U.grey);for(let o=17.3;o<18.65;o+=.2)fe(n,ge,83.96,84.06,-52.2,-45.3,o,o+.08,U.block);for(let o of[-52.1,-49.7])fe(n,ge,83,84.2,o-.28,o+.28,6.4,15.6,U.block);fe(n,ge,82.7,84.3,-52.5,-48.6,15.4,15.9,U.block),fe(n,ge,82.9,84.2,-52.4,-48.6,9.9,10.4,U.block);for(let o=1;o<6;o++)fe(n,ge,83.5,83.54,-51.8+o*.33,-51.77+o*.33,6.4,15.4,U.black);for(let o=0;o<46;o++)sf(83.45,ht(-51.7,-50.1),ht(7.2,15.2),ht(.6,.95));fe(n,ge,84.05,84.2,-48.3,-46.6,11.2,13.6,[.05,.07,.07]);{let o=be(e.r-.14,-48.4);gi(i,"FACULTY OF COMPUTING",o[0],3.35,o[1],48.4*Ie,.55,"#dcdad4")}for(let o of[-44.3,-42.6,-40.9]){let[a,l]=be(85.6,o);Ct(n,a,0,l,.7,4,.9,U.mid,-o*Ie),Se(a,l,.55)}{let o=Zn("c1"),a=[[764,311.5],[840,323],[831.5,374],[757,363]].map(f=>So(f[0],f[1],18)),l=(f,m)=>[0,1].map(p=>(a[0][p]*(1-f)+a[1][p]*f)*(1-m)+(a[3][p]*(1-f)+a[2][p]*f)*m),c=-Math.atan2(a[1][1]-a[0][1],a[1][0]-a[0][0]);for(let f=0;f<6;f++)for(let m of[.23,.77]){let[p,A]=l(m,(f+.5)/6);Ct(o,p,18.25,A,9,.12,2.3,[.015,.03,.1],c)}}}var ce={a0:-14,a1:113,s0:-38,r:13.1,w:1.15,h:.36,n:5};function qu(i,t){let e=Wi.c,n=Zn("a"),s=Wi.r,r=.1+ce.h*ce.n,o=ce.r+ce.w*ce.n,a=Dn(1024,1024,g=>{g.fillStyle="#cbb8a4",g.fillRect(0,0,1024,1024);let d=(x,v)=>{g.fillStyle=v,g.beginPath(),g.moveTo(512+Math.cos(x)*512*.82,512+Math.sin(x)*512*.82),g.lineTo(512+Math.cos(x+.3)*512*.5,512+Math.sin(x+.3)*512*.5),g.lineTo(512+Math.cos(x-.3)*512*.5,512+Math.sin(x-.3)*512*.5),g.fill()};g.fillStyle="#8f8a88",g.beginPath(),g.arc(512,512,512*.84,0,7),g.fill();for(let x=.5;x<.84;x+=.022){g.strokeStyle="rgba(50,45,45,.28)",g.lineWidth=2,g.beginPath(),g.arc(512,512,512*x,0,7),g.stroke();let v=Math.round(x*210);for(let y=0;y<v;y++){let E=(y+te()*.3)/v*6.283;g.beginPath(),g.moveTo(512+Math.cos(E)*512*x,512+Math.sin(E)*512*x),g.lineTo(512+Math.cos(E)*512*(x+.022),512+Math.sin(E)*512*(x+.022)),g.stroke()}}for(let x=0;x<4;x++)d(.15+x*In/2,"rgba(176,84,76,.8)"),d(.15+In/4+x*In/2,"rgba(96,94,98,.75)");g.fillStyle="#d8c9b4",g.beginPath(),g.arc(512,512,512*.52,0,7),g.fill(),g.strokeStyle="rgba(90,75,60,.45)",g.lineWidth=3;for(let x=0;x<8;x++){let v=x*In/4+.15;g.beginPath(),g.moveTo(512,512),g.lineTo(512+Math.cos(v)*512*.52,512+Math.sin(v)*512*.52),g.stroke()}g.beginPath(),g.arc(512,512,512*.52,0,7),g.stroke();for(let x=0;x<3e4;x++)g.fillStyle=`rgba(${x%2?"40,30,20":"255,250,240"},.08)`,g.fillRect(te()*1024,te()*1024,3,3)}),l=new se(new Xi(s,64),Vs(16777215,.85,{map:a}));l.rotation.x=-In/2,l.position.set(e[0],.175,e[1]),l.receiveShadow=!0,i.add(l);for(let g=0;g<ce.n;g++){let h=ce.r+g*ce.w,u=.1+ce.h*(g+1);fe(n,e,h,h+.5,ce.a0,ce.a1,.1,u,U.cap),fe(n,e,h+.5,h+ce.w,ce.a0,ce.a1,.1,u-.04,U.conc,"lawn"),fe(n,e,h,o,ce.s0,ce.a0,.1,u,U.cap),fe(n,e,h-ce.w/2,o,ce.s0,ce.a0,.1,u-ce.h/2,U.cap)}fe(n,e,ce.r-.5,o+.4,ce.s0-1.6,ce.s0,0,r+.35,U.rubble),fe(n,e,o,o+.4,ce.s0,ce.a1,0,r+.12,U.cap);let c=7,f=(g,h)=>{let u=_e((h-ce.s0)/9,0,1)*_e((ce.a1-h)/12,0,1),d=_e((g-o-.3)/c,0,1);return .12+(r-.16)*u*(1-d*d*(3-2*d))},m=(g,h)=>{let u=be(g,h);return[e[0]+u[0],f(g,h),e[1]+u[1]]};for(let g=ce.s0;g<ce.a1-.1;g+=3.02)for(let h=0;h<7;h++){let u=o+.3+h,d=m(u,g),x=m(u,g+3.02),v=m(u+1,g+3.02),y=m(u+1,g),E=f(u,g)-f(u+1,g),S=be(1,g+1.5),T=Math.hypot(E,1),C=g>-25&&g<-9;n[C?"wall":"lawn"].quad(d,x,v,y,[S[0]*E/T,1/T,S[1]*E/T],null,C?U.block:void 0)}t.levels.push(Vr(e,ce.r,o,ce.s0,ce.a1,g=>.1+ce.h*(Math.floor((g-ce.r)/ce.w)+1)),Vr(e,o,o+.4,ce.s0,ce.a1,()=>r+.12),Vr(e,o+.4,o+c,ce.s0,ce.a1,f));for(let g=ce.r;g<o+.4;g+=.8){let h=be(g,ce.s0-.9);Se(e[0]+h[0],e[1]+h[1],.4)}let p=hn(Wt([[612.5,1071],[611.6,1108],[617,1145],[633.6,1177],[655,1200],[680,1221]],4),!1,1.6),A=9;for(let g=1;g<p.length;g++){let h=mi(p[g-1],p[g],n),u=h.n[0]<0?h:mi(p[g],p[g-1],n),d=3.7;zt(u,-.03,u.len+.03,2.85,d+.1,-.5,0,U.cap),zt(u,-.03,u.len+.03,d-.25,d,-.05,2.1,U.cap);for(let x of[d+.5,d+.95])zt(u,0,u.len,x,x+.05,-.4,-.35,U.frame);if(A+=u.len,A>3.1){A=0,zt(u,0,.55,0,d,-.75,.15,U.cap);let x=u.P(.28,0,-.3);Se(x[0],x[2],.5),zt(u,.2,.36,2.1,2.55,-.88,-.75,U.black),zt(u,0,.06,d,d+1,-.4,-.34,U.frame);let v=u.P(.28,0,1.9);Ct(n,v[0],0,v[2],.3,d-.2,.3,U.cap),Se(v[0],v[2],.3)}}}function Ku(i,t){let e=Zn("gate"),n=4.4,s=x=>So(x,1746,n)[0],r=So(643,1717,n)[1],o=So(643,1775,n)[1],a=(r+o)/2,l=o-r;for(let x of["GL","GR"])pe(x,{zone:"gate",floors:1,roof:"conc",style:v=>v.n[1]<-.7?"curtain":"blank",col:()=>U.block,para:0});for(let[x,v]of[[s(525),s(612)],[s(674),s(765)]]){Ct(e,(x+v)/2,n-.05,a,v-x+.8,.8,l+.9,U.cap),bn(e,[[x,r],[v,r],[v,o],[x,o]],n+.8,void 0,"lawn");for(let y=x;y<v;y+=.75)for(let E of[r-.25,o+.25])Mo.push({p:[y,n+.85,E],s:ht(.4,.6)}),te()<.45&&Vn.push({p:[y,n+.8,E+(E<a?-.25:.25)],n:[0,E<a?-1:1],s:ht(.45,.75)})}let c=s(612),f=s(674),m=(c+f)/2,p=f-c;for(let x of[c,f]){Ct(e,x,0,a,.7,n,l,U.mid);for(let v=r;v<=o;v+=.7)Se(x,v,.5)}Ct(e,m,0,a+.9,p,n,.7,U.mid);for(let x=c;x<f;x+=.8)Se(x,a+.9,.55);for(let x=0;x<4;x++)Ct(e,c+p*(x+.5)/4,n+.75,a,.2,.3,l+1.6,U.dark);for(let x=r-.4;x<o+.5;x+=.95)Ct(e,m,n+1.02,x,p+2,.16,.12,U.dark);let A=a+.55,g=(x,v,y,E)=>{let S=new se(x,t);S.position.set(v,y,E),S.rotation.x=-In/2,S.receiveShadow=!0,i.add(S)},h=4.1;for(let x=0;x<3;x++){let v=1.35-x*.4,y=1.05;Ct(e,m,0,A-y*(x+.5),p-1,v,y,U.step),g(new fn(p-1.3,y-.12),m,v+.015,A-y*(x+.5))}let u=A-3.15;fe(e,[m,u],h,h+.35,-90,90,0,.55,U.step),g(new Xi(h,40,0,In),m,.42,u),Se(m,u,h+.3),Se(m-3,u,1.6),Se(m+3,u,1.6);let d=new se(new fn(p-1.3,n-1.75),we(new ee({transparent:!0,color:16777215,roughness:.15,depthWrite:!1}),"fall",{frag:[["color_fragment","float s = texture2D( tN, vec2( vWPos.x * 0.55, vWPos.y * 0.05 + uTime * 0.22 ) ).r, f = texture2D( tN, vec2( vWPos.x * 1.7, vWPos.y * 0.12 + uTime * 0.38 ) ).g; diffuseColor = vec4( vec3( 0.62, 0.70, 0.72 ), 0.06 + 0.5 * smoothstep( 0.45, 0.85, s * 0.6 + f * 0.5 ) );"]]}));d.position.set(m,1.4+(n-1.75)/2,A-.03),d.rotation.y=In,i.add(d);for(let x of[-1,1]){let v=x<0?s(566)-.1:s(720)+.1,y=r-.9;Ct(e,v,.1,y,.35,1.1,.35,[.62,.4,.02]);for(let E=0;E<6;E++)Ct(e,v-x*.3,1+E*.55,y,.1,.55,.06,E%2?[.7,.7,.7]:[.55,.02,.02]);Se(v,y,.4)}{let[x,v]=So(400,1806),y=v+.65,E=8.4;Ct(e,x,0,y,E+.8,.9,.9,U.rubble),Ct(e,x,.9,y,E+1,.1,1.05,U.cap),Ct(e,x,1,y,E,2.75,.22,[.075,.085,.1]);for(let C=0;C<9;C++)Co.push([x-E/2+(C+.5)*E/9,y+.95,.42]),Se(x-E/2+(C+.5)*E/9,y+.3,.7);let S=Dn(1536,502,C=>{C.fillStyle="#3a4048",C.fillRect(0,0,1536,502),C.fillStyle="#f4f4f1",C.textBaseline="middle",C.textAlign="left";let w=[["NSBM \u0DC4\u0DBB\u0DD2\u0DAD \u0DC3\u0DBB\u0DC3\u0DC0\u0DD2\u0DBA",104],["NSBM \u0BAA\u0B9A\u0BC1\u0BAE\u0BC8\u0BAA\u0BCD \u0BAA\u0BB2\u0BCD\u0B95\u0BB2\u0BC8\u0B95\u0BCD\u0B95\u0BB4\u0B95\u0BAE\u0BCD",251],["NSBM GREEN UNIVERSITY",398]];for(let[_,I]of w){let N=96;do C.font="600 "+N+'px "Segoe UI","Nirmala UI","Iskoola Pota",Latha,Arial';while(C.measureText(_).width>1130&&--N>40);C.fillText(_,370,I)}C.fillStyle="#7cc242",C.beginPath(),C.moveTo(70,150),C.quadraticCurveTo(70,330,180,350),C.quadraticCurveTo(190,190,70,150),C.fill(),C.fillStyle="#2f9a57",C.fillRect(188,160,110,130),C.fillStyle="#2b63ae",C.beginPath(),C.moveTo(120,130),C.quadraticCurveTo(190,130,186,330),C.quadraticCurveTo(170,190,120,130),C.fill()},{repeat:!1}),T=new se(new fn(E-.1,2.65),Vs(16777215,.55,{map:S}));T.position.set(x,2.37,y+.125),T.receiveShadow=!0,i.add(T)}}function Zu(i,t,e,n){let s=Vs(13225168,.26,{metalness:.85}),r=new Jn,o=13,a=new Gn(new go(1,.017,8,72),s,o+3),l=new ae,c=new nn,f=2.15;r.position.set(t,3.75,e),r.rotation.set(.12,0,-.42);for(let g=0;g<o;g++){let h=(g/(o-1)-.5)*2.5,u=f*Math.cos(h);l.compose(new F(0,f*Math.sin(h),0),c.setFromEuler(new ai(In/2,0,0)),new F(u,u,1.6)),a.setMatrixAt(g,l)}for(let g=0;g<3;g++)l.compose(new F,c.setFromEuler(new ai(0,g*In/3,0)),new F(f,f,1.2)),a.setMatrixAt(o+g,l);let m=new se(new go(2.75,.075,8,60,In*.95),s);m.rotation.set(In/2,0,2.6),m.scale.z=2.6,m.position.y=-.5;let p=new se(new on(.015,.075,2.6,12),s);p.position.y=f+1.1;let A=new se(new on(.16,.3,1.7,20),s);A.position.set(t+.3,1.75,e),r.add(a,m,p,n),n.position.set(0,0,0),n.scale.setScalar(.78),i.add(r,A),r.traverse(g=>{g.isMesh&&(g.castShadow=g.receiveShadow=!0)}),A.castShadow=!0}function ju(i){let t=c=>c.n[1]<-.7&&c.len>10,e=c=>c.n[1]<-.7&&c.len<=10,n=c=>c.n[0]>.7&&c.len<10,{es:s,z:r}=pe("GO",{zone:"gate",floors:1,roof:"green",para:.5,style:c=>t(c)?"shopwin":e(c)?"cube":n(c)?"door1":"small",col:c=>e(c)||n(c)?U.royal:U.white}),o=s.find(t),a=s.find(e),l=s.find(n);if(o){let c=u=>{let d=u/7*In/2;return[1.75*Math.sin(d),2.75+1.2*Math.cos(d)]},f=o.z.metal;for(let u=0;u<7;u++){let[d,x]=c(u),[v,y]=c(u+1),E=(u+.5)/7*In/2,S=[o.n[0]*Math.sin(E),Math.cos(E),o.n[1]*Math.sin(E)];f.quad(o.P(.2,x,d),o.P(o.len-.1,x,d),o.P(o.len-.1,y,v),o.P(.2,y,v),S,null,U.awn);for(let T of[.2,o.len-.1])f.quad(o.P(T,2.75,0),o.P(T,x,d),o.P(T,y,v),o.P(T,2.75,0),[o.d[0],0,o.d[1]],null,U.awn)}zt(o,.2,o.len-.1,2.5,2.76,1.7,1.75,U.awn),zt(o,0,o.len,.1,.3,0,1.3,U.conc);for(let u of[.25,o.len/3,o.len*2/3])zt(o,u-.2,u+.2,0,3.2,-.1,.1,U.white);let m=o.P(o.len/2+1.3,4.72,.04),p=o.P(o.len/2-2.6,4.72,.04);gi(i,"THE NSBM SHOP",...m,To(o),.85,"#1c4f86"),gi(i,"GIFTS AND SOUVENIRS",...p,To(o),.33,"#5b6670");let A=Dn(1536,256,u=>{u.clearRect(0,0,1536,256);let d=["#c1272d","#1d8a52","#1c4f86","#e8e6e0","#a4c639","#23262d"];for(let x=0;x<15;x++){let v=60+x*98+ht(-12,12),y=36+ht(-6,10),E=ht(.85,1.05);u.fillStyle=d[Math.floor(te()*6)],u.beginPath();for(let[S,T]of[[-14,0],[14,0],[42,18],[34,46],[23,40],[24,104],[-24,104],[-23,40],[-34,46],[-42,18]])u.lineTo(v+S*E,y+T*E);u.fill(),u.fillStyle="rgba(255,255,255,.75)",u.fillRect(v+4,y+26*E,12,9),x%3===0&&(u.fillStyle="#c9a78c",u.beginPath(),u.arc(v,y-17,13,0,7),u.fill(),u.fillStyle="#23262d",u.fillRect(v-19*E,y+106*E,38*E,88))}u.fillStyle="#6b4a30",u.fillRect(0,214,1536,9);for(let x=0;x<70;x++)u.fillStyle=d[x%6],u.fillRect(x*22+ht(0,6),196+ht(0,6),14,17)},{repeat:!1}),g=new se(new fn(o.len-1.3,2.2),Vs(16777215,.8,{map:A,transparent:!0,depthWrite:!1}));g.position.set(...o.P(o.len/2,1.55,-.7)),g.rotation.y=To(o),i.add(g);let h=o.P(2.6,0,2.7);of(r,h[0],.1,h[2],3.4,.5,1.1,To(o),5);for(let u of[-1.2,0,1.2])Se(h[0]+u,h[2],.75)}if(a&&(zt(a,.3,.9,.1,3.9,0,.13,U.limeb),zt(a,a.len-.9,a.len-.3,.1,3.9,0,.13,U.limeb),zt(a,.3,a.len-.3,3.3,3.9,0,.13,U.limeb),zt(a,.9,a.len-.9,.1,.3,-1.4,.5,U.cap)),l){let c=m=>Math.hypot(l.P(m,0)[0]-a.m[0],l.P(m,0)[2]-a.m[1]),f=c(0)<c(l.len)?0:l.len-.55;zt(l,0,l.len,4.85,5.3,0,.1,U.limeb),zt(l,f,f+.55,0,4.9,0,.1,U.limeb)}}function $u(i,t){let e=t.es.filter(o=>o.n[0]<-.7).sort((o,a)=>Math.abs(o.m[1]-66)-Math.abs(a.m[1]-66))[0];if(!e)return;let n=e.len,s=n/2;zt(e,1.2,n-1.2,3.65,5.5,0,3.9,U.slate),zt(e,1.2,1.9,0,3.7,0,3.9,U.slate),zt(e,n-1.9,n-1.2,0,3.7,0,3.9,U.slate);for(let o of[1.55,n-1.55])for(let a of[.6,1.8,3.2]){let l=e.P(o,0,a);Se(l[0],l[2],.6)}let r=4;for(let o=0;o<r;o++){let a=2.6+(n-5.2)*o/(r-1);zt(e,a-.38,a+.38,0,3.7,2.3,3.1,U.white),zt(e,a-.1,a+.1,2.2,2.65,3.1,3.24,U.black);let l=e.P(a,0,2.7);Se(l[0],l[2],.55)}zt(e,.6,n-.6,.1,.17,0,9,[.27,.275,.285]),gi(i,"RECREATION CENTER",...e.P(s,4.55,3.98),To(e),.78,"#e6e2d6","E2");for(let o of[.9,n-.9]){let a=e.P(o,0,6.5),l=Math.atan2(e.n[0],e.n[1]);of(Zn("e"),a[0],.1,a[2],1.5,.8,4.4,l,3);for(let c of[4.9,6.5,8.1]){let f=e.P(o,0,c);Se(f[0],f[2],.85)}}}function td(i,t){let e=[];for(let[r,o]of Object.entries(t)){let a=o.es.filter(v=>v.n[1]>.5).sort((v,y)=>y.len-v.len)[0];if(!a)continue;let l=me[r].h,c=Math.min(5.6,a.len*.42),f=r==="D1A"?.1:a.len-c-.1,m=f+c,p=l/9,A=1.5,g=a.z,h=[a.n[0],0,a.n[1]];for(let v of[f,m-.3])zt(a,v,v+.3,0,l+1.6,0,A+.08,U.white);zt(a,f,m,l+.9,l+2.6,0,A+.1,U.white),Bn(a,f,m,0,l+1,A-.06,U.teal,"glass");for(let[v,y]of[[f-.01,-1],[m+.01,1]])g.glass.quad(a.P(v,6.3,.1),a.P(v,6.3,A),a.P(v,l+1,A),a.P(v,l+1,.1),[a.d[0]*y,0,a.d[1]*y],[0,6,1.4,6,1.4,l,0,l],U.teal);for(let v=0;v<9;v++){let y=v*p;zt(a,f,m,y-.12,y+.12,A-.1,A+.03,U.white),zt(a,(f+m)/2-.04,(f+m)/2+.04,y,y+p,A-.1,A,U.frame);for(let[E,S,T]of[[f+.5,m-.5,y+.1],[m-.5,f+.5,y+p/2]])g.wall.quad(a.P(E,T,A-.03),a.P(S,T+p/2-.15,A-.03),a.P(S,T+p/2+.1,A-.03),a.P(E,T+.25,A-.03),h,null,U.white)}let u=me[r].p,d=[(u[0][0]+u[1][0])/2,(u[0][1]+u[1][1])/2],x=[(u[2][0]+u[3][0])/2,(u[2][1]+u[3][1])/2];for(let v of[.12,.17,.22,.45,.5,.8])for(let y of[-1,1])e.push([d[0]+(x[0]-d[0])*v+y*1.1,l,d[1]+(x[1]-d[1])*v])}let n=new Gn(new on(.75,.8,1.9,18),Vs(14672610,.5),e.length),s=new ae;e.forEach((r,o)=>n.setMatrixAt(o,s.makeTranslation(r[0],r[1]+.95,r[2]))),n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,i.add(n)}function ed(i){let t=i.es.filter(e=>e.n[1]>.4).sort((e,n)=>n.len-e.len)[0];if(t){for(let e=0;e<3;e++)zt(t,.6,t.len-.6,.1,.2+e*.12,0,2.2-e*.45,U.step);zt(t,-.1,t.len+.1,4.9,7,-.1,.9,U.white);for(let e of[.02,.24,.76,.98]){let n=e*t.len;zt(t,n-.45,n+.45,0,5,0,.85,U.white)}}}function nd(i){let t=En[0].p,e=Zn("a"),n=(o,a)=>Math.atan2(o,-a)/Ie,s=(o,a)=>Math.hypot(o,a)<80,r=(o,a,l,c)=>{let f=null;for(let m=1;m<t.length-1;m+=2){let p=t[m-1],A=t[m+1],g=Math.hypot(A[0]-p[0],A[1]-p[1])||1,h=t[m][0]-(A[1]-p[1])/g*o,u=t[m][1]+(A[0]-p[0])/g*o;if(!(a(h,u)&&i.bld(h,u)>.7&&i.road(h,u)>2.7)){f=null;continue}if(f){let x=mi(f,[h,u],e);if(x.len<5&&x.len>.1){zt(x,-.03,x.len+.03,0,l,-.22,.22,U.rubble),zt(x,-.03,x.len+.03,l,l+.1,-.3,.3,U.cap);let v=Math.ceil(x.len/.55);for(let y=0;y<v;y++){let E=x.P(x.len*(y+.5)/v,0);Se(E[0],E[2],.34)}if(c)for(let y=0;y<3;y++){let E=x.P(x.len*(y+.5)/3,0,.75*(x.n[0]*(f[0]-t[m][0])+x.n[1]*(f[1]-t[m][1])>0?1:-1));Xs.push([E[0],E[2],l*.75,1.15])}}}f=[h,u]}};r(8.35,(o,a)=>o<-10&&a>63&&a<99,.9,!1),r(8.35,(o,a)=>s(o,a)&&n(o,a)>-78&&n(o,a)<-60,1,!0),r(8.35,(o,a)=>s(o,a)&&(n(o,a)>-60&&n(o,a)<12||n(o,a)>26&&n(o,a)<80),.4,!1),r(8.35,(o,a)=>o>10&&a>70&&a<92,.8,!0),r(-8.35,(o,a)=>s(o,a)&&(n(o,a)>-44.5&&n(o,a)<-30||n(o,a)>14&&n(o,a)<26),.85,!1),r(-8.35,(o,a)=>o>10&&a>12&&a<42,1,!0)}function id(){let i=Zn("ring"),t=me.BN.h;fe(i,ge,32,42.6,-28,9,t+3.3,t+3.6,U.white);for(let e=-27;e<=8.1;e+=5)for(let n of[33,41.8]){let[s,r]=be(n,e);Ct(i,s,t,r,.35,3.35,.35,U.white,-e*Ie)}fe(i,ge,36,36.3,-27,8,t,t+3.3,[.05,.07,.08]);for(let[e,n,s,r]of[[44.6,-30,11,2.7],[46.6,40,66,1.9]]){fe(i,ge,e,e+.7,n,s,0,r,Ju),Po(e+.35,n,s,.6);for(let o=n;o<s;o+=1.05){for(let a=.55;a<r;a+=.8)Xs.push([...be(e+.55,o+ht(-.2,.2)),a,1.15]);Xs.push([...be(e+.35,o),r,1.1])}}{let e=me.B1.h,[n,s]=[-33,38];Ct(i,n,e+3.2,s,9,.3,8,U.white);for(let r of[-4,-1.3,1.3,4])for(let o of[-3.5,3.5])Ct(i,n+r,e,s+o,.28,3.2,.28,U.white);Ct(i,n,e+3.5,s,4,1.6,3.6,U.white)}}function sd(i,t){let e=i.z,n=t>0?i:mi(i.b,i.a,e),s=n.len,r=_e(Math.hypot(...n.m)-76.8,2.2,9),o=s/2;zt(n,o-2.7,o+2.7,3.7,4.15,0,r,U.white),zt(n,o-2.4,o+2.4,.1,.2,0,r,U.step);for(let m of[-2.3,2.3])for(let p of[r-.4,r*.45]){zt(n,o+m-.2,o+m+.2,0,3.7,p-.2,p+.2,U.white);let A=n.P(o+m,0,p);Se(A[0],A[2],.32)}pe("C3M",{zone:"c3",floors:4,roof:"conc",style:()=>"ribbon",col:()=>U.block});let a=me.C3M.p,l=(a[0][0]+a[1][0])/2,c=(a[0][1]+a[1][1])/2,f=-Math.atan2(a[1][1]-a[0][1],a[1][0]-a[0][0]);Ct(e,l,0,c,4.6,14.6,3,U.blueg,f,"metal");for(let m=1.8;m<14;m+=1.8)Ct(e,l,m,c,4.7,.1,3.1,U.frame,f);Se(l,c,2.6)}function Vu(i,t,e,n,s){let r=[0,1].map(h=>(t[0][h]+t[1][h]+t[2][h]+t[3][h])/4),o=t.map(h=>{let u=Math.hypot(h[0]-r[0],h[1]-r[1]);return[r[0]+(h[0]-r[0])*(1+s/u),e,r[1]+(h[1]-r[1])*(1+s/u)]}),a=(h,u)=>[(h[0]+u[0])/2,e+n,(h[2]+u[2])/2],[l,c,f,m]=o,p=a(l,m),A=a(c,f),g=(h,u)=>{let d=[(h[0]+u[0])/2-r[0],(h[2]+u[2])/2-r[1]],x=Math.hypot(...d),v=Math.hypot(n,x);i.metal.quad(h,u,A,p,[d[0]/x*n/v,x/v,d[1]/x*n/v],null,U.tile)};g(l,c),g(m,f);for(let[h,u,d]of[[l,m,p],[c,f,A]]){let x=[d[0]-r[0],d[2]-r[1]],v=Math.hypot(...x),y=[x[0]/v,0,x[1]/v],E=S=>[S[0]-y[0]*s*.8,S[1],S[2]-y[2]*s*.8];i.wall.quad(E(h),E(u),E(d),E(d),y,null,U.white)}}function rd(){let i=Zn("c3");me.CANT.h=7,pe("CANT",{zone:"c3",floors:2,roof:"conc",style:e=>n=>n?"sq":e.len>14?"panels":"base",col:()=>e=>e?U.white:U.rubble,para:0}),Vu(i,me.CANT.p,7.05,3,1.3);let t=me.CAN2.p;Vu(i,t,3.7,1.9,.8),t.forEach((e,n)=>{let s=t[(n+1)%4],r=n%2?1:3;for(let o=0;o<r;o++){let a=e[0]+(s[0]-e[0])*o/r,l=e[1]+(s[1]-e[1])*o/r;Ct(i,a,0,l,.55,3.75,.55,U.white),Se(a,l,.42)}})}function od(){let i=Zn("e"),t=me.E1G.p,e=8,n=me.E1G.h+.95,s=(r,o)=>{let a=[0,1].map(l=>(t[0][l]*(1-r)+t[1][l]*r)*(1-o)+(t[3][l]*(1-r)+t[2][l]*r)*o);return[a[0],n+2.1*(1-(2*o-1)**2),a[1]]};for(let r=0;r<e;r++){let o=2*(r+.5)/e-1;i.metal.quad(s(.01,r/e),s(.99,r/e),s(.99,(r+1)/e),s(.01,(r+1)/e),[0,.97,.24*o],null,U.roofw)}for(let[r,o]of[[.01,-1],[.99,1]])for(let a=0;a<e;a++){let l=s(r,a/e),c=s(r,(a+1)/e);i.wall.quad([l[0],n-.1,l[2]],[c[0],n-.1,c[2]],c,l,[o,0,0],null,U.white)}}var Xr=[];function ad(){let i=Zn("gate"),t=214.5;for(let[n,s]of[[-185,-36],[12,225]]){Ct(i,(n+s)/2,-.05,t,s-n,.23,1.7,U.conc),bn(i,[[n,t-.7],[s,t-.7],[s,t+.7],[n,t+.7]],.19,void 0,"lawn");for(let r=n+3;r<s;r+=7.5)Xr.push([r,t,.62]),Se(r,t,.3);for(let r=n+1;r<s;r+=2.5)Xs.push([r,t+ht(-.2,.2),.38,.7])}let e=(n,s,r,o,a,l,c,f)=>{let m=Math.cos(l),p=Math.sin(l),A=(g,h)=>[n+g*m+h*p,s-g*p+h*m];Ct(i,n,0,s,r,a,o,U.white,l),Ct(i,n,a,s,r+.5,.5,o+.5,U.cap,l);for(let[g,h]of f){let u=A(g*r,-.12);Ct(i,u[0],0,u[1],h,a+1.2,o+.9,U.brick,l)}for(let g=0;g<c;g++){let h=a/c*g+1.1,u=Math.round(r/2.8),d=Math.round(o/3.4);for(let x=0;x<u;x++){let v=((x+.5)/u-.5)*r;if(f.some(([E,S])=>Math.abs(v-E*r)<S/2+.7))continue;let y=A(v,-o/2-.03);Ct(i,y[0],h,y[1],1.3,1.5,.1,[.035,.05,.055],l)}for(let x of[-1,1])for(let v=0;v<d;v++){let y=A(x*(r/2+.03),((v+.5)/d-.5)*o);Ct(i,y[0],h,y[1],.1,1.5,1.5,[.035,.05,.055],l)}}};e(82,292,36,28,9,.1,2,[]),e(36,286,30,22,15,.3,4,[[.36,6]]),e(40,316,24,34,17,-.35,4,[[-.4,5],[.4,5]]),e(-13,306,24,46,18,-.12,5,[[0,13]]),e(-60,314,22,50,23,-.22,6,[[.38,6]]);for(let n=-100;n<125;n+=6.5)Math.abs(n+6)>9&&Xr.push([n+ht(-.6,.6),231,ht(.85,1.15)]);Ct(i,60,0,228.6,120,1.1,.3,U.cap),Ct(i,-62,0,228.6,92,1.1,.3,U.cap)}var gn=Ke,xi=Math.PI,Wr=xi/180,cl=(i,t)=>[Math.sin(t*Wr)*i,-Math.cos(t*Wr)*i],Xn=(i,t,e)=>{let n=t-i.m[0],s=e-i.m[1],r=Math.hypot(n,s)||1;return(i.n[0]*n+i.n[1]*s)/r},Ai=(i,t=.7)=>i.n[1]>t,Yi=(i,t=.7)=>i.n[1]<-t,ls=(i,t=.7)=>i.n[0]>t,Ws=(i,t=.7)=>i.n[0]<-t,af=[],un=(i,t,e)=>af.push([i,t,e]),vi=i=>Ln[i]||(Ln[i]=new Gs);function ld(i,t){let e=(h,u=.85,d={})=>new ee({color:h,roughness:u,...d}),n=(h,u,d=0,x=0,v=0,y=i)=>{let E=new se(h,u);return E.position.set(d,x,v),E.castShadow=E.receiveShadow=!0,y.add(E),E},s=Gr,r=h=>u=>{let d=Xn(u,0,0),x=s(u);return d>.75?h(x):d>-.75?v=>v?"stack":"base":x<-68?"punched":x<-52?"planted":x<-36?"framed":x<66?"sq":x<88?v=>v?"curtain":"base":x<100?"planted":"punched"};pe("B2",{zone:"ring",floors:6,roof:"lawn",style:r(h=>h<-83?"planted":h<-70?"punched":h<-63?"grooves":h<-43?u=>u?"curtain":"doors":"planted"),bush:()=>!0,plinth:.5,tops:[[-37,-16,8,7,3.2,.3]]}),pe("BN",{zone:"ring",floors:6,roof:"white",style:r(h=>h<-24?"planted":"framed"),bush:h=>Xn(h,0,0)>.7,tops:[[-9,-37.5,6,5,3,.2]]}),pe("B3",{zone:"ring",floors:6,roof:"lawn",style:r(h=>h<51?"planted":h<58?"punched":h<79?u=>u?"curtain":"doors":h<86?u=>u?"grooves":"doors":h<100?"planted":h<114?"grooves":"fins"),bush:()=>!0,plinth:.5,tops:[[37,-12,7,9,3.4,-.3],[38,4,5,6,2,.1]]});let o=h=>h.n[0]<-.6,a=h=>o(h)&&h.m[1]>44;pe("B1",{zone:"ring",floors:4,roof:"lawn",style:h=>ls(h)?h.m[1]>38?"curtain":"balcony":a(h)?"planted":o(h)?u=>["base","curtain","ledge","ledge"][u]:Ai(h,.5)?u=>u?"slots":"wide":"grooves",col:h=>a(h)?U.white:o(h)?u=>u?U.block:U.rubble:ls(h)&&h.m[1]>38?U.cream:U.white,bush:h=>ls(h)||Ai(h)||o(h),tops:[[-41,50,7,9,3,0],[-31,24,6,16,2.6,0]]}),pe("B1P",{zone:"ring",floors:1,roof:"white",style:h=>Xn(h,0,0)>.7?"arcade":"curtain",col:h=>Xn(h,0,0)>.7?U.mid:U.white,para:.3}),Qu(i,t);let l=(h,u=.62)=>d=>Xn(d,0,0)>u?h(d):"slots";pe("C1F",{zone:"c1",floors:1,roof:"conc",style:h=>Xn(h,0,0)>.8&&s(h)>-20&&s(h)<0?"arcade":"blank",col:()=>U.dark,para:.5}),pe("C1E",{zone:"c1",floors:4,roof:"lawn",style:h=>Xn(h,0,0)>.62?s(h)>6?"balcony":s(h)<-14?"grooves":"curtain":Xn(h,0,0)<-.62&&Math.abs(s(h)+5)<9?"curtain":"slots",col:h=>Xn(h,0,0)<-.62?U.block:U.white,bush:h=>Xn(h,0,0)>.6,tops:[[14,-86,9,7,3.4,0]]});for(let h=-19;h<=0;h+=3.2){let[u,d]=cl(75.4,h);Ct(vi("c1"),u,0,d,.85,5.6,1,U.white,-h*Wr),un(u,d,.75)}for(let h=-18;h<=0;h+=6){let[u,d]=cl(78.4,h);Ct(vi("c1"),u,.1,d,5,5.4,.1,U.lime,-h*Wr)}{let h=vi("c1"),[u,d]=cl(78.5,9),x=-9*Wr;for(let v of[-1.6,1.6])Ct(h,u+Math.cos(x)*v,6.5,d-Math.sin(x)*v,.55,11,.9,U.grey,x);for(let v of[10,13.8,17])Ct(h,u,v,d,3.8,.5,1.6,U.grey,x);for(let v=8;v<16;v+=1)Vn.push({p:[u+ht(-1.1,1.1),v+1,d+.3],n:[0,1],s:ht(.7,1.1)})}{let h=cl(75.85,6.5);gi(i,"SCHOOL OF BUSINESS",h[0],4.2,h[1],-6.5*Wr,.75,"#efe6d2","C1")}pe("C1A",{zone:"c1",floors:5,roof:"lawn",style:h=>Yi(h,.4)?"bays":Ai(h,.3)?"framed":"sq"}),pe("C1B",{zone:"c1",floors:4,roof:"white",style:h=>Ws(h,.6)?"slots":"grooves"}),pe("C1C",{zone:"c1",floors:5,roof:"lawn",style:h=>Ai(h)?"framed":Yi(h)?"bays":"fins",bush:h=>Ai(h)}),pe("C1D",{zone:"c1",floors:4,roof:"white",style:h=>ls(h,.4)?"slots":"grooves"}),pe("C2A",{zone:"c2",floors:6,roof:"lawn",style:h=>ls(h,.2)&&Ai(h,.2)?"balcony":"fins",bush:()=>!0}),pe("C2B",{zone:"c2",floors:4,roof:"white",style:()=>"grooves"});{let h=d=>Xn(d,0,0)>.8,u=d=>h(d)&&s(d)>-46;pe("C2C",{zone:"c2",floors:4,roof:"lawn",style:d=>h(d)?u(d)?"slats":x=>{let v=s(d);return x===0?v>-66&&v<-52?"doorsH":"blank":x===1?"curtain":x===2?"blank":v<-62?"wide":"curtain"}:Ai(d,.3)?"stack":"slots",col:d=>u(d)?U.block:U.white,bush:()=>!0})}pe("C2D",{zone:"c2",floors:3,roof:"white",style:h=>u=>u?Ai(h,.5)?"slots":"grooves":"base",col:()=>h=>h?U.white:U.rubble}),Yu(i,t),id(i);for(let h of["C3A","C3B"])pe(h,{zone:"c3",floors:5,roof:"white",style:()=>"sq"});pe("C3C",{zone:"c3",floors:5,roof:"conc",style:h=>Xn(h,0,0)>.6?u=>u?"sq":"wide":"slots",plinth:.5,tops:[[gn(960,445,18)[0]+3.6,gn(960,445,18)[1]-4.8,6,6,3,.4]]});{let h=Ln.c3&&[...me.C3C.p].map((v,y,E)=>mi(v,E[(y+1)%E.length],Ln.c3)).filter(v=>v.len>8).sort((v,y)=>Math.hypot(...v.m)-Math.hypot(...y.m))[0],u=Xn(h,0,0)>0?1:-1,d=h.n[0]*u,x=h.n[1]*u;gi(i,"FACULTY OF ENGINEERING  C3",h.m[0]+d*.2,5.35,h.m[1]+x*.2,Math.atan2(d,x),.75,"#4a4744"),sd(h,u)}pe("A1",{zone:"a",floors:2,roof:"conc",style:h=>Ai(h)?"curtain":Yi(h)&&h.len>20?"panels":"grooves",para:.6}),pe("AH",{zone:"a",floors:2,roof:"green",style:()=>"grooves"}),pe("AN",{zone:"a",floors:2,roof:"conc",style:h=>Yi(h)?"arcade":"small",bush:h=>ls(h)||Yi(h)});{let h=me.PORCH,u=vi("a"),d=h.p.map(T=>T[0]),x=h.p.map(T=>T[1]),v=Math.min(...d),y=Math.max(...d),E=Math.min(...x),S=Math.max(...x)+1.5;Ct(u,(v+y)/2,4.6,(E+S)/2,y-v,.9,S-E,U.white);for(let T of[v+.5,y-.5])for(let C of[S-.6,(E+S)/2])Ct(u,T,0,C,.7,4.6,.9,U.grey),un(T,C,.6);gi(i,"NSBM GREEN UNIVERSITY",(v+y)/2,5.07,S+.02,0,.62,"#2c5a34")}{let h={};for(let u of["D1A","D1B"])h[u]=pe(u,{zone:"d1",floors:9,roof:"conc",style:d=>d.len>20?u==="D1A"==d.n[0]>0?"tints":"hostel":"small"});td(i,h)}ed(pe("D1C",{zone:"d1",floors:1,roof:"conc",style:h=>Ai(h,.3)?"arcade":"grooves",para:.8})),Eo("SAIL",{zone:"d1",col:U.roofw,y:(h,u)=>5.2+3.2*Math.max(0,Math.min(1,(u+150)/40)),post:9}),pe("D1R",{zone:"d1",floors:1,roof:"conc",style:h=>Yi(h,.4)?"arcade":"blank",para:.7}),rd(),$u(i,pe("E1W",{zone:"e",floors:3,roof:"lawn",style:h=>Ws(h,.7)&&Math.abs(h.m[1]-66)<7?u=>u?"curtain":"lobby":Ws(h,.5)?"curtain":"grooves",bush:h=>Ws(h,.5)||Yi(h)})),pe("E1G",{zone:"e",floors:3,roof:"white",style:()=>"grooves",col:h=>Yi(h)?U.slate:U.white}),od(),pe("E1T",{zone:"e",floors:3,roof:"conc",style:h=>Ws(h)?"curtain":"grooves",col:()=>U.slate});{let h=me.E1S,u=vi("e"),d=h.p.map(T=>T[0]),x=Math.min(...d),v=Math.max(...d),y=h.p.map(T=>T[1]),E=Math.min(...y),S=Math.max(...y);bn(u,[[x,E],[v,E],[v,S+1.5],[x,S+1.5]],(T,C)=>11.6+(C-E)*.12,U.roofw,"metal"),bn(u,[[x,E],[v,E],[v,S+1.5],[x,S+1.5]],(T,C)=>11.3+(C-E)*.12,U.white,"wall",-1);for(let T=0;T<8;T++)Ct(u,(x+v)/2,3.2+T*.45,S-1.2-T*1.15,v-x-1,.45,1.15,T%2?U.conc:U.grey);Ct(u,(x+v)/2,2.6,S-.4,v-x,1.6,.3,U.white),Ct(u,(x+v)/2,0,E+.3,v-x,11,.4,U.white);for(let T=x+.6;T<v;T+=7.4)Ct(u,T,0,S-.7,.6,11.6,.6,U.white),un(T,S-.7,.5);Ct(u,(x+v)/2,.1,S-3.2,v-x,2.6,.2,U.black)}for(let[h,u]of[["D2N","S"],["D2W","E"],["D2E","W"],["D2F","S"]])pe(h,{zone:"d2",floors:7,roof:h==="D2F"?"lawn":"conc",style:d=>d.len>7&&(Yi(d)||(u==="S"?Ai(d):u==="E"?ls(d):Ws(d)||ls(d)))?"flats":"small",col:d=>h==="D2E"&&Ws(d)?U.slate:U.white});ju(i),Eo("SH1",{zone:"gate",post:6}),Eo("SH2",{zone:"gate"}),Eo("SH3",{zone:"gate"}),pe("SM1",{zone:"c2",floors:1,roof:"conc",style:()=>"small",bush:()=>!0,para:.4});for(let h of["SM2","SM3"])pe(h,{zone:"gate",floors:1,roof:"lawn",style:()=>"small",bush:()=>!0,para:.4});{let h=vi("gate"),u=(d,x,v)=>{let y=gn(d,v),E=gn(x,v),S=E[0]-y[0],T=Math.round(S/4.2);Ct(h,(y[0]+E[0])/2,.1,y[1],S,1.15,.22,U.white);for(let C=0;C<=T;C++)Ct(h,y[0]+S*C/T,.1,y[1],.45,1.6,.45,U.white);for(let C=0;C<S;C+=.9)un(y[0]+C,y[1],.42)};u(285,478,1803),u(830,1720,1818)}let c=e(12168860,.8),f=e(3421242,.45),m=we(e(5983298,.95),"rock",{frag:[["color_fragment","float n = zF( vWPos * 1.3 ), m = zF( vWPos * 7.0 ); diffuseColor.rgb = mix( vec3( 0.10, 0.075, 0.06 ), vec3( 0.36, 0.29, 0.23 ), n * 0.55 + m * 0.45 ) * ( 0.7 + 0.5 * m );"]]}),p=n(new Lr([[12.55,0],[12.55,.5],[12.7,.56],[13.25,.56],[13.35,.48],[13.35,.1]].map(h=>new At(...h)),96),c);p.position.y=.5,p.material=we(e(12168860,.8,{side:Ae}),"rim",{frag:[["color_fragment","diffuseColor.rgb *= 0.7 + 0.45 * zF( vWPos * 6.0 );"]]});let A=n(new Xi(12.6,64),we(new ee({color:866858,roughness:.04,envMapIntensity:1.25}),"water",{frag:[["normal_fragment_maps","vec2 p = vWPos.xz; float t = uTime; vec2 r = ( texture2D( tN, p * 0.11 + t * 0.018 ).rg + texture2D( tN, p * 0.23 - t * 0.026 ).gr - 1.0 ) * 0.11; float l = length( p ); r += p / max( l, 0.1 ) * sin( l * 5.0 - t * 5.0 ) * 0.09 * exp( - l * 0.34 ); normal = normalize( ( viewMatrix * vec4( r.x, 1.0, r.y, 0.0 ) ).xyz );"]]}));A.rotation.x=-xi/2,A.position.y=.88,A.castShadow=!1,n(new on(3.4,3.4,.1,48),e(6193004,.5),0,.81,0);for(let h=0;h<64;h+=1){let u=h/64*2*xi;h%1===0&&un(Math.cos(u)*12.95,Math.sin(u)*12.95,.72)}{let u=new ve,d=new Float32Array(900*3),x=new Float32Array(900*3);for(let S=0;S<900;S++){let T=te()*2*xi,C=ht(.15,.9)*(S%3?1:.3);x.set([Math.cos(T)*C,ht(6.2,8.2)*(S%3?.82:1),Math.sin(T)*C],S*3),d.set([te()*2,ht(.6,1.5),0],S*3)}u.setAttribute("position",new He(x,3)),u.setAttribute("aS",new He(d,3));let v={value:0},y=new Rn({transparent:!0,depthWrite:!1,uniforms:{uT:v},vertexShader:"attribute vec3 aS; uniform float uT; varying float vA; void main() { float t = mod( uT + aS.x * 5.0, 1.65 ); vec3 p = vec3( position.x * t, 0.4 + position.y * t - 4.9 * t * t, position.z * t ); vA = p.y < 0.38 ? 0.0 : 1.0 - t * 0.42; vec4 v = modelViewMatrix * vec4( p, 1.0 ); gl_Position = projectionMatrix * v; gl_PointSize = clamp( aS.y * ( 1.0 + t * 1.8 ) * 62.0 / - v.z, 1.0, 40.0 ); }",fragmentShader:"varying float vA; void main() { float d = length( gl_PointCoord - 0.5 ); gl_FragColor = vec4( vec3( 0.93, 0.96, 0.97 ), smoothstep( 0.5, 0.05, d ) * 0.30 * vA ); }"}),E=new Fa(u,y);E.frustumCulled=!1,E.position.y=.5,i.add(E),t.fountain=v}qu(i,t),Ku(i,A.material),nd(t),ad();{let h=new ci(1,40,26),u=h.attributes.position,d=new F;for(let v=0;v<u.count;v++){d.fromBufferAttribute(u,v);let y=1+.16*Math.sin(d.x*4+1)*Math.cos(d.z*5)+.08*Math.sin(d.x*11+d.y*7)*Math.cos(d.z*13);u.setXYZ(v,d.x*y,d.y*y,d.z*y)}h.computeVertexNormals();let x=(v,y,E,S,T,C=0)=>{let[w,_]=gn(v,y),I=n(h,m,w,.1,_);I.scale.set(E,S,T),I.rotation.y=C;let N=Math.max(1,Math.round(E/T));for(let tt=0;tt<N;tt++){let B=(tt-(N-1)/2)*2*T*.85;un(w+Math.cos(C)*B,_-Math.sin(C)*B,T*.92)}};x(735,1207,12.5,2.4,5),x(1042,812,3,2.6,4.4,.3),x(752,1024,6,.8,1.6),x(706,908,1.4,1,1.1),x(815,885,.9,.7,.8,1),x(965,1222,1.5,1,1.2,.5),x(840,1070,1.1,.8,.9,2),x(665,860,.9,.7,.7)}{let[h,u]=gn(646,1552),d=vi("a");for(let v=0;v<3;v++)Ct(d,h,.1,u+.5,11-v*2,.3*(v+1),6-v*1.4,v%2?[.12,.125,.14]:[.17,.175,.19]);Ct(d,h,.1,u+5.2,5,.2,4.6,[.15,.155,.17]);let x=Dn(1024,512,v=>{v.fillStyle="#b9bcc0",v.fillRect(0,0,1024,512),v.fillStyle="#747a80";let y=(E,S,T,C)=>{for(let w=0;w<C;w++)v.beginPath(),v.arc(E+ht(-T,T),S+ht(-T,T)*.8,ht(10,T*.55),0,7),v.fill()};y(220,160,70,22),y(300,330,52,18),y(540,150,48,18),y(560,290,60,20),y(720,160,100,34),y(850,350,40,12),y(700,250,28,8),v.strokeStyle="rgba(40,45,50,.35)",v.lineWidth=2;for(let E=0;E<12;E++)v.strokeRect(E*85.3,0,.1,512),v.strokeRect(0,E*42.6,1024,.1)});Zu(i,h,u,n(new ci(1.75,56,40),e(16777215,.32,{map:x,metalness:.55}))),n(new on(.8,1.1,.5,32),f,h,1.05,u),un(h,u,3.4),un(h-3.4,u+.4,2.4),un(h+3.4,u+.4,2.4);for(let v of[-1,1])Ct(d,h+v*9.2,.1,u+1.3,5.5,.35,4,[.2,.205,.22]),un(h+v*9.2,u+1.3,2.4)}{let h=Hs,u=vi("e"),d=[.62,.6,.56],x=(C,w)=>{let _=mi(C,w,u);u.wall.quad(_.P(0,.175,-.05),_.P(_.len,.175,-.05),_.P(_.len,.175,.05),_.P(0,.175,.05),[0,1,0],null,d)};h.forEach((C,w)=>x(C,h[(w+1)%4]));let v=(C,w,_=.5)=>[C[0]+(w[0]-C[0])*_,C[1]+(w[1]-C[1])*_];x(v(h[0],h[3]),v(h[1],h[2]));let y=v(h[0],h[2]);for(let C=0;C<32;C++){let w=C/32*2*xi,_=(C+1)/32*2*xi;x([y[0]+Math.cos(w)*9,y[1]+Math.sin(w)*9],[y[0]+Math.cos(_)*9,y[1]+Math.sin(_)*9])}for(let[C,w]of[[v(h[0],h[1]),1],[v(h[3],h[2]),-1]]){for(let _ of[-3.66,3.66])Ct(u,C[0]+_,.1,C[1],.12,2.5,.12,U.white),un(C[0]+_,C[1],.2);Ct(u,C[0],2.5,C[1],7.44,.12,.12,U.white);for(let[_,I]of[[8,5.5*1]])x([C[0]-10,C[1]],[C[0]-10,C[1]+w*12]),x([C[0]+10,C[1]],[C[0]+10,C[1]+w*12]),x([C[0]-10,C[1]+w*12],[C[0]+10,C[1]+w*12])}for(let[C,w]of[[1540,1215],[1590,1390],[1640,1590],[1168,1215],[1200,1480]]){let[_,I]=gn(C,w);Ct(u,_,0,I,.22,15,.22,U.grey),Ct(u,_,15,I,2.2,1,.3,U.white),un(_,I,.3)}let E=gn(1140,1200),S=gn(1192,1520),T=mi(E,S,u);for(let C=0;C<3;C++)zt(T,0,T.len,.1,.55+C*.4,-.4-(C+1)*.9+(T.n[0]>0,0),-.4-C*.9,C%2?U.conc:[.6,.58,.54]);for(let C=0;C<26;C++){let w=[gn(1530,1185),gn(1712,1775)],_=w[0][0]+(w[1][0]-w[0][0])*C/25,I=w[0][1]+(w[1][1]-w[0][1])*C/25;Ct(u,_,0,I,.1,3,.1,U.grey),un(_,I,.3)}}{let h=gn(1224,926),u=gn(1357,941),d=vi("e");bn(d,[[h[0],h[1]],[u[0],h[1]],[u[0],u[1]],[h[0],u[1]]],.2,[.02,.33,.48],"metal");for(let x=0;x<5;x++)un(h[0]+(u[0]-h[0])*(x+.5)/5,(h[1]+u[1])/2,2.6)}for(let[h,u]of[[1158,1155],[1385,1172],[1412,1172],[1435,1180],[1138,1190],[535,1810],[752,1810]]){let[d,x]=gn(h,u),v=vi("e");bn(v,[[d-1.6,x-1.6],[d+1.6,x-1.6],[d,x]],(y,E)=>2.2+.8*(1-Math.max(Math.abs(y-d),Math.abs(E-x))/1.6),U.blue,"metal"),bn(v,[[d+1.6,x-1.6],[d+1.6,x+1.6],[d,x]],(y,E)=>2.2+.8*(1-Math.max(Math.abs(y-d),Math.abs(E-x))/1.6),U.blue,"metal"),bn(v,[[d+1.6,x+1.6],[d-1.6,x+1.6],[d,x]],(y,E)=>2.2+.8*(1-Math.max(Math.abs(y-d),Math.abs(E-x))/1.6),U.blue,"metal"),bn(v,[[d-1.6,x+1.6],[d-1.6,x-1.6],[d,x]],(y,E)=>2.2+.8*(1-Math.max(Math.abs(y-d),Math.abs(E-x))/1.6),U.blue,"metal");for(let y of[-1.5,1.5])for(let E of[-1.5,1.5])Ct(v,d+y,0,x+E,.06,2.25,.06,U.grey),un(d+y,x+E,.12)}{let h=En[0].p,u=15;for(let d=1;d<h.length;d++){let x=h[d-1],v=h[d],y=Math.hypot(v[0]-x[0],v[1]-x[1]);if(u+=y,u>27){u=0;let E=-(v[1]-x[1])/y,S=(v[0]-x[0])/y,T=E*x[0]+S*x[1]>0?1:-1,C=v[0]+E*T*7.6,w=v[1]+S*T*7.6;if(t.bld(C,w)<1||t.road(C,w)<.6)continue;let _=vi("a"),I=Math.atan2(-E*T,-S*T);Ct(_,C,0,w,.11,4.9,.11,U.black,I),Ct(_,C,.1,w,.4,.3,.4,U.cap,I),Ct(_,C-E*T*.55,4.35,w-S*T*.55,.07,.07,1.1,U.black,I),Ct(_,C-E*T*1.05,4.18,w-S*T*1.05,.3,.12,.6,U.black,I),un(C,w,.25)}}}return{...ku(i),water:A,planters:Co,hedges:Xs,streetTrees:Xr,parked:fv(i,t)}}function fv(i,t){let e=(_,I)=>t.road(_,I)<0?.005:.155,n=_=>{let I=new Rs;return _.forEach(([N,tt],B)=>B?I.lineTo(N,tt):I.moveTo(N,tt)),I},s=(_,I,N)=>{let tt=new Ir(_,{depth:I-N*2,bevelEnabled:!0,bevelThickness:N,bevelSize:N*.6,bevelSegments:3,curveSegments:4});return tt.translate(0,0,-(I-N*2)/2),tt.rotateY(-xi/2),tt},r=(_,I)=>{_=_.index?_.toNonIndexed():_;let N=_.attributes.position.count,tt=new Float32Array(N*3);for(let B=0;B<N;B++)tt.set(I,B*3);return _.setAttribute("color",new He(tt,3)),_.deleteAttribute("uv"),_},o=_=>{let I=new ve;for(let N of["position","normal","color"]){let tt=_.reduce((H,V)=>H+V.attributes[N].array.length,0),B=new Float32Array(tt),L=0;for(let H of _)B.set(H.attributes[N].array,L),L+=H.attributes[N].array.length;I.setAttribute(N,new He(B,3))}return I},a=n([[-2.1,.32],[-2.16,.62],[-2.05,.86],[-1.2,.97],[1.45,1],[2.02,.93],[2.1,.7],[2.06,.32]]),l=n([[-1.28,.95],[-.42,1.4],[.95,1.42],[1.75,.98]]),c=n([[-.46,1.39],[-.3,1.46],[.85,1.47],[1.02,1.41]]),f=(_,I)=>{let N=new on(.32,.32,.22,20);return N.rotateZ(xi/2),N.translate(_,.32,I),r(N,[.015,.015,.016])},m=(_,I)=>{let N=new on(.2,.2,.235,12);return N.rotateZ(xi/2),N.translate(_,.32,I),r(N,[.42,.42,.44])},p=(_,I,N,tt,B,L,H)=>{let V=new kn(_,I,N);return V.translate(tt,B,L),r(V,H)},A=o([r(s(a,1.74,.13),[1,1,1]),r(s(c,1.34,.08),[1,1,1])]),g=[r(s(l,1.5,.12),[.012,.016,.018])];for(let _ of[-1.32,1.28])for(let I of[-.78,.78])g.push(f(I,_),m(I,_));for(let _ of[-.6,.6])g.push(p(.34,.13,.06,_,.72,-2.17,[.5,.5,.5]),p(.34,.13,.06,_,.78,2.09,[.35,.01,.01]));g.push(p(1.5,.16,.06,0,.42,2.09,[.02,.02,.02]),p(1.5,.16,.06,0,.42,-2.09,[.02,.02,.02]),p(.5,.11,.03,0,.6,2.14,[.6,.5,.05]));let h=[],u=(_,I,N,tt,B=.15)=>{let L=gn(..._),H=gn(...I);for(let V=0;V<N;V++)if(te()>B){let X=(V+.5)/N;h.push([L[0]+(H[0]-L[0])*X,L[1]+(H[1]-L[1])*X,tt+(te()<.5?xi:0)+ht(-.04,.04)])}};u([1020,1585],[1110,1490],8,-.75),u([1080,1655],[1160,1555],7,-.75,.3),u([905,1770],[1005,1690],7,-.6),u([1015,1690],[1070,1790],6,.95,.25),u([855,1670],[935,1620],5,-.45,.4),u([-20,1668],[130,1668],10,0),u([-20,1752],[130,1752],10,0,.1),u([-20,1795],[130,1795],10,0,.1),u([835,1870],[1180,1874],14,0,.35),u([1205,1876],[1420,1880],6,.5,.4),u([396,1165],[396,1095],4,1.57,.3);let d=new ae,x=new nn,v=new F(0,1,0),y=new Gn(A,new Ya({vertexColors:!0,roughness:.32,metalness:.1,clearcoat:1,clearcoatRoughness:.06}),h.length),E=new Gn(o(g),new ee({vertexColors:!0,roughness:.12}),h.length),S=[14277339,14277339,1119256,8225414,7212306,1582655,12106944,2829616,9864826,13212180];h.forEach(([_,I,N],tt)=>{d.compose(new F(_,e(_,I),I),x.setFromAxisAngle(v,N),new F(1,1,1)),y.setMatrixAt(tt,d),E.setMatrixAt(tt,d),y.setColorAt(tt,new jt(S[Math.floor(te()*S.length)]));for(let B of[-1.25,0,1.25])un(_+Math.sin(N)*B,I+Math.cos(N)*B,1.05)});for(let _ of[y,E])_.castShadow=_.receiveShadow=!0,_.frustumCulled=!1,i.add(_);let T=n([[-5.4,.45],[-5.5,1.2],[-5.35,2.7],[-5.1,3.05],[5.1,3.05],[5.4,2.8],[5.45,.45]]),C=o([r(s(T,2.45,.14),[.78,.79,.78]),p(2.5,1,9.4,0,2.15,-.1,[.015,.02,.022]),p(2.1,1.35,.1,0,2.05,5.49,[.015,.02,.022]),p(2.5,.22,10.4,0,1.15,0,[.06,.33,.16]),...[-3.4,3.2].flatMap(_=>[-1.08,1.08].map(I=>{let N=new on(.5,.5,.3,22);return N.rotateZ(xi/2),N.translate(I,.5,_),r(N,[.015,.015,.016])}))]),w=new ee({vertexColors:!0,roughness:.25});for(let[_,I,N]of[[205,828,1.15],[277,885,.42],[296,878,.42],[312,865,.42]]){let[tt,B]=gn(_,I),L=new se(C,w);L.position.set(tt,e(tt,B),B),L.rotation.y=N,L.castShadow=L.receiveShadow=!0,i.add(L);for(let H of[-4,-2,0,2,4])un(tt+Math.sin(N)*H,B+Math.cos(N)*H,1.45)}return h.length}var Ro=Ke,hl=Math.PI,De=F,Js=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}v(t,e,n,s,r){return this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.u.push(n,s),this.c.push(r,r,r),this.p.length/3-1}geo(){let t=new ve;for(let[e,n,s]of[["position",this.p,3],["normal",this.n,3],["uv",this.u,2],["color",this.c,3]])t.setAttribute(e,new $t(n,s));return t.setIndex(this.i),t}};function fd(i,t,e,n,s,r=1,o){let a=o||new De(ht(-1,1),ht(-1,1),ht(-1,1)).normalize(),l=new De(ht(-1,1),ht(-1,1),ht(-1,1)).cross(a).normalize(),c=a.clone().cross(l);l.multiplyScalar(e/2),c.multiplyScalar(e*r/2);let f=[[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,1,0,1]].map(([m,p,A,g])=>i.v(t.clone().addScaledVector(l,m).addScaledVector(c,p),n,A,g,s));i.i.push(f[0],f[1],f[2],f[0],f[2],f[3])}function fl(i,t,e,n,s,r){let o=e.clone().sub(t),a=o.length();o.normalize();let l=new De(Math.abs(o.y)<.9?0:1,Math.abs(o.y)<.9?1:0,0).cross(o).normalize(),c=o.clone().cross(l),f=i.p.length/3;for(let m=0;m<2;m++)for(let p=0;p<=r;p++){let A=p/r*2*hl,g=l.clone().multiplyScalar(Math.cos(A)).addScaledVector(c,Math.sin(A));i.v((m?e:t).clone().addScaledVector(g,m?s:n),g,p/r,m*a,1)}for(let m=0;m<r;m++){let p=f+m,A=p+r+1;i.i.push(p,p+1,A,A,p+1,A+1)}}function Qr({h:i,r:t,base:e,cards:n,size:s,seg:r=7,flatY:o=.7,trunk:a=.2}){let l=new Js,c=new Js,f=new De(ht(-.3,.3),e,ht(-.3,.3)),m=new De(0,e+(i-e)*.48,0),p=[];fl(l,new De(0,-.2,0),f,a,a*.72,r);let A=(g,h,u,d,x)=>{let v=g.clone().addScaledVector(h,u);if(fl(l,g,v,d,d*.62,Math.max(4,r-2)),x>1&&p.push(g.clone().lerp(v,.75)),p.push(v),x<(r>5?3:1))for(let y=0;y<3;y++)A(v,h.clone().add(new De(ht(-.8,.8),ht(-.15,.6),ht(-.8,.8))).normalize(),u*ht(.6,.82),d*.6,x+1)};for(let g=0;g<5;g++){let h=g/5*2*hl+ht(-.3,.3);A(f,new De(Math.cos(h)*.75,ht(.55,1.1),Math.sin(h)*.75).normalize(),(i-e)*.3,a*.5,0)}for(let g=0;g<n;g++){let h;if(g%2&&p.length)h=p[Math.floor(te()*p.length)].clone().add(new De(ht(-.6,.6),ht(-.4,.5),ht(-.6,.6)).multiplyScalar(t*.3));else{let v=new De(ht(-1,1),ht(-.75,1),ht(-1,1)).normalize().multiplyScalar(Math.pow(te(),.3));h=m.clone().add(new De(v.x*t,v.y*(i-e)*.5,v.z*t)),h.y+=Math.sin(h.x*2.1+h.z*1.7)*t*.1}let u=h.clone().sub(m);u.y/=o*1.15;let d=_e(u.length()/t,0,1.15),x=u.clone().normalize().add(new De(0,.35,0)).normalize();fd(c,h,s*ht(.75,1.25),x,.42+.58*d*d*(.75+.25*_e(x.y+.5,0,1)))}return[l.geo(),c.geo()]}function cd(i,t,e){let n=new Js,s=new Js,r=c=>new De(1.1*c*c,c*9.4,.3*Math.sin(c*3)),o=7;for(let c=0;c<o;c++)fl(n,r(c/o),r((c+1)/o),.19-.07*c/o+(c?0:.09),.19-.07*(c+1)/o,t);let a=r(1);for(let c=0;c<i;c++){let f=c*2.4+ht(-.2,.2),m=1.15-1.5*(c/i),p=ht(3.3,4),A=new De(Math.cos(f),0,Math.sin(f)),g=new De(-A.z,0,A.x),h=a.clone(),u=m,d=[h.clone()];for(let x=0;x<e;x++)h=h.clone().add(A.clone().multiplyScalar(Math.cos(u)*p/e)).add(new De(0,Math.sin(u)*p/e,0)),u-=(1.9+.3*m)/e,d.push(h);for(let x of[-1,1])for(let v=0;v<e;v++){let y=[d[v],d[v+1]].map(C=>C.clone()),E=new De(0,-.42,0),S=.85,T=[[0,0],[0,1],[1,1],[1,0]].map(([C,w])=>{let _=y[C].clone();return w&&_.addScaledVector(g,x*S).add(E),l(s,_,w,(v+C)/e)});s.i.push(T[0],T[1],T[2],T[0],T[2],T[3])}}function l(c,f,m,p){return c.v(f,new De(f.x-a.x,2.2,f.z-a.z).normalize(),m*.97+.01,p*.97+.01,.65+.35*p)}for(let c=0;c<6;c++){let f=c/6*2*hl;fl(n,a.clone().add(new De(Math.cos(f)*.22,-.42,Math.sin(f)*.22)),a.clone().add(new De(Math.cos(f)*.24,-.12,Math.sin(f)*.24)),.1,.12,6)}return[n.geo(),s.geo()]}function Do(i,t,e=.5){let n=new Js;for(let s=0;s<i;s++){let r=1-2*(s+.5)/i,o=s*2.39996,a=Math.sqrt(1-r*r),l=new De(Math.cos(o)*a,r,Math.sin(o)*a);r<-.75||fd(n,l.clone().multiplyScalar(e*ht(.72,1)),t,l.clone().add(new De(0,.3,0)).normalize(),.5+.5*_e(r+.6,0,1),1,l.clone().add(new De(ht(-.7,.7),ht(-.7,.7),ht(-.7,.7))).normalize())}return n.geo()}var hv=i=>({vertPars:"uniform float uTime;",vert:[["begin_vertex",`#ifdef USE_INSTANCING
  vec3 ip = instanceMatrix[ 3 ].xyz; float sw = ${i} * ( 0.3 + max( position.y, 0.0 ) * 0.1 ); transformed.x += sin( uTime * 1.3 + ip.x * 0.7 + position.y * 0.9 + position.z ) * sw * 0.055; transformed.z += cos( uTime * 1.1 + ip.z * 0.7 + position.x * 1.3 ) * sw * 0.045; transformed.y += sin( uTime * 2.3 + position.x * 3.0 + ip.x ) * sw * 0.015;
#endif`]]}),Qs=(i,t,e=1,n={})=>we(new ee({map:i,alphaTest:.42,side:Ae,vertexColors:!0,roughness:.5,envMapIntensity:.8,alphaToCoverage:!0,...n}),"leaf"+t,{...hv(e.toFixed(2)),fragPars:"float gCov;",frag:[["alphatest_fragment",`gCov = clamp( ( diffuseColor.a - 0.42 ) / max( fwidth( diffuseColor.a ), 1e-4 ) + 0.75, 0.0, 1.0 ); diffuseColor.a = gCov; float lt_ = zN( vWPos * 7.0 ); diffuseColor.rgb *= 0.84 + 0.32 * lt_;
@
`],["opaque_fragment",`@
gl_FragColor.a = gCov;`],["normal_fragment_begin",`@
normal = normalize( vNormal + ( vec3( zN( vWPos * 11.0 ), zN( vWPos * 11.0 + 31.0 ), zN( vWPos * 11.0 + 67.0 ) ) - 0.5 ) * 0.9 * ( 1.0 - smoothstep( 15.0, 60.0, length( vViewPosition ) ) ) );`],["emissivemap_fragment","vec3 vw = normalize( vWPos - cameraPosition ); float back = pow( max( dot( vw, uSunDir ), 0.0 ), 3.0 ); totalEmissiveRadiance += diffuseColor.rgb * vec3( 0.9, 1.0, 0.35 ) * ( 0.10 + 0.55 * back ) * skyVis( vWPos, vec3( 0.0, 1.0, 0.0 ) );"]]}),yi=class i{constructor(t,e,n,s,r=900){this.scene=t,this.parts=e,this.farParts=n,this.nd=s,this.md=r,this.items=[]}add(t,e,n,s=1,r=te()*6.3,o,a=1,l){let c=new ae().compose(new De(t,e,n),new nn().setFromEuler(new ai(l||0,r,0,"YXZ")),new De(s,s*a,s));this.items.push({x:t,y:e,z:n,s,m:c.elements,c:o||[1,1,1]})}build(t,e){this.r=t,this.h=e;let n=(s,r)=>{let o=null;return s.map(([a,l])=>{let c=new Gn(a,l,Math.max(1,this.items.length));return c.setColorAt(0,new jt(1,1,1)),o?(c.instanceMatrix=o.instanceMatrix,c.instanceColor=o.instanceColor):(o=c,c.instanceMatrix.setUsage(Qc),c.instanceColor.setUsage(Qc)),c.frustumCulled=!1,c.receiveShadow=!0,c.castShadow=r,this.scene.add(c),c})};this.near=n(this.parts,!0),this.far=this.farParts?n(this.farParts,!1):null,this.fill(null)}around(t,e){let n=0,s=this.near.slice(0,1);for(let r of this.items)if(!(Math.abs(r.x-t.x)>e||Math.abs(r.z-t.z)>e)){for(let o of s)o.instanceMatrix.array.set(r.m,n*16),o.instanceColor.array.set(r.c,n*3);n++}this.send(this.near,n);for(let r of this.far||[])r.visible=!1}send(t,e){if(e)for(let[n,s]of[[t[0].instanceMatrix,16],[t[0].instanceColor,3]])n.clearUpdateRanges(),n.addUpdateRange(0,e*s),n.needsUpdate=!0;for(let n of t)n.count=e,n.visible=e>0}fill(t,e){let n=0,s=0,r=this.near.slice(0,1),o=this.far&&this.far.slice(0,1),a=i.sp;for(let l of this.items){let c=!1;if(t){let f=Math.hypot(l.x-t.x,l.z-t.z);if(f>this.md||(a.center.set(l.x,l.y+this.h*l.s,l.z),a.radius=this.r*l.s+1.5,!e.intersectsSphere(a)))continue;c=o&&f>this.nd}if(c){for(let f of o)f.instanceMatrix.array.set(l.m,s*16),f.instanceColor.array.set(l.c,s*3);s++}else{for(let f of r)f.instanceMatrix.array.set(l.m,n*16),f.instanceColor.array.set(l.c,n*3);n++}}this.send(this.near,n),this.far&&this.send(this.far,s)}};yi.sp=new _n;function hd(i,t,e,n,s){let r=we(new ee({roughness:.95}),"bark",{uniforms:{tB:{value:Me("bark",1)}},fragPars:"uniform sampler2D tB; float gH;",frag:[["color_fragment","float n = zT( vec3( vWPos.x * 9.0, vWPos.y * 2.2, vWPos.z * 9.0 ) ), m = zT( vWPos * 1.4 ); diffuseColor.rgb = mix( vec3( 0.09, 0.07, 0.052 ), vec3( 0.33, 0.28, 0.22 ), n * 0.45 + m * 0.55 ); vec3 nW = abs( inverseTransformDirection( normalize( vNormal ), viewMatrix ) ); vec3 b1 = mix( texture2D( tB, vWPos.xy / 0.8 ).rgb, texture2D( tB, vWPos.zy / 0.8 + 0.3 ).rgb, smoothstep( 0.35, 0.65, nW.x / ( nW.x + nW.z + 1e-4 ) ) ); float bl = dot( b1, vec3( 0.3, 0.6, 0.1 ) ) / 0.2; gH = bl; diffuseColor.rgb *= pow( bl, 1.4 ) * 1.05;"],["normal_fragment_maps","{ vec3 px = dFdx( - vViewPosition ), py = dFdy( - vViewPosition ), r1 = cross( py, normal ), r2 = cross( normal, px ); float dt = dot( px, r1 ); vec3 gr = sign( dt ) * ( dFdx( gH ) * r1 + dFdy( gH ) * r2 ) * 0.012; vec3 q = abs( dt ) * normal - gr; if ( dot( q, q ) > 1e-18 ) normal = normalize( q ); }"]]}),o=Or(96,46,25),a=Or(88,50,27,130,56,15),l=Or(98,48,24,210,44,13),c=Or(58,72,40,170,60,12),f=Hu(),m=Iu(),p=Or(70,62,38,330,26,5),A=Qs(o,"b"),g=Qs(a,"s"),h=Qs(l,"h",.5),u=Qs(c,"c",.5),d=Qs(f,"p",1.1,{alphaTest:.35}),x=Qs(m,"v",.35),v=Qs(p,"f",1.2),y=Qr({h:8.2,r:3.7,base:2.1,cards:520,size:1.5,trunk:.24}),E=Qr({h:8.2,r:3.7,base:2.1,cards:95,size:3.1,seg:4,trunk:.24}),S=Qr({h:5,r:2.1,base:1.4,cards:330,size:.95,trunk:.12}),T=Qr({h:5,r:2.1,base:1.4,cards:60,size:1.95,seg:4,trunk:.12}),C=Qr({h:7.2,r:5.2,base:2.3,cards:520,size:1.7,trunk:.27,flatY:.42}),w=Qr({h:7.2,r:5.2,base:2.3,cards:95,size:3.4,seg:4,trunk:.27,flatY:.42}),_=cd(26,9,7),I=cd(15,4,3),N={big:new yi(i,[[y[0],r],[y[1],A]],[[E[0],r],[E[1],A]],55),small:new yi(i,[[S[0],r],[S[1],g]],[[T[0],r],[T[1],g]],42),palm:new yi(i,[[_[0],r],[_[1],d]],[[I[0],r],[I[1],d]],60),flame:new yi(i,[[C[0],r],[C[1],v]],[[w[0],r],[w[1],v]],55),hedge:new yi(i,[[Do(105,.44),h]],[[Do(24,.95),h]],26),croton:new yi(i,[[Do(80,.5),u]],[[Do(18,1),u]],26),roof:new yi(i,[[Do(26,.8),h]],null,0),vine:new yi(i,[[new fn(1.15,1.35,1,3).translate(0,-.55,0),x]],null,0)};N.vine.parts[0][0].setAttribute("color",new $t(new Array(N.vine.parts[0][0].attributes.position.count*3).fill(1),3));let tt=(z=.16)=>{let Q=ht(1-z,1+z);return[Q*ht(.92,1.12),Q,Q*ht(.8,1.05)]},B=(z,Q,J)=>t.road(z,Q)>J&&t.bld(z,Q)>J+.8,L=(z,Q)=>{let J=t.up(z,Q);return J>.2?J-.15:0},H=(z,Q,J=1)=>{N.big.add(z,.1+L(z,Q),Q,J,void 0,tt()),s(z,Q,.34*J)},V=(z,Q,J=1)=>{N.small.add(z,.1+L(z,Q),Q,J,void 0,tt()),s(z,Q,.2*J)},X=(z,Q,J=1)=>{N.palm.add(z,.05,Q,J,void 0,tt(.1)),s(z,Q,.3*J)};for(let[z,Q,J]of[[747,868,1],[668,1003,.75],[712,1003,.75],[230,1520,1],[330,1595,.9],[500,1740,1],[790,1735,1],[155,1115,.7],[128,1455,.7],[290,690,.8],[265,700,.7],[200,830,.8],[160,830,.8],[265,870,.95],[220,880,.9],[285,935,.9],[325,930,.9],[345,960,.9],[330,830,.8],[360,810,.9],[375,860,.95],[350,890,.9],[380,900,.85],[300,770,.8],[330,790,.8],[125,960,.8],[485,785,.75],[450,720,.7],[880,1245,.8],[885,1300,.7],[1130,800,.9],[1120,850,.85],[1160,870,.8],[1200,830,.8],[1285,870,.7],[1045,1020,.7],[1010,1040,.6],[1510,1050,.8],[960,1410,.6],[880,1650,.7],[935,1620,.7],[1040,1510,.75],[1015,1520,.7],[1145,1500,.75],[1140,1475,.7],[1150,1560,.7],[175,500,.8],[160,480,.8],[110,1e3,.6],[1590,1110,.9],[250,660,.7]]){let[b,M]=Ro(z,Q);B(b,M,.5)&&H(b,M,J*ht(.92,1.08))}for(let[z,Q,J]of[[640,960,1],[688,955,.9],[735,950,1],[775,960,.8],[828,955,1],[855,930,.8],[800,1e3,.9],[835,1010,.8],[870,1030,.8],[905,1080,.7],[815,1140,.9],[600,1130,.7],[470,560,.7],[820,540,.7],[850,550,.6],[1005,355,.8],[1105,440,.8],[340,1180,.8],[905,1260,.8],[990,1215,.7],[1105,1210,.7],[1107,1240,.7],[1112,1270,.7],[1115,1305,.65],[1115,1335,.65],[1112,1365,.65],[1108,1395,.7],[380,700,.7],[360,1390,.8],[975,1350,.7],[700,1040,.6]]){let[b,M]=Ro(z,Q);B(b,M,.3)&&V(b,M,J*ht(.95,1.25))}for(let[z,Q]of[[285,660],[235,930],[110,960],[70,1530],[1095,1125],[1290,770],[1515,1100],[1565,1095],[1570,1140],[1680,1090],[1660,1200],[1655,1330],[30,1190],[20,1260],[50,1330],[30,1450],[1130,480]]){let[J,b]=Ro(z,Q);B(J,b,.4)&&X(J,b,ht(.8,1.05))}for(let z=900;z<1700;z+=46){let[Q,J]=Ro(z,1808);H(Q,J-1.2,ht(.5,.72))}for(let[z,Q,J]of[[320,1240,1],[364,1099,.62],[500,528,.8],[446,640,.8],[932,1e3,.75],[1080,1120,.7],[318,1010,.85]]){let[b,M]=Ro(z,Q);B(b,M,.4)&&(N.flame.add(b,.1,M,J,void 0,tt(.1)),s(b,M,.36*J))}let Y=(z,Q,J,b,M=0,G=!0)=>{let nt=0,at=z.length,ut=0,wt=0;z.forEach(gt=>{ut+=gt[0]/at,wt+=gt[1]/at});for(let gt=G?0:1;gt<at;gt++){let mt=z[(gt+at-1)%at],Mt=z[gt],Ht=Math.hypot(Mt[0]-mt[0],Mt[1]-mt[1]);if(!Ht||(nt+=Ht,nt<J))continue;nt=0;let dt=-(Mt[1]-mt[1])/Ht,Qt=(Mt[0]-mt[0])/Ht;t.road(Mt[0]+dt,Mt[1]+Qt)<t.road(Mt[0]-dt,Mt[1]-Qt)&&(dt=-dt,Qt=-Qt);let Jt=Mt[0]+dt*Q,Gt=Mt[1]+Qt*Q,Ut=te()<M;(Ut?N.croton:N.hedge).add(Jt,.15+(Ut?.4:.5)*b,Gt,b*(Ut?ht(.8,1.05):ht(1.05,1.3)),void 0,tt(.12),ht(.85,1)),s(Jt,Gt,.5*b)}};Y(Fr,1.35,.95,1.15,.2),Y(wo.filter((z,Q)=>Q<9||Q>15),1.1,.9,1.15,.12);let lt=Qi[0].slice(-29);Y(hn(lt.slice(0,13),!1,.5),3.7,1.05,1.1,.3,!1),Y(hn(lt.slice(17),!1,.5),3.7,1.05,1.1,.3,!1),Y(hn(Wt([[640,850],[634,900],[634,950]]),!1,.5),0,1,.9,.1,!1);for(let[z,Q,J]of e){let b=te()<.4;N[b?"croton":"hedge"].add(z,J,Q,ht(.75,1),void 0,tt(.14))}for(let[z,Q,J,b]of n)N[te()<.1?"croton":"hedge"].add(z,J,Q,b*ht(.92,1.08),void 0,tt(.12),.9);for(let z=0;z<90;z++){let Q=ht(-160,170),J=ht(-110,190);B(Q,J,1.5)&&!t.up(Q,J)&&t.cream(Q,J)>1&&t.cob(Q,J)>1&&t.field(Q,J)>2&&t.wild(Q,J)<.3&&N[te()<.7?"hedge":"croton"].add(Q,.5,J,ht(.8,1.5))}for(let z of Mo)N.roof.add(z.p[0],z.p[1],z.p[2],z.s*1.35,void 0,tt(.2),.7);for(let z of Vn)N.vine.add(z.p[0]+z.n[0]*ht(0,.1),z.p[1],z.p[2]+z.n[1]*ht(0,.1),z.s,Math.atan2(z.n[0],z.n[1])+ht(-.25,.25),tt(.18));for(let[z,Q,J]of Xr)N.small.add(z,.1,Q,J,void 0,tt(.14));for(let z=0;z<de(1500,900,600);z++){let Q=te()*2*hl,J=135+330*Math.pow(te(),1.35),b=10+Math.cos(Q)*J*.95,M=-20+Math.sin(Q)*J*1.08;M>196&&M<234||M>230&&M<346&&b>-80&&b<108||b>Qe.x0&&b<Qe.x0+Qe.w&&M>Qe.z0&&M<Qe.z0+Qe.d&&(t.wild(b,M)<.8||!B(b,M,4)||t.field(b,M)<6)||b<-115&&b>-190&&M>140||M<-150&&M>-235&&Math.abs(b-20)>60&&te()<.75||(te()<.42?N.palm.add(b,0,M,ht(.9,1.35),void 0,tt(.12)):N.big.add(b,-.1,M,ht(.95,1.7),void 0,tt(.2)))}N.big.build(5.2,4.6),N.small.build(3.4,2.8),N.palm.build(6.5,6.5),N.flame.build(6.6,4.6),N.hedge.build(.75,0),N.croton.build(.75,0),N.roof.build(.8,0),N.vine.build(1.2,-.5);let rt=new qa,pt=[],q=[],O=[],vt=30,Pt=de(34e3,9e3,4e3),Et=de(28,18);for(let z=0;z<6;z++){let Q=ht(0,6.28),J=ht(0,.055),b=Math.cos(Q)*J,M=Math.sin(Q)*J,G=ht(.05,.115),nt=.0065,at=ht(0,6.28),ut=Math.cos(at)*.035,wt=Math.sin(at)*.035,gt=pt.length/3;pt.push(b-nt*Math.sin(at),0,M+nt*Math.cos(at),b+nt*Math.sin(at),0,M-nt*Math.cos(at),b+ut,G,M+wt),q.push(0,1,0,0,1,0,0,1,0),O.push(gt,gt+1,gt+2)}rt.setAttribute("position",new $t(pt,3)),rt.setAttribute("normal",new $t(q,3)),rt.setIndex(O);let Ft=new Float32Array(Pt*4);for(let z=0;z<Pt;z++)Ft.set([te()*Et,te()*Et,te()*6.28,ht(.7,1.35)],z*4);rt.setAttribute("aO",new Dr(Ft,4)),rt.instanceCount=Pt;let Lt={value:new De},Dt=new se(rt,we(new ee({side:Ae,roughness:.8}),"blades",{uniforms:{...t.U,uC:Lt},vars:"varying float vH; varying vec2 vR;",vertPars:"uniform sampler2D uT1; uniform sampler2D uT2; uniform vec2 uB0; uniform vec2 uBS; uniform vec3 uC; uniform float uTime; attribute vec4 aO;",vert:[["begin_vertex",`vec2 S_ = vec2( ${Et}.0 ), wp = uC.xz + mod( aO.xy - uC.xz, S_ ) - S_ * 0.5; vec2 tu = ( wp - uB0 ) / uBS; vec4 a = texture2D( uT1, tu ) * 12.0 - 6.0, b = texture2D( uT2, tu ); float ok = step( 0.35, a.r ) * step( 0.12, a.g ) * step( 0.12, a.b ) * step( 0.5, a.a ) * step( 0.35, b.r * 12.0 - 6.0 );
      float ds = distance( wp, uC.xz ), k = ok * aO.w * ( 1.0 - smoothstep( ${Et/2-5}.0, ${Et/2}.0, ds ) ); float cs = cos( aO.z ), sn = sin( aO.z ); vec3 q = position; q.xz = mat2( cs, sn, - sn, cs ) * q.xz; q *= k; q.xz += position.y * 0.35 * vec2( sin( uTime * 1.7 + wp.x * 0.8 ), cos( uTime * 1.3 + wp.y * 0.7 ) ) * k; vH = position.y / 0.11; vR = wp; transformed = q + vec3( wp.x, 0.15, wp.y ); if ( k < 0.02 ) transformed = vec3( 0.0, -50.0, 0.0 );`]],frag:[["color_fragment","float n = texture2D( tN, vR / 31.0 ).b * 0.6 + texture2D( tN, vR / 140.0 ).b * 0.35 + 0.08; diffuseColor.rgb = mix( vec3( 0.13, 0.20, 0.035 ), vec3( 0.29, 0.25, 0.10 ), smoothstep( 0.44, 0.74, n ) ) * ( 0.42 + 0.95 * vH ) * ( 0.8 + 0.4 * zh3( vec3( floor( vR * 90.0 ), 1.0 ) ) );"],["normal_fragment_begin",`@
normal = normalize( vNormal );`],["emissivemap_fragment","float bk = pow( max( dot( normalize( vWPos - cameraPosition ), uSunDir ), 0.0 ), 2.0 ); totalEmissiveRadiance += diffuseColor.rgb * vec3( 0.95, 1.0, 0.35 ) * ( 0.06 + 0.6 * bk ) * vH * skyVis( vWPos, vec3( 0.0, 1.0, 0.0 ) );"]]}));Dt.frustumCulled=!1,Dt.receiveShadow=!0,i.add(Dt);let st=!0,D=0,j=new De,K=new De,et=new De;return{F:N,around(z,Q){st=!0;for(let J in N)N[J].around(z,Q)},update(z,Q,J,b){Lt.value.copy(Q);let M=b.matrixWorld.elements;if(et.set(M[8],M[9],M[10]),!(!st&&j.distanceToSquared(z)<.12&&K.dot(et)>.99997&&Math.abs(D-b.fov)<.4)){st=!1,j.copy(z),K.copy(et),D=b.fov;for(let G in N)N[G].fill(z,J)}},setNear(z){st=!0,N.big.nd=N.flame.nd=55*z,N.small.nd=42*z,N.palm.nd=60*z,N.hedge.nd=26*z,N.croton.nd=26*z,rt.instanceCount=Pt*Math.min(1,z)}}}var uv="varying vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4( position.xy, 0.0, 1.0 ); }",dv=`varying vec2 vUv; uniform highp sampler2D tD; uniform vec2 uPx; uniform vec2 uTan; uniform vec2 uNF;
float vz( float d ) { return uNF.x * uNF.y / ( uNF.y - d * ( uNF.y - uNF.x ) ); }
vec3 at( vec2 u ) { float z = vz( texture2D( tD, u ).x ); return vec3( ( u * 2.0 - 1.0 ) * uTan * z, - z ); }
void main() { float d0 = texture2D( tD, vUv ).x; if ( d0 > 0.999999 ) { gl_FragColor = vec4( 1.0, 4000.0, 0.0, 1.0 ); return; }
  vec3 p = at( vUv ), r = at( vUv + vec2( uPx.x, 0.0 ) ), l = at( vUv - vec2( uPx.x, 0.0 ) ), t = at( vUv + vec2( 0.0, uPx.y ) ), b = at( vUv - vec2( 0.0, uPx.y ) );
  vec3 dx = abs( r.z - p.z ) < abs( p.z - l.z ) ? r - p : p - l, dy = abs( t.z - p.z ) < abs( p.z - b.z ) ? t - p : p - b, n = normalize( cross( dx, dy ) );
  float dist = - p.z, R = 0.35 + 0.02 * min( dist, 30.0 ), rad = clamp( R / ( 2.0 * uTan.y * dist ), uPx.y * 4.0, 0.16 ), rot = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ) * 6.2831853, sum = 0.0;
  for ( int i = 0; i < 10; i ++ ) { float a = ( float( i ) + 0.5 ) / 10.0, an = float( i ) * 2.39996 + rot; vec2 o = vec2( cos( an ) * uTan.y / uTan.x, sin( an ) ) * rad * a; vec3 v = at( vUv + o ) - p; float vv = dot( v, v ), f = max( R * R - vv, 0.0 ) / ( R * R ); sum += f * f * f * max( ( dot( v, n ) - 0.008 - 0.0025 * dist ) / ( 0.004 + vv ), 0.0 ); }
  float ao = max( 0.0, 1.0 - sum * R * 0.42 ); gl_FragColor = vec4( mix( ao, 1.0, smoothstep( 60.0, 130.0, dist ) ), dist, 0.0, 1.0 ); }`,pv="varying vec2 vUv; uniform sampler2D tA; uniform vec2 uPx; void main() { vec2 c = texture2D( tA, vUv ).rg; float s = 0.0, w = 0.0; for ( int y = 0; y < 4; y ++ ) for ( int x = 0; x < 4; x ++ ) { vec2 q = texture2D( tA, vUv + ( vec2( float( x ), float( y ) ) - 1.5 ) * uPx ).rg; float k = max( 0.0, 1.0 - abs( q.g - c.g ) / ( 0.15 + 0.03 * c.g ) ) + 1e-3; s += q.r * k; w += k; } gl_FragColor = vec4( s / w, c.g, 0.0, 1.0 ); }",mv="varying vec2 vUv; uniform sampler2D tA; uniform vec2 uPx; void main() { vec3 c = vec3( 0.0 ); for ( int i = 0; i < 4; i ++ ) { vec2 o = vec2( i == 0 || i == 2 ? -1.0 : 1.0, i < 2 ? -1.0 : 1.0 ); c += min( max( texture2D( tA, vUv + o * uPx ).rgb, vec3( 0.0 ) ), vec3( 9.0 ) ); } gl_FragColor = vec4( c * 0.25, 1.0 ); }",gv="varying vec2 vUv; uniform sampler2D tA; uniform sampler2D tB; uniform vec2 uPx; void main() { vec3 c = texture2D( tA, vUv ).rgb * 0.25; for ( int i = 0; i < 4; i ++ ) { vec2 o = vec2( i == 0 || i == 2 ? -1.0 : 1.0, i < 2 ? -1.0 : 1.0 ); c += texture2D( tA, vUv + o * uPx ).rgb * 0.1875; } gl_FragColor = vec4( mix( texture2D( tB, vUv ).rgb, c, 0.55 ), 1.0 ); }",Av=`varying vec2 vUv; uniform sampler2D tC; uniform sampler2D tAO; uniform sampler2D tG; uniform vec2 uPx; uniform float uAO; uniform float uSeed;
/* smooth but crisp enlarging (Catmull-Rom), so a smaller scene picture still fills the screen sharply */
vec4 big( vec2 uv ) { vec2 sz = 1.0 / uPx, p = uv * sz, c = floor( p - 0.5 ) + 0.5, f = p - c, w0 = f * ( -0.5 + f * ( 1.0 - 0.5 * f ) ), w1 = 1.0 + f * f * ( -2.5 + 1.5 * f ), w2 = f * ( 0.5 + f * ( 2.0 - 1.5 * f ) ), w3 = f * f * ( -0.5 + 0.5 * f ), w = w1 + w2, m = ( c + w2 / w ) * uPx, l = ( c - 1.0 ) * uPx, h = ( c + 2.0 ) * uPx;
  vec4 r = texture2D( tC, m ) * w.x * w.y + texture2D( tC, vec2( m.x, l.y ) ) * w.x * w0.y + texture2D( tC, vec2( l.x, m.y ) ) * w0.x * w.y + texture2D( tC, vec2( h.x, m.y ) ) * w3.x * w.y + texture2D( tC, vec2( m.x, h.y ) ) * w.x * w3.y; return r / ( w.x * w.y + w.x * w0.y + w0.x * w.y + w3.x * w.y + w.x * w3.y ); }
void main() { vec4 s = big( vUv ); vec3 a = texture2D( tC, vUv + vec2( uPx.x, 0.0 ) ).rgb, b = texture2D( tC, vUv - vec2( uPx.x, 0.0 ) ).rgb, c = texture2D( tC, vUv + vec2( 0.0, uPx.y ) ).rgb, d = texture2D( tC, vUv - vec2( 0.0, uPx.y ) ).rgb;
  vec3 lo = min( s.rgb, min( min( a, b ), min( c, d ) ) ), hi = max( s.rgb, max( max( a, b ), max( c, d ) ) ), col = clamp( s.rgb + ( s.rgb - ( a + b + c + d ) * 0.25 ) * 0.8, lo, hi ); float land = clamp( s.a * 2.0, 0.0, 1.0 );
  float l = dot( col, vec3( 0.2126, 0.7152, 0.0722 ) ), ao = mix( 1.0, texture2D( tAO, vUv ).r, uAO * land ); ao = mix( ao, 1.0, 0.4 * smoothstep( 0.4, 2.0, l ) ); col *= mix( vec3( ao ), vec3( 1.0 ), ( 1.0 - ao ) * vec3( 0.22, 0.14, 0.10 ) );
  col = mix( col, texture2D( tG, vUv ).rgb, 0.055 ); vec3 film = col;
#ifdef TONE_MAPPING
  film = toneMapping( col );
#endif
  col = mix( clamp( col, 0.0, 1.0 ), film, land ); vec2 q = vUv - 0.5; col *= 1.0 - 0.38 * dot( q, q ); gl_FragColor = vec4( col, 1.0 );
#include <colorspace_fragment>
  gl_FragColor.rgb += ( fract( sin( dot( gl_FragCoord.xy + uSeed, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ) - 0.5 ) * 0.014; }`;function ud(i,t,e){let n=At,s=i.capabilities.isWebGL2&&i.extensions.has("EXT_color_buffer_float"),r={level:s&&!mn?2:0,ok:s};if(!s)return r.setSize=()=>{},r.render=()=>i.render(t,e),r;let o={type:oi,depthBuffer:!1,minFilter:Le,magFilter:Le},a=()=>new Nn(4,4,o),l=new Nn(4,4,{type:oi,samples:4,minFilter:Le,magFilter:Le});l.depthTexture=new Cr(4,4,Ti);let c=a(),f=a(),m=[0,1,2,3,4].map(a),p=[0,1,2,3].map(a),A=new li(new Uint8Array([255,255,255,255]),1,1);A.needsUpdate=!0;let g=(w,_)=>new Rn({vertexShader:uv,fragmentShader:w,depthTest:!1,depthWrite:!1,uniforms:Object.fromEntries(Object.entries(_).map(([I,N])=>[I,{value:N}]))}),h=g(dv,{tD:l.depthTexture,uPx:new n,uTan:new n,uNF:new n}),u=g(pv,{tA:c.texture,uPx:new n}),d=g(mv,{tA:null,uPx:new n}),x=g(gv,{tA:null,tB:null,uPx:new n}),v=g(Av,{tC:l.texture,tAO:A,tG:null,uPx:new n,uAO:1,uSeed:0}),y=new ve;y.setAttribute("position",new $t([-1,-1,0,3,-1,0,-1,3,0],3));let E=new se(y,v),S=new Rr,T=new Tr(-1,1,1,-1,0,1);E.frustumCulled=!1,S.add(E);let C=(w,_)=>{E.material=w,i.setRenderTarget(_),i.render(S,T)};return r.setSize=(w,_)=>{if(!r.level)return;w=Math.max(8,Math.floor(w)),_=Math.max(8,Math.floor(_)),l.samples=w*_>23e5?2:4,l.setSize(w,_);let I=Math.ceil(w/2),N=Math.ceil(_/2);c.setSize(I,N),f.setSize(I,N),m.forEach((tt,B)=>tt.setSize(Math.max(2,w>>B+2),Math.max(2,_>>B+2))),p.forEach((tt,B)=>tt.setSize(Math.max(2,w>>B+2),Math.max(2,_>>B+2))),h.uniforms.uPx.value.set(1/w,1/_),u.uniforms.uPx.value.set(1/I,1/N),v.uniforms.uPx.value.set(1/w,1/_)},r.render=()=>{if(!r.level){i.setRenderTarget(null),i.render(t,e);return}if(i.setRenderTarget(l),i.render(t,e),r.level>1){let I=Math.tan(e.fov*Math.PI/360);h.uniforms.uTan.value.set(I*e.aspect,I),h.uniforms.uNF.value.set(e.near,e.far),C(h,c),C(u,f)}let w=l;m.forEach((I,N)=>{d.uniforms.tA.value=w.texture,d.uniforms.uPx.value.set(1/w.width,1/w.height),C(d,I),w=I});for(let I=3;I>=0;I--)x.uniforms.tA.value=w.texture,x.uniforms.tB.value=m[I].texture,x.uniforms.uPx.value.set(1/w.width,1/w.height),C(x,p[I]),w=p[I];let _=v.uniforms;_.tG.value=w.texture,_.tAO.value=r.level>1?f.texture:A,_.uSeed.value=(_.uSeed.value+7.13)%61,C(v,null)},r}var Bo=F,lf=Math.PI;function dd(i,t,e,n,s){Du(4711);let r=(L,H=.85,V={})=>new ee({color:L,roughness:H,...V}),o=new ae,a=new nn,l=new Bo(0,1,0),c=[],f=(L,H,V,X=!0)=>{if(!V.length)return;let Y=new Gn(L,H,V.length);return V.forEach(([lt,rt,pt,q,O=1],vt)=>Y.setMatrixAt(vt,o.compose(new Bo(lt,rt,pt),a.setFromAxisAngle(l,q),new Bo(O,O,O)))),Y.castShadow=X,Y.receiveShadow=!0,Y.frustumCulled=!1,i.add(Y),Y},m=L=>{let H=new ve;for(let[V,X]of[["position",3],["normal",3],["uv",2]])H.setAttribute(V,new He(Float32Array.from(L.flatMap(Y=>[...Y.attributes[V].array])),X));return H},p=(L,H,V,X,Y,lt,rt=0)=>{let pt=new kn(L,H,V).toNonIndexed();return pt.rotateX(rt),pt.translate(X,Y,lt),pt},A=(L,H,V)=>{for(let X of n)if(Math.abs(X[0]-L)<V+X[2]&&Math.abs(X[1]-H)<V+X[2]&&Math.hypot(X[0]-L,X[1]-H)<V+X[2])return!1;return!0},g=En[0].p,h=[];for(let L=3;L<g.length-3;L+=2){let H=g[L-1],V=g[L+1],X=Math.hypot(V[0]-H[0],V[1]-H[1])||1,Y=-(V[1]-H[1])/X,lt=(V[0]-H[0])/X;for(let rt of[-1,1])for(let pt of[8.4,8.1,7.8]){let q=g[L][0]+Y*rt*pt,O=g[L][1]+lt*rt*pt;if(t.road(q,O)>1.4&&t.cream(q,O)<-.2&&t.bld(q,O)>1.6&&t.up(q,O)<.2&&A(q,O,1.35)){h.push([q,O,Math.atan2(-Y*rt,-lt*rt)]);break}}}let u=(L,H,V)=>c.every(X=>Math.hypot(X[0]-L,X[1]-H)>V),d=[],x=[],v=[];for(let[L,H,V]of h){if(!u(L,H,17))continue;c.push([L,H]);let X=c.length%5,Y=e(L,H);if(X===3){v.push([L,H,V]);continue}d.push([L,Y,H,V]);for(let lt of[-.7,0,.7])s(L+Math.cos(V)*lt,H-Math.sin(V)*lt,.3);if(X%2){let lt=[L+Math.cos(V)*1.45,H-Math.sin(V)*1.45];x.push([lt[0],Y,lt[1],V]),s(...lt,.28)}}let y=we(r(10119746,.7),"slat",{uniforms:{tB:{value:Me("bark",1)}},vars:"varying vec3 vL;",vert:[["begin_vertex","vL = position;"]],fragPars:"uniform sampler2D tB;",frag:[["color_fragment","float g = dot( texture2D( tB, vec2( ( vL.y + vL.z ) * 2.3, vL.x * 0.22 ) ).rgb, vec3( 0.333 ) ) / 0.18; diffuseColor.rgb *= 0.55 + 0.45 * g;"]]}),E=we(r(11052187,.9),"concS",{uniforms:{tC:{value:Me("conc",1)}},fragPars:"uniform sampler2D tC;",frag:[["color_fragment","diffuseColor.rgb *= texture2D( tC, ( vWPos.xz + vWPos.y ) * 0.8 ).rgb / vec3( 0.315, 0.296, 0.248 );"]]});f(m([...[-.17,-.06,.05,.16].map(L=>p(1.7,.035,.095,0,.455,L)),...[0,1,2].map(L=>p(1.7,.095,.03,0,.6+L*.115,-.25-L*.03,-.22))]),y,d),f(m([-.6,.6].flatMap(L=>[p(.11,.43,.42,L,.215,0),p(.06,.5,.05,L,.66,-.255,-.22)])),E,d);{let L=new on(.23,.19,.72,24).toNonIndexed(),H=new on(.25,.25,.06,24).toNonIndexed(),V=new ci(.24,24,8,0,7,0,lf/2).toNonIndexed();L.translate(0,.42,0),H.translate(0,.79,0),V.scale(1,.5,1),V.translate(0,.81,0),f(m([L,H,V]),r(2059060,.5),x),f(new on(.2,.22,.08,20).translate(0,.04,0),r(2763565,.6),x)}let S=Dn(256,256,L=>{L.fillStyle="#a7a49b",L.fillRect(0,0,256,256);for(let H=0;H<2600;H++)L.fillStyle=`rgba(${te()<.5?"255,255,250":"40,36,30"},${te()*.14})`,L.fillRect(te()*256,te()*256,2,2);L.fillStyle="#17181a",L.fillRect(44,44,168,168);for(let H=0;H<9;H++){let V=L.createLinearGradient(0,50+H*18,0,62+H*18);V.addColorStop(0,"#8b8a86"),V.addColorStop(1,"#4b4a48"),L.fillStyle=V,L.fillRect(48,51+H*18,160,11)}L.fillStyle="#6a5a4a",L.fillRect(122,48,12,160),L.strokeStyle="rgba(20,18,15,.7)",L.lineWidth=3,L.strokeRect(2,2,252,252)},{repeat:!1}),T=[];for(let L=6;L<g.length-4;L+=9){let H=g[L-1],V=g[L+1],X=Math.hypot(V[0]-H[0],V[1]-H[1])||1,Y=L%2?1:-1;for(let lt of[5.3,6,10.5]){let rt=g[L][0]-(V[1]-H[1])/X*Y*lt,pt=g[L][1]+(V[0]-H[0])/X*Y*lt;if(t.road(rt,pt)>.75&&t.bld(rt,pt)>1&&t.up(rt,pt)<.2&&A(rt,pt,.5)){T.push([rt,e(rt,pt)+.008,pt,Math.atan2(V[0]-H[0],V[1]-H[1])]);break}}}{let L=new fn(.95,.95);L.rotateX(-lf/2),f(L,r(16777215,.8,{map:S,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),T,!1)}{let L=new fn(.085,.05,2,1),H=L.attributes.position;L.rotateX(-lf/2);for(let lt=0;lt<H.count;lt++){let rt=H.getX(lt);H.setXYZ(lt,rt,Math.abs(rt)*.28+.004,H.getZ(lt)*(Math.abs(rt)>.02?.35:1))}L.computeVertexNormals();let V=[];for(let lt=0;lt<26e3&&V.length<3200;lt++){let rt=1+Math.floor(te()*(g.length-2)),pt=g[rt][0]+ht(-15,15),q=g[rt][1]+ht(-15,15),O=t.road(pt,q),vt=Math.abs(O+.12);t.bld(pt,q)<.3||te()>(O<0?Math.exp(-vt*3.2):.1+.5*Math.exp(-O*1.2))||Math.sin(pt*.31)*Math.cos(q*.27)+te()*.9<.1||V.push([pt,e(pt,q)+.003,q,te()*6.28,ht(.7,1.5)])}let X=f(L,new ee({roughness:.8,side:Ae}),V,!1),Y=[9071148,7162402,10846767,6052388,8077085];X&&V.forEach((lt,rt)=>X.setColorAt(rt,new jt(Y[Math.floor(te()*5)]).multiplyScalar(ht(.7,1.2))))}let C=[],w=new ve;w.setAttribute("position",new $t([0,0,.32,.05,0,-.05,-.05,0,-.05,0,0,-.42,.05,0,-.05,-.05,0,-.05,.04,0,.1,.62,0,-.02,.04,0,-.13,-.04,0,.1,-.62,0,-.02,-.04,0,-.13],3)),w.setIndex([0,1,2,3,2,1,6,7,8,9,11,10]),w.computeVertexNormals();let _={value:0},I=new Gn(w,we(r(16777215,.8,{side:Ae}),"bird",{uniforms:{uFl:_},vertPars:"uniform float uFl;",vert:[["begin_vertex","float fl_ = sin( uFl * 7.5 + float( gl_InstanceID ) * 1.7 ) * smoothstep( -0.35, 0.25, sin( uFl * 0.7 + float( gl_InstanceID ) ) ); transformed.y += abs( position.x ) * ( 0.18 + 0.75 * fl_ );"]]}),16);I.frustumCulled=!1,I.castShadow=!1,i.add(I);for(let L=0;L<16;L++){let H=L<9;C.push({c:H?[20,-30]:[-30,60],r:(H?58:42)+ht(-7,7),y:(H?34:27)+ht(-3,3),a:(H?L*.07:2+L*.13)+ht(-.02,.02),v:H?.115:-.14}),I.setColorAt(L,new jt(H?16053486:1381914))}let N=new Bo,tt=new Bo(1.15,1.15,1.15),B=0;return{talk:v,update(L){B+=L,_.value=B,C.forEach((H,V)=>{let X=H.a+B*H.v;N.set(H.c[0]+Math.cos(X)*H.r,H.y+Math.sin(B*.4+V)*1.2,H.c[1]+Math.sin(X)*H.r);let Y=Math.atan2(-Math.sin(X)*Math.sign(H.v),Math.cos(X)*Math.sign(H.v));I.setMatrixAt(V,o.compose(N,a.setFromAxisAngle(l,Y),tt))}),I.instanceMatrix.needsUpdate=!0}}}var cf={walk:{K:40,dur:1.125,stride:1.4303,q:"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",r:"PwFb/Q//FgFD/cX+wgBJ/WL/kwBq/XD/GQCW/UgA4v+6/WIAkf/V/WMAH/+7/cMA1P5J/rEAof6c/mYAd/7U/rAAbv7n/koAXf7g/n8AVP7J/g0AVP6q/qP/W/6I/s7/Yv5n/lT/av5I/uf+fv4j/jr/hf7u/eD+tv60/Uz/6v6H/QX/K/9z/ff+hP9z/d//9P+C/RUAVACd/UcAogDD/RAB6ADu/fsASQEW/mgBZwE4/h4BeQFP/tQAbgFU/hIBgAFE/p8AmAEj/kAAqQH8/VoApwHb/ev/lwHF/QcAjgG2/ZP/fgGi/Rj/YgGC/VX/"},walk2:{K:40,dur:1.1083,stride:1.3423,q:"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",r:"ewGk/OD/TwFm/Lj/AAE0/G8A6gAX/I8AigAT/MAAVgAk/JIBAABH/HAB0v97/B8Bhv+6/EkBa//8/N8AMP83/WYA/f5f/YoA2/5u/QUA1v5s/YP/wv5n/Zv/uf5t/Tb/xP58/dX+xf6J/RD/uP6J/cL+0v54/Yr+zv5b/RP//P48/RP///4l/S3/L/8c/WH/Uv8k/UwAdP8//VoAsf9w/VoA//+v/cMARQDy/XoAegAy/ikAqABo/mQAyQCL/iEA5QCS/sX/IAGC/ggAKAFl/qX/QgE9/nj/fgH//eT/kQGo/cD/kQFG/aD/kQHt/B0A"},walk3:{K:40,dur:1.1583,stride:1.3097,q:"4QHIAqkE3nyK/+L5ePzNfDkDqwDr//V8BfuFAUz/5HwfCH4Iygc0fBILzNadDpV0wgGtB+H3fXzl/MvmrQVDessKJylz8aJ0hwFU+RAHnXw35aMDUfrpeZQJFAG/AKB8u/ls9Eb8QHzYDqb/B/a3e7wF2/5K/9x8z/KqAfkCQXwNAtMCmgTefHj/yvmi/M18AwOiAP//9nxm+28BSP/ofHYItgfhBzp8gwu41rUOgHTfAS0IWPdrfID8iebeBTB6SQoQKY7xuXSRASb5QAeXfHXlFwOm+v55uwgcAb0AsHxO+gH2avxrfIIQef5G9oN7aQXf/kv/4Hze888BCQNcfL8BTQJ1BON8wv+6+aL8zHzBApsAFwD4fLr7WAFV/+t8pQjUBv0HQnwiDJvW1w5hdAYC1Qin9lJ8afyZ5t0FM3rQCfkoqPHPdJABLPk7B5h8J+Y3Asj7NXpeCw4BwwB6fKz7dPiK/KZ8MxRQ/dv2/XpOA9H+T//zfHj1fwEDA4N8IQFhA3cE33z8/w/57fzFfL4CpQATAPh8D/xpAU7/7ny2CL0FAAhPfA4NctYJDzJ0PgLMCaH1Knyi/APnjAVOepwJ8Ciz8dh0iAFQ+RQHnHy+5uQBIvxZerkPBgHNAAB8Jf1K+p/8y3xlFK37f/f1engH5/5G/8V83/ZjAOwConzZAKsDawPmfPT/qfi3/cN82wKyABEA93x+/IMBG//wfJMITQTvB2F8OA4+1kgP9XOGAgcLU/Twewb9x+f4BH562gn7KKbxzXSLAUT5IQebfO7nNgKS/Z56oxH3ANAAvns1/2D7qfzefM0Sivoj+UR7Ng/2/jT/EHyP+MT+7wK9fKIA0AJpAvJ8DQAu+X/+znzxArMAEQD3fI78gQH//vB8PgjsAt0HcnxHDxDWgA+6c8YCHQwu87h7d/286EgEt3p0ChcphfGydKIB3PiQB458zOuQAVT/WHsODgwByQAzfEABZfyv/OZ8qQ7e+ij65XudGir/Hf8heq/8svxFA998MwDfAQcC+Hw8ANf5Df/YfCYDrwALAPV8VPx5AfL+73z1B3ECvgd7fNYP+NWeD5pz4QKVDK/ynnsK/pHpkwPnejILOilc8Y90xAFL+CkIfHw77/IBnADae1oNBgHHAEd8OwLj/LX85nzKC2T8F/tLfBkiOv8N/0F4nwQy+gMEt3zu/6QBIgH8fEYAD/oGANx8OQOyAAgA9XyI/HwB6f7wfNsHUAOGB3t8tg/91ZgPoXPQAksM/fKue8n+7OnkAv968wtcKTPxanTcAd/3mwhtfJrxuwMsAhh8DA0WAcgAT3yRAq/7qPzbfOIH3/3Y/LF8QSlp/wX//nWNDin4GQXMe///7wEX//t8ZQDw+WcB2HwpA6QACQD1fNn8WwHn/vN8xwcoBTcHcXzwDh/Wbg/Nc5oCXQv58997kP+06UQC+XqsDH0pDPFGdOEByPezCGl8T/UxBjUFR3zcCg4BwgCFfIECXPmB/MB8mAC4/joA/nzDM37/7f7GcdkVOfcJBp16lP/RAkH+9XzWAKb5YwLQfC0DeQAFAPV82vwDAeb+9HyAByYH2QZifNkNT9YzDwl0TgIRClj1Hnw4ADLprAHkek8Nminq8CV01gH6934IcHzD+IMGbAZ0fO0IHQG+AKx8swGm91z8qHwk/Fv/wgHtfNI5m//k/tFuGhZk9yQGk3pN/7cDu/3sfEwBv/nZAs58RgNQAPv/9Xyj/LAADP/zfPkGtAhuBlZ80wx81vwOPnQEAtAIrPZTfMoAwugXAdB6yQ2vKdDwDHTRARL4ZQh0fGf8/AVSB5d8dwcbAboAxXxbAB33SPyhfNj1tP+VAo984j+7/9/+cGsIEMf4egWje3j/TgNe/e18UQHW+hQD2Xy2AyQACADyfFH8WAAz//F8aAbzCfkFTHzeC6fWyA5udMkBzAe/93h8dAGU6IcAx3oODrspwfD+c98B1PemCGt8qv7GBQAImnweBiUBtwDYfNX+Ovc5/KF8vvFnAVMDInxgQr3/1f7qaYwI5fqyBIR8sP9FAhD98nwkAZ78QwPofCQE9P8ZAO58Ovzz/1//8XzqBUwLfAU6fNwK1taRDp90lQHpBrD4lnw4AsToAADNehkOvCm/8Ptz+AFk9x0JW3xXATQGrQiJfOAEJQG0AOZ8H/1R9yX8m3xv7BYDwgNde2tD0P/d/kFpowLa/DEE3Xza/0gBd/zxfBYBY/6CA/B8EgTW/xwA73xb/Kz/p//yfFAFyAz0BCJ8/wn+1mIOx3RoASQGgPmsfPkChemF/+169A22KcfwA3QXAt72qwlGfMkC4gaYCWl8KwUpAbUA43xE+zb3DfyKfOjoIwSVBLF6nkK+/9X+w2nA/mH+7wPsfD4AtQD0++98CAH9/8QD8HzFA83/GwDxfGb8jP/p//J8gAQ+DmAEB3xYCR3XPg7kdEsBqAUD+rl8swPt6hP/J3vMDa8pz/ALdC4CevYVCjZ80gT7BlUKSHzZBCcBtADmfHH5YvcC/Hd86+RjBNgE23lsP7//4v62aw38FwDSA+F8eQBW/2z76nzeAKIB/gPsfJcD0f8WAPN8PvyK/wAA8XyXA6APxQPpe64IPNcaDgB1PQFpBUX6v3xsBLTso/5qe8oNrynQ8Ax0KwKF9gkKN3xeBvUG1QosfMIEKwG0AOd8tPft9w78ZnzA4t0EQwVRebI7of/g/tJtmfllAtADwXz0AFn+HfvkfKMAMwMZBOR8awPR/x8A9Hzv+4H/8P/vfJ4C7BAlA8h7+Qde1/MNHXUsAR0FlvrGfAoFfu47/qd79w23KcbwAnQcAsf2wwlCfIUIYAcWC/97EgQsAbIA7Xz19Vr4HfxNfLDgGwRpBdN4ODSF/+7+kHH79zMF5QOTfJsBmf3v+t18UgB2BCAE2nwlA8z/IgD2fI77cv/T/+t8jwENEoICqHtbB3zX0Q02dRoBzwTo+sx8eAUt8OH923t1DswprPDocxsCzPa+CUN89Qh5Bz8L8ntrBSgBtQDgfDH0f/gk/Ch8BeB4Ao4FsHhzLWr/+f5wdPz3rQgEBGB8ggK5/Nj603zs/3cFPwTPfNIC1P8ZAPh8Q/uA/7f/6XyLAPAS5AGLe9wGlNe1DUl1EwGwBAn7z3zOBa7xmP0FfFgP8yl88LZzLAKD9gsKN3yrCu8HRgvHe/wEJQG0AOV8pPKb+DL8AXwq31j/FAZ0eHAjOP8J/913uvieDA0EFXwSAx78cvrHfG3/awaDBMF8sQLk/x4A+XwO+5//qP/nfML/lRNqAXN7hAal16INV3UHAXwEQPvTfDQG6/Jj/SJ8eBAjKkDwdXNMAvf1oAoffPcLPQeQC617ewUlAbUA33zQ8d34SvzuewHeO/sLB/13NB4s/xX/Snmp95oQGQSLe6UDL/sI+rZ80v5AB7YEsnzGAuf/SgD4fM/6o/+A/+R8M//rEyEBZXtMBrDXlg1fdfAAGwSo+9p8nwYF9Dj9OHybEVIqA/Awc3wCI/V/C/h7cRAuB7ELJ3uxADIBqgD+fPrxA/lT/PZ7Jd2h9lMIY3c4GRn/H/9sejL0HxNQBON6LgQ9+yn6tHxT/ncHvAStfJkC4/9wAPl8A/uX/2H/5nzX/tYTCAFoexMGu9eJDWd13QDGAwH84Hz0BlH1A/1QfKUSfSrM7+9yuwIR9KIMwntREkQHbgvoeuD/NgGoAP58tPLo+Er8CHxz3HH2Fwgvd+8XFP8i/6565fEZEloEzXovBNj7OPq6fB7+NAe+BLB8XgLd/1oA+nx6+43/k//rfMD+ORMsAYB74AXF134NbnXMAH0DT/zlfCMHGffE/HB8mBOjKprvsXIBA9/y5Q1+ezgU2AchC5p64P81AagA/nwQ9O/4SPwsfMzcevq1BqB3uBcM/yH/uXq786AOEwR3e7gDC/x4+sJ8HP4mB1MEtXydAsD/SgD5fHb7Wf/a/+p88v7uEbIBsXvNBcnXeg1xdcMAVgN4/Od8Pwce+aL8jnxeFMIqcu99cjoD5/HtDkN7TRd8CH4KEXrg/zgBqAD+fNz1a/la/Fx8Xd/m/BkFhHjYFxz/Iv+zetr3GQvVAy58QgP4++X703wX/jEH1wK/fCADlf9RAPZ8avsC/0UA6Xxk/88PtgL3e80Fydd6DXF10ACOAz385HxiB9X6wPyifMcU0ipc72FyVAN38WMPJnt/FUAIAQmIehUIGgG7ALt8kvd4+n/8i3y84fv9LgM5ef4WEf8j/9x6FfxUB68Dq3yFAtH8Rv7sfCj+IgcCAcd8fwNk/zYA83yj+5j+BAHpfCYA/QwkBEF8sAXP13QNdXXmAO8D1vvefHoH0/sV/ax8thTPKmDvZnJLA57xOg8we1YRegaNBnN77hXyANsADntk+zD8mvzPfGPoxv8IAMB6mRAD/zL/43v3/2cDjgPnfP0BNf2D/vJ8b/5ZB+X/xnyGAyv/EwDzfOL7If6lAeh8SgFdCp4FcHw5BebXWg2FdecA8wPR+918jAeP+3v9q3wQFLYqgu+SchYDhPJGDml7cg0LBJYFFXz1H8MA7QDXeNgCiP55/Ol8Be3NAEL/jHu+DO7+Of9YfMsB6gB2A/B8aQHz/GP/9Hzj/pUH4/7DfFoDAf/t//N81fvO/eYB5nysAjAJrwZ0fG0EDtgtDaF1yABrA2L85nypB/H53P2ZfOwSiCq+791yuQIb9JcMxHtOB5QCxQO0fPErnwAFAQR18QkxADT8jHxC7qUBof2ze/cQBv8x/9Z7fwEuAHAD8nzuAB/9fQH0fI3/Iweu/cZ8PQP9/q3/9HxT+9T9EALgfOUDqwklB1x8uQMy2AYNt3WjAMkCDf3vfJ0H0/c5/n18pxFUKgHwLXNaArr14AoUfEICSgHmAPh8ajR6ABMBeXHdC/H+IfxffIvxhgGd+gl8eg/4/jP/CHy+AM8AdwPyfE4Auf0RAvZ8MQAZBhn90XxlAyH/dv/zfLT6L/4SAtt8tASnCjoHP3yAAz3Y+Qy+daEAwQIW/e98RwcJ9p3+Ynx7ECMqP/B0cxcC3varCUZ8Lfxg/+j/8XybPE8AGwFSbe0ILftF/Ih88fMCAHn5P3woEQT/MP/Qe07/xQF9A/B86P8v/moC93x6AOcE8PzefMkDVf93//F8bfqn/sMB23wbBfoKTgczfNYDLNgMDbR1yQBuA1/85nyqBs/0GP9RfJIP/Clw8Klz7wGP9/AIYXyT98L9Kv+xfJtASQAnAQFr+gTo91H8lXyP9kAA+vhyfH4Q//4x/+d7Ev3uAXID53yv/8H++gL1fJsAhAOK/Od87AOK/5z/8HzD+hT/YQHhfD0FagqMBzp8jAQI2DQNnXX4ADwEhfvYfMYF7fO5/0h8Ew/nKYvwxXPaAef3kghufLXxu/xp/iB8EkM3ACUBemlIAaL2NPyWfF35hgA++JV8wRAC/zH/3nvP+p4BWgPWfH//7P/oA/B8sAC6AQP87HzhA7z/wP/wfEv7e/8OAeh8WgV2CdcHSHxPBeHXXw2CdQwBlQQm+9F8zQTn8nkAOHzUDtwpmPDTc9ABFPhjCHR84O2B+yr9kXsyQzwAKQFlaUj92/YT/JN8WftIACP3mXzOEP/+Mf/ce7D4QgE9A718gf8fAVAE63ySANb/wvvtfOoD5P/T//B8ofvS/8AA7HyhBcAIAwhPfO0Fw9eBDWx1AwFsBFH71HzRA5HxQwEZfKwO1img8NxzxQFG+C4Ie3xu6bL6uvzKen1AQAAhARNrXflq9/n7d3wx/SEAr/affL0RAv8u/7p7m/baABkDm3y+/98BqgTmfGAASP7A++p8zAP1/83/8Xyv+wAAlwDtfA0GhwgJCE18bAaq150NWnX4ADkEiPvYfLAC/u8RAu17gg7OKanw5XO7AXD4AQiBfGHmefpq/Ct66TxTAB8BJ23M9mH36vtMfHr+TwBh9p98DhL//i3/r3ut9JgA+AJzfCEAmALQBOF8MQA0/bv75XyYA/3/w//zfGb7GgB7AOp8hgawCPoHRXz6Bo/XvA1FdQMBbARU+9V8hAEi7tgCrXsIDrkpw/D/c7MBkvjeB4V8oePL+kT8knmYNXkAFgHscL327vbw+0J8EAH4/0D2nXzuEP3+MP/Xe0DzpgDpAlB8gABBAkcF3nwYAJ38vPvifGoDDADP//R87vpBAC8A5nzsBgwJ5gc7fMkHZ9fpDSV1JgECBbb6yHxnABzskANbe0ANlynu8Ch0ogHb+JEHjny74TH8p/skeecujAAIAd1zvfiG9g38XnymAzkAk/WDfMoO9/41/x18ZPLNAOICOXzMAL0B8QTjfCwAKfzL+998LwMzAOD/9nyN+pEA5P/hfCsHWAnZBzJ80Ag21yEO+nRSAcAF7vm3fFD/KOpABAB7fwx1KRjxT3SGAVX5DwedfJXh3P3a+yd5UCO6APQA53ce+wf2KPxyfP0GnQDS9WN8QQzs/jr/ZHz88ckA1AItfBQB3wFPBd58MQB2+8j72XwLA28A8P/2fIf6BgGz/+B8XAdaCdIHMHzUCQXXWQ7OdH4BgQYh+aJ8Uv6D6OQEqnrcC1gpOvFvdHMBrPmzBqd8EuL0/gn7QnnIGtcA4wAXepz7S/Ux/Gh8uAkQAS71JXyhCeb+Qf+ffBLy5ADQAjB8eAEsAgsF33zo/5L6CPzSfCYDnQD1//V8v/plAXP/4XyvBw4JygcxfJcK4taDDqt0pAEoB274jnyE/WbnXQVqekwLPylY8Yp0dwGa+cYGpXwa5NEAtfq7eQIPBQHLABd8e/p59DL8SXxtDa8AafXTexoG2f5J/9h8Z/JPAeACOHw=",r:"bQHV/aP/TQHA/UT/BgG8/Yz/3gDQ/X7/hAD8/QAAOgA5/vz/5/+D/pgAn//V/m0AHf8k/8EA9f5k/2kA1f6I/6QAsv6M/zUAiP52/0QAZv5P/8v/VP4c/83/Tv7g/ln/R/6e/mL/Tf5V/vL+U/4C/g3/Yf6l/cn+b/5L/Sn/jf4M/ej+xP4C/av+A/9B/VH/Vf+j/Wb/1f8F/kIAIABW/koAfgCZ/u8A3wDR/s0AHgH0/jUBPgEB/+sAZQH3/iEBkQHX/sEArgGo/tkAuAF6/l4AuwFY/nUAywFB/hQAsAEq/kEAvgEO/uT/lQHw/QsA"},brisk:{K:40,dur:1.0833,stride:1.5163,q:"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",r:"IwJg/ND+/gHf+9b+uwGD++b/cgFn+0AABwF0+5oAogA8/O0A7//H/L0Bdf87/bYBDv+k/YcB7v4P/jMByP50/oYBm/7E/v8Af/7w/rsAYf77/g4AQv75/jsAMP79/rj/S/4C/6P/F/79/ur+C/7q/j//GP7L/v3+E/6Z/uL+Iv5W/tD+ZP4U/sr/ff7q/QwA4/6v/VYAVf8D/mkA/f8t/h4BZwBU/gIBtwB8/pkA5gCr/kQADwHZ/mMAKgH3/vX/bgH4/qT/iQHa/if/6wGn/nv/5wFr/h7//gEo/tz+/gHW/Zz+EQJt/Q7/DALs/O3+"},run:{K:40,dur:.7333,stride:2.3009,q:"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",r:"yABM/20A5QAn/y0A3wDL/u7/ugA3/qP/awB5/SIBZQCv/M8AJwDv+3YA6f8/+9v/fv+r+uv+dP9J+gsAgP8j+nL/X/88+u/+g/+V+oj+e/8w+zD+X/8I/Kb/Yv/r/M7/dP+5/fH/b/9l/gQAdv/n/gsAUP83/5wBTv9L/2wBUf8g/zwBYP+3/gQBfP8U/r4Alv9K/SICt/97/MMBEgC8+0ABGQAW+2UARQCW+p3/UgBH+kMAaAA0+pj/kwBi+v/+lwDT+ob+hAB9+yD+bQBQ/JP/XAAf/Wb/XQDW/U//lwBw/kT/mADq/ib/rAA3/68A"},fast:{K:40,dur:.7417,stride:2.6742,q:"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",r:"wQAQAPH/zgDS/6X/vABo/1L/jwDX/vkAYwAq/rsABgBq/R8A2f+l/H//Zv/s+3IAZv+N+5H/XP9o+97+c/+G+0v+U//g+6r9OP9l/D7/dP/8/BD/o/+T/eL+rP8m/uH+0v+u/iMBwf8a/+MAt/9Z/6wAgv9g/1sAkP80/xQCdv/j/q0Bff9x/lkBov/f/QcBtv88/cEA+v+g/DsCSQAp/GsBHQDo+18ATgDk+57/XwAg/I8AiQCT/NP/qAAw/UT/oQDn/cn+fwCn/mH+SgBV//L/TwDK/5T/MAD+/zT/PgAPAOz+XQAcAJAAlAAkAEUA"},idle:{K:72,dur:13,stride:0,q:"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",r:"AADg/wAAZQDX/wsAxADP/xYAFgHH/yAAWQHC/ykAjgG9/zEAtgG5/zcA1AG3/zwA6gG1/z8A+gGz/0AABQKy/z8ADgKy/zwAFAKx/zcAGAKx/zEAGwKw/ykAHQKw/yAAHwKw/xYAIAKw/wsAIAKw/wAAIAKw//X/HwKw/+r/HQKw/+D/GwKw/9f/GAKx/8//FAKx/8n/DgKy/8T/BQKy/8H/+gGz/8D/6gG1/8H/1AG3/8T/tgG5/8n/jgG9/8//WQHC/9f/FgHH/+D/xADP/+r/ZQDX//X/AADg/wAAm//X/wsAPP/P/xYA6v7H/yAAp/7C/ykAcv69/zEASv65/zcALP63/zwAFv61/z8ABv6z/0AA+/2y/z8A8v2y/zwA7P2x/zcA6P2x/zEA5f2w/ykA4/2w/yAA4f2w/xYA4P2w/wsA4P2w/wAA4P2w//X/4f2w/+r/4/2w/+D/5f2w/9f/6P2x/8//7P2x/8n/8v2y/8T/+/2y/8H/Bv6z/8D/Fv61/8H/LP63/8T/Sv65/8n/cv69/8//p/7C/9f/6v7H/+D/PP/P/+r/m//X//X/"},talk:{K:72,dur:11,stride:0,q:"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",r:"AADg/wAAZQDX/wsAxADP/xYAFgHH/yAAWQHC/ykAjgG9/zEAtgG5/zcA1AG3/zwA6gG1/z8A+gGz/0AABQKy/z8ADgKy/zwAFAKx/zcAGAKx/zEAGwKw/ykAHQKw/yAAHwKw/xYAIAKw/wsAIAKw/wAAIAKw//X/HwKw/+r/HQKw/+D/GwKw/9f/GAKx/8//FAKx/8n/DgKy/8T/BQKy/8H/+gGz/8D/6gG1/8H/1AG3/8T/tgG5/8n/jgG9/8//WQHC/9f/FgHH/+D/xADP/+r/ZQDX//X/AADg/wAAm//X/wsAPP/P/xYA6v7H/yAAp/7C/ykAcv69/zEASv65/zcALP63/zwAFv61/z8ABv6z/0AA+/2y/z8A8v2y/zwA7P2x/zcA6P2x/zEA5f2w/ykA4/2w/yAA4f2w/xYA4P2w/wsA4P2w/wAA4P2w//X/4f2w/+r/4/2w/+D/5f2w/9f/6P2x/8//7P2x/8n/8v2y/8T/+/2y/8H/Bv6z/8D/Fv61/8H/LP63/8T/Sv65/8n/cv69/8//p/7C/9f/6v7H/+D/PP/P/+r/m//X//X/"}};var Ye=F,ff=Math.PI,Ho=i=>new jt(i),gf={},Sn=(i,t)=>{let e=atob(i),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return new t(n.buffer)},cs=(i,t)=>Float32Array.from(i,e=>e*t),hf={},pl=[];function Io(i,t={}){if(hf[i])return hf[i];let e=hf[i]=new en,n=new Image;return e.onUpdate=()=>e.image=null,pl.push(new Promise(s=>{n.onload=()=>{e.image=n,e.needsUpdate=!0,s()},n.onerror=s,n.src=window.WARD[i]})),t.linear||(e.colorSpace=Ve),e.wrapS=e.wrapT=ri,e.anisotropy=de(8,2),e}var gd=()=>Promise.all(pl);function Ad(){let i=window.BODY,t=Sn(i.sk,Uint8Array),e=Sn(i.sw,Uint8Array),n=Sn(i.quads,Uint16Array),s=Sn(i.uvi,Uint16Array),r=Sn(i.vt,Int16Array),o=(v,y,E,S)=>v.setAttribute(y,new He(E,S)),a=new Map,l=[],c=[],f=new Uint16Array(n.length);for(let v=0;v<n.length;v++){let y=n[v]*65536+s[v];a.has(y)||(a.set(y,l.length),l.push(n[v]),c.push(s[v])),f[v]=a.get(y)}let m=l.length,p=new Uint16Array(m*4),A=new Float32Array(m*4),g=new Float32Array(m*2);for(let v=0;v<m;v++){for(let y=0;y<4;y++)p[v*4+y]=t[l[v]*4+y],A[v*4+y]=e[l[v]*4+y]/255;g[v*2]=r[c[v]*2]/8e3,g[v*2+1]=r[c[v]*2+1]/8e3}let h=new He(p,4),u=new He(A,4),d=new He(g,2),x=new He(new Float32Array(m).fill(1),1);for(let v of window.PEOPLE){for(let y of v.parts){let E=y.g=new ve;if(y.body){let S=Sn(y.vis,Uint8Array),T=[],C=[],w=cs(Sn(y.body,Int16Array),1/16e3),_=new ve;for(let B=0;B<n.length;B+=4)C.push(n[B],n[B+1],n[B+2],n[B],n[B+2],n[B+3]),S[B>>5]>>(B>>2&7)&1&&T.push(f[B],f[B+1],f[B+2],f[B],f[B+2],f[B+3]);o(_,"position",w,3),_.setIndex(C),_.computeVertexNormals();let I=_.attributes.normal.array,N=new Float32Array(m*3),tt=new Float32Array(m*3);for(let B=0;B<m;B++)for(let L=0;L<3;L++)N[B*3+L]=w[l[B]*3+L],tt[B*3+L]=I[l[B]*3+L];o(E,"position",N,3),o(E,"normal",tt,3),E.setIndex(T),E.setAttribute("uv",d),E.setAttribute("aC",x),E.setAttribute("skinIndex",h),E.setAttribute("skinWeight",u)}else o(E,"position",cs(Sn(y.pos,Int16Array),1/16e3),3),o(E,"normal",cs(Sn(y.nrm,Int8Array),1/127),3),o(E,"uv",cs(Sn(y.uv,Int16Array),1/8e3),2),o(E,"aC",cs(Sn(y.cut,Int16Array),1/1e4),1),o(E,"skinIndex",Uint16Array.from(Sn(y.sk,Uint8Array)),4),o(E,"skinWeight",cs(Sn(y.sw,Uint8Array),1/255),4),E.setIndex(new He(Sn(y.idx,Uint16Array),1))}gf[v.name]=v;for(let y of v.parts)for(let E in y)typeof y[E]=="string"&&y[E].length>400&&(y[E]=null)}window.PEOPLE=window.BODY=null}var dl={},vv=()=>dl.eye||(dl.eye=Dn(256,256,i=>{let t=i.createRadialGradient(128,128,40,128,128,128);t.addColorStop(0,"#f1eae0"),t.addColorStop(.4,"#e4d8cb"),t.addColorStop(.75,"#bd9686"),t.addColorStop(1,"#855548"),i.fillStyle=t,i.fillRect(0,0,256,256),t=i.createRadialGradient(128,128,8,128,128,52),t.addColorStop(0,"#6b4122"),t.addColorStop(.6,"#4d2c15"),t.addColorStop(.86,"#241309"),t.addColorStop(1,"rgba(36,20,12,0)"),i.fillStyle=t,i.beginPath(),i.arc(128,128,52,0,7),i.fill(),i.fillStyle="#050302",i.beginPath(),i.arc(128,128,18,0,7),i.fill()})),Ys="varying float vC; varying vec2 vU; varying vec3 vP;",zo=[["begin_vertex","vC = aC; vU = uv; vP = position;"]],qs="attribute float aC;",ml="{ vec3 dx = dFdx( - vViewPosition ), dy = dFdy( - vViewPosition ), za = cross( dy, normal ), zb = cross( normal, dx ); float dt = dot( dx, za ); vec3 zg = sign( dt ) * ( dFdx( gZ ) * za + dFdy( gZ ) * zb ) * ( 1.0 - smoothstep( 3.0, 14.0, length( vViewPosition ) ) ); vec3 zq = abs( dt ) * normal - zg; if ( dot( zq, zq ) > 1e-20 ) normal = normalize( zq ); }",vd=i=>{if(!i.face)return null;if(i.face.tex)return i.face.tex;let t=i.face.tex=new en,e=new Image;return t.onUpdate=()=>t.image=null,pl.push(new Promise(n=>{e.onload=()=>{t.image=e,t.needsUpdate=!0,n()},e.onerror=n,e.src=i.face.img,i.face.img=null})),t.colorSpace=Ve,t.wrapS=ri,t.anisotropy=8,t.generateMipmaps=!1,t.minFilter=Le,t},xd=`uniform sampler2D uHead; uniform vec4 uFc; vec2 headUV( vec3 p ) { vec3 q = p / uFc.x; q.y += uFc.y; float a = atan( q.x, q.z - 0.45 ) / 3.14159265; return vec2( 0.5 + 0.5 * sign( a ) * pow( abs( a ), 0.75 ), 1.0 - ( uFc.w - q.y ) / ( uFc.w - uFc.z ) ); }
`,xv=`{ vec2 hu = headUV( vP ); float hy = vP.y / uFc.x + uFc.y, on = smoothstep( uFc.z + 0.04, uFc.z + 0.22, hy ) * step( abs( vP.x / uFc.x ), 1.15 ); vec3 ph = texture2D( uHead, clamp( hu, 0.002, 0.998 ) ).rgb; vec3 own = diffuseColor.rgb * ( 0.94 + 0.1 * n1 + 0.08 * ( n2 - 0.5 ) ); float dark = 1.0 - smoothstep( 0.03, 0.12, dot( ph, vec3( 0.33 ) ) );
    ph *= 1.0 + ( n3 - 0.5 ) * 0.16 + ( n2 - 0.5 ) * 0.1; c = mix( own, ph, on ); gZ = ( ( n2 - 0.5 ) * 0.00045 + ( n3 - 0.5 ) * 0.0003 ) * ( 1.0 + dark ); gR = mix( 0.6, clamp( 0.52 - 0.1 * nose - 0.12 * exp( - pow( ( f.y - 0.55 ) * 3.0, 2.0 ) ) * face + ( n2 - 0.5 ) * 0.3 + dark * 0.3, 0.3, 0.95 ), on ); }`;function yv(i,t){let e=i.marks,n=i.face,s=vd(i),r=window.WARDM["skin_"+i.sex];return we(new ee({color:16777215,map:Io("skin_"+i.sex),roughness:.56,side:Ae,shadowSide:si}),n?"skinP":"skin",{uniforms:{...n?{uHead:{value:s},uFc:{value:new ke(n.k,n.floor,n.c.y0,n.c.y1)}}:{},uEye:{value:new Ye(...e.eyeL)},uHs:{value:e.hs},uTone:{value:Ho(t)},uMean:{value:new Ye(...r)}},vars:Ys,vertPars:qs,vert:zo,fragPars:(n?xd:"")+"uniform vec3 uEye; uniform float uHs; uniform vec3 uTone; uniform vec3 uMean; float gZ; float gR;",frag:[["color_fragment",`vec3 f = ( vP - vec3( 0.0, uEye.yz ) ) / uHs; f.x = abs( f.x ); float ex = uEye.x / uHs, face = smoothstep( -0.75, -0.45, f.z ) * smoothstep( -1.45, -1.2, f.y );
    float n1 = zF( vP * 46.0 ), n2 = zF( vP * 170.0 + 3.0 ), n3 = zN( vP * 620.0 ); vec3 tx = diffuseColor.rgb / uMean; diffuseColor.rgb = uTone * clamp( mix( vec3( dot( tx, vec3( 0.333 ) ) ), tx, 0.85 ), 0.05, 1.9 ); vec3 c = diffuseColor.rgb * ( 0.95 + 0.08 * n1 + 0.08 * ( n2 - 0.5 ) );
    vec2 q2 = ( f.xy - vec2( 0.0, -0.36 ) ) * vec2( 5.0, 4.5 ), ed = ( f.xy - vec2( ex, -0.015 ) ) * vec2( 2.6, 4.4 ); float nose = exp( - dot( q2, q2 ) ) * face; c *= 1.0 - 0.10 * exp( - dot( ed, ed ) * 1.1 ) * face;
    gZ = ( n2 - 0.5 ) * 0.0006 + ( n3 - 0.5 ) * 0.0004; gR = clamp( 0.55 - 0.13 * nose + ( n2 - 0.5 ) * 0.3, 0.25, 0.9 ); ${n?xv:""} diffuseColor.rgb = gl_FrontFacing ? c : c * 0.08;`],["roughnessmap_fragment",`@
roughnessFactor = gR;`],["normal_fragment_maps",ml],["emissivemap_fragment","float nl = dot( normal, normalize( ( viewMatrix * vec4( uSunDir, 0.0 ) ).xyz ) ); totalEmissiveRadiance += diffuseColor.rgb * vec3( 0.42, 0.13, 0.06 ) * smoothstep( -0.45, 0.05, nl ) * ( 1.0 - smoothstep( 0.05, 0.5, nl ) );"]]})}var wv=()=>dl.w||(dl.w=Me("weaveN"));function _v(i,t,e){let n=i.tex==="mine"?"male_casualsuit03":i.tex,s=window.WARDM[n],r=t?s.low:s.keep&&i.tex!=="mine"?.11:i.tex==="mine"?.33:.62,o=new ke(1,1,1,0);if(e!=null){let a=Ho(e);o.set(a.r/r,a.g/r,a.b/r,1)}return we(new ee({map:Io(i.tex),normalMap:Io(n+"N",{linear:1}),normalScale:new At(1.25,1.25),roughness:.9,side:Ae}),"wear",{uniforms:{uTint:{value:o},tW:{value:wv()},uWs:{value:t?34:26},uPin:{value:i.tex==="mine"?1:0}},vars:Ys,vertPars:qs,vert:zo,fragPars:"uniform vec4 uTint; uniform sampler2D tW; uniform float uWs; uniform float uPin; float gZ; float gN1;",frag:[["color_fragment",`if ( vC < 0.0 ) discard; vec3 t0 = diffuseColor.rgb; float l = dot( t0, vec3( 0.3, 0.59, 0.11 ) ), sat = max( t0.r, max( t0.g, t0.b ) ) - min( t0.r, min( t0.g, t0.b ) ); float keep = ( 1.0 - uTint.w );
    diffuseColor.rgb = mix( l * uTint.rgb, t0, max( keep, uPin * max( smoothstep( 0.72, 0.80, l ), smoothstep( 0.36, 0.44, sat ) ) ) ); gN1 = 1.0 - smoothstep( 2.0, 9.0, length( vViewPosition ) ); vec3 wv = texture2D( tW, vU * uWs ).xyz * 2.0 - 1.0; gZ = zF( vP * vec3( 13.0, 8.0, 13.0 ) );
    diffuseColor.rgb *= ( 1.0 - 0.22 * gN1 * ( 1.0 - wv.z ) * 2.0 ) * ( 0.92 + 0.16 * gZ ) * ( 0.8 + 0.2 * smoothstep( 0.0, 0.06, vC ) ); gZ *= 0.010;`],["normal_fragment_maps",`@
{ vec3 w2 = texture2D( tW, vU * uWs ).xyz * 2.0 - 1.0; normal = normalize( normal + ( vec3( w2.xy, 0.0 ) ) * 0.35 * gN1 ); }
`+ml],["emissivemap_fragment","{ float rim = pow( 1.0 - clamp( dot( normal, normalize( vViewPosition ) ), 0.0, 1.0 ), 4.0 ); totalEmissiveRadiance += ( diffuseColor.rgb + 0.01 ) * rim * 0.22 * skyVis( vWPos, vec3( 0.0, 1.0, 0.0 ) ); }"]]})}var Mv=(i,t)=>we(new ee({map:Io(i),roughness:.62,side:Ae}),"shoe"+(t?1:0),{vars:Ys,vertPars:qs,vert:zo,frag:[["color_fragment","if ( vC < 0.0 ) discard; "+(t?"float l = dot( diffuseColor.rgb, vec3( 0.333 ) ), toe = smoothstep( 0.150, 0.158, vP.z + ( 0.05 - vP.y ) * 0.35 ) * ( 1.0 - smoothstep( 0.055, 0.062, vP.y ) ), so = max( smoothstep( 0.034, 0.030, vP.y ), toe ); float lace = smoothstep( 0.6, 0.75, l ) * smoothstep( 0.06, 0.075, vP.y ) * smoothstep( 0.03, 0.05, vP.z ); vec3 up = vec3( 0.018, 0.034, 0.075 ) * ( 0.55 + 0.9 * l ); diffuseColor.rgb = mix( mix( up, vec3( 0.66, 0.65, 0.62 ), lace * 0.75 ), vec3( 0.68, 0.67, 0.63 ) * ( 0.8 + 0.25 * l ), so );":"")+" diffuseColor.rgb *= 0.7 + 0.3 * smoothstep( 0.0, 0.04, vP.y );"]]}),Ev=(i,t)=>we(new ee({map:Io(i),alphaTest:t?.22:.4,roughness:.6,side:Ae,alphaToCoverage:!0}),"strand"+(t?1:0),{vars:Ys,vertPars:qs,vert:zo,fragPars:"float gCov;",frag:[["alphatest_fragment",`gCov = clamp( ( diffuseColor.a - ${t?"0.22":"0.4"} ) / max( fwidth( diffuseColor.a ), 1e-4 ) + 0.75, 0.0, 1.0 ); diffuseColor.a = gCov;
@
`],["opaque_fragment",`@
gl_FragColor.a = gCov;`],...t?[]:[["emissivemap_fragment","{ vec3 a = dFdx( - vViewPosition ), b = dFdy( - vViewPosition ), T = normalize( a * dFdy( vU.x ) - b * dFdx( vU.x ) + vec3( 1e-6 ) ), L = normalize( ( viewMatrix * vec4( uSunDir, 0.0 ) ).xyz ), H = normalize( L + normalize( vViewPosition ) ); float t1 = dot( T, H ) + ( diffuseColor.g * 6.0 - 0.15 ) * 0.4, wr = clamp( dot( normal, L ) * 0.7 + 0.3, 0.0, 1.0 ); totalEmissiveRadiance += ( vec3( 0.09, 0.085, 0.08 ) * pow( max( 1.0 - t1 * t1, 0.0 ), 60.0 ) + vec3( 0.05, 0.035, 0.022 ) * pow( max( 1.0 - ( t1 + 0.16 ) * ( t1 + 0.16 ), 0.0 ), 18.0 ) ) * wr; }"]]]});function bv(i,t,e){let n=i.marks;return we(new ee({color:Ho(i.hair.color),roughness:e?.5:.68,side:e?Ae:si}),"hair"+(e?1:0),{uniforms:{uL:{value:t},uLen:{value:i.hair.len},uMid:{value:new Ye(...n.mid)},uBk:{value:new Ye(...n.back)}},vars:Ys,vertPars:qs+"uniform float uL; uniform float uLen;",vert:[["begin_vertex","vC = aC; vU = uv; vP = position; transformed += objectNormal * ( uLen * uL + 0.0012 ) * smoothstep( -0.1, 0.25, aC ); transformed.y -= uLen * uL * uL * 0.25;"]],fragPars:"uniform float uL; uniform vec3 uMid; uniform vec3 uBk; float gZ;",frag:[["color_fragment",e?"vec3 e = normalize( vP - uMid ), b = normalize( uBk - uMid ), u = normalize( cross( b, vec3( 1.0, 0.0, 0.0 ) ) ); float an = atan( e.x, dot( e, u ) ), al = dot( e, b ), s = texture2D( tN, vec2( an * 1.3, al * 0.05 ) ).r, s2 = texture2D( tN, vec2( an * 2.7, al * 0.07 ) ).g; if ( vC + ( s2 - 0.5 ) * 0.22 - 0.02 < 0.0 ) discard; gZ = ( s - 0.5 ) * 0.0011; diffuseColor.rgb *= 0.55 + 0.9 * s * ( 0.5 + s2 );":"vec3 e = normalize( vP - uMid ); vec2 hu = e.xz / ( 1.15 + e.y ) * 1.5; hu += ( zF( vP * 24.0 ) - 0.5 ) * 0.05; float s = texture2D( tN, hu * 1.9 - uL * vec2( 0.006, 0.016 ) ).r, s2 = zF( vP * 46.0 ), s3 = texture2D( tN, hu * 0.42 ).g; if ( vC + ( s2 - 0.5 ) * 0.22 - uL * 0.04 < 0.0 || s + ( s3 - 0.5 ) * 0.35 < 0.12 + uL * 0.5 ) discard; gZ = ( s - 0.5 ) * 0.0012; diffuseColor.rgb *= 0.3 + 0.75 * uL + ( s - 0.5 ) * 0.45;"],["normal_fragment_maps",ml]]})}function Sv(i,t){let e=i.face;return we(new ee({color:Ho(i.hair.color),roughness:.72}),"beard",{uniforms:{uL:{value:t},uHead:{value:vd(i)},uFc:{value:new ke(e.k,e.floor,e.c.y0,e.c.y1)}},vars:Ys,vertPars:qs+"uniform float uL;",vert:[["begin_vertex","vC = aC; vU = uv; vP = position; float ch = smoothstep( 0.04, 0.10, position.z ) * smoothstep( 1.640, 1.575, position.y ); transformed += objectNormal * ( 0.0065 + 0.005 * ch ) * uL * smoothstep( 0.0, 0.35, aC ); transformed.y -= ( 0.0045 + 0.006 * ch ) * uL * uL;"]],fragPars:xd+"uniform float uL; float gZ;",frag:[["color_fragment","if ( vC < 0.0 ) discard; vec3 ph = texture2D( uHead, headUV( vP ) ).rgb; float dk = 1.0 - smoothstep( 0.012, 0.075, dot( ph, vec3( 0.333 ) ) ); vec2 sq = vec2( atan( vP.x, vP.z ) * 9.0, vP.y * 1.6 ); sq.x += ( zF( vP * 30.0 ) - 0.5 ) * 0.5; float s = texture2D( tN, sq ).r * 0.6 + zN( vP * 900.0 ) * 0.4; if ( dk < 0.25 || s * dk < 0.2 + 0.42 * uL ) discard; gZ = ( s - 0.5 ) * 0.0009; diffuseColor.rgb = mix( ph, diffuseColor.rgb, 0.6 ) * ( 0.55 + 0.7 * uL + ( s - 0.5 ) * 0.9 );"],["normal_fragment_maps",ml]]})}function Tv(i){return we(new ee({color:Ho(i.hair.color),roughness:.62,side:Ae,alphaToCoverage:!0}),"quiff",{vars:Ys,vertPars:qs,vert:zo,fragPars:"float gCov; float gS; float gA; float h1( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }",frag:[["color_fragment","float id = floor( vC * 997.0 + 0.5 ), cx = vU.x * 9.0 + 0.25 * sin( vU.y * 7.0 + id ), k = floor( cx ), rn = h1( vec2( k + 1.0, id ) ), far = smoothstep( 0.25, 0.9, fwidth( cx ) ); gCov = max( far, clamp( ( 0.48 - 0.38 * vU.y * vU.y - abs( cx - k - 0.5 ) ) / max( fwidth( cx ), 1e-4 ) + 0.5, 0.0, 1.0 ) ); if ( gCov < 0.2 || vU.y > 0.62 + 0.4 * rn || h1( vec2( k + 7.0, id ) ) < 0.12 * ( 1.0 - far ) ) discard; gS = rn; gA = smoothstep( 0.0, 0.55, vU.y ); diffuseColor.rgb *= ( 0.6 + 0.9 * rn ) * ( 0.25 + 0.75 * gA );"],["emissivemap_fragment","{ vec3 a = dFdx( - vViewPosition ), b = dFdy( - vViewPosition ); vec3 T = a * dFdy( vU.x ) - b * dFdx( vU.x ); T = normalize( T + vec3( 1e-6 ) ); vec3 L = normalize( ( viewMatrix * vec4( uSunDir, 0.0 ) ).xyz ), V = normalize( vViewPosition ), H = normalize( L + V ); float t1 = dot( T, H ) + ( gS - 0.5 ) * 0.25, t2 = t1 + 0.16, wr = clamp( dot( normal, L ) * 0.7 + 0.3, 0.0, 1.0 ); totalEmissiveRadiance += ( vec3( 0.16, 0.155, 0.15 ) * pow( max( 1.0 - t1 * t1, 0.0 ), 90.0 ) + vec3( 0.10, 0.07, 0.05 ) * pow( max( 1.0 - t2 * t2, 0.0 ), 22.0 ) * gS ) * wr * gA; }"],["opaque_fragment",`@
gl_FragColor.a = gCov;`]]})}var md={},wi=(i,t)=>md[i]||(md[i]=t()),uf=[-1,0,1,2,1,4,5,1,7,8,0,10,11,0,13,14];function Af(i,t){let e=gf[t.who]||gf[{m3:"m2",m4:"m1"}[t.who]];t={...t,who:e.name};let n=new Jn,s=new Jn,r=e.joints.map(A=>new Ye(...A)),o=r.map(()=>new fo);n.add(s),i.add(n),o.forEach((A,g)=>{A.position.copy(r[g]),uf[g]>=0&&(A.position.sub(r[uf[g]]),o[uf[g]].add(A))}),o[0].updateMatrixWorld(!0);let a=new Ua(o);s.add(o[0]);let l=[],c=(A,g,h=!0)=>{let u=new Na(A,g);return u.bind(a,new ae),u.boundingSphere=new _n(new Ye(0,.9,0),1.4),u.castShadow=h,u.receiveShadow=!0,u.frustumCulled=!1,u.userData.move=h,s.add(u),u};for(let A of e.parts)if(A.mat==="skin")c(A.g,wi(t.who+"skin"+(t.skin||""),()=>yv(e,t.skin||A.color)));else if(A.mat==="wear"){let g=A.name==="low",h=(g?t.low:t.top)??(A.color>=0?A.color:null);c(A.g,wi("w"+A.tex+g+h,()=>_v(A,g,h)),A.name!=="cuff")}else if(A.mat==="shoe")c(A.g,wi("sh"+A.tex+!!e.face,()=>Mv(A.tex,!!e.face)));else if(A.mat==="strand"){let g=A.name!=="hairc",h=c(A.g,wi("st"+A.tex,()=>Ev(A.tex,g)),!g);g&&l.push(h)}else if(A.mat==="eye")l.push(e.face?c(A.g,wi("eye"+A.name,()=>{let g=new en,h=new Image;return pl.push(new Promise(u=>{h.onload=()=>{g.image=h,g.needsUpdate=!0,u()},h.onerror=u,h.src=e.face.eyes[A.name==="eyeL"?0:1]})),g.colorSpace=Ve,new ee({map:g,roughness:.12,envMapIntensity:.55})}),!1):c(A.g,wi("eye",()=>new ee({map:vv(),color:13485246,roughness:.1})),!1));else if(A.mat==="beard")for(let g=0,h=de(8,6);g<h;g++)l.push(c(A.g,wi(t.who+"bd"+g,()=>Sv(e,g/(h-1))),!1));else if(A.mat==="quiff"){let g=c(A.g,wi(t.who+"qf",()=>Tv(e)));g.name="quiff"}else{let g=e.face?5:7;for(let h=0;h<g;h++){let u=c(A.g,wi(t.who+"hs"+h,()=>bv(e,h/(g-1),!1)),h===g-2);h!==1&&h!==g-2&&l.push(u)}}if(t.bag!=null){let A=new ee({color:t.bag,roughness:.85}),g=new Rs,h=.135,u=.4,d=.06;g.moveTo(-h+d,0),g.lineTo(h-d,0),g.quadraticCurveTo(h,0,h,d),g.lineTo(h,u-d*1.6),g.quadraticCurveTo(h,u,h-d*1.6,u),g.lineTo(-h+d*1.6,u),g.quadraticCurveTo(-h,u,-h,u-d*1.6),g.lineTo(-h,d),g.quadraticCurveTo(-h,0,-h+d,0);let x=(y,E,S,T)=>{let C=new se(new Ir(g,{depth:E,bevelEnabled:!0,bevelSize:.02,bevelThickness:.025,bevelSegments:4}),A);C.scale.set(y,y,1),C.position.set(0,S,T),C.castShadow=C.receiveShadow=!0,C.userData.move=!0,o[1].add(C)},v=-.135-r[1].z;x(1,.1,r[1].y>1?-.02:.02,v-.125),x(.72,.035,.04,v-.185);for(let y of[-1,1]){let E=new Br([new Ye(y*.085,.36,v+.02),new Ye(y*.1,.425,v+.09),new Ye(y*.105,.37,v+.235),new Ye(y*.11,.2,v+.262),new Ye(y*.13,.06,v+.16),new Ye(y*.11,.05,v+.02)]),S=new se(new Ao(E,30,.014,6),A);S.castShadow=!0,S.userData.move=!0,o[1].add(S)}}if(t.tag){let A=wi("tag"+t.tag,()=>new ee({color:t.tag,roughness:.7})),g=-.135-r[1].z,h=(u,d)=>{let x=new se(u,d);return x.castShadow=!0,x.userData.move=!0,o[1].add(x),x};for(let u of[-1,1])h(new Ao(new Br([new Ye(u*.07,.425,g+.13),new Ye(u*.072,.37,g+.235),new Ye(u*.045,.26,g+.285),new Ye(u*.006,.13,g+.3)]),20,.006,5),A);h(new kn(.06,.085,.004),wi("card",()=>new ee({color:15921902,roughness:.4}))).position.set(0,.085,g+.302)}if(e.face){let A=r[9].clone().sub(r[8]).normalize(),g=new Jn,h=new ee({color:13225168,metalness:1,roughness:.28}),u=(E,S,T)=>{let C=new se(E,S);return C.position.y=T,C.castShadow=!0,C.userData.move=!0,g.add(C),C},d=(E,S,T,C)=>{let w=u(new on(1,1,C,40,1,!0),T,S);return w.scale.set(E*.82,1,E),w};g.quaternion.setFromUnitVectors(new Ye(0,1,0),A),g.position.copy(r[9]).sub(r[8]).addScaledVector(A,-.028),o[8].add(g),h.side=Ae;let x=.0345;for(let E=0;E<26;E++){let S=E/26*2*ff,T=u(new kn(.0035,.017,.0078),h,0);T.position.set(Math.cos(S)*x*.84,0,Math.sin(S)*x*1.02),T.rotation.y=-S}let v=u(new on(.0205,.0205,.009,40),h,0);v.rotation.z=ff/2,v.position.x=x*.84+.003;let y=u(new Xi(.0172,40),new ee({color:724241,roughness:.12}),0);y.rotation.y=ff/2,y.position.x=x*.84+.0078;for(let[E,S]of[[.009,.6],[.013,2.4]]){let T=u(new kn(4e-4,E,.0011),h,0);T.position.set(x*.84+.0082,Math.cos(S)*E/2,Math.sin(S)*E/2),T.rotation.x=S}d(x+.0025,-.02,new ee({color:15131868,roughness:.6,side:Ae}),.009),d(x+.0035,-.034,new ee({color:1319708,roughness:.6,side:Ae}),.009)}t.s&&n.scale.setScalar(t.s);let f=r[10].distanceTo(r[11]),m=r[11].distanceTo(r[12]),p=[];return n.traverse(A=>{A.isMesh&&A.userData.move&&p.push(A)}),{g:n,body:s,B:o,J:r,fine:l,ph:te(),look:0,t:te()*20,w:0,v:0,lean:0,leg:(f+m)/.8597*(t.s||1),sc:(f+m)/.8597,ank:r[12].y,mv:jn[t.move]||jn.walk,id:jn[t.idle]||jn.idle,sh:p,r:new Float32Array(3),q:new Float32Array(64)}}var jn={};for(let i in cf){let t=cf[i];jn[i]={K:t.K,dur:t.dur,stride:t.stride,q:cs(Sn(t.q,Int16Array),1/32e3),r:cs(Sn(t.r,Int16Array),1/16e3)}}function Lo(i,t,e,n){if(n<.002)return;let s=(e-Math.floor(e))*t.K,r=Math.floor(s)%t.K,o=(r+1)%t.K,a=s-Math.floor(s),l=i.q,c=t.q;for(let f=0;f<3;f++)i.r[f]+=(t.r[r*3+f]*(1-a)+t.r[o*3+f]*a)*n;for(let f=0;f<16;f++){let m=f*4,p=(r*16+f)*4,A=(o*16+f)*4,g=c[p]*c[A]+c[p+1]*c[A+1]+c[p+2]*c[A+2]+c[p+3]*c[A+3]<0?-a:a,h=c[p]*(1-a)+c[A]*g,u=c[p+1]*(1-a)+c[A+1]*g,d=c[p+2]*(1-a)+c[A+2]*g,x=c[p+3]*(1-a)+c[A+3]*g,v=l[m]*h+l[m+1]*u+l[m+2]*d+l[m+3]*x<0?-n:n;l[m]+=h*v,l[m+1]+=u*v,l[m+2]+=d*v,l[m+3]+=x*v}}var Pv=new nn,Jr=new nn,Cv=new ai,ul=new Ye,df=new Ye,pf=[new Ye,new Ye],mf=(i,t,e,n)=>i.quaternion.premultiply(Pv.setFromEuler(Cv.set(t,e,n)));function vf(i,t,e,n=0){i.t+=e,i.v+=(t-i.v)*Math.min(1,e*10);let s=i.v/i.leg;i.w+=(ui(.05,.75,s)-i.w)*Math.min(1,e*9);let r=i.w,o=ui(1.9,2.7,s),a=ui(3.1,3.8,s)*o,l=ui(1.32,1.7,s)*(1-o)*(i.mv===jn.walk?.85:.4),c=1-o-l,f=o-a,m=(i.mv.stride*c+jn.brisk.stride*l+jn.run.stride*f+jn.fast.stride*a)*i.leg*Kn(.45,1,r),p=i.ph;i.ph=(i.ph+t*e/m)%1,r<.02&&t<.05&&(i.ph=0),i.q.fill(0),i.r.fill(0),Lo(i,i.id,i.t/i.id.dur,1-r),Lo(i,i.mv,i.ph,r*c),Lo(i,jn.brisk,i.ph,r*l),Lo(i,jn.run,i.ph,r*f),Lo(i,jn.fast,i.ph,r*a);let A=i.B,g=i.J;for(let x=0;x<16;x++)A[x].quaternion.set(i.q[x*4],i.q[x*4+1],i.q[x*4+2],i.q[x*4+3]).normalize();A[0].position.set(g[0].x+i.r[0]*i.sc,g[0].y+i.r[1]*i.sc,g[0].z+i.r[2]*i.sc);let h=9;for(let x of[10,13]){ul.copy(A[x].position).applyQuaternion(A[0].quaternion).add(A[0].position),Jr.copy(A[0].quaternion).multiply(A[x].quaternion),ul.add(df.copy(A[x+1].position).applyQuaternion(Jr)),Jr.multiply(A[x+1].quaternion),ul.add(df.copy(A[x+2].position).applyQuaternion(Jr)),Jr.multiply(A[x+2].quaternion),pf[0].set(0,.005-i.ank,-.055),pf[1].set(0,.005-i.ank,.145);for(let v of pf)h=Math.min(h,ul.y+df.copy(v).applyQuaternion(Jr).y)}A[0].position.y-=h>0?h*(1-o*r):h,i.lean+=(_e(n,-1,1)*r-i.lean)*Math.min(1,e*6);let u=i.lean,d=i.look;return mf(A[1],Math.sin(i.t*1.6)*.006,u*.12,-u*(.04+.05*o)),mf(A[2],0,d*.35+u*.1,0),mf(A[3],0,d*.6+u*.14,0),i.step=r>.3&&Math.floor(p*2)!==Math.floor(i.ph*2),i.step}var Ze=i=>document.querySelector(i),fs=Ke,hs=F,Bi=Math.PI,us=(i,t)=>[Math.sin(t*Bi/180)*i,-Math.cos(t*Bi/180)*i],ds=i=>new Promise(t=>{Ze("#load").textContent=i,requestAnimationFrame(()=>setTimeout(t,10))}),gl=!!mn||matchMedia("(pointer: coarse)").matches;async function Rv(){await ds("Opening the campus\u2026");let i=window.ENV;{let P=new hs(...i.sun);P.y=0,P.normalize().multiplyScalar(Math.cos(.8)),ol.set(P.x,Math.sin(.8),P.z).normalize()}let t=Ze("#c"),e=new co({canvas:t,antialias:!0,powerPreference:"high-performance"});e.toneMapping=Vc,e.toneMappingExposure=1,e.shadowMap.enabled=!0,e.shadowMap.type=Ka,t.addEventListener("webglcontextlost",P=>{if(P.preventDefault(),mn===2)return window.fail("The graphics memory of this device is full. Close other apps and open the page again.");try{sessionStorage.nsbmBoot=9}catch{}mn?location.reload():window.fail("The graphics stopped. Please reload the page.")});let n=devicePixelRatio||1,s=Math.min(n,de(1.5,1.75,1.1)),r=de(.6,.8,.7),o=Math.min(s,de(1,1.25,.9)),a=new Rr,l=new yn(58,1,.12,3200);a.fog=new za(12372950,.00105);let c=ud(e,a,l);e.debug.onShaderError=(P,$,ct,ft)=>{console.error("shader",P.getProgramInfoLog($),P.getShaderInfoLog(ct),P.getShaderInfoLog(ft)),c.level=0};let f=()=>{e.setPixelRatio(c.level?s:o),e.setSize(innerWidth,innerHeight,!1),c.setSize(innerWidth*o,innerHeight*o),l.aspect=innerWidth/innerHeight,l.updateProjectionMatrix()};addEventListener("resize",f),f(),Bu();let m=atob(i.data),p=new Uint8Array(m.length);for(let P=0;P<m.length;P++)p[P]=m.charCodeAt(P);let A=new li(new Uint16Array(p.buffer),i.w,i.h,zn,oi);A.mapping=ro,A.magFilter=A.minFilter=Le,A.needsUpdate=!0;let g=new Pr(e);a.environment=g.fromEquirectangular(A).texture,A.dispose(),window.ENV=null;let h=Me("sky",1);h.generateMipmaps=!1,h.minFilter=Le,h.wrapT=On,h.anisotropy=1;let u=new se(new ci(2600,32,20),new Rn({side:wn,depthWrite:!1,uniforms:{map:{value:h},haze:{value:new jt(12832985)}},vertexShader:`#include <common>
void main() {
#include <begin_vertex>
#include <project_vertex>
}`,fragmentShader:`#include <common>
uniform sampler2D map; uniform vec3 haze;
void main() {
vec3 d = normalize( vWPos - cameraPosition ); vec2 u = equirectUv( d ); vec3 c = texture2D( map, vec2( u.x, clamp( ( u.y - 0.46875 ) / 0.53125, 0.002, 0.998 ) ) ).rgb; c = mix( haze, c, smoothstep( 0.0, 0.17, d.y ) );
gl_FragColor = vec4( c, 0.0 );
#include <colorspace_fragment>
}`}));u.frustumCulled=!1,u.renderOrder=-10,a.add(u);let d=new hs(12,0,-8),x=new zr(16773596,4.1),v=new zr(16777215,0),y=new zr(16777215,0);for(let[P,$,ct,ft,yt,Nt]of[[x,232,Math.min(de(4096,2048,1024),e.capabilities.maxTextureSize),330,de(-35e-5,-6e-4,-.001),de(.1,.2,.35)],[v,13,de(1024,512),45,de(-8e-4,-.0014),de(.015,.03)],[y,46,de(2048,1024),120,de(-6e-4,-.001),de(.045,.09)]]){P.castShadow=!0;let ne=P.shadow.camera;ne.left=ne.bottom=-$,ne.right=ne.top=$,ne.near=1,ne.far=ft*2,P.shadow.mapSize.set(ct,ct),P.shadow.bias=yt,P.shadow.normalBias=Nt,P.userData.d=ft,a.add(P,P.target)}let E=(P,$)=>{P.target.position.copy($),P.position.copy($).addScaledVector(ol,P.userData.d)};E(x,d),x.shadow.autoUpdate=y.shadow.autoUpdate=!1,await ds("Paving the roads\u2026");let S=Nu(a);await ds("Raising the buildings\u2026");let T=ld(a,S);await ds("Measuring the daylight\u2026"),rs.uVis.value=Dv();{let P=Qe;rs.uV0.value.set(P.x0,0,P.z0),rs.uV1.value.set(P.w,36,P.d)}await ds("Planting the gardens\u2026");let C=[...af,...bo],w=hd(a,S,T.planters,T.hedges,(P,$,ct)=>C.push([P,$,ct]));await ds("Students are arriving\u2026"),Ad();let _=4,I=new Map,N=(P,$)=>P*4096+$;for(let P of C)for(let $=Math.floor((P[0]-P[2]-.4)/_);$<=Math.floor((P[0]+P[2]+.4)/_);$++)for(let ct=Math.floor((P[1]-P[2]-.4)/_);ct<=Math.floor((P[1]+P[2]+.4)/_);ct++){let ft=N($,ct);I.has(ft)||I.set(ft,[]),I.get(ft).push(P)}let tt=Wi.c,B=fs(1140,1200),L=fs(1192,1520),H=Math.hypot(L[0]-B[0],L[1]-B[1]),V=[(L[0]-B[0])/H,(L[1]-B[1])/H];function X(P,$){let ct=.15*ui(-.06,.06,S.road(P,$)),ft=(P-B[0])*V[0]+($-B[1])*V[1],yt=(P-B[0])*V[1]-($-B[1])*V[0];return ft>0&&ft<H&&yt<-.4&&yt>-3.1?.55+.4*Math.floor((-.4-yt)/.9):Math.max(ct,S.up(P,$))}await ds("Sweeping the paths\u2026");let Y=[],lt=dd(a,S,X,C,(P,$,ct)=>Y.push([P,$,ct]));for(let P of Y){C.push(P);for(let $=Math.floor((P[0]-P[2]-.4)/_);$<=Math.floor((P[0]+P[2]+.4)/_);$++)for(let ct=Math.floor((P[1]-P[2]-.4)/_);ct<=Math.floor((P[1]+P[2]+.4)/_);ct++){let ft=N($,ct);I.has(ft)||I.set(ft,[]),I.get(ft).push(P)}}function rt(P,$=.3){for(let ft=0;ft<3;ft++){let yt=S.bld(P.x,P.z);if(yt<$){let ne=S.bld(P.x+.3,P.z)-S.bld(P.x-.3,P.z),qt=S.bld(P.x,P.z+.3)-S.bld(P.x,P.z-.3),Fe=Math.hypot(ne,qt)||1;P.x+=ne/Fe*($-yt),P.z+=qt/Fe*($-yt)}for(let[Nt,ne,qt]of I.get(N(Math.floor(P.x/_),Math.floor(P.z/_)))||[]){let Fe=P.x-Nt,An=P.z-ne,tn=Math.hypot(Fe,An),ti=qt+$;if(tn<ti){let _i=tn||1;P.x=Nt+Fe/_i*ti,P.z=ne+An/_i*ti}}}let ct=Qe;P.x=_e(P.x,ct.x0+12,ct.x0+ct.w-12),P.z=_e(P.z,ct.z0+12,222)}let pt=Af(a,{who:"hero"}),q=fs(646,1672),O={p:new hs(q[0],0,q[1]),v:new hs,ry:Bi,vy:0,y:0,air:!1},vt=[{who:"f1",top:3043187},{who:"m1",top:8007477},{who:"f3",top:12165242,skin:10119236},{who:"m2",top:3493998,low:2500396},{who:"f2",bag:3879984},{who:"m4",top:14144973,skin:11105359,bag:2046515},{who:"f3",top:14275788,low:3814706},{who:"m3"},{who:"f1",top:5522798,skin:12159590},{who:"f2",top:9275081,low:1778752,walk:[1,.3,7.1],bag:2829104},{who:"f1",top:15178382,low:1778752,walk:[1,.3,6.3],tag:2053828},{who:"m4",top:5210030,walk:[1,.288,6.7],tag:2053828},{who:"m3",top:6260400,low:2765894,walk:[2,.55,-6.2],bag:1847122,skin:9396804},{who:"f3",top:15790314,walk:[2,.55,-7],tag:2053828},{who:"m2",top:1842466,low:12034172,walk:[2,.537,-6.6],skin:11105359,tag:2053828},{who:"f1",top:16053488,low:2303533,walk:[0,.5,7],bag:12032620},{who:"m1",top:13058890,low:2765894,walk:[0,.5,6.2]}],Pt=[],Et=En[0].p,Ft=(P,$,ct)=>{let ft=[];for(let yt=P;yt<$;yt+=2){let Nt=Et[Math.max(0,yt-1)],ne=Et[Math.min(Et.length-1,yt+1)],qt=Math.hypot(ne[0]-Nt[0],ne[1]-Nt[1])||1;ft.push([Et[yt][0]-(ne[1]-Nt[1])/qt*ct,Et[yt][1]+(ne[0]-Nt[0])/qt*ct])}return ft},Lt=Et.length,Dt=[Ft(4,Lt*.42|0,6.4),Ft(Lt*.55|0,Lt-4,-6.4),Ft(Lt*.55|0,Lt-4,6.5),hn(Wt([[640,996],[760,995],[870,996]])),Ce(0,0,14.6,25,165,40),Ft(Lt*.3|0,Lt*.62|0,6.6)];lt.talk.sort((P,$)=>Math.hypot(P[0]-q[0],P[1]-q[1])-Math.hypot($[0]-q[0],$[1]-q[1])).slice(0,3).forEach(([P,$,ct],ft)=>{for(let yt of[-1,1]){let Nt=P+Math.cos(ct)*.55*yt,ne=$-Math.sin(ct)*.55*yt;vt.push({...[{who:"m1",top:4157272,low:2830138},{who:"f1",top:13214011},{who:"m4",top:8207174},{who:"m2",top:15263455,bag:2371647},{who:"f3",top:7114677},{who:"f2"}][ft*2+(yt>0?1:0)],at:[Nt,ne,Math.atan2(P-Nt,$-ne)+ht(-.25,.25)]})}}),mn&&vt.splice(9,vt.length,...mn>1?[]:[...vt.slice(9,11),...vt.filter(P=>P.at).slice(0,2)]);let st=[[4,Lt*.3|0],[Lt*.3|0,Lt*.62|0],[Lt*.62|0,Lt-4]];vt.forEach((P,$)=>{let ct=Af(a,{...P,s:ht(.97,1.04),move:["walk","walk2","walk3"][$%3],idle:$%2?"talk":"idle"});if(P.walk){let[ft,yt,Nt]=P.walk;Pt.push({h:ct,path:Ft(...st[ft],Nt),s:yt,dir:ft?1:-1,v:1.22});return}if(P.at){Pt.push({h:ct,x:P.at[0],z:P.at[1],a:P.at[2]}),C.push([P.at[0],P.at[1],.3]);return}if($<Dt.length)Pt.push({h:ct,path:Dt[$],s:te()*.8,dir:$%2?1:-1,v:ht(1.1,1.38)});else{let[ft,yt,Nt]=[[...us(15.2,135),-.97],[...us(15.2,141),2.17],[tt[0]-3,tt[1]-2,1.2]][$-Dt.length]||[5,24,0];Pt.push({h:ct,x:ft,z:yt,a:Nt}),C.push([ft,yt,.3])}});for(let P of Pt)if(P.path){P.len=[0];for(let $=1;$<P.path.length;$++)P.len.push(P.len[$-1]+Math.hypot(P.path[$][0]-P.path[$-1][0],P.path[$][1]-P.path[$-1][1]));P.T=P.len[P.len.length-1],P.s*=P.T}await ds("Letting the sun in\u2026"),await Promise.all([...Me.all,gd()]),window.TEX=window.WARD=null;{let P=new Set,$=function(){this.array=null};a.traverse(ct=>{let ft=ct.geometry;if(!(!ft||P.has(ft))){P.add(ft),ft.boundingSphere||ft.computeBoundingSphere();for(let yt of[ft.index,...Object.values(ft.attributes)])yt&&!yt.isInterleavedBufferAttribute&&yt.usage===Ea&&yt.onUpload($)}})}pt.g.position.set(O.p.x,0,O.p.z),E(v,O.p),a.traverse(P=>{P.isMesh&&P.userData.move&&(P.castShadow=!1)}),E(y,O.p),x.shadow.needsUpdate=y.shadow.needsUpdate=!0;let D=[],j=[];a.traverse(P=>{P.isMesh&&(P.userData.move?j.push(P):P.castShadow&&D.push(P))}),l.position.set(0,9,30),l.lookAt(0,6,0),u.position.copy(l.position),e.render(a,l);let K=new lo(de(256,128),{type:oi}),et=new ao(.6,3e3,K);et.position.set(0,7,0),T.water.visible=!1,u.position.set(0,7,0),a.add(et),et.update(e,a),a.remove(et),T.water.visible=!0;let z=g.fromCubemap(K.texture).texture;K.dispose(),g.dispose(),T.water.material.envMap=z,T.M.glass.envMap=z,T.water.material.needsUpdate=T.M.glass.needsUpdate=!0,a.traverse(P=>{P.isMesh&&(P.castShadow=!!P.userData.move)});let Q=O.p.clone(),J=new Nn(2,2),b=new yn(1,1,.1,.2),M=0;function G(P){if(M-=P,!(M>0||Math.hypot(O.p.x-Q.x,O.p.z-Q.z)<de(11,15))){M=de(.6,1.5),Q.copy(O.p),Q.x+=_e(O.v.x*1.5,-7,7),Q.z+=_e(O.v.z*1.5,-7,7),E(y,Q),w.around(Q,de(64,54));for(let $ of D)$.castShadow=!0;for(let $ of j)$.castShadow=!1;v.shadow.autoUpdate=!1,y.shadow.needsUpdate=!0,b.position.set(O.p.x,400,O.p.z),b.lookAt(O.p.x,900,O.p.z+1),e.setRenderTarget(J),e.render(a,b),e.setRenderTarget(null);for(let $ of D)$.castShadow=!1;for(let $ of j)$.castShadow=!0;for(let $ of Pt)$.cs=null;v.shadow.autoUpdate=!0}}let nt=(P,$,ct)=>({n:P,x:$[0],z:$[1],r:ct,ok:!1}),at=[nt("Main Gate",fs(643,1735),13),nt("Globe Garden",fs(646,1600),12),nt("Main Auditorium  A1",fs(632,1350),13),nt("Amphitheatre  A3",tt,12),nt("Student Center  B1",us(24,-139),6),nt("Pond Steps",us(16.5,214),4),nt("Library  B2",us(25,-48),7),nt("Administration  B3",us(24,76),7),nt("School of Business  C1",us(72,-8),9),nt("Faculty of Computing  C2",us(76,-59),9),nt("Engineering & Science  C3",[49,-50],10),nt("Student Hostels  D1",fs(1e3,322),16),nt("The NSBM Shop",fs(440,1652),8),nt("Recreation Center  E2",[61,65],9),nt("Canteen",[68,-37],8),nt("University Grounds",[(Hs[0][0]+Hs[2][0])/2,(Hs[0][1]+Hs[2][1])/2],20)];try{let P=JSON.parse(localStorage.nsbmTour2||"[]");at.forEach(($,ct)=>$.ok=!!P[ct])}catch{}let ut=()=>{let P=at.filter($=>$.ok).length;Ze("#count").textContent=P+" / "+at.length,Ze("#bar i").style.width=P/at.length*100+"%"};ut();let wt=0,gt=(P,$)=>{Ze("#toast b").textContent=P,Ze("#toast span").textContent=$,Ze("#toast").classList.add("on"),wt=4.5},mt=2.2,Mt=document.createElement("canvas");Mt.width=Qe.w*mt,Mt.height=Qe.d*mt;{let P=Mt.getContext("2d");P.scale(mt,mt),P.translate(-Qe.x0,-Qe.z0),P.lineJoin="round",P.fillStyle="#6f9150",P.fillRect(-300,-300,900,900);let $=(ft,yt)=>{P.fillStyle=yt,P.beginPath(),ft.forEach((Nt,ne)=>ne?P.lineTo(...Nt):P.moveTo(...Nt)),P.closePath(),P.fill()},ct=(ft,yt,Nt)=>{P.strokeStyle=Nt,P.lineWidth=yt,P.beginPath(),ft.forEach((ne,qt)=>qt?P.lineTo(...ne):P.moveTo(...ne)),P.stroke()};$(sl,"#a98d62");for(let ft of En)ft.walk&&ct(ft.p,ft.w+ft.walk*2,"#ddd0ba");for(let ft of[...il,...nl])ft.poly?$(ft.poly,"#cbbfab"):ct(ft.p,ft.w,"#cbbfab");for(let ft of En)ct(ft.p,ft.w,"#5a5a5e");for(let ft of Qi)$(ft,"#5a5a5e");for(let ft of el)$(ft,"#6f9150");$(Ce(0,0,18,0,360,40),"#ddd0ba"),$(Ce(0,0,12.7,0,360,40),"#3c8f86");for(let ft in me)$(me[ft].p.map(yt=>[yt[0]+1.2,yt[1]+1.6]),"rgba(0,0,0,.28)"),$(me[ft].p,"#f5f3ee")}let Ht=Ze("#mini"),dt=Ht.getContext("2d"),Qt=Ze("#map canvas"),Jt=Qt.getContext("2d"),Gt=!1,Ut=(P,$,ct,ft,yt)=>{P.save(),P.translate($,ct),P.rotate(ft),P.fillStyle="#fff",P.strokeStyle="#17324a",P.lineWidth=yt*.22,P.beginPath(),P.moveTo(0,-yt),P.lineTo(yt*.72,yt*.8),P.lineTo(0,yt*.38),P.lineTo(-yt*.72,yt*.8),P.closePath(),P.stroke(),P.fill(),P.restore()},It=(P,$,ct,ft,yt,Nt)=>{P.beginPath(),P.arc($,ct,yt,0,7),P.fillStyle=ft?"#2f9a57":Nt?"#ffb300":"#ffffff",P.fill(),P.lineWidth=yt*.35,P.strokeStyle="#17324a",P.stroke()},Zt=null;function Ee(){let P=Ht.width,$=1.35,ct=O.p.x,ft=O.p.z;dt.save(),dt.clearRect(0,0,P,P),dt.beginPath(),dt.arc(P/2,P/2,P/2,0,7),dt.clip(),dt.translate(P/2,P/2),dt.scale($,$),dt.rotate(xt-Bi),dt.drawImage(Mt,-(ct-Qe.x0)*mt,-(ft-Qe.z0)*mt),dt.restore();let yt=(Nt,ne)=>{let qt=xt-Bi,Fe=Math.cos(qt),An=Math.sin(qt);return[Nt*Fe-ne*An,Nt*An+ne*Fe]};for(let Nt of at){let[ne,qt]=yt((Nt.x-ct)*mt*$,(Nt.z-ft)*mt*$),Fe=Math.hypot(ne,qt),An=P/2-13;if(Fe>An){if(Nt!==Zt)continue;ne*=An/Fe,qt*=An/Fe}It(dt,P/2+ne,P/2+qt,Nt.ok,Nt===Zt?8:6,Nt===Zt)}Ut(dt,P/2,P/2,-O.ry+xt,12)}function Ue(){let P=Math.min(innerWidth*.9/Mt.width,innerHeight*.84/Mt.height);Qt.width=Mt.width*P*2,Qt.height=Mt.height*P*2,Qt.style.width=Qt.width/2+"px",Qt.style.height=Qt.height/2+"px";let $=P*2;Jt.drawImage(Mt,0,0,Qt.width,Qt.height),Jt.font="600 "+26*Math.max(.75,P)+'px "Segoe UI",Arial',Jt.textAlign="center";for(let ct of at){let ft=(ct.x-Qe.x0)*mt*$,yt=(ct.z-Qe.z0)*mt*$;It(Jt,ft,yt,ct.ok,9,ct===Zt),Jt.lineWidth=6,Jt.strokeStyle="rgba(20,36,48,.85)",Jt.strokeText(ct.n,ft,yt-18),Jt.fillStyle="#fff",Jt.fillText(ct.n,ft,yt-18)}Ut(Jt,(O.p.x-Qe.x0)*mt*$,(O.p.z-Qe.z0)*mt*$,Bi-O.ry,20)}let Vt={},_t=!1,k=!1,xt=Bi,bt=.16,Ot=3.6,kt=3.6,he=!1,xe=!1,ze=null,an=(P,$,ct=.0023)=>{xt-=P*ct,bt=_e(bt+$*ct,xe?-1.3:-.35,1.25)},ye=P=>{P==="KeyV"&&(xe=!xe),P==="KeyM"&&(Gt=!Gt,Ze("#map").classList.toggle("on",Gt),Gt&&Ue()),P==="KeyH"&&document.body.classList.toggle("clean"),P==="Space"&&!O.air&&(O.vy=3.7,O.air=!0),P==="KeyG"&&(_t=!0,c.level=c.level?0:c.ok?de(2,1):0,o=Math.min(s,c.level?de(1,1.25,1):de(.85,1,.8)),f(),w.setNear(c.level?de(1,.6):de(.65,.4)),gt(c.level?"Best graphics":"Fast graphics",gl?"Tap HD to change":"Press G to change"))};addEventListener("keydown",P=>{(P.code==="Space"||P.code.startsWith("Arrow"))&&P.preventDefault(),!P.repeat&&he&&ye(P.code),Vt[P.code]=!0}),addEventListener("keyup",P=>Vt[P.code]=!1),addEventListener("blur",()=>{for(let P in Vt)Vt[P]=!1});let je=!1;t.addEventListener("mousedown",()=>{if(he&&(je=!0,document.pointerLockElement!==t))try{let P=t.requestPointerLock();P&&P.catch&&P.catch(()=>{})}catch{}}),addEventListener("mouseup",()=>je=!1),addEventListener("mousemove",P=>{he&&(je||document.pointerLockElement===t)&&an(P.movementX,P.movementY)}),addEventListener("wheel",P=>{he&&(Ot=_e(Ot*(1+Math.sign(P.deltaY)*.12),1.7,11))},{passive:!0});let dn={},Li=Ze("#stick"),No=Ze("#stick i"),ps=()=>Object.values(dn).filter(P=>!P.move),qi=0,ms=(P,$,ct=0,ft=0)=>{Li.style.left=P+"px",Li.style.top=$+"px",Li.style.bottom="auto";let yt=Math.max(1,Math.hypot(ct,ft)/46);No.style.transform=`translate(${ct/yt}px,${ft/yt}px)`},Uo=()=>{Li.style.left=Li.style.top=Li.style.bottom=No.style.transform=""};t.addEventListener("touchstart",P=>{P.preventDefault();for(let $ of P.changedTouches){let ct=$.clientX<innerWidth*.45&&!Object.values(dn).some(ft=>ft.move);dn[$.identifier]={x:$.clientX,y:$.clientY,x0:$.clientX,y0:$.clientY,move:ct},ct&&ms($.clientX,$.clientY)}qi=0},{passive:!1}),t.addEventListener("touchmove",P=>{if(P.preventDefault(),!he)return;for(let ct of P.changedTouches){let ft=dn[ct.identifier];if(!ft)continue;let yt=ct.clientX-ft.x0,Nt=ct.clientY-ft.y0,ne=Math.hypot(yt,Nt);if(ft.move){let qt=ne>55?1/ne:.01818181818181818;ze=[yt*qt,Nt*qt,ne>95],ms(ft.x0,ft.y0,yt,Nt)}else ps().length<2&&an(ct.clientX-ft.x,ct.clientY-ft.y,.005);ft.x=ct.clientX,ft.y=ct.clientY}let $=ps();if($.length>1){let ct=Math.hypot($[0].x-$[1].x,$[0].y-$[1].y);qi&&(Ot=_e(Ot*qi/Math.max(ct,1),1.7,11)),qi=ct}},{passive:!1});for(let P of["touchend","touchcancel"])t.addEventListener(P,$=>{for(let ct of $.changedTouches)dn[ct.identifier]?.move&&(ze=null,Uo()),delete dn[ct.identifier];qi=0});if(gl){document.body.classList.add("touch");let P=($,ct)=>Ze($).addEventListener("pointerdown",ft=>{ft.preventDefault(),he&&ct()});P("#bRun",()=>{k=!k,Ze("#bRun").classList.toggle("on",k)}),P("#bJump",()=>ye("Space")),P("#bView",()=>ye("KeyV")),P("#bMap",()=>ye("KeyM")),P("#bHD",()=>ye("KeyG")),P("#map",()=>Gt&&ye("KeyM"))}let Te=null,Ks=null;function Al(){try{Te=new(window.AudioContext||window.webkitAudioContext),Ks=Te.createBuffer(1,Te.sampleRate*2,Te.sampleRate);let P=Ks.getChannelData(0);for(let yt=0;yt<P.length;yt++)P[yt]=Math.random()*2-1;let $=Te.createBufferSource(),ct=Te.createBiquadFilter(),ft=Te.createGain();$.buffer=Ks,$.loop=!0,ct.type="lowpass",ct.frequency.value=420,ft.gain.value=.012,$.connect(ct).connect(ft).connect(Te.destination),$.start()}catch{Te=null}}function vl(P,$){if(!Te)return;let ct=Te.createBufferSource(),ft=Te.createBiquadFilter(),yt=Te.createGain(),Nt=Te.currentTime;ct.buffer=Ks,ft.type="bandpass",ft.frequency.value=$?520+Math.random()*200:1050+Math.random()*500,ft.Q.value=.8,yt.gain.setValueAtTime(0,Nt),yt.gain.linearRampToValueAtTime((P?.11:.055)*($?.8:1),Nt+.006),yt.gain.exponentialRampToValueAtTime(4e-4,Nt+($?.13:.085)),ct.connect(ft).connect(yt).connect(Te.destination),ct.start(Nt,Math.random()*1.5,.2)}function R(){if(!Te)return;let P=Te.currentTime,$=2300+Math.random()*1900,ct=2+Math.floor(Math.random()*4),ft=Te.createStereoPanner?Te.createStereoPanner():null;ft&&(ft.pan.value=Math.random()*1.6-.8,ft.connect(Te.destination));for(let yt=0;yt<ct;yt++){let Nt=Te.createOscillator(),ne=Te.createGain(),qt=P+yt*.16;Nt.frequency.setValueAtTime($,qt),Nt.frequency.exponentialRampToValueAtTime($*(1.15+Math.random()*.3),qt+.06),Nt.frequency.exponentialRampToValueAtTime($*.9,qt+.12),ne.gain.setValueAtTime(0,qt),ne.gain.linearRampToValueAtTime(.013,qt+.02),ne.gain.exponentialRampToValueAtTime(2e-4,qt+.13),Nt.connect(ne).connect(ft||Te.destination),Nt.start(qt),Nt.stop(qt+.15)}}Ze("#go").onclick=()=>{if(he=!0,Ze("#title").classList.add("off"),document.body.classList.add("play"),Al(),setTimeout(()=>{try{sessionStorage.nsbmBoot=0}catch{}},2e4),gl){try{let $=document.documentElement.requestFullscreen?.({navigationUI:"hide"});$&&$.catch(()=>{})}catch{}let P=()=>navigator.wakeLock?.request("screen").catch(()=>{});P(),addEventListener("visibilitychange",()=>document.hidden||P())}if(!gl)try{let P=t.requestPointerLock();P&&P.catch&&P.catch(()=>{})}catch{}gt("Welcome to campus","Find all "+at.length+" places. The yellow dot shows the next one.")},Ze("#load").style.display="none",Ze("#go").style.display="";let W=new _n(new hs,1.3),it=new Cs,ot=new ae,Z=new hs,Tt=new hs,Rt=new hs,Xt=performance.now(),Yt=0,re=0,ie=0,oe=3,Pe=0,$e=X(O.p.x,O.p.z);O.y=$e;let Xe=3;function $n(P){Pe+=P,rs.uTime.value=Pe,S.fountain.value=Pe;let $=l.aspect<1?58+(1-l.aspect)*26:58,ct=0,ft=0;he&&(ct=(Vt.KeyD||Vt.ArrowRight?1:0)-(Vt.KeyA||Vt.ArrowLeft?1:0),ft=(Vt.KeyW||Vt.ArrowUp?1:0)-(Vt.KeyS||Vt.ArrowDown?1:0),ze&&(ct=ze[0],ft=-ze[1]));let yt=Math.min(1,Math.hypot(ct,ft)),Nt=Vt.ShiftLeft||Vt.ShiftRight||ze&&(ze[2]||k),ne=yt*(Nt?4:1.42),qt=Math.sin(xt),Fe=Math.cos(xt);Rt.set(0,0,0),yt>.05&&Rt.set(qt*ft-Fe*ct,0,Fe*ft+qt*ct).normalize().multiplyScalar(ne);let An=Math.min(1,P*(yt>.05?4.5:6.5));O.v.x+=(Rt.x-O.v.x)*An,O.v.z+=(Rt.z-O.v.z)*An,yt<=.05&&Math.hypot(O.v.x,O.v.z)<.04&&O.v.set(0,0,0);let tn=O.p.x,ti=O.p.z;O.p.x+=O.v.x*P,O.p.z+=O.v.z*P,rt(O.p);let _i=X(O.p.x,O.p.z);_i>O.y+.62&&(O.p.x=tn,O.p.z=ti,_i=X(tn,ti));let Zs=Math.hypot(O.p.x-tn,O.p.z-ti)/Math.max(P,.001);O.air?(O.vy-=10.5*P,O.y+=O.vy*P,O.y<=_i&&O.vy<0&&(O.y=_i,O.air=!1)):O.y+=(_i-O.y)*Math.min(1,P*14);let xf=0;if(xe)O.ry=xt;else if(yt>.05){let Bt=Math.atan2(Rt.x,Rt.z)-O.ry;Bt=Math.atan2(Math.sin(Bt),Math.cos(Bt)),xf=_e(Bt,-1,1),O.ry+=Bt*Math.min(1,P*6.5)}pt.g.position.set(O.p.x,O.y,O.p.z),pt.g.rotation.y=O.ry;let yf=Math.atan2(Math.sin(xt-O.ry),Math.cos(xt-O.ry));pt.look+=((Math.abs(yf)<1.7&&yt<.05?_e(yf,-.75,.75):0)-pt.look)*Math.min(1,P*4),vf(pt,Math.min(Zs,5.4),P,xf)&&Zs>.4&&!O.air&&vl(Nt,S.road(O.p.x,O.p.z)>0&&S.cream(O.p.x,O.p.z)>0&&S.cob(O.p.x,O.p.z)>0),pt.body.visible=!xe;for(let Bt of Pt){let Tn=0;if(Bt.path){Tn=Math.hypot(Bt.h.g.position.x-O.p.x,Bt.h.g.position.z-O.p.z)<1.1?0:Bt.v,Bt.s+=Bt.dir*Tn*P,Bt.s>Bt.T-.5&&(Bt.s=Bt.T-.5,Bt.dir=-1),Bt.s<.5&&(Bt.s=.5,Bt.dir=1);let bi=1;for(;bi<Bt.len.length-1&&Bt.len[bi]<Bt.s;)bi++;let js=Bt.path[bi-1],Oo=Bt.path[bi],wf=(Bt.s-Bt.len[bi-1])/(Bt.len[bi]-Bt.len[bi-1]||1);Bt.x=Kn(js[0],Oo[0],wf),Bt.z=Kn(js[1],Oo[1],wf);let xl=Math.atan2((Oo[0]-js[0])*Bt.dir,(Oo[1]-js[1])*Bt.dir),ko=xl-(Bt.a??xl);ko=Math.atan2(Math.sin(ko),Math.cos(ko)),Bt.a=(Bt.a??xl)+ko*Math.min(1,P*5)}let Mi=Math.hypot(Bt.x-l.position.x,Bt.z-l.position.z);if(W.center.set(Bt.x,X(Bt.x,Bt.z)+.9,Bt.z),Bt.h.g.visible=Mi<de(95,60)&&(Mi<12||it.intersectsSphere(W)),!Bt.h.g.visible)continue;let Ei=Math.hypot(Bt.x-O.p.x,Bt.z-O.p.z)<16;if(Bt.cs!==Ei){Bt.cs=Ei;for(let Pn of Bt.h.sh)Pn.castShadow=Ei}for(let Pn of Bt.h.fine)Pn.visible=Mi<de(8,4.5);Bt.h.g.position.set(Bt.x,X(Bt.x,Bt.z),Bt.z),Bt.h.g.rotation.y=Bt.a,vf(Bt.h,Tn,P)}if(!he)l.position.set(6+13*Math.sin(Pe*.07),12.5+1.5*Math.sin(Pe*.11),47),l.lookAt(0,7.5,-10);else{$e+=(O.y-$e)*Math.min(1,P*9),Tt.set(Math.sin(xt)*Math.cos(bt),-Math.sin(bt),Math.cos(xt)*Math.cos(bt));let Bt=1.5;if(xe)l.position.set(O.p.x+qt*.12,O.y+1.64+Math.sin(pt.ph*4*Bi)*.018*pt.w,O.p.z+Fe*.12),l.lookAt(Rt.copy(l.position).add(Tt));else{let Mi=.38*_e(Ot/3.6,.6,1.3);Z.set(O.p.x-Fe*Mi,$e+Bt,O.p.z+qt*Mi),S.bld(Z.x,Z.z)<.3&&Z.set(O.p.x,$e+Bt,O.p.z);let Ei=Ot;for(let Pn=.3;Pn<=Ot;Pn+=.2){let bi=Z.x-Tt.x*Pn,js=Z.z-Tt.z*Pn;if(S.bld(bi,js)<.3){Ei=Math.max(.6,Pn-.3);break}}kt+=(Ei-kt)*Math.min(1,P*(Ei<kt?22:4)),l.position.copy(Z).addScaledVector(Tt,-kt),l.position.y=Math.max(l.position.y,X(l.position.x,l.position.z)+.22),l.lookAt(Rt.copy(Z).addScaledVector(Tt,6))}let Tn=$+7*ui(2.4,4,Zs);Math.abs(l.fov-Tn)>.05&&(l.fov+=(Tn-l.fov)*Math.min(1,P*4),l.updateProjectionMatrix())}u.position.copy(l.position);let Bv=v.shadow.camera,Fo=26/1024;if(Rt.copy(O.p),Rt.y=O.y,Rt.x=Math.round(Rt.x/Fo/8)*Fo*8,Rt.z=Math.round(Rt.z/Fo/8)*Fo*8,E(v,Rt),l.updateMatrixWorld(),it.setFromProjectionMatrix(ot.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse)),lt.update(P),w.update(l.position,he?O.p:l.position,it,l),ie-=P,wt>0&&(wt-=P)<=0&&Ze("#toast").classList.remove("on"),he&&ie<0){ie=.1,Zt=null;let Bt=1e9;for(let Tn of at){let Mi=Math.hypot(Tn.x-O.p.x,Tn.z-O.p.z);if(!Tn.ok&&Mi<Tn.r){Tn.ok=!0;try{localStorage.nsbmTour2=JSON.stringify(at.map(Pn=>+Pn.ok))}catch{}ut();let Ei=at.filter(Pn=>Pn.ok).length;gt(Tn.n,Ei===at.length?"That was the last one. You know the whole campus now!":"Found "+Ei+" of "+at.length)}!Tn.ok&&Mi<Bt&&(Bt=Mi,Zt=Tn)}Ze("#next").textContent=Zt?Zt.n+" \xB7 "+Math.round(Bt)+" m":"All places found",Ee(),Gt&&Ue()}oe-=P,oe<0&&(oe=ht(2.5,8),R())}function Ne(P){if(requestAnimationFrame(Ne),mn&&P-Xt<14.5)return;let $=(P-Xt)/1e3;Xt=P;let ct=Math.min($,.05);if(G(ct),$n(ct),c.render(),$<.25&&(Yt+=$,re++),re>=50){let ft=Yt/re;if(Yt=re=0,mn){if(_t)return;ft>1/27&&o>r?(o=Math.max(r,o-.15),f(),o<1.05&&w.setNear(.35)):ft<1/52&&o<s&&Xe>0&&Pe>12&&(Xe--,o=Math.min(s,o+.15),f())}else ft>1/34&&!_t?(o<=.86&&c.level>1?c.level=1:o>.62?(o=Math.max(.6,o-.13),f()):c.level&&(c.level=0,f()),o<.9&&w.setNear(.65)):ft<1/56&&o<s&&Xe>0&&Pe>12&&(Xe--,o=Math.min(s,o+.1),f())}}mn&&w.setNear(de(1,.5,.3)),addEventListener("visibilitychange",()=>{Xt=performance.now(),Yt=re=0,Te&&(document.hidden?Te.suspend():Te.resume())}),requestAnimationFrame(Ne)}function Dv(){let{x0:i,z0:t,w:e,d:n}=Qe,s=2.5,r=Math.round(e/s),o=Math.round(n/s),a=12,l=new Float32Array(r*o),c=new Set(["PORCH","SAIL","SH1","SH2","SH3","CAN2"]);for(let g in me){if(c.has(g))continue;let h=me[g].p,u=h.map(S=>S[0]),d=h.map(S=>S[1]),x=Math.max(0,Math.floor((Math.min(...u)-i)/s)),v=Math.min(r-1,Math.ceil((Math.max(...u)-i)/s)),y=Math.max(0,Math.floor((Math.min(...d)-t)/s)),E=Math.min(o-1,Math.ceil((Math.max(...d)-t)/s));for(let S=y;S<=E;S++)for(let T=x;T<=v;T++){let C=i+(T+.5)*s,w=t+(S+.5)*s,_=!1;for(let I=0,N=h.length-1;I<h.length;N=I++)h[I][1]>w!=h[N][1]>w&&C<(h[N][0]-h[I][0])*(w-h[I][1])/(h[N][1]-h[I][1])+h[I][0]&&(_=!_);_&&(l[S*r+T]=Math.max(l[S*r+T],me[g].h))}}let f=[],m=[1.2,2.2,3.6,5.2,7.5,10.5,14.5];for(let g=0;g<12;g++)f.push([Math.cos(g/12*2*Bi),Math.sin(g/12*2*Bi)]);let p=new Float32Array(r*o*a);for(let g=0;g<a;g++){let h=(g+.5)*3,u=g*r*o;for(let d=0;d<o;d++)for(let x=0;x<r;x++){if(l[d*r+x]>h){p[u+d*r+x]=-1;continue}let v=0;for(let[y,E]of f){let S=0;for(let T of m){let C=Math.round(x+y*T),w=Math.round(d+E*T);if(C<0||w<0||C>=r||w>=o)break;let _=l[w*r+C]-h;if(_>0){let I=_/(T*s);I>S&&(S=I)}}v+=1-S*S/(1+S*S)}p[u+d*r+x]=v/12}for(let d=0;d<3;d++){let x=p.slice(u,u+r*o);for(let v=1;v<o-1;v++)for(let y=1;y<r-1;y++){let E=v*r+y;if(x[E]>=0)continue;let S=0,T=0;for(let C of[-1,1,-r,r])x[E+C]>=0&&(S+=x[E+C],T++);T&&(p[u+E]=S/T)}}}let A=new Ps(Uint8Array.from(p,g=>g<0?90:g*255),r,o,a);return A.format=xo,A.type=Yn,A.minFilter=A.magFilter=Le,A.unpackAlignment=1,A.needsUpdate=!0,A.onUpdate=()=>A.image=null,A}Rv().catch(i=>window.fail(i));})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
