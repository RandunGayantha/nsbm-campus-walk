(()=>{var ip=0,jf=1,sp=2;var yl=1,rp=2,es=3,mi=0,Rn=1,ge=2;var _s=0,Nr=1,$f=2,th=3,eh=4,op=5,ks=100,ap=101,lp=102,nh=103,ih=104,cp=200,fp=201,hp=202,up=203,Rc=204,Dc=205,dp=206,pp=207,mp=208,gp=209,Ap=210,vp=211,xp=212,yp=213,wp=214,_p=0,Mp=1,Ep=2,Ga=3,bp=4,Sp=5,Tp=6,Pp=7,zu=0,Cp=1,Rp=2,Ms=0,Dp=1,Bp=2,Lp=3,Ip=4,gf=5,Hp=6,sh="attached",zp="detached",Nu=300,Or=301,kr=302,Po=303,Bc=304,wl=306,gi=1e3,Qn=1001,Lc=1002,wn=1003,rh=1004;var Jl=1005;var De=1006,Np=1007;var Js=1008;var ni=1009,Up=1010,Fp=1011,Af=1012,Uu=1013,Ni=1014,ss=1015,Jn=1016,Fu=1017,Ou=1018,Vs=1020,Op=1021,Gn=1023,kp=1024,Gp=1025,Xs=1026,Gr=1027,to=1028,ku=1029,Vp=1030,Gu=1031,Vu=1033,Yl=33776,ql=33777,Kl=33778,Zl=33779,oh=35840,ah=35841,lh=35842,ch=35843,Xu=36196,fh=37492,hh=37496,uh=37808,dh=37809,ph=37810,mh=37811,gh=37812,Ah=37813,vh=37814,xh=37815,yh=37816,wh=37817,_h=37818,Mh=37819,Eh=37820,bh=37821,jl=36492,Sh=36494,Th=36495,Xp=36283,Ph=36284,Ch=36285,Rh=36286;var Va=2300,Xa=2301,$l=2302,Dh=2400,Bh=2401,Lh=2402;var Wu=3e3,Ws=3001,Wp=3200,vf=3201,Qu=0,Qp=1,ti="",Qe="srgb",os="srgb-linear",xf="display-p3",_l="display-p3-linear",Wa="linear",Ve="srgb",Qa="rec709",Ja="p3";var gr=7680;var Ih=519,Jp=512,Yp=513,qp=514,Ju=515,Kp=516,Zp=517,jp=518,$p=519,Ya=35044,yf=35048;var Hh="300 es",Ic=1035,rs=2e3,qa=2001,Es=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tc=Math.PI/180,Hc=180/Math.PI;function tr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function on(i,t,e){return Math.max(t,Math.min(e,i))}function t0(i,t){return(i%t+t)%t}function ec(i,t,e){return(1-e)*i+e*t}function zh(i){return(i&i-1)===0&&i!==0}function zc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ao(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function kn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var mt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(on(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pe=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],m=n[7],p=n[2],A=n[5],g=n[8],h=s[0],u=s[3],d=s[6],x=s[1],v=s[4],y=s[7],E=s[2],b=s[5],T=s[8];return r[0]=o*h+a*x+l*E,r[3]=o*u+a*v+l*b,r[6]=o*d+a*y+l*T,r[1]=c*h+f*x+m*E,r[4]=c*u+f*v+m*b,r[7]=c*d+f*y+m*T,r[2]=p*h+A*x+g*E,r[5]=p*u+A*v+g*b,r[8]=p*d+A*y+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],m=f*o-a*c,p=a*l-f*r,A=c*r-o*l,g=e*m+n*p+s*A;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let h=1/g;return t[0]=m*h,t[1]=(s*c-f*n)*h,t[2]=(a*n-s*o)*h,t[3]=p*h,t[4]=(f*e-s*l)*h,t[5]=(s*r-a*e)*h,t[6]=A*h,t[7]=(n*l-c*e)*h,t[8]=(o*e-n*r)*h,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(nc.makeScale(t,e)),this}rotate(t){return this.premultiply(nc.makeRotation(-t)),this}translate(t,e){return this.premultiply(nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nc=new pe;function Yu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ka(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function e0(){let i=Ka("canvas");return i.style.display="block",i}var Nh={};function Eo(i){i in Nh||(Nh[i]=!0,console.warn(i))}var Uh=new pe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Fh=new pe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ua={[os]:{transfer:Wa,primaries:Qa,toReference:i=>i,fromReference:i=>i},[Qe]:{transfer:Ve,primaries:Qa,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[_l]:{transfer:Wa,primaries:Ja,toReference:i=>i.applyMatrix3(Fh),fromReference:i=>i.applyMatrix3(Uh)},[xf]:{transfer:Ve,primaries:Ja,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Fh),fromReference:i=>i.applyMatrix3(Uh).convertLinearToSRGB()}},n0=new Set([os,_l]),Ie={enabled:!0,_workingColorSpace:os,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!n0.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=ua[t].toReference,s=ua[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return ua[i].primaries},getTransfer:function(i){return i===ti?Wa:ua[i].transfer}};function Ur(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ic(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ar,Za=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ar===void 0&&(Ar=Ka("canvas")),Ar.width=t.width,Ar.height=t.height;let n=Ar.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ar}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ka("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ur(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ur(e[n]/255)*255):e[n]=Ur(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},i0=0,ja=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=tr(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sc(s[o].image)):r.push(sc(s[o]))}else r=sc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function sc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var s0=0,an=class i extends Es{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qn,s=Qn,r=De,o=Js,a=Gn,l=ni,c=i.DEFAULT_ANISOTROPY,f=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=tr(),this.name="",this.source=new ja(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof f=="string"?this.colorSpace=f:(Eo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=f===Ws?Qe:ti),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gi:t.x=t.x-Math.floor(t.x);break;case Qn:t.x=t.x<0?0:1;break;case Lc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gi:t.y=t.y-Math.floor(t.y);break;case Qn:t.y=t.y<0?0:1;break;case Lc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Eo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Qe?Ws:Wu}set encoding(t){Eo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Ws?Qe:ti}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Nu;an.DEFAULT_ANISOTROPY=1;var Ne=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],m=l[8],p=l[1],A=l[5],g=l[9],h=l[2],u=l[6],d=l[10];if(Math.abs(f-p)<.01&&Math.abs(m-h)<.01&&Math.abs(g-u)<.01){if(Math.abs(f+p)<.1&&Math.abs(m+h)<.1&&Math.abs(g+u)<.1&&Math.abs(c+A+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(A+1)/2,E=(d+1)/2,b=(f+p)/4,T=(m+h)/4,C=(g+u)/4;return v>y&&v>E?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=b/n,r=T/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=C/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=T/r,s=C/r),this.set(n,s,r,e),this}let x=Math.sqrt((u-g)*(u-g)+(m-h)*(m-h)+(p-f)*(p-f));return Math.abs(x)<.001&&(x=1),this.x=(u-g)/x,this.y=(m-h)/x,this.z=(p-f)/x,this.w=Math.acos((c+A+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nc=class extends Es{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(Eo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ws?Qe:ti),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:De,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new an(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ja(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends Nc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},$a=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ys=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],m=n[s+3],p=r[o+0],A=r[o+1],g=r[o+2],h=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=m;return}if(a===1){t[e+0]=p,t[e+1]=A,t[e+2]=g,t[e+3]=h;return}if(m!==h||l!==p||c!==A||f!==g){let u=1-a,d=l*p+c*A+f*g+m*h,x=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let E=Math.sqrt(v),b=Math.atan2(E,d*x);u=Math.sin(u*b)/E,a=Math.sin(a*b)/E}let y=a*x;if(l=l*u+p*y,c=c*u+A*y,f=f*u+g*y,m=m*u+h*y,u===1-a){let E=1/Math.sqrt(l*l+c*c+f*f+m*m);l*=E,c*=E,f*=E,m*=E}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],m=r[o],p=r[o+1],A=r[o+2],g=r[o+3];return t[e]=a*g+f*m+l*A-c*p,t[e+1]=l*g+f*p+c*m-a*A,t[e+2]=c*g+f*A+a*p-l*m,t[e+3]=f*g-a*m-l*p-c*A,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),m=a(r/2),p=l(n/2),A=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*f*m+c*A*g,this._y=c*A*m-p*f*g,this._z=c*f*g+p*A*m,this._w=c*f*m-p*A*g;break;case"YXZ":this._x=p*f*m+c*A*g,this._y=c*A*m-p*f*g,this._z=c*f*g-p*A*m,this._w=c*f*m+p*A*g;break;case"ZXY":this._x=p*f*m-c*A*g,this._y=c*A*m+p*f*g,this._z=c*f*g+p*A*m,this._w=c*f*m-p*A*g;break;case"ZYX":this._x=p*f*m-c*A*g,this._y=c*A*m+p*f*g,this._z=c*f*g-p*A*m,this._w=c*f*m+p*A*g;break;case"YZX":this._x=p*f*m+c*A*g,this._y=c*A*m+p*f*g,this._z=c*f*g-p*A*m,this._w=c*f*m-p*A*g;break;case"XZY":this._x=p*f*m-c*A*g,this._y=c*A*m-p*f*g,this._z=c*f*g+p*A*m,this._w=c*f*m+p*A*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],m=e[10],p=n+a+m;if(p>0){let A=.5/Math.sqrt(p+1);this._w=.25/A,this._x=(f-l)*A,this._y=(r-c)*A,this._z=(o-s)*A}else if(n>a&&n>m){let A=2*Math.sqrt(1+n-a-m);this._w=(f-l)/A,this._x=.25*A,this._y=(s+o)/A,this._z=(r+c)/A}else if(a>m){let A=2*Math.sqrt(1+a-n-m);this._w=(r-c)/A,this._x=(s+o)/A,this._y=.25*A,this._z=(l+f)/A}else{let A=2*Math.sqrt(1+m-n-a);this._w=(o-s)/A,this._x=(r+c)/A,this._y=(l+f)/A,this._z=.25*A}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(on(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let A=1-e;return this._w=A*o+e*this._w,this._x=A*n+e*this._x,this._y=A*s+e*this._y,this._z=A*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,a),m=Math.sin((1-e)*f)/c,p=Math.sin(e*f)/c;return this._w=o*m+this._w*p,this._x=n*m+this._x*p,this._y=s*m+this._y*p,this._z=r*m+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),f=2*(a*e-r*s),m=2*(r*n-o*e);return this.x=e+l*c+o*m-a*f,this.y=n+l*f+a*c-r*m,this.z=s+l*m+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rc.copy(this).projectOnVector(t),this.sub(rc)}reflect(t){return this.sub(rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(on(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rc=new O,Oh=new ln,Ui=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),da.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),da.copy(n.boundingBox)),da.applyMatrix4(t.matrixWorld),this.union(da)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vo),pa.subVectors(this.max,vo),vr.subVectors(t.a,vo),xr.subVectors(t.b,vo),yr.subVectors(t.c,vo),As.subVectors(xr,vr),vs.subVectors(yr,xr),zs.subVectors(vr,yr);let e=[0,-As.z,As.y,0,-vs.z,vs.y,0,-zs.z,zs.y,As.z,0,-As.x,vs.z,0,-vs.x,zs.z,0,-zs.x,-As.y,As.x,0,-vs.y,vs.x,0,-zs.y,zs.x,0];return!oc(e,vr,xr,yr,pa)||(e=[1,0,0,0,1,0,0,0,1],!oc(e,vr,xr,yr,pa))?!1:(ma.crossVectors(As,vs),e=[ma.x,ma.y,ma.z],oc(e,vr,xr,yr,pa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ki=[new O,new O,new O,new O,new O,new O,new O,new O],ui=new O,da=new Ui,vr=new O,xr=new O,yr=new O,As=new O,vs=new O,zs=new O,vo=new O,pa=new O,ma=new O,Ns=new O;function oc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ns.fromArray(i,r);let a=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),l=t.dot(Ns),c=e.dot(Ns),f=n.dot(Ns);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var r0=new Ui,xo=new O,ac=new O,Dn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):r0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xo.subVectors(t,this.center);let e=xo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ac.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xo.copy(t.center).add(ac)),this.expandByPoint(xo.copy(t.center).sub(ac))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Zi=new O,lc=new O,ga=new O,xs=new O,cc=new O,Aa=new O,fc=new O,Co=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zi.copy(this.origin).addScaledVector(this.direction,e),Zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){lc.copy(t).add(e).multiplyScalar(.5),ga.copy(e).sub(t).normalize(),xs.copy(this.origin).sub(lc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ga),a=xs.dot(this.direction),l=-xs.dot(ga),c=xs.lengthSq(),f=Math.abs(1-o*o),m,p,A,g;if(f>0)if(m=o*l-a,p=o*a-l,g=r*f,m>=0)if(p>=-g)if(p<=g){let h=1/f;m*=h,p*=h,A=m*(m+o*p+2*a)+p*(o*m+p+2*l)+c}else p=r,m=Math.max(0,-(o*p+a)),A=-m*m+p*(p+2*l)+c;else p=-r,m=Math.max(0,-(o*p+a)),A=-m*m+p*(p+2*l)+c;else p<=-g?(m=Math.max(0,-(-o*r+a)),p=m>0?-r:Math.min(Math.max(-r,-l),r),A=-m*m+p*(p+2*l)+c):p<=g?(m=0,p=Math.min(Math.max(-r,-l),r),A=p*(p+2*l)+c):(m=Math.max(0,-(o*r+a)),p=m>0?r:Math.min(Math.max(-r,-l),r),A=-m*m+p*(p+2*l)+c);else p=o>0?-r:r,m=Math.max(0,-(o*p+a)),A=-m*m+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(lc).addScaledVector(ga,p),A}intersectSphere(t,e){Zi.subVectors(t.center,this.origin);let n=Zi.dot(this.direction),s=Zi.dot(Zi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),f>=0?(r=(t.min.y-p.y)*f,o=(t.max.y-p.y)*f):(r=(t.max.y-p.y)*f,o=(t.min.y-p.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-p.z)*m,l=(t.max.z-p.z)*m):(a=(t.max.z-p.z)*m,l=(t.min.z-p.z)*m),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Zi)!==null}intersectTriangle(t,e,n,s,r){cc.subVectors(e,t),Aa.subVectors(n,t),fc.crossVectors(cc,Aa);let o=this.direction.dot(fc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;xs.subVectors(this.origin,t);let l=a*this.direction.dot(Aa.crossVectors(xs,Aa));if(l<0)return null;let c=a*this.direction.dot(cc.cross(xs));if(c<0||l+c>o)return null;let f=-a*xs.dot(fc);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class i{constructor(t,e,n,s,r,o,a,l,c,f,m,p,A,g,h,u){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,f,m,p,A,g,h,u)}set(t,e,n,s,r,o,a,l,c,f,m,p,A,g,h,u){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=f,d[10]=m,d[14]=p,d[3]=A,d[7]=g,d[11]=h,d[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/wr.setFromMatrixColumn(t,0).length(),r=1/wr.setFromMatrixColumn(t,1).length(),o=1/wr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let p=o*f,A=o*m,g=a*f,h=a*m;e[0]=l*f,e[4]=-l*m,e[8]=c,e[1]=A+g*c,e[5]=p-h*c,e[9]=-a*l,e[2]=h-p*c,e[6]=g+A*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*f,A=l*m,g=c*f,h=c*m;e[0]=p+h*a,e[4]=g*a-A,e[8]=o*c,e[1]=o*m,e[5]=o*f,e[9]=-a,e[2]=A*a-g,e[6]=h+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*f,A=l*m,g=c*f,h=c*m;e[0]=p-h*a,e[4]=-o*m,e[8]=g+A*a,e[1]=A+g*a,e[5]=o*f,e[9]=h-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*f,A=o*m,g=a*f,h=a*m;e[0]=l*f,e[4]=g*c-A,e[8]=p*c+h,e[1]=l*m,e[5]=h*c+p,e[9]=A*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,A=o*c,g=a*l,h=a*c;e[0]=l*f,e[4]=h-p*m,e[8]=g*m+A,e[1]=m,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=A*m+g,e[10]=p-h*m}else if(t.order==="XZY"){let p=o*l,A=o*c,g=a*l,h=a*c;e[0]=l*f,e[4]=-m,e[8]=c*f,e[1]=p*m+h,e[5]=o*f,e[9]=A*m-g,e[2]=g*m-A,e[6]=a*f,e[10]=h*m+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(o0,t,a0)}lookAt(t,e,n){let s=this.elements;return Xn.subVectors(t,e),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),ys.crossVectors(n,Xn),ys.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),ys.crossVectors(n,Xn)),ys.normalize(),va.crossVectors(Xn,ys),s[0]=ys.x,s[4]=va.x,s[8]=Xn.x,s[1]=ys.y,s[5]=va.y,s[9]=Xn.y,s[2]=ys.z,s[6]=va.z,s[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],m=n[5],p=n[9],A=n[13],g=n[2],h=n[6],u=n[10],d=n[14],x=n[3],v=n[7],y=n[11],E=n[15],b=s[0],T=s[4],C=s[8],_=s[12],M=s[1],H=s[5],N=s[9],nt=s[13],B=s[2],L=s[6],U=s[10],X=s[14],Q=s[3],q=s[7],rt=s[11],ot=s[15];return r[0]=o*b+a*M+l*B+c*Q,r[4]=o*T+a*H+l*L+c*q,r[8]=o*C+a*N+l*U+c*rt,r[12]=o*_+a*nt+l*X+c*ot,r[1]=f*b+m*M+p*B+A*Q,r[5]=f*T+m*H+p*L+A*q,r[9]=f*C+m*N+p*U+A*rt,r[13]=f*_+m*nt+p*X+A*ot,r[2]=g*b+h*M+u*B+d*Q,r[6]=g*T+h*H+u*L+d*q,r[10]=g*C+h*N+u*U+d*rt,r[14]=g*_+h*nt+u*X+d*ot,r[3]=x*b+v*M+y*B+E*Q,r[7]=x*T+v*H+y*L+E*q,r[11]=x*C+v*N+y*U+E*rt,r[15]=x*_+v*nt+y*X+E*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],m=t[6],p=t[10],A=t[14],g=t[3],h=t[7],u=t[11],d=t[15];return g*(+r*l*m-s*c*m-r*a*p+n*c*p+s*a*A-n*l*A)+h*(+e*l*A-e*c*p+r*o*p-s*o*A+s*c*f-r*l*f)+u*(+e*c*m-e*a*A-r*o*m+n*o*A+r*a*f-n*c*f)+d*(-s*a*f-e*l*m+e*a*p+s*o*m-n*o*p+n*l*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],m=t[9],p=t[10],A=t[11],g=t[12],h=t[13],u=t[14],d=t[15],x=m*u*c-h*p*c+h*l*A-a*u*A-m*l*d+a*p*d,v=g*p*c-f*u*c-g*l*A+o*u*A+f*l*d-o*p*d,y=f*h*c-g*m*c+g*a*A-o*h*A-f*a*d+o*m*d,E=g*m*l-f*h*l-g*a*p+o*h*p+f*a*u-o*m*u,b=e*x+n*v+s*y+r*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/b;return t[0]=x*T,t[1]=(h*p*r-m*u*r-h*s*A+n*u*A+m*s*d-n*p*d)*T,t[2]=(a*u*r-h*l*r+h*s*c-n*u*c-a*s*d+n*l*d)*T,t[3]=(m*l*r-a*p*r-m*s*c+n*p*c+a*s*A-n*l*A)*T,t[4]=v*T,t[5]=(f*u*r-g*p*r+g*s*A-e*u*A-f*s*d+e*p*d)*T,t[6]=(g*l*r-o*u*r-g*s*c+e*u*c+o*s*d-e*l*d)*T,t[7]=(o*p*r-f*l*r+f*s*c-e*p*c-o*s*A+e*l*A)*T,t[8]=y*T,t[9]=(g*m*r-f*h*r-g*n*A+e*h*A+f*n*d-e*m*d)*T,t[10]=(o*h*r-g*a*r+g*n*c-e*h*c-o*n*d+e*a*d)*T,t[11]=(f*a*r-o*m*r-f*n*c+e*m*c+o*n*A-e*a*A)*T,t[12]=E*T,t[13]=(f*h*s-g*m*s+g*n*p-e*h*p-f*n*u+e*m*u)*T,t[14]=(g*a*s-o*h*s-g*n*l+e*h*l+o*n*u-e*a*u)*T,t[15]=(o*m*s-f*a*s+f*n*l-e*m*l-o*n*p+e*a*p)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,m=a+a,p=r*c,A=r*f,g=r*m,h=o*f,u=o*m,d=a*m,x=l*c,v=l*f,y=l*m,E=n.x,b=n.y,T=n.z;return s[0]=(1-(h+d))*E,s[1]=(A+y)*E,s[2]=(g-v)*E,s[3]=0,s[4]=(A-y)*b,s[5]=(1-(p+d))*b,s[6]=(u+x)*b,s[7]=0,s[8]=(g+v)*T,s[9]=(u-x)*T,s[10]=(1-(p+h))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=wr.set(s[0],s[1],s[2]).length(),o=wr.set(s[4],s[5],s[6]).length(),a=wr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],di.copy(this);let c=1/r,f=1/o,m=1/a;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=f,di.elements[5]*=f,di.elements[6]*=f,di.elements[8]*=m,di.elements[9]*=m,di.elements[10]*=m,e.setFromRotationMatrix(di),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=rs){let l=this.elements,c=2*r/(e-t),f=2*r/(n-s),m=(e+t)/(e-t),p=(n+s)/(n-s),A,g;if(a===rs)A=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===qa)A=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=A,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=rs){let l=this.elements,c=1/(e-t),f=1/(n-s),m=1/(o-r),p=(e+t)*c,A=(n+s)*f,g,h;if(a===rs)g=(o+r)*m,h=-2*m;else if(a===qa)g=r*m,h=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-A,l[2]=0,l[6]=0,l[10]=h,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},wr=new O,di=new le,o0=new O(0,0,0),a0=new O(1,1,1),ys=new O,va=new O,Xn=new O,kh=new le,Gh=new ln,Ai=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],m=s[2],p=s[6],A=s[10];switch(e){case"XYZ":this._y=Math.asin(on(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,A),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-on(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,A),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(on(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,A),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-on(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,A),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(on(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,A));break;case"XZY":this._z=Math.asin(-on(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,A),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var tl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},l0=0,Vh=new O,_r=new ln,ji=new le,xa=new O,yo=new O,c0=new O,f0=new ln,Xh=new O(1,0,0),Wh=new O(0,1,0),Qh=new O(0,0,1),h0={type:"added"},u0={type:"removed"},Bn=class i extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new Ai,n=new ln,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new pe}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.multiply(_r),this}rotateOnWorldAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.premultiply(_r),this}rotateX(t){return this.rotateOnAxis(Xh,t)}rotateY(t){return this.rotateOnAxis(Wh,t)}rotateZ(t){return this.rotateOnAxis(Qh,t)}translateOnAxis(t,e){return Vh.copy(t).applyQuaternion(this.quaternion),this.position.add(Vh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xh,t)}translateY(t){return this.translateOnAxis(Wh,t)}translateZ(t){return this.translateOnAxis(Qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xa.copy(t):xa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(yo,xa,this.up):ji.lookAt(xa,yo,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(ji),this.quaternion.premultiply(_r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(h0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(u0)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,t,c0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,f0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),m=o(t.shapes),p=o(t.skeletons),A=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),m.length>0&&(n.shapes=m),p.length>0&&(n.skeletons=p),A.length>0&&(n.animations=A),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Bn.DEFAULT_UP=new O(0,1,0);Bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=new O,$i=new O,hc=new O,ts=new O,Mr=new O,Er=new O,Jh=new O,uc=new O,dc=new O,pc=new O,ya=!1,Lr=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),pi.subVectors(t,e),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){pi.subVectors(s,e),$i.subVectors(n,e),hc.subVectors(t,e);let o=pi.dot(pi),a=pi.dot($i),l=pi.dot(hc),c=$i.dot($i),f=$i.dot(hc),m=o*c-a*a;if(m===0)return r.set(0,0,0),null;let p=1/m,A=(c*l-a*f)*p,g=(o*f-a*l)*p;return r.set(1-A-g,g,A)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getUV(t,e,n,s,r,o,a,l){return ya===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ya=!0),this.getInterpolation(t,e,n,s,r,o,a,l)}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(o,ts.y),l.addScaledVector(a,ts.z),l)}static isFrontFacing(t,e,n,s){return pi.subVectors(n,e),$i.subVectors(t,e),pi.cross($i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),pi.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return ya===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ya=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Mr.subVectors(s,n),Er.subVectors(r,n),uc.subVectors(t,n);let l=Mr.dot(uc),c=Er.dot(uc);if(l<=0&&c<=0)return e.copy(n);dc.subVectors(t,s);let f=Mr.dot(dc),m=Er.dot(dc);if(f>=0&&m<=f)return e.copy(s);let p=l*m-f*c;if(p<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(n).addScaledVector(Mr,o);pc.subVectors(t,r);let A=Mr.dot(pc),g=Er.dot(pc);if(g>=0&&A<=g)return e.copy(r);let h=A*c-l*g;if(h<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Er,a);let u=f*g-A*m;if(u<=0&&m-f>=0&&A-g>=0)return Jh.subVectors(r,s),a=(m-f)/(m-f+(A-g)),e.copy(s).addScaledVector(Jh,a);let d=1/(u+h+p);return o=h*d,a=p*d,e.copy(n).addScaledVector(Mr,o).addScaledVector(Er,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},wa={h:0,s:0,l:0};function mc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ie.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ie.workingColorSpace){if(t=t0(t,1),e=on(e,0,1),n=on(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=mc(o,r,t+1/3),this.g=mc(o,r,t),this.b=mc(o,r,t-1/3)}return Ie.toWorkingColorSpace(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let n=qu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ur(t.r),this.g=Ur(t.g),this.b=Ur(t.b),this}copyLinearToSRGB(t){return this.r=ic(t.r),this.g=ic(t.g),this.b=ic(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return Ie.fromWorkingColorSpace(Pn.copy(this),t),Math.round(on(Pn.r*255,0,255))*65536+Math.round(on(Pn.g*255,0,255))*256+Math.round(on(Pn.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.fromWorkingColorSpace(Pn.copy(this),e);let n=Pn.r,s=Pn.g,r=Pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let m=o-a;switch(c=f<=.5?m/(o+a):m/(2-o-a),o){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=Ie.workingColorSpace){return Ie.fromWorkingColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=Qe){Ie.fromWorkingColorSpace(Pn.copy(this),t);let e=Pn.r,n=Pn.g,s=Pn.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ws),this.setHSL(ws.h+t,ws.s+e,ws.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ws),t.getHSL(wa);let n=ec(ws.h,wa.h,e),s=ec(ws.s,wa.s,e),r=ec(ws.l,wa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new te;te.NAMES=qu;var d0=0,Fi=class extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=Nr,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rc,this.blendDst=Dc,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Ga,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gr,this.stencilZFail=gr,this.stencilZPass=gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Nr&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Rc&&(n.blendSrc=this.blendSrc),this.blendDst!==Dc&&(n.blendDst=this.blendDst),this.blendEquation!==ks&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ga&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ih&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},el=class extends Fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},is=p0();function p0(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,f=0;for(;(c&8388608)===0;)c<<=1,f-=8388608;c&=-8388609,f+=947912704,r[l]=c|f}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function m0(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=on(i,-65504,65504),is.floatView[0]=i;let t=is.uint32View[0],e=t>>23&511;return is.baseTable[e]+((t&8388607)>>is.shiftTable[e])}function g0(i){let t=i>>10;return is.uint32View[0]=is.mantissaTable[is.offsetTable[t]+(i&1023)]+is.exponentTable[t],is.floatView[0]}var Ku={toHalfFloat:m0,fromHalfFloat:g0},je=new O,_a=new mt,Ue=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ya,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ss,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_a.fromBufferAttribute(this,e),_a.applyMatrix3(t),this.setXY(e,_a.x,_a.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ao(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=kn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ao(e,this.array)),e}setX(t,e){return this.normalized&&(e=kn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ao(e,this.array)),e}setY(t,e){return this.normalized&&(e=kn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ao(e,this.array)),e}setZ(t,e){return this.normalized&&(e=kn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ao(e,this.array)),e}setW(t,e){return this.normalized&&(e=kn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=kn(e,this.array),n=kn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=kn(e,this.array),n=kn(n,this.array),s=kn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=kn(e,this.array),n=kn(n,this.array),s=kn(s,this.array),r=kn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ya&&(t.usage=this.usage),t}};var nl=class extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var il=class extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}};var A0=0,$n=new le,gc=new Bn,br=new O,Wn=new Ui,wo=new Ui,pn=new O,Ae=class i extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yu(t)?il:nl)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,n){return $n.makeTranslation(t,e,n),this.applyMatrix4($n),this}scale(t,e,n){return $n.makeScale(t,e,n),this.applyMatrix4($n),this}lookAt(t){return gc.lookAt(t),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Qt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];wo.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(Wn.min,wo.min),Wn.expandByPoint(pn),pn.addVectors(Wn.max,wo.max),Wn.expandByPoint(pn)):(Wn.expandByPoint(wo.min),Wn.expandByPoint(wo.max))}Wn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)pn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)pn.fromBufferAttribute(a,c),l&&(br.fromBufferAttribute(t,c),pn.add(br)),s=Math.max(s,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ue(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],f=[];for(let M=0;M<a;M++)c[M]=new O,f[M]=new O;let m=new O,p=new O,A=new O,g=new mt,h=new mt,u=new mt,d=new O,x=new O;function v(M,H,N){m.fromArray(s,M*3),p.fromArray(s,H*3),A.fromArray(s,N*3),g.fromArray(o,M*2),h.fromArray(o,H*2),u.fromArray(o,N*2),p.sub(m),A.sub(m),h.sub(g),u.sub(g);let nt=1/(h.x*u.y-u.x*h.y);isFinite(nt)&&(d.copy(p).multiplyScalar(u.y).addScaledVector(A,-h.y).multiplyScalar(nt),x.copy(A).multiplyScalar(h.x).addScaledVector(p,-u.x).multiplyScalar(nt),c[M].add(d),c[H].add(d),c[N].add(d),f[M].add(x),f[H].add(x),f[N].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:n.length}]);for(let M=0,H=y.length;M<H;++M){let N=y[M],nt=N.start,B=N.count;for(let L=nt,U=nt+B;L<U;L+=3)v(n[L+0],n[L+1],n[L+2])}let E=new O,b=new O,T=new O,C=new O;function _(M){T.fromArray(r,M*3),C.copy(T);let H=c[M];E.copy(H),E.sub(T.multiplyScalar(T.dot(H))).normalize(),b.crossVectors(C,H);let nt=b.dot(f[M])<0?-1:1;l[M*4]=E.x,l[M*4+1]=E.y,l[M*4+2]=E.z,l[M*4+3]=nt}for(let M=0,H=y.length;M<H;++M){let N=y[M],nt=N.start,B=N.count;for(let L=nt,U=nt+B;L<U;L+=3)_(n[L+0]),_(n[L+1]),_(n[L+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,A=n.count;p<A;p++)n.setXYZ(p,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,f=new O,m=new O;if(t)for(let p=0,A=t.count;p<A;p+=3){let g=t.getX(p+0),h=t.getX(p+1),u=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,h),o.fromBufferAttribute(e,u),f.subVectors(o,r),m.subVectors(s,r),f.cross(m),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,h),c.fromBufferAttribute(n,u),a.add(f),l.add(f),c.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(h,l.x,l.y,l.z),n.setXYZ(u,c.x,c.y,c.z)}else for(let p=0,A=e.count;p<A;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),f.subVectors(o,r),m.subVectors(s,r),f.cross(m),n.setXYZ(p+0,f.x,f.y,f.z),n.setXYZ(p+1,f.x,f.y,f.z),n.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,m=a.normalized,p=new c.constructor(l.length*f),A=0,g=0;for(let h=0,u=l.length;h<u;h++){a.isInterleavedBufferAttribute?A=l[h]*a.data.stride+a.offset:A=l[h]*f;for(let d=0;d<f;d++)p[g++]=c[A++]}return new Ue(p,f,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,m=c.length;f<m;f++){let p=c[f],A=t(p,n);l.push(A)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let m=0,p=c.length;m<p;m++){let A=c[m];f.push(A.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],m=r[c];for(let p=0,A=m.length;p<A;p++)f.push(m[p].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yh=new le,Us=new Co,Ma=new Dn,qh=new O,Sr=new O,Tr=new O,Pr=new O,Ac=new O,Ea=new O,ba=new mt,Sa=new mt,Ta=new mt,Kh=new O,Zh=new O,jh=new O,Pa=new O,Ca=new O,ee=class extends Bn{constructor(t=new Ae,e=new el){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ea.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=a[l],m=r[l];f!==0&&(Ac.fromBufferAttribute(m,t),o?Ea.addScaledVector(Ac,f):Ea.addScaledVector(Ac.sub(e),f))}e.add(Ea)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(r),Us.copy(t.ray).recast(t.near),!(Ma.containsPoint(Us.origin)===!1&&(Us.intersectSphere(Ma,qh)===null||Us.origin.distanceToSquared(qh)>(t.far-t.near)**2))&&(Yh.copy(r).invert(),Us.copy(t.ray).applyMatrix4(Yh),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Us)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,m=r.attributes.normal,p=r.groups,A=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,h=p.length;g<h;g++){let u=p[g],d=o[u.materialIndex],x=Math.max(u.start,A.start),v=Math.min(a.count,Math.min(u.start+u.count,A.start+A.count));for(let y=x,E=v;y<E;y+=3){let b=a.getX(y),T=a.getX(y+1),C=a.getX(y+2);s=Ra(this,d,t,n,c,f,m,b,T,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let g=Math.max(0,A.start),h=Math.min(a.count,A.start+A.count);for(let u=g,d=h;u<d;u+=3){let x=a.getX(u),v=a.getX(u+1),y=a.getX(u+2);s=Ra(this,o,t,n,c,f,m,x,v,y),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,h=p.length;g<h;g++){let u=p[g],d=o[u.materialIndex],x=Math.max(u.start,A.start),v=Math.min(l.count,Math.min(u.start+u.count,A.start+A.count));for(let y=x,E=v;y<E;y+=3){let b=y,T=y+1,C=y+2;s=Ra(this,d,t,n,c,f,m,b,T,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let g=Math.max(0,A.start),h=Math.min(l.count,A.start+A.count);for(let u=g,d=h;u<d;u+=3){let x=u,v=u+1,y=u+2;s=Ra(this,o,t,n,c,f,m,x,v,y),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}};function v0(i,t,e,n,s,r,o,a){let l;if(t.side===Rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===mi,a),l===null)return null;Ca.copy(a),Ca.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ca);return c<e.near||c>e.far?null:{distance:c,point:Ca.clone(),object:i}}function Ra(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Sr),i.getVertexPosition(l,Tr),i.getVertexPosition(c,Pr);let f=v0(i,t,e,n,Sr,Tr,Pr,Pa);if(f){s&&(ba.fromBufferAttribute(s,a),Sa.fromBufferAttribute(s,l),Ta.fromBufferAttribute(s,c),f.uv=Lr.getInterpolation(Pa,Sr,Tr,Pr,ba,Sa,Ta,new mt)),r&&(ba.fromBufferAttribute(r,a),Sa.fromBufferAttribute(r,l),Ta.fromBufferAttribute(r,c),f.uv1=Lr.getInterpolation(Pa,Sr,Tr,Pr,ba,Sa,Ta,new mt),f.uv2=f.uv1),o&&(Kh.fromBufferAttribute(o,a),Zh.fromBufferAttribute(o,l),jh.fromBufferAttribute(o,c),f.normal=Lr.getInterpolation(Pa,Sr,Tr,Pr,Kh,Zh,jh,new O),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new O,materialIndex:0};Lr.getNormal(Sr,Tr,Pr,m.normal),f.face=m}return f}var Yn=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],m=[],p=0,A=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(m,2));function g(h,u,d,x,v,y,E,b,T,C,_){let M=y/T,H=E/C,N=y/2,nt=E/2,B=b/2,L=T+1,U=C+1,X=0,Q=0,q=new O;for(let rt=0;rt<U;rt++){let ot=rt*H-nt;for(let dt=0;dt<L;dt++){let Z=dt*M-N;q[h]=Z*x,q[u]=ot*v,q[d]=B,c.push(q.x,q.y,q.z),q[h]=0,q[u]=0,q[d]=b>0?1:-1,f.push(q.x,q.y,q.z),m.push(dt/T),m.push(1-rt/C),X+=1}}for(let rt=0;rt<C;rt++)for(let ot=0;ot<T;ot++){let dt=p+ot+L*rt,Z=p+ot+L*(rt+1),F=p+(ot+1)+L*(rt+1),vt=p+(ot+1)+L*rt;l.push(dt,Z,vt),l.push(Z,F,vt),Q+=6}a.addGroup(A,Q,_),A+=Q,p+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Vr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Un(i){let t={};for(let e=0;e<i.length;e++){let n=Vr(i[e]);for(let s in n)t[s]=n[s]}return t}function x0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zu(i){return i.getRenderTarget()===null?i.outputColorSpace:Ie.workingColorSpace}var y0={clone:Vr,merge:Un},w0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends Fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w0,this.fragmentShader=_0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vr(t.uniforms),this.uniformsGroups=x0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},sl=class extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=rs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Cn=class extends sl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Hc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(tc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hc*2*Math.atan(Math.tan(tc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(tc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Cr=-90,Rr=1,Ro=class extends Bn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(Cr,Rr,t,e);s.layers=this.layers,this.add(s);let r=new Cn(Cr,Rr,t,e);r.layers=this.layers,this.add(r);let o=new Cn(Cr,Rr,t,e);o.layers=this.layers,this.add(o);let a=new Cn(Cr,Rr,t,e);a.layers=this.layers,this.add(a);let l=new Cn(Cr,Rr,t,e);l.layers=this.layers,this.add(l);let c=new Cn(Cr,Rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===rs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,m=t.getRenderTarget(),p=t.getActiveCubeFace(),A=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let h=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=h,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(m,p,A),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},rl=class extends an{constructor(t,e,n,s,r,o,a,l,c,f){t=t!==void 0?t:[],e=e!==void 0?e:Or,super(t,e,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Do=class extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Eo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Ws?Qe:ti),this.texture=new rl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:De}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yn(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:Vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:_s});r.uniforms.tEquirect.value=e;let o=new ee(s,r),a=e.minFilter;return e.minFilter===Js&&(e.minFilter=De),new Ro(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},vc=new O,M0=new O,E0=new pe,ns=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=vc.subVectors(n,e).cross(M0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(vc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||E0.getNormalMatrix(t),s=this.coplanarPoint(vc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fs=new Dn,Da=new O,qs=class{constructor(t=new ns,e=new ns,n=new ns,s=new ns,r=new ns,o=new ns){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=rs){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],f=s[5],m=s[6],p=s[7],A=s[8],g=s[9],h=s[10],u=s[11],d=s[12],x=s[13],v=s[14],y=s[15];if(n[0].setComponents(l-r,p-c,u-A,y-d).normalize(),n[1].setComponents(l+r,p+c,u+A,y+d).normalize(),n[2].setComponents(l+o,p+f,u+g,y+x).normalize(),n[3].setComponents(l-o,p-f,u-g,y-x).normalize(),n[4].setComponents(l-a,p-m,u-h,y-v).normalize(),e===rs)n[5].setComponents(l+a,p+m,u+h,y+v).normalize();else if(e===qa)n[5].setComponents(a,m,h,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(t){return Fs.center.set(0,0,0),Fs.radius=.7071067811865476,Fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Da.x=s.normal.x>0?t.max.x:t.min.x,Da.y=s.normal.y>0?t.max.y:t.min.y,Da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ju(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function b0(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,f){let m=c.array,p=c.usage,A=m.byteLength,g=i.createBuffer();i.bindBuffer(f,g),i.bufferData(f,m,p),c.onUploadCallback();let h;if(m instanceof Float32Array)h=i.FLOAT;else if(m instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)h=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else h=i.UNSIGNED_SHORT;else if(m instanceof Int16Array)h=i.SHORT;else if(m instanceof Uint32Array)h=i.UNSIGNED_INT;else if(m instanceof Int32Array)h=i.INT;else if(m instanceof Int8Array)h=i.BYTE;else if(m instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:g,type:h,bytesPerElement:m.BYTES_PER_ELEMENT,version:c.version,size:A}}function r(c,f,m){let p=f.array,A=f._updateRange,g=f.updateRanges;if(i.bindBuffer(m,c),A.count===-1&&g.length===0&&i.bufferSubData(m,0,p),g.length!==0){for(let h=0,u=g.length;h<u;h++){let d=g[h];e?i.bufferSubData(m,d.start*p.BYTES_PER_ELEMENT,p,d.start,d.count):i.bufferSubData(m,d.start*p.BYTES_PER_ELEMENT,p.subarray(d.start,d.start+d.count))}f.clearUpdateRanges()}A.count!==-1&&(e?i.bufferSubData(m,A.offset*p.BYTES_PER_ELEMENT,p,A.offset,A.count):i.bufferSubData(m,A.offset*p.BYTES_PER_ELEMENT,p.subarray(A.offset,A.offset+A.count)),A.count=-1),f.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let f=n.get(c);f&&(i.deleteBuffer(f.buffer),n.delete(c))}function l(c,f){if(c.isGLBufferAttribute){let p=n.get(c);(!p||p.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let m=n.get(c);if(m===void 0)n.set(c,s(c,f));else if(m.version<c.version){if(m.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,c,f),m.version=c.version}}return{get:o,remove:a,update:l}}var $e=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,m=t/a,p=e/l,A=[],g=[],h=[],u=[];for(let d=0;d<f;d++){let x=d*p-o;for(let v=0;v<c;v++){let y=v*m-r;g.push(y,-x,0),h.push(0,0,1),u.push(v/a),u.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<a;x++){let v=x+c*d,y=x+c*(d+1),E=x+1+c*(d+1),b=x+1+c*d;A.push(v,y,b),A.push(y,E,b)}this.setIndex(A),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},S0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T0=`#ifdef USE_ALPHAHASH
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
#endif`,P0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,R0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,D0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B0=`#ifdef USE_AOMAP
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
#endif`,L0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I0=`#ifdef USE_BATCHING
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
#endif`,H0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,z0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F0=`#ifdef USE_IRIDESCENCE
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
#endif`,O0=`#ifdef USE_BUMPMAP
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Y0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,q0=`#define PI 3.141592653589793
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
} // validated`,K0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Z0=`vec3 transformedNormal = objectNormal;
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
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",im=`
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
}`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dm=`#ifdef USE_GRADIENTMAP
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
}`,pm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vm=`uniform bool receiveShadow;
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
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Em=`PhysicalMaterial material;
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
#endif`,bm=`struct PhysicalMaterial {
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
}`,Sm=`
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Bm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zm=`#if defined( USE_POINTS_UV )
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
#endif`,Nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Um=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Om=`#ifdef USE_MORPHNORMALS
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
#endif`,km=`#ifdef USE_MORPHTARGETS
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
#endif`,Gm=`#ifdef USE_MORPHTARGETS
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
#endif`,Vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ym=`#ifdef USE_NORMALMAP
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
#endif`,qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fg=`float getShadowMask() {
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
}`,hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pg=`#ifdef USE_SKINNING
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
#endif`,mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sg=`uniform sampler2D t2D;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`#include <common>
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
}`,Bg=`#if DEPTH_PACKING == 3200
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
}`,Lg=`#define DISTANCE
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
}`,Ig=`#define DISTANCE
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`uniform float scale;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,Og=`uniform vec3 diffuse;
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
}`,kg=`#define LAMBERT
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
}`,Gg=`#define LAMBERT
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
}`,Vg=`#define MATCAP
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
}`,Xg=`#define MATCAP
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
}`,Wg=`#define NORMAL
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
}`,Qg=`#define NORMAL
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
}`,Jg=`#define PHONG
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
}`,Yg=`#define PHONG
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
}`,qg=`#define STANDARD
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
}`,Kg=`#define STANDARD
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
}`,Zg=`#define TOON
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
}`,jg=`#define TOON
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
}`,$g=`uniform float size;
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
}`,t1=`uniform vec3 diffuse;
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
}`,e1=`#include <common>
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
}`,n1=`uniform vec3 color;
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
}`,i1=`uniform float rotation;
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
}`,s1=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:S0,alphahash_pars_fragment:T0,alphamap_fragment:P0,alphamap_pars_fragment:C0,alphatest_fragment:R0,alphatest_pars_fragment:D0,aomap_fragment:B0,aomap_pars_fragment:L0,batching_pars_vertex:I0,batching_vertex:H0,begin_vertex:z0,beginnormal_vertex:N0,bsdfs:U0,iridescence_fragment:F0,bumpmap_pars_fragment:O0,clipping_planes_fragment:k0,clipping_planes_pars_fragment:G0,clipping_planes_pars_vertex:V0,clipping_planes_vertex:X0,color_fragment:W0,color_pars_fragment:Q0,color_pars_vertex:J0,color_vertex:Y0,common:q0,cube_uv_reflection_fragment:K0,defaultnormal_vertex:Z0,displacementmap_pars_vertex:j0,displacementmap_vertex:$0,emissivemap_fragment:tm,emissivemap_pars_fragment:em,colorspace_fragment:nm,colorspace_pars_fragment:im,envmap_fragment:sm,envmap_common_pars_fragment:rm,envmap_pars_fragment:om,envmap_pars_vertex:am,envmap_physical_pars_fragment:xm,envmap_vertex:lm,fog_vertex:cm,fog_pars_vertex:fm,fog_fragment:hm,fog_pars_fragment:um,gradientmap_pars_fragment:dm,lightmap_fragment:pm,lightmap_pars_fragment:mm,lights_lambert_fragment:gm,lights_lambert_pars_fragment:Am,lights_pars_begin:vm,lights_toon_fragment:ym,lights_toon_pars_fragment:wm,lights_phong_fragment:_m,lights_phong_pars_fragment:Mm,lights_physical_fragment:Em,lights_physical_pars_fragment:bm,lights_fragment_begin:Sm,lights_fragment_maps:Tm,lights_fragment_end:Pm,logdepthbuf_fragment:Cm,logdepthbuf_pars_fragment:Rm,logdepthbuf_pars_vertex:Dm,logdepthbuf_vertex:Bm,map_fragment:Lm,map_pars_fragment:Im,map_particle_fragment:Hm,map_particle_pars_fragment:zm,metalnessmap_fragment:Nm,metalnessmap_pars_fragment:Um,morphcolor_vertex:Fm,morphnormal_vertex:Om,morphtarget_pars_vertex:km,morphtarget_vertex:Gm,normal_fragment_begin:Vm,normal_fragment_maps:Xm,normal_pars_fragment:Wm,normal_pars_vertex:Qm,normal_vertex:Jm,normalmap_pars_fragment:Ym,clearcoat_normal_fragment_begin:qm,clearcoat_normal_fragment_maps:Km,clearcoat_pars_fragment:Zm,iridescence_pars_fragment:jm,opaque_fragment:$m,packing:tg,premultiplied_alpha_fragment:eg,project_vertex:ng,dithering_fragment:ig,dithering_pars_fragment:sg,roughnessmap_fragment:rg,roughnessmap_pars_fragment:og,shadowmap_pars_fragment:ag,shadowmap_pars_vertex:lg,shadowmap_vertex:cg,shadowmask_pars_fragment:fg,skinbase_vertex:hg,skinning_pars_vertex:ug,skinning_vertex:dg,skinnormal_vertex:pg,specularmap_fragment:mg,specularmap_pars_fragment:gg,tonemapping_fragment:Ag,tonemapping_pars_fragment:vg,transmission_fragment:xg,transmission_pars_fragment:yg,uv_pars_fragment:wg,uv_pars_vertex:_g,uv_vertex:Mg,worldpos_vertex:Eg,background_vert:bg,background_frag:Sg,backgroundCube_vert:Tg,backgroundCube_frag:Pg,cube_vert:Cg,cube_frag:Rg,depth_vert:Dg,depth_frag:Bg,distanceRGBA_vert:Lg,distanceRGBA_frag:Ig,equirect_vert:Hg,equirect_frag:zg,linedashed_vert:Ng,linedashed_frag:Ug,meshbasic_vert:Fg,meshbasic_frag:Og,meshlambert_vert:kg,meshlambert_frag:Gg,meshmatcap_vert:Vg,meshmatcap_frag:Xg,meshnormal_vert:Wg,meshnormal_frag:Qg,meshphong_vert:Jg,meshphong_frag:Yg,meshphysical_vert:qg,meshphysical_frag:Kg,meshtoon_vert:Zg,meshtoon_frag:jg,points_vert:$g,points_frag:t1,shadow_vert:e1,shadow_frag:n1,sprite_vert:i1,sprite_frag:s1},St={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},zi={basic:{uniforms:Un([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:Un([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new te(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:Un([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:Un([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:Un([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new te(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:Un([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:Un([St.points,St.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:Un([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:Un([St.common,St.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:Un([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:Un([St.sprite,St.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:Un([St.common,St.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:Un([St.lights,St.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};zi.physical={uniforms:Un([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var Ba={r:0,b:0,g:0};function r1(i,t,e,n,s,r,o){let a=new te(0),l=r===!0?0:1,c,f,m=null,p=0,A=null;function g(u,d){let x=!1,v=d.isScene===!0?d.background:null;v&&v.isTexture&&(v=(d.backgroundBlurriness>0?e:t).get(v)),v===null?h(a,l):v&&v.isColor&&(h(v,1),x=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),v&&(v.isCubeTexture||v.mapping===wl)?(f===void 0&&(f=new ee(new Yn(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:Vr(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(E,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),f.material.uniforms.envMap.value=v,f.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,f.material.toneMapped=Ie.getTransfer(v.colorSpace)!==Ve,(m!==v||p!==v.version||A!==i.toneMapping)&&(f.material.needsUpdate=!0,m=v,p=v.version,A=i.toneMapping),f.layers.enableAll(),u.unshift(f,f.geometry,f.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ee(new $e(2,2),new Fn({name:"BackgroundMaterial",uniforms:Vr(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=Ie.getTransfer(v.colorSpace)!==Ve,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(m!==v||p!==v.version||A!==i.toneMapping)&&(c.material.needsUpdate=!0,m=v,p=v.version,A=i.toneMapping),c.layers.enableAll(),u.unshift(c,c.geometry,c.material,0,0,null))}function h(u,d){u.getRGB(Ba,Zu(i)),n.buffers.color.setClear(Ba.r,Ba.g,Ba.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(u,d=1){a.set(u),l=d,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(u){l=u,h(a,l)},render:g}}function o1(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=u(null),c=l,f=!1;function m(B,L,U,X,Q){let q=!1;if(o){let rt=h(X,U,L);c!==rt&&(c=rt,A(c.object)),q=d(B,X,U,Q),q&&x(B,X,U,Q)}else{let rt=L.wireframe===!0;(c.geometry!==X.id||c.program!==U.id||c.wireframe!==rt)&&(c.geometry=X.id,c.program=U.id,c.wireframe=rt,q=!0)}Q!==null&&e.update(Q,i.ELEMENT_ARRAY_BUFFER),(q||f)&&(f=!1,C(B,L,U,X),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function p(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function A(B){return n.isWebGL2?i.bindVertexArray(B):r.bindVertexArrayOES(B)}function g(B){return n.isWebGL2?i.deleteVertexArray(B):r.deleteVertexArrayOES(B)}function h(B,L,U){let X=U.wireframe===!0,Q=a[B.id];Q===void 0&&(Q={},a[B.id]=Q);let q=Q[L.id];q===void 0&&(q={},Q[L.id]=q);let rt=q[X];return rt===void 0&&(rt=u(p()),q[X]=rt),rt}function u(B){let L=[],U=[],X=[];for(let Q=0;Q<s;Q++)L[Q]=0,U[Q]=0,X[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:X,object:B,attributes:{},index:null}}function d(B,L,U,X){let Q=c.attributes,q=L.attributes,rt=0,ot=U.getAttributes();for(let dt in ot)if(ot[dt].location>=0){let F=Q[dt],vt=q[dt];if(vt===void 0&&(dt==="instanceMatrix"&&B.instanceMatrix&&(vt=B.instanceMatrix),dt==="instanceColor"&&B.instanceColor&&(vt=B.instanceColor)),F===void 0||F.attribute!==vt||vt&&F.data!==vt.data)return!0;rt++}return c.attributesNum!==rt||c.index!==X}function x(B,L,U,X){let Q={},q=L.attributes,rt=0,ot=U.getAttributes();for(let dt in ot)if(ot[dt].location>=0){let F=q[dt];F===void 0&&(dt==="instanceMatrix"&&B.instanceMatrix&&(F=B.instanceMatrix),dt==="instanceColor"&&B.instanceColor&&(F=B.instanceColor));let vt={};vt.attribute=F,F&&F.data&&(vt.data=F.data),Q[dt]=vt,rt++}c.attributes=Q,c.attributesNum=rt,c.index=X}function v(){let B=c.newAttributes;for(let L=0,U=B.length;L<U;L++)B[L]=0}function y(B){E(B,0)}function E(B,L){let U=c.newAttributes,X=c.enabledAttributes,Q=c.attributeDivisors;U[B]=1,X[B]===0&&(i.enableVertexAttribArray(B),X[B]=1),Q[B]!==L&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](B,L),Q[B]=L)}function b(){let B=c.newAttributes,L=c.enabledAttributes;for(let U=0,X=L.length;U<X;U++)L[U]!==B[U]&&(i.disableVertexAttribArray(U),L[U]=0)}function T(B,L,U,X,Q,q,rt){rt===!0?i.vertexAttribIPointer(B,L,U,Q,q):i.vertexAttribPointer(B,L,U,X,Q,q)}function C(B,L,U,X){if(n.isWebGL2===!1&&(B.isInstancedMesh||X.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let Q=X.attributes,q=U.getAttributes(),rt=L.defaultAttributeValues;for(let ot in q){let dt=q[ot];if(dt.location>=0){let Z=Q[ot];if(Z===void 0&&(ot==="instanceMatrix"&&B.instanceMatrix&&(Z=B.instanceMatrix),ot==="instanceColor"&&B.instanceColor&&(Z=B.instanceColor)),Z!==void 0){let F=Z.normalized,vt=Z.itemSize,Pt=e.get(Z);if(Pt===void 0)continue;let Mt=Pt.buffer,Ut=Pt.type,Lt=Pt.bytesPerElement,Rt=n.isWebGL2===!0&&(Ut===i.INT||Ut===i.UNSIGNED_INT||Z.gpuType===Uu);if(Z.isInterleavedBufferAttribute){let Gt=Z.data,R=Gt.stride,K=Z.offset;if(Gt.isInstancedInterleavedBuffer){for(let V=0;V<dt.locationSize;V++)E(dt.location+V,Gt.meshPerAttribute);B.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Gt.meshPerAttribute*Gt.count)}else for(let V=0;V<dt.locationSize;V++)y(dt.location+V);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let V=0;V<dt.locationSize;V++)T(dt.location+V,vt/dt.locationSize,Ut,F,R*Lt,(K+vt/dt.locationSize*V)*Lt,Rt)}else{if(Z.isInstancedBufferAttribute){for(let Gt=0;Gt<dt.locationSize;Gt++)E(dt.location+Gt,Z.meshPerAttribute);B.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Gt=0;Gt<dt.locationSize;Gt++)y(dt.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let Gt=0;Gt<dt.locationSize;Gt++)T(dt.location+Gt,vt/dt.locationSize,Ut,F,vt*Lt,vt/dt.locationSize*Gt*Lt,Rt)}}else if(rt!==void 0){let F=rt[ot];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(dt.location,F);break;case 3:i.vertexAttrib3fv(dt.location,F);break;case 4:i.vertexAttrib4fv(dt.location,F);break;default:i.vertexAttrib1fv(dt.location,F)}}}}b()}function _(){N();for(let B in a){let L=a[B];for(let U in L){let X=L[U];for(let Q in X)g(X[Q].object),delete X[Q];delete L[U]}delete a[B]}}function M(B){if(a[B.id]===void 0)return;let L=a[B.id];for(let U in L){let X=L[U];for(let Q in X)g(X[Q].object),delete X[Q];delete L[U]}delete a[B.id]}function H(B){for(let L in a){let U=a[L];if(U[B.id]===void 0)continue;let X=U[B.id];for(let Q in X)g(X[Q].object),delete X[Q];delete U[B.id]}}function N(){nt(),f=!0,c!==l&&(c=l,A(c.object))}function nt(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:m,reset:N,resetDefaultState:nt,dispose:_,releaseStatesOfGeometry:M,releaseStatesOfProgram:H,initAttributes:v,enableAttribute:y,disableUnusedAttributes:b}}function a1(i,t,e,n){let s=n.isWebGL2,r;function o(f){r=f}function a(f,m){i.drawArrays(r,f,m),e.update(m,r,1)}function l(f,m,p){if(p===0)return;let A,g;if(s)A=i,g="drawArraysInstanced";else if(A=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",A===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}A[g](r,f,m,p),e.update(m,r,p)}function c(f,m,p){if(p===0)return;let A=t.get("WEBGL_multi_draw");if(A===null)for(let g=0;g<p;g++)this.render(f[g],m[g]);else{A.multiDrawArraysWEBGL(r,f,0,m,0,p);let g=0;for(let h=0;h<p;h++)g+=m[h];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function l1(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),f=e.logarithmicDepthBuffer===!0,m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),u=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=p>0,y=o||t.has("OES_texture_float"),E=v&&y,b=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:f,maxTextures:m,maxVertexTextures:p,maxTextureSize:A,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:u,maxVaryings:d,maxFragmentUniforms:x,vertexTextures:v,floatFragmentTextures:y,floatVertexTextures:E,maxSamples:b}}function c1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ns,a=new pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let A=m.length!==0||p||n!==0||s;return s=p,n=m.length,A},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,p){e=f(m,p,0)},this.setState=function(m,p,A){let g=m.clippingPlanes,h=m.clipIntersection,u=m.clipShadows,d=i.get(m);if(!s||g===null||g.length===0||r&&!u)r?f(null):c();else{let x=r?0:n,v=x*4,y=d.clippingState||null;l.value=y,y=f(g,p,v,A);for(let E=0;E!==v;++E)y[E]=e[E];d.clippingState=y,this.numIntersection=h?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(m,p,A,g){let h=m!==null?m.length:0,u=null;if(h!==0){if(u=l.value,g!==!0||u===null){let d=A+h*4,x=p.matrixWorldInverse;a.getNormalMatrix(x),(u===null||u.length<d)&&(u=new Float32Array(d));for(let v=0,y=A;v!==h;++v,y+=4)o.copy(m[v]).applyMatrix4(x,a),o.normal.toArray(u,y),u[y+3]=o.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=h,t.numIntersection=0,u}}function f1(i){let t=new WeakMap;function e(o,a){return a===Po?o.mapping=Or:a===Bc&&(o.mapping=kr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Po||a===Bc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Do(l.height/2);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Xr=class extends sl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ir=4,$h=[.125,.215,.35,.446,.526,.582],Gs=20,xc=new Xr,tu=new te,yc=null,wc=0,_c=0,Os=(1+Math.sqrt(5))/2,Dr=1/Os,eu=[new O(1,1,1),new O(-1,1,1),new O(1,1,-1),new O(-1,1,-1),new O(0,Os,Dr),new O(0,Os,-Dr),new O(Dr,0,Os),new O(-Dr,0,Os),new O(Os,Dr,0),new O(-Os,Dr,0)],Wr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){yc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),_c=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yc,wc,_c),t.scissorTest=!1,La(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Or||t.mapping===kr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),_c=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:De,minFilter:De,generateMipmaps:!1,type:Jn,format:Gn,colorSpace:os,depthBuffer:!1},s=nu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=h1(r)),this._blurMaterial=u1(r,t,e)}return s}_compileMaterial(t){let e=new ee(this._lodPlanes[0],t);this._renderer.compile(e,xc)}_sceneToCubeUV(t,e,n,s){let a=new Cn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,m=f.autoClear,p=f.toneMapping;f.getClearColor(tu),f.toneMapping=Ms,f.autoClear=!1;let A=new el({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),g=new ee(new Yn,A),h=!1,u=t.background;u?u.isColor&&(A.color.copy(u),t.background=null,h=!0):(A.color.copy(tu),h=!0);for(let d=0;d<6;d++){let x=d%3;x===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):x===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let v=this._cubeSize;La(s,x*v,d>2?v:0,v,v),f.setRenderTarget(s),h&&f.render(g,a),f.render(t,a)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=p,f.autoClear=m,t.background=u}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Or||t.mapping===kr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=su()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=iu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;La(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,xc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=eu[(s-1)%eu.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,m=new ee(this._lodPlanes[s],c),p=c.uniforms,A=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*A):2*Math.PI/(2*Gs-1),h=r/g,u=isFinite(r)?1+Math.floor(f*h):Gs;u>Gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${Gs}`);let d=[],x=0;for(let T=0;T<Gs;++T){let C=T/h,_=Math.exp(-C*C/2);d.push(_),T===0?x+=_:T<u&&(x+=2*_)}for(let T=0;T<d.length;T++)d[T]=d[T]/x;p.envMap.value=t.texture,p.samples.value=u,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:v}=this;p.dTheta.value=g,p.mipInt.value=v-n;let y=this._sizeLods[s],E=3*y*(s>v-Ir?s-v+Ir:0),b=4*(this._cubeSize-y);La(e,E,b,3*y,2*y),l.setRenderTarget(e),l.render(m,xc)}};function h1(i){let t=[],e=[],n=[],s=i,r=i-Ir+1+$h.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ir?l=$h[o-i+Ir-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),f=-c,m=1+c,p=[f,f,m,f,m,m,f,f,m,m,f,m],A=6,g=6,h=3,u=2,d=1,x=new Float32Array(h*g*A),v=new Float32Array(u*g*A),y=new Float32Array(d*g*A);for(let b=0;b<A;b++){let T=b%3*2/3-1,C=b>2?0:-1,_=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];x.set(_,h*g*b),v.set(p,u*g*b);let M=[b,b,b,b,b,b];y.set(M,d*g*b)}let E=new Ae;E.setAttribute("position",new Ue(x,h)),E.setAttribute("uv",new Ue(v,u)),E.setAttribute("faceIndex",new Ue(y,d)),t.push(E),s>Ir&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nu(i,t,e){let n=new Vn(i,t,e);return n.texture.mapping=wl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function La(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function u1(i,t,e){let n=new Float32Array(Gs),s=new O(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wf(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function iu(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wf(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function su(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_s,depthTest:!1,depthWrite:!1})}function wf(){return`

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
	`}function d1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Po||l===Bc,f=l===Or||l===kr;if(c||f)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let m=t.get(a);return e===null&&(e=new Wr(i)),m=c?e.fromEquirectangular(a,m):e.fromCubemap(a,m),t.set(a,m),m.texture}else{if(t.has(a))return t.get(a).texture;{let m=a.image;if(c&&m&&m.height>0||f&&m&&s(m)){e===null&&(e=new Wr(i));let p=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,p),a.addEventListener("dispose",r),p.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function p1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function m1(i,t,e,n){let s={},r=new WeakMap;function o(m){let p=m.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);for(let g in p.morphAttributes){let h=p.morphAttributes[g];for(let u=0,d=h.length;u<d;u++)t.remove(h[u])}p.removeEventListener("dispose",o),delete s[p.id];let A=r.get(p);A&&(t.remove(A),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(m,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(m){let p=m.attributes;for(let g in p)t.update(p[g],i.ARRAY_BUFFER);let A=m.morphAttributes;for(let g in A){let h=A[g];for(let u=0,d=h.length;u<d;u++)t.update(h[u],i.ARRAY_BUFFER)}}function c(m){let p=[],A=m.index,g=m.attributes.position,h=0;if(A!==null){let x=A.array;h=A.version;for(let v=0,y=x.length;v<y;v+=3){let E=x[v+0],b=x[v+1],T=x[v+2];p.push(E,b,b,T,T,E)}}else if(g!==void 0){let x=g.array;h=g.version;for(let v=0,y=x.length/3-1;v<y;v+=3){let E=v+0,b=v+1,T=v+2;p.push(E,b,b,T,T,E)}}else return;let u=new(Yu(p)?il:nl)(p,1);u.version=h;let d=r.get(m);d&&t.remove(d),r.set(m,u)}function f(m){let p=r.get(m);if(p){let A=m.index;A!==null&&p.version<A.version&&c(m)}else c(m);return r.get(m)}return{get:a,update:l,getWireframeAttribute:f}}function g1(i,t,e,n){let s=n.isWebGL2,r;function o(A){r=A}let a,l;function c(A){a=A.type,l=A.bytesPerElement}function f(A,g){i.drawElements(r,g,a,A*l),e.update(g,r,1)}function m(A,g,h){if(h===0)return;let u,d;if(s)u=i,d="drawElementsInstanced";else if(u=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",u===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[d](r,g,a,A*l,h),e.update(g,r,h)}function p(A,g,h){if(h===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<h;d++)this.render(A[d]/l,g[d]);else{u.multiDrawElementsWEBGL(r,g,0,a,A,0,h);let d=0;for(let x=0;x<h;x++)d+=g[x];e.update(d,r,1)}}this.setMode=o,this.setIndex=c,this.render=f,this.renderInstances=m,this.renderMultiDraw=p}function A1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function v1(i,t){return i[0]-t[0]}function x1(i,t){return Math.abs(t[1])-Math.abs(i[1])}function y1(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new Ne,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,f,m){let p=c.morphTargetInfluences;if(t.isWebGL2===!0){let A=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,g=A!==void 0?A.length:0,h=r.get(f);if(h===void 0||h.count!==g){let B=function(){N.dispose(),r.delete(f),f.removeEventListener("dispose",B)};h!==void 0&&h.texture.dispose();let x=f.morphAttributes.position!==void 0,v=f.morphAttributes.normal!==void 0,y=f.morphAttributes.color!==void 0,E=f.morphAttributes.position||[],b=f.morphAttributes.normal||[],T=f.morphAttributes.color||[],C=0;x===!0&&(C=1),v===!0&&(C=2),y===!0&&(C=3);let _=f.attributes.position.count*C,M=1;_>t.maxTextureSize&&(M=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let H=new Float32Array(_*M*4*g),N=new $a(H,_,M,g);N.type=ss,N.needsUpdate=!0;let nt=C*4;for(let L=0;L<g;L++){let U=E[L],X=b[L],Q=T[L],q=_*M*4*L;for(let rt=0;rt<U.count;rt++){let ot=rt*nt;x===!0&&(o.fromBufferAttribute(U,rt),H[q+ot+0]=o.x,H[q+ot+1]=o.y,H[q+ot+2]=o.z,H[q+ot+3]=0),v===!0&&(o.fromBufferAttribute(X,rt),H[q+ot+4]=o.x,H[q+ot+5]=o.y,H[q+ot+6]=o.z,H[q+ot+7]=0),y===!0&&(o.fromBufferAttribute(Q,rt),H[q+ot+8]=o.x,H[q+ot+9]=o.y,H[q+ot+10]=o.z,H[q+ot+11]=Q.itemSize===4?o.w:1)}}h={count:g,texture:N,size:new mt(_,M)},r.set(f,h),f.addEventListener("dispose",B)}let u=0;for(let x=0;x<p.length;x++)u+=p[x];let d=f.morphTargetsRelative?1:1-u;m.getUniforms().setValue(i,"morphTargetBaseInfluence",d),m.getUniforms().setValue(i,"morphTargetInfluences",p),m.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),m.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}else{let A=p===void 0?0:p.length,g=n[f.id];if(g===void 0||g.length!==A){g=[];for(let v=0;v<A;v++)g[v]=[v,0];n[f.id]=g}for(let v=0;v<A;v++){let y=g[v];y[0]=v,y[1]=p[v]}g.sort(x1);for(let v=0;v<8;v++)v<A&&g[v][1]?(a[v][0]=g[v][0],a[v][1]=g[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(v1);let h=f.morphAttributes.position,u=f.morphAttributes.normal,d=0;for(let v=0;v<8;v++){let y=a[v],E=y[0],b=y[1];E!==Number.MAX_SAFE_INTEGER&&b?(h&&f.getAttribute("morphTarget"+v)!==h[E]&&f.setAttribute("morphTarget"+v,h[E]),u&&f.getAttribute("morphNormal"+v)!==u[E]&&f.setAttribute("morphNormal"+v,u[E]),s[v]=b,d+=b):(h&&f.hasAttribute("morphTarget"+v)===!0&&f.deleteAttribute("morphTarget"+v),u&&f.hasAttribute("morphNormal"+v)===!0&&f.deleteAttribute("morphNormal"+v),s[v]=0)}let x=f.morphTargetsRelative?1:1-d;m.getUniforms().setValue(i,"morphTargetBaseInfluence",x),m.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function w1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,f=l.geometry,m=t.get(l,f);if(s.get(m)!==c&&(t.update(m),s.set(m,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return m}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Qr=class extends an{constructor(t,e,n,s,r,o,a,l,c,f){if(f=f!==void 0?f:Xs,f!==Xs&&f!==Gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Xs&&(n=Ni),n===void 0&&f===Gr&&(n=Vs),super(null,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:wn,this.minFilter=l!==void 0?l:wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},$u=new an,td=new Qr(1,1);td.compareFunction=Ju;var ed=new $a,nd=new Ys,id=new rl,ru=[],ou=[],au=new Float32Array(16),lu=new Float32Array(9),cu=new Float32Array(4);function eo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ru[s];if(r===void 0&&(r=new Float32Array(s),ru[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function fn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ml(i,t){let e=ou[t];e===void 0&&(e=new Int32Array(t),ou[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function _1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2fv(this.addr,t),fn(e,t)}}function E1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;i.uniform3fv(this.addr,t),fn(e,t)}}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4fv(this.addr,t),fn(e,t)}}function S1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(cn(e,n))return;cu.set(n),i.uniformMatrix2fv(this.addr,!1,cu),fn(e,n)}}function T1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(cn(e,n))return;lu.set(n),i.uniformMatrix3fv(this.addr,!1,lu),fn(e,n)}}function P1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(cn(e,n))return;au.set(n),i.uniformMatrix4fv(this.addr,!1,au),fn(e,n)}}function C1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2iv(this.addr,t),fn(e,t)}}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3iv(this.addr,t),fn(e,t)}}function B1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4iv(this.addr,t),fn(e,t)}}function L1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2uiv(this.addr,t),fn(e,t)}}function H1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3uiv(this.addr,t),fn(e,t)}}function z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4uiv(this.addr,t),fn(e,t)}}function N1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?td:$u;e.setTexture2D(t||r,s)}function U1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||nd,s)}function F1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||id,s)}function O1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ed,s)}function k1(i){switch(i){case 5126:return _1;case 35664:return M1;case 35665:return E1;case 35666:return b1;case 35674:return S1;case 35675:return T1;case 35676:return P1;case 5124:case 35670:return C1;case 35667:case 35671:return R1;case 35668:case 35672:return D1;case 35669:case 35673:return B1;case 5125:return L1;case 36294:return I1;case 36295:return H1;case 36296:return z1;case 35678:case 36198:case 36298:case 36306:case 35682:return N1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return F1;case 36289:case 36303:case 36311:case 36292:return O1}}function G1(i,t){i.uniform1fv(this.addr,t)}function V1(i,t){let e=eo(t,this.size,2);i.uniform2fv(this.addr,e)}function X1(i,t){let e=eo(t,this.size,3);i.uniform3fv(this.addr,e)}function W1(i,t){let e=eo(t,this.size,4);i.uniform4fv(this.addr,e)}function Q1(i,t){let e=eo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function J1(i,t){let e=eo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Y1(i,t){let e=eo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function q1(i,t){i.uniform1iv(this.addr,t)}function K1(i,t){i.uniform2iv(this.addr,t)}function Z1(i,t){i.uniform3iv(this.addr,t)}function j1(i,t){i.uniform4iv(this.addr,t)}function $1(i,t){i.uniform1uiv(this.addr,t)}function tA(i,t){i.uniform2uiv(this.addr,t)}function eA(i,t){i.uniform3uiv(this.addr,t)}function nA(i,t){i.uniform4uiv(this.addr,t)}function iA(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||$u,r[o])}function sA(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||nd,r[o])}function rA(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||id,r[o])}function oA(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ed,r[o])}function aA(i){switch(i){case 5126:return G1;case 35664:return V1;case 35665:return X1;case 35666:return W1;case 35674:return Q1;case 35675:return J1;case 35676:return Y1;case 5124:case 35670:return q1;case 35667:case 35671:return K1;case 35668:case 35672:return Z1;case 35669:case 35673:return j1;case 5125:return $1;case 36294:return tA;case 36295:return eA;case 36296:return nA;case 35678:case 36198:case 36298:case 36306:case 35682:return iA;case 35679:case 36299:case 36307:return sA;case 35680:case 36300:case 36308:case 36293:return rA;case 36289:case 36303:case 36311:case 36292:return oA}}var Uc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=k1(e.type)}},Fc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=aA(e.type)}},Oc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Mc=/(\w+)(\])?(\[|\.)?/g;function fu(i,t){i.seq.push(t),i.map[t.id]=t}function lA(i,t,e){let n=i.name,s=n.length;for(Mc.lastIndex=0;;){let r=Mc.exec(n),o=Mc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){fu(e,c===void 0?new Uc(a,i,t):new Fc(a,i,t));break}else{let m=e.map[a];m===void 0&&(m=new Oc(a),fu(e,m)),e=m}}}var Fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);lA(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function hu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var cA=37297,fA=0;function hA(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function uA(i){let t=Ie.getPrimaries(Ie.workingColorSpace),e=Ie.getPrimaries(i),n;switch(t===e?n="":t===Ja&&e===Qa?n="LinearDisplayP3ToLinearSRGB":t===Qa&&e===Ja&&(n="LinearSRGBToLinearDisplayP3"),i){case os:case _l:return[n,"LinearTransferOETF"];case Qe:case xf:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function uu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+hA(i.getShaderSource(t),o)}else return s}function dA(i,t){let e=uA(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function pA(i,t){let e;switch(t){case Dp:e="Linear";break;case Bp:e="Reinhard";break;case Lp:e="OptimizedCineon";break;case Ip:e="ACESFilmic";break;case Hp:e="AgX";break;case gf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function mA(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Hr).join(`
`)}function gA(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Hr).join(`
`)}function AA(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vA(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Hr(i){return i!==""}function du(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xA=/^[ \t]*#include +<([\w\d./]+)>/gm;function kc(i){return i.replace(xA,wA)}var yA=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function wA(i,t){let e=fe[t];if(e===void 0){let n=yA.get(t);if(n!==void 0)e=fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return kc(e)}var _A=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mu(i){return i.replace(_A,MA)}function MA(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gu(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function EA(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===yl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===rp?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===es&&(t="SHADOWMAP_TYPE_VSM"),t}function bA(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Or:case kr:t="ENVMAP_TYPE_CUBE";break;case wl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function SA(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===kr&&(t="ENVMAP_MODE_REFRACTION"),t}function TA(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zu:t="ENVMAP_BLENDING_MULTIPLY";break;case Cp:t="ENVMAP_BLENDING_MIX";break;case Rp:t="ENVMAP_BLENDING_ADD";break}return t}function PA(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function CA(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=EA(e),c=bA(e),f=SA(e),m=TA(e),p=PA(e),A=e.isWebGL2?"":mA(e),g=gA(e),h=AA(r),u=s.createProgram(),d,x,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Hr).join(`
`),d.length>0&&(d+=`
`),x=[A,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Hr).join(`
`),x.length>0&&(x+=`
`)):(d=[gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),x=[A,gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+m:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ms?"#define TONE_MAPPING":"",e.toneMapping!==Ms?fe.tonemapping_pars_fragment:"",e.toneMapping!==Ms?pA("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,dA("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hr).join(`
`)),o=kc(o),o=du(o,e),o=pu(o,e),a=kc(a),a=du(a,e),a=pu(a,e),o=mu(o),a=mu(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,d=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,x=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=v+d+o,E=v+x+a,b=hu(s,s.VERTEX_SHADER,y),T=hu(s,s.FRAGMENT_SHADER,E);s.attachShader(u,b),s.attachShader(u,T),e.index0AttributeName!==void 0?s.bindAttribLocation(u,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function C(N){if(i.debug.checkShaderErrors){let nt=s.getProgramInfoLog(u).trim(),B=s.getShaderInfoLog(b).trim(),L=s.getShaderInfoLog(T).trim(),U=!0,X=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,u,b,T);else{let Q=uu(s,b,"vertex"),q=uu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Program Info Log: `+nt+`
`+Q+`
`+q)}else nt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",nt):(B===""||L==="")&&(X=!1);X&&(N.diagnostics={runnable:U,programLog:nt,vertexShader:{log:B,prefix:d},fragmentShader:{log:L,prefix:x}})}s.deleteShader(b),s.deleteShader(T),_=new Fr(s,u),M=vA(s,u)}let _;this.getUniforms=function(){return _===void 0&&C(this),_};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let H=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(u,cA)),H},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fA++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=b,this.fragmentShader=T,this}var RA=0,Gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vc(t),e.set(t,n)),n}},Vc=class{constructor(t){this.id=RA++,this.code=t,this.usedTimes=0}};function DA(i,t,e,n,s,r,o){let a=new tl,l=new Gc,c=[],f=s.isWebGL2,m=s.logarithmicDepthBuffer,p=s.vertexTextures,A=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(_){return _===0?"uv":`uv${_}`}function u(_,M,H,N,nt){let B=N.fog,L=nt.geometry,U=_.isMeshStandardMaterial?N.environment:null,X=(_.isMeshStandardMaterial?e:t).get(_.envMap||U),Q=X&&X.mapping===wl?X.image.height:null,q=g[_.type];_.precision!==null&&(A=s.getMaxPrecision(_.precision),A!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",A,"instead."));let rt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ot=rt!==void 0?rt.length:0,dt=0;L.morphAttributes.position!==void 0&&(dt=1),L.morphAttributes.normal!==void 0&&(dt=2),L.morphAttributes.color!==void 0&&(dt=3);let Z,F,vt,Pt;if(q){let dn=zi[q];Z=dn.vertexShader,F=dn.fragmentShader}else Z=_.vertexShader,F=_.fragmentShader,l.update(_),vt=l.getVertexShaderID(_),Pt=l.getFragmentShaderID(_);let Mt=i.getRenderTarget(),Ut=nt.isInstancedMesh===!0,Lt=nt.isBatchedMesh===!0,Rt=!!_.map,Gt=!!_.matcap,R=!!X,K=!!_.aoMap,V=!!_.lightMap,lt=!!_.bumpMap,I=!!_.normalMap,et=!!_.displacementMap,W=!!_.emissiveMap,S=!!_.metalnessMap,w=!!_.roughnessMap,G=_.anisotropy>0,j=_.clearcoat>0,Y=_.iridescence>0,ut=_.sheen>0,Et=_.transmission>0,pt=G&&!!_.anisotropyMap,At=j&&!!_.clearcoatMap,yt=j&&!!_.clearcoatNormalMap,Ht=j&&!!_.clearcoatRoughnessMap,ct=Y&&!!_.iridescenceMap,Kt=Y&&!!_.iridescenceThicknessMap,Ft=ut&&!!_.sheenColorMap,Vt=ut&&!!_.sheenRoughnessMap,Nt=!!_.specularMap,Bt=!!_.specularColorMap,$t=!!_.specularIntensityMap,Se=Et&&!!_.transmissionMap,ke=Et&&!!_.thicknessMap,Xt=!!_.gradientMap,_t=!!_.alphaMap,k=_.alphaTest>0,xt=!!_.alphaHash,bt=!!_.extensions,Ot=!!L.attributes.uv1,kt=!!L.attributes.uv2,de=!!L.attributes.uv3,we=Ms;return _.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(we=i.toneMapping),{isWebGL2:f,shaderID:q,shaderType:_.type,shaderName:_.name,vertexShader:Z,fragmentShader:F,defines:_.defines,customVertexShaderID:vt,customFragmentShaderID:Pt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:A,batching:Lt,instancing:Ut,instancingColor:Ut&&nt.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:Mt===null?i.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:os,map:Rt,matcap:Gt,envMap:R,envMapMode:R&&X.mapping,envMapCubeUVHeight:Q,aoMap:K,lightMap:V,bumpMap:lt,normalMap:I,displacementMap:p&&et,emissiveMap:W,normalMapObjectSpace:I&&_.normalMapType===Qp,normalMapTangentSpace:I&&_.normalMapType===Qu,metalnessMap:S,roughnessMap:w,anisotropy:G,anisotropyMap:pt,clearcoat:j,clearcoatMap:At,clearcoatNormalMap:yt,clearcoatRoughnessMap:Ht,iridescence:Y,iridescenceMap:ct,iridescenceThicknessMap:Kt,sheen:ut,sheenColorMap:Ft,sheenRoughnessMap:Vt,specularMap:Nt,specularColorMap:Bt,specularIntensityMap:$t,transmission:Et,transmissionMap:Se,thicknessMap:ke,gradientMap:Xt,opaque:_.transparent===!1&&_.blending===Nr,alphaMap:_t,alphaTest:k,alphaHash:xt,combine:_.combine,mapUv:Rt&&h(_.map.channel),aoMapUv:K&&h(_.aoMap.channel),lightMapUv:V&&h(_.lightMap.channel),bumpMapUv:lt&&h(_.bumpMap.channel),normalMapUv:I&&h(_.normalMap.channel),displacementMapUv:et&&h(_.displacementMap.channel),emissiveMapUv:W&&h(_.emissiveMap.channel),metalnessMapUv:S&&h(_.metalnessMap.channel),roughnessMapUv:w&&h(_.roughnessMap.channel),anisotropyMapUv:pt&&h(_.anisotropyMap.channel),clearcoatMapUv:At&&h(_.clearcoatMap.channel),clearcoatNormalMapUv:yt&&h(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ht&&h(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&h(_.iridescenceMap.channel),iridescenceThicknessMapUv:Kt&&h(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&h(_.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&h(_.sheenRoughnessMap.channel),specularMapUv:Nt&&h(_.specularMap.channel),specularColorMapUv:Bt&&h(_.specularColorMap.channel),specularIntensityMapUv:$t&&h(_.specularIntensityMap.channel),transmissionMapUv:Se&&h(_.transmissionMap.channel),thicknessMapUv:ke&&h(_.thicknessMap.channel),alphaMapUv:_t&&h(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(I||G),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,vertexUv1s:Ot,vertexUv2s:kt,vertexUv3s:de,pointsUvs:nt.isPoints===!0&&!!L.attributes.uv&&(Rt||_t),fog:!!B,useFog:_.fog===!0,fogExp2:B&&B.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:m,skinning:nt.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:dt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Rt&&_.map.isVideoTexture===!0&&Ie.getTransfer(_.map.colorSpace)===Ve,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ge,flipSided:_.side===Rn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionDerivatives:bt&&_.extensions.derivatives===!0,extensionFragDepth:bt&&_.extensions.fragDepth===!0,extensionDrawBuffers:bt&&_.extensions.drawBuffers===!0,extensionShaderTextureLOD:bt&&_.extensions.shaderTextureLOD===!0,extensionClipCullDistance:bt&&_.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:f||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()}}function d(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let H in _.defines)M.push(H),M.push(_.defines[H]);return _.isRawShaderMaterial===!1&&(x(M,_),v(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function x(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function v(_,M){a.disableAll(),M.isWebGL2&&a.enable(0),M.supportsVertexTextures&&a.enable(1),M.instancing&&a.enable(2),M.instancingColor&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.skinning&&a.enable(4),M.morphTargets&&a.enable(5),M.morphNormals&&a.enable(6),M.morphColors&&a.enable(7),M.premultipliedAlpha&&a.enable(8),M.shadowMapEnabled&&a.enable(9),M.useLegacyLights&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),_.push(a.mask)}function y(_){let M=g[_.type],H;if(M){let N=zi[M];H=y0.clone(N.uniforms)}else H=_.uniforms;return H}function E(_,M){let H;for(let N=0,nt=c.length;N<nt;N++){let B=c[N];if(B.cacheKey===M){H=B,++H.usedTimes;break}}return H===void 0&&(H=new CA(i,M,_,r),c.push(H)),H}function b(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),_.destroy()}}function T(_){l.remove(_)}function C(){l.dispose()}return{getParameters:u,getProgramCacheKey:d,getUniforms:y,acquireProgram:E,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:C}}function BA(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function LA(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Au(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(m,p,A,g,h,u){let d=i[t];return d===void 0?(d={id:m.id,object:m,geometry:p,material:A,groupOrder:g,renderOrder:m.renderOrder,z:h,group:u},i[t]=d):(d.id=m.id,d.object=m,d.geometry=p,d.material=A,d.groupOrder=g,d.renderOrder=m.renderOrder,d.z=h,d.group=u),t++,d}function a(m,p,A,g,h,u){let d=o(m,p,A,g,h,u);A.transmission>0?n.push(d):A.transparent===!0?s.push(d):e.push(d)}function l(m,p,A,g,h,u){let d=o(m,p,A,g,h,u);A.transmission>0?n.unshift(d):A.transparent===!0?s.unshift(d):e.unshift(d)}function c(m,p){e.length>1&&e.sort(m||LA),n.length>1&&n.sort(p||Au),s.length>1&&s.sort(p||Au)}function f(){for(let m=t,p=i.length;m<p;m++){let A=i[m];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:f,sort:c}}function IA(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new vu,i.set(n,[o])):s>=r.length?(o=new vu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function HA(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new te};break;case"SpotLight":e={position:new O,direction:new O,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function zA(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var NA=0;function UA(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function FA(i,t){let e=new HA,n=zA(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)s.probe.push(new O);let r=new O,o=new le,a=new le;function l(f,m){let p=0,A=0,g=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let h=0,u=0,d=0,x=0,v=0,y=0,E=0,b=0,T=0,C=0,_=0;f.sort(UA);let M=m===!0?Math.PI:1;for(let N=0,nt=f.length;N<nt;N++){let B=f[N],L=B.color,U=B.intensity,X=B.distance,Q=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)p+=L.r*U*M,A+=L.g*U*M,g+=L.b*U*M;else if(B.isLightProbe){for(let q=0;q<9;q++)s.probe[q].addScaledVector(B.sh.coefficients[q],U);_++}else if(B.isDirectionalLight){let q=e.get(B);if(q.color.copy(B.color).multiplyScalar(B.intensity*M),B.castShadow){let rt=B.shadow,ot=n.get(B);ot.shadowBias=rt.bias,ot.shadowNormalBias=rt.normalBias,ot.shadowRadius=rt.radius,ot.shadowMapSize=rt.mapSize,s.directionalShadow[h]=ot,s.directionalShadowMap[h]=Q,s.directionalShadowMatrix[h]=B.shadow.matrix,y++}s.directional[h]=q,h++}else if(B.isSpotLight){let q=e.get(B);q.position.setFromMatrixPosition(B.matrixWorld),q.color.copy(L).multiplyScalar(U*M),q.distance=X,q.coneCos=Math.cos(B.angle),q.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),q.decay=B.decay,s.spot[d]=q;let rt=B.shadow;if(B.map&&(s.spotLightMap[T]=B.map,T++,rt.updateMatrices(B),B.castShadow&&C++),s.spotLightMatrix[d]=rt.matrix,B.castShadow){let ot=n.get(B);ot.shadowBias=rt.bias,ot.shadowNormalBias=rt.normalBias,ot.shadowRadius=rt.radius,ot.shadowMapSize=rt.mapSize,s.spotShadow[d]=ot,s.spotShadowMap[d]=Q,b++}d++}else if(B.isRectAreaLight){let q=e.get(B);q.color.copy(L).multiplyScalar(U),q.halfWidth.set(B.width*.5,0,0),q.halfHeight.set(0,B.height*.5,0),s.rectArea[x]=q,x++}else if(B.isPointLight){let q=e.get(B);if(q.color.copy(B.color).multiplyScalar(B.intensity*M),q.distance=B.distance,q.decay=B.decay,B.castShadow){let rt=B.shadow,ot=n.get(B);ot.shadowBias=rt.bias,ot.shadowNormalBias=rt.normalBias,ot.shadowRadius=rt.radius,ot.shadowMapSize=rt.mapSize,ot.shadowCameraNear=rt.camera.near,ot.shadowCameraFar=rt.camera.far,s.pointShadow[u]=ot,s.pointShadowMap[u]=Q,s.pointShadowMatrix[u]=B.shadow.matrix,E++}s.point[u]=q,u++}else if(B.isHemisphereLight){let q=e.get(B);q.skyColor.copy(B.color).multiplyScalar(U*M),q.groundColor.copy(B.groundColor).multiplyScalar(U*M),s.hemi[v]=q,v++}}x>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=St.LTC_FLOAT_1,s.rectAreaLTC2=St.LTC_FLOAT_2):(s.rectAreaLTC1=St.LTC_HALF_1,s.rectAreaLTC2=St.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=St.LTC_FLOAT_1,s.rectAreaLTC2=St.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=St.LTC_HALF_1,s.rectAreaLTC2=St.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=p,s.ambient[1]=A,s.ambient[2]=g;let H=s.hash;(H.directionalLength!==h||H.pointLength!==u||H.spotLength!==d||H.rectAreaLength!==x||H.hemiLength!==v||H.numDirectionalShadows!==y||H.numPointShadows!==E||H.numSpotShadows!==b||H.numSpotMaps!==T||H.numLightProbes!==_)&&(s.directional.length=h,s.spot.length=d,s.rectArea.length=x,s.point.length=u,s.hemi.length=v,s.directionalShadow.length=y,s.directionalShadowMap.length=y,s.pointShadow.length=E,s.pointShadowMap.length=E,s.spotShadow.length=b,s.spotShadowMap.length=b,s.directionalShadowMatrix.length=y,s.pointShadowMatrix.length=E,s.spotLightMatrix.length=b+T-C,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=C,s.numLightProbes=_,H.directionalLength=h,H.pointLength=u,H.spotLength=d,H.rectAreaLength=x,H.hemiLength=v,H.numDirectionalShadows=y,H.numPointShadows=E,H.numSpotShadows=b,H.numSpotMaps=T,H.numLightProbes=_,s.version=NA++)}function c(f,m){let p=0,A=0,g=0,h=0,u=0,d=m.matrixWorldInverse;for(let x=0,v=f.length;x<v;x++){let y=f[x];if(y.isDirectionalLight){let E=s.directional[p];E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),p++}else if(y.isSpotLight){let E=s.spot[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),g++}else if(y.isRectAreaLight){let E=s.rectArea[h];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(d),a.identity(),o.copy(y.matrixWorld),o.premultiply(d),a.extractRotation(o),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),h++}else if(y.isPointLight){let E=s.point[A];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(d),A++}else if(y.isHemisphereLight){let E=s.hemi[u];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(d),u++}}}return{setup:l,setupView:c,state:s}}function xu(i,t){let e=new FA(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(m){n.push(m)}function a(m){s.push(m)}function l(m){e.setup(n,m)}function c(m){e.setupView(n,m)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function OA(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),l;return a===void 0?(l=new xu(i,t),e.set(r,[l])):o>=a.length?(l=new xu(i,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var Bo=class extends Fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xc=class extends Fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},kA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,GA=`uniform sampler2D shadow_pass;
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
}`;function VA(i,t,e){let n=new qs,s=new mt,r=new mt,o=new Ne,a=new Bo({depthPacking:vf}),l=new Xc,c={},f=e.maxTextureSize,m={[mi]:Rn,[Rn]:mi,[ge]:ge},p=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:kA,fragmentShader:GA}),A=p.clone();A.defines.HORIZONTAL_PASS=1;let g=new Ae;g.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new ee(g,p),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yl;let d=this.type;this.render=function(b,T,C){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||b.length===0)return;let _=i.getRenderTarget(),M=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),N=i.state;N.setBlending(_s),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let nt=d!==es&&this.type===es,B=d===es&&this.type!==es;for(let L=0,U=b.length;L<U;L++){let X=b[L],Q=X.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let q=Q.getFrameExtents();if(s.multiply(q),r.copy(Q.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/q.x),s.x=r.x*q.x,Q.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/q.y),s.y=r.y*q.y,Q.mapSize.y=r.y)),Q.map===null||nt===!0||B===!0){let ot=this.type!==es?{minFilter:wn,magFilter:wn}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Vn(s.x,s.y,ot),Q.map.texture.name=X.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();let rt=Q.getViewportCount();for(let ot=0;ot<rt;ot++){let dt=Q.getViewport(ot);o.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),N.viewport(o),Q.updateMatrices(X,ot),n=Q.getFrustum(),y(T,C,Q.camera,X,this.type)}Q.isPointLightShadow!==!0&&this.type===es&&x(Q,C),Q.needsUpdate=!1}d=this.type,u.needsUpdate=!1,i.setRenderTarget(_,M,H)};function x(b,T){let C=t.update(h);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,A.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,A.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Vn(s.x,s.y)),p.uniforms.shadow_pass.value=b.map.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(T,null,C,p,h,null),A.uniforms.shadow_pass.value=b.mapPass.texture,A.uniforms.resolution.value=b.mapSize,A.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(T,null,C,A,h,null)}function v(b,T,C,_){let M=null,H=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(H!==void 0)M=H;else if(M=C.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let N=M.uuid,nt=T.uuid,B=c[N];B===void 0&&(B={},c[N]=B);let L=B[nt];L===void 0&&(L=M.clone(),B[nt]=L,T.addEventListener("dispose",E)),M=L}if(M.visible=T.visible,M.wireframe=T.wireframe,_===es?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:m[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=i.properties.get(M);N.light=C}return M}function y(b,T,C,_,M){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===es)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let nt=t.update(b),B=b.material;if(Array.isArray(B)){let L=nt.groups;for(let U=0,X=L.length;U<X;U++){let Q=L[U],q=B[Q.materialIndex];if(q&&q.visible){let rt=v(b,q,_,M);b.onBeforeShadow(i,b,T,C,nt,rt,Q),i.renderBufferDirect(C,null,nt,rt,b,Q),b.onAfterShadow(i,b,T,C,nt,rt,Q)}}}else if(B.visible){let L=v(b,B,_,M);b.onBeforeShadow(i,b,T,C,nt,L,null),i.renderBufferDirect(C,null,nt,L,b,null),b.onAfterShadow(i,b,T,C,nt,L,null)}}let N=b.children;for(let nt=0,B=N.length;nt<B;nt++)y(N[nt],T,C,_,M)}function E(b){b.target.removeEventListener("dispose",E);for(let C in c){let _=c[C],M=b.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}function XA(i,t,e){let n=e.isWebGL2;function s(){let k=!1,xt=new Ne,bt=null,Ot=new Ne(0,0,0,0);return{setMask:function(kt){bt!==kt&&!k&&(i.colorMask(kt,kt,kt,kt),bt=kt)},setLocked:function(kt){k=kt},setClear:function(kt,de,we,Fe,dn){dn===!0&&(kt*=Fe,de*=Fe,we*=Fe),xt.set(kt,de,we,Fe),Ot.equals(xt)===!1&&(i.clearColor(kt,de,we,Fe),Ot.copy(xt))},reset:function(){k=!1,bt=null,Ot.set(-1,0,0,0)}}}function r(){let k=!1,xt=null,bt=null,Ot=null;return{setTest:function(kt){kt?Lt(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(kt){xt!==kt&&!k&&(i.depthMask(kt),xt=kt)},setFunc:function(kt){if(bt!==kt){switch(kt){case _p:i.depthFunc(i.NEVER);break;case Mp:i.depthFunc(i.ALWAYS);break;case Ep:i.depthFunc(i.LESS);break;case Ga:i.depthFunc(i.LEQUAL);break;case bp:i.depthFunc(i.EQUAL);break;case Sp:i.depthFunc(i.GEQUAL);break;case Tp:i.depthFunc(i.GREATER);break;case Pp:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=kt}},setLocked:function(kt){k=kt},setClear:function(kt){Ot!==kt&&(i.clearDepth(kt),Ot=kt)},reset:function(){k=!1,xt=null,bt=null,Ot=null}}}function o(){let k=!1,xt=null,bt=null,Ot=null,kt=null,de=null,we=null,Fe=null,dn=null;return{setTest:function(_e){k||(_e?Lt(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(_e){xt!==_e&&!k&&(i.stencilMask(_e),xt=_e)},setFunc:function(_e,nn,yn){(bt!==_e||Ot!==nn||kt!==yn)&&(i.stencilFunc(_e,nn,yn),bt=_e,Ot=nn,kt=yn)},setOp:function(_e,nn,yn){(de!==_e||we!==nn||Fe!==yn)&&(i.stencilOp(_e,nn,yn),de=_e,we=nn,Fe=yn)},setLocked:function(_e){k=_e},setClear:function(_e){dn!==_e&&(i.clearStencil(_e),dn=_e)},reset:function(){k=!1,xt=null,bt=null,Ot=null,kt=null,de=null,we=null,Fe=null,dn=null}}}let a=new s,l=new r,c=new o,f=new WeakMap,m=new WeakMap,p={},A={},g=new WeakMap,h=[],u=null,d=!1,x=null,v=null,y=null,E=null,b=null,T=null,C=null,_=new te(0,0,0),M=0,H=!1,N=null,nt=null,B=null,L=null,U=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,q=0,rt=i.getParameter(i.VERSION);rt.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(rt)[1]),Q=q>=1):rt.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),Q=q>=2);let ot=null,dt={},Z=i.getParameter(i.SCISSOR_BOX),F=i.getParameter(i.VIEWPORT),vt=new Ne().fromArray(Z),Pt=new Ne().fromArray(F);function Mt(k,xt,bt,Ot){let kt=new Uint8Array(4),de=i.createTexture();i.bindTexture(k,de),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<bt;we++)n&&(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)?i.texImage3D(xt,0,i.RGBA,1,1,Ot,0,i.RGBA,i.UNSIGNED_BYTE,kt):i.texImage2D(xt+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,kt);return de}let Ut={};Ut[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ut[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ut[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ut[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Lt(i.DEPTH_TEST),l.setFunc(Ga),W(!1),S(jf),Lt(i.CULL_FACE),I(_s);function Lt(k){p[k]!==!0&&(i.enable(k),p[k]=!0)}function Rt(k){p[k]!==!1&&(i.disable(k),p[k]=!1)}function Gt(k,xt){return A[k]!==xt?(i.bindFramebuffer(k,xt),A[k]=xt,n&&(k===i.DRAW_FRAMEBUFFER&&(A[i.FRAMEBUFFER]=xt),k===i.FRAMEBUFFER&&(A[i.DRAW_FRAMEBUFFER]=xt)),!0):!1}function R(k,xt){let bt=h,Ot=!1;if(k)if(bt=g.get(xt),bt===void 0&&(bt=[],g.set(xt,bt)),k.isWebGLMultipleRenderTargets){let kt=k.texture;if(bt.length!==kt.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let de=0,we=kt.length;de<we;de++)bt[de]=i.COLOR_ATTACHMENT0+de;bt.length=kt.length,Ot=!0}}else bt[0]!==i.COLOR_ATTACHMENT0&&(bt[0]=i.COLOR_ATTACHMENT0,Ot=!0);else bt[0]!==i.BACK&&(bt[0]=i.BACK,Ot=!0);Ot&&(e.isWebGL2?i.drawBuffers(bt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(bt))}function K(k){return u!==k?(i.useProgram(k),u=k,!0):!1}let V={[ks]:i.FUNC_ADD,[ap]:i.FUNC_SUBTRACT,[lp]:i.FUNC_REVERSE_SUBTRACT};if(n)V[nh]=i.MIN,V[ih]=i.MAX;else{let k=t.get("EXT_blend_minmax");k!==null&&(V[nh]=k.MIN_EXT,V[ih]=k.MAX_EXT)}let lt={[cp]:i.ZERO,[fp]:i.ONE,[hp]:i.SRC_COLOR,[Rc]:i.SRC_ALPHA,[Ap]:i.SRC_ALPHA_SATURATE,[mp]:i.DST_COLOR,[dp]:i.DST_ALPHA,[up]:i.ONE_MINUS_SRC_COLOR,[Dc]:i.ONE_MINUS_SRC_ALPHA,[gp]:i.ONE_MINUS_DST_COLOR,[pp]:i.ONE_MINUS_DST_ALPHA,[vp]:i.CONSTANT_COLOR,[xp]:i.ONE_MINUS_CONSTANT_COLOR,[yp]:i.CONSTANT_ALPHA,[wp]:i.ONE_MINUS_CONSTANT_ALPHA};function I(k,xt,bt,Ot,kt,de,we,Fe,dn,_e){if(k===_s){d===!0&&(Rt(i.BLEND),d=!1);return}if(d===!1&&(Lt(i.BLEND),d=!0),k!==op){if(k!==x||_e!==H){if((v!==ks||b!==ks)&&(i.blendEquation(i.FUNC_ADD),v=ks,b=ks),_e)switch(k){case Nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $f:i.blendFunc(i.ONE,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $f:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,E=null,T=null,C=null,_.set(0,0,0),M=0,x=k,H=_e}return}kt=kt||xt,de=de||bt,we=we||Ot,(xt!==v||kt!==b)&&(i.blendEquationSeparate(V[xt],V[kt]),v=xt,b=kt),(bt!==y||Ot!==E||de!==T||we!==C)&&(i.blendFuncSeparate(lt[bt],lt[Ot],lt[de],lt[we]),y=bt,E=Ot,T=de,C=we),(Fe.equals(_)===!1||dn!==M)&&(i.blendColor(Fe.r,Fe.g,Fe.b,dn),_.copy(Fe),M=dn),x=k,H=!1}function et(k,xt){k.side===ge?Rt(i.CULL_FACE):Lt(i.CULL_FACE);let bt=k.side===Rn;xt&&(bt=!bt),W(bt),k.blending===Nr&&k.transparent===!1?I(_s):I(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),l.setFunc(k.depthFunc),l.setTest(k.depthTest),l.setMask(k.depthWrite),a.setMask(k.colorWrite);let Ot=k.stencilWrite;c.setTest(Ot),Ot&&(c.setMask(k.stencilWriteMask),c.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),c.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),G(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Lt(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function W(k){N!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),N=k)}function S(k){k!==ip?(Lt(i.CULL_FACE),k!==nt&&(k===jf?i.cullFace(i.BACK):k===sp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),nt=k}function w(k){k!==B&&(Q&&i.lineWidth(k),B=k)}function G(k,xt,bt){k?(Lt(i.POLYGON_OFFSET_FILL),(L!==xt||U!==bt)&&(i.polygonOffset(xt,bt),L=xt,U=bt)):Rt(i.POLYGON_OFFSET_FILL)}function j(k){k?Lt(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function Y(k){k===void 0&&(k=i.TEXTURE0+X-1),ot!==k&&(i.activeTexture(k),ot=k)}function ut(k,xt,bt){bt===void 0&&(ot===null?bt=i.TEXTURE0+X-1:bt=ot);let Ot=dt[bt];Ot===void 0&&(Ot={type:void 0,texture:void 0},dt[bt]=Ot),(Ot.type!==k||Ot.texture!==xt)&&(ot!==bt&&(i.activeTexture(bt),ot=bt),i.bindTexture(k,xt||Ut[k]),Ot.type=k,Ot.texture=xt)}function Et(){let k=dt[ot];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function pt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function At(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function yt(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ht(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ct(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Kt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ft(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Vt(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Nt(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Bt(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $t(k){vt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),vt.copy(k))}function Se(k){Pt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Pt.copy(k))}function ke(k,xt){let bt=m.get(xt);bt===void 0&&(bt=new WeakMap,m.set(xt,bt));let Ot=bt.get(k);Ot===void 0&&(Ot=i.getUniformBlockIndex(xt,k.name),bt.set(k,Ot))}function Xt(k,xt){let Ot=m.get(xt).get(k);f.get(xt)!==Ot&&(i.uniformBlockBinding(xt,Ot,k.__bindingPointIndex),f.set(xt,Ot))}function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},ot=null,dt={},A={},g=new WeakMap,h=[],u=null,d=!1,x=null,v=null,y=null,E=null,b=null,T=null,C=null,_=new te(0,0,0),M=0,H=!1,N=null,nt=null,B=null,L=null,U=null,vt.set(0,0,i.canvas.width,i.canvas.height),Pt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Lt,disable:Rt,bindFramebuffer:Gt,drawBuffers:R,useProgram:K,setBlending:I,setMaterial:et,setFlipSided:W,setCullFace:S,setLineWidth:w,setPolygonOffset:G,setScissorTest:j,activeTexture:Y,bindTexture:ut,unbindTexture:Et,compressedTexImage2D:pt,compressedTexImage3D:At,texImage2D:Nt,texImage3D:Bt,updateUBOMapping:ke,uniformBlockBinding:Xt,texStorage2D:Ft,texStorage3D:Vt,texSubImage2D:yt,texSubImage3D:Ht,compressedTexSubImage2D:ct,compressedTexSubImage3D:Kt,scissor:$t,viewport:Se,reset:_t}}function WA(i,t,e,n,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new WeakMap,m,p=new WeakMap,A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,w){return A?new OffscreenCanvas(S,w):Ka("canvas")}function h(S,w,G,j){let Y=1;if((S.width>j||S.height>j)&&(Y=j/Math.max(S.width,S.height)),Y<1||w===!0)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap){let ut=w?zc:Math.floor,Et=ut(Y*S.width),pt=ut(Y*S.height);m===void 0&&(m=g(Et,pt));let At=G?g(Et,pt):m;return At.width=Et,At.height=pt,At.getContext("2d").drawImage(S,0,0,Et,pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+Et+"x"+pt+")."),At}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),S;return S}function u(S){return zh(S.width)&&zh(S.height)}function d(S){return a?!1:S.wrapS!==Qn||S.wrapT!==Qn||S.minFilter!==wn&&S.minFilter!==De}function x(S,w){return S.generateMipmaps&&w&&S.minFilter!==wn&&S.minFilter!==De}function v(S){i.generateMipmap(S)}function y(S,w,G,j,Y=!1){if(a===!1)return w;if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let ut=w;if(w===i.RED&&(G===i.FLOAT&&(ut=i.R32F),G===i.HALF_FLOAT&&(ut=i.R16F),G===i.UNSIGNED_BYTE&&(ut=i.R8)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(ut=i.R8UI),G===i.UNSIGNED_SHORT&&(ut=i.R16UI),G===i.UNSIGNED_INT&&(ut=i.R32UI),G===i.BYTE&&(ut=i.R8I),G===i.SHORT&&(ut=i.R16I),G===i.INT&&(ut=i.R32I)),w===i.RG&&(G===i.FLOAT&&(ut=i.RG32F),G===i.HALF_FLOAT&&(ut=i.RG16F),G===i.UNSIGNED_BYTE&&(ut=i.RG8)),w===i.RGBA){let Et=Y?Wa:Ie.getTransfer(j);G===i.FLOAT&&(ut=i.RGBA32F),G===i.HALF_FLOAT&&(ut=i.RGBA16F),G===i.UNSIGNED_BYTE&&(ut=Et===Ve?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function E(S,w,G){return x(S,G)===!0||S.isFramebufferTexture&&S.minFilter!==wn&&S.minFilter!==De?Math.log2(Math.max(w.width,w.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?w.mipmaps.length:1}function b(S){return S===wn||S===rh||S===Jl?i.NEAREST:i.LINEAR}function T(S){let w=S.target;w.removeEventListener("dispose",T),_(w),w.isVideoTexture&&f.delete(w)}function C(S){let w=S.target;w.removeEventListener("dispose",C),H(w)}function _(S){let w=n.get(S);if(w.__webglInit===void 0)return;let G=S.source,j=p.get(G);if(j){let Y=j[w.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&M(S),Object.keys(j).length===0&&p.delete(G)}n.remove(S)}function M(S){let w=n.get(S);i.deleteTexture(w.__webglTexture);let G=S.source,j=p.get(G);delete j[w.__cacheKey],o.memory.textures--}function H(S){let w=S.texture,G=n.get(S),j=n.get(w);if(j.__webglTexture!==void 0&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(G.__webglFramebuffer[Y]))for(let ut=0;ut<G.__webglFramebuffer[Y].length;ut++)i.deleteFramebuffer(G.__webglFramebuffer[Y][ut]);else i.deleteFramebuffer(G.__webglFramebuffer[Y]);G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer[Y])}else{if(Array.isArray(G.__webglFramebuffer))for(let Y=0;Y<G.__webglFramebuffer.length;Y++)i.deleteFramebuffer(G.__webglFramebuffer[Y]);else i.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&i.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let Y=0;Y<G.__webglColorRenderbuffer.length;Y++)G.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(G.__webglColorRenderbuffer[Y]);G.__webglDepthRenderbuffer&&i.deleteRenderbuffer(G.__webglDepthRenderbuffer)}if(S.isWebGLMultipleRenderTargets)for(let Y=0,ut=w.length;Y<ut;Y++){let Et=n.get(w[Y]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),o.memory.textures--),n.remove(w[Y])}n.remove(w),n.remove(S)}let N=0;function nt(){N=0}function B(){let S=N;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),N+=1,S}function L(S){let w=[];return w.push(S.wrapS),w.push(S.wrapT),w.push(S.wrapR||0),w.push(S.magFilter),w.push(S.minFilter),w.push(S.anisotropy),w.push(S.internalFormat),w.push(S.format),w.push(S.type),w.push(S.generateMipmaps),w.push(S.premultiplyAlpha),w.push(S.flipY),w.push(S.unpackAlignment),w.push(S.colorSpace),w.join()}function U(S,w){let G=n.get(S);if(S.isVideoTexture&&et(S),S.isRenderTargetTexture===!1&&S.version>0&&G.__version!==S.version){let j=S.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{vt(G,S,w);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function X(S,w){let G=n.get(S);if(S.version>0&&G.__version!==S.version){vt(G,S,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function Q(S,w){let G=n.get(S);if(S.version>0&&G.__version!==S.version){vt(G,S,w);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function q(S,w){let G=n.get(S);if(S.version>0&&G.__version!==S.version){Pt(G,S,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}let rt={[gi]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[Lc]:i.MIRRORED_REPEAT},ot={[wn]:i.NEAREST,[rh]:i.NEAREST_MIPMAP_NEAREST,[Jl]:i.NEAREST_MIPMAP_LINEAR,[De]:i.LINEAR,[Np]:i.LINEAR_MIPMAP_NEAREST,[Js]:i.LINEAR_MIPMAP_LINEAR},dt={[Jp]:i.NEVER,[$p]:i.ALWAYS,[Yp]:i.LESS,[Ju]:i.LEQUAL,[qp]:i.EQUAL,[jp]:i.GEQUAL,[Kp]:i.GREATER,[Zp]:i.NOTEQUAL};function Z(S,w,G){if(G?(i.texParameteri(S,i.TEXTURE_WRAP_S,rt[w.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,rt[w.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,rt[w.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,ot[w.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,ot[w.minFilter])):(i.texParameteri(S,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(S,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(w.wrapS!==Qn||w.wrapT!==Qn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(S,i.TEXTURE_MAG_FILTER,b(w.magFilter)),i.texParameteri(S,i.TEXTURE_MIN_FILTER,b(w.minFilter)),w.minFilter!==wn&&w.minFilter!==De&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,dt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let j=t.get("EXT_texture_filter_anisotropic");if(w.magFilter===wn||w.minFilter!==Jl&&w.minFilter!==Js||w.type===ss&&t.has("OES_texture_float_linear")===!1||a===!1&&w.type===Jn&&t.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||n.get(w).__currentAnisotropy)&&(i.texParameterf(S,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy)}}function F(S,w){let G=!1;S.__webglInit===void 0&&(S.__webglInit=!0,w.addEventListener("dispose",T));let j=w.source,Y=p.get(j);Y===void 0&&(Y={},p.set(j,Y));let ut=L(w);if(ut!==S.__cacheKey){Y[ut]===void 0&&(Y[ut]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),Y[ut].usedTimes++;let Et=Y[S.__cacheKey];Et!==void 0&&(Y[S.__cacheKey].usedTimes--,Et.usedTimes===0&&M(w)),S.__cacheKey=ut,S.__webglTexture=Y[ut].texture}return G}function vt(S,w,G){let j=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(j=i.TEXTURE_3D);let Y=F(S,w),ut=w.source;e.bindTexture(j,S.__webglTexture,i.TEXTURE0+G);let Et=n.get(ut);if(ut.version!==Et.__version||Y===!0){e.activeTexture(i.TEXTURE0+G);let pt=Ie.getPrimaries(Ie.workingColorSpace),At=w.colorSpace===ti?null:Ie.getPrimaries(w.colorSpace),yt=w.colorSpace===ti||pt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Ht=d(w)&&u(w.image)===!1,ct=h(w.image,Ht,!1,s.maxTextureSize);ct=W(w,ct);let Kt=u(ct)||a,Ft=r.convert(w.format,w.colorSpace),Vt=r.convert(w.type),Nt=y(w.internalFormat,Ft,Vt,w.colorSpace,w.isVideoTexture);Z(j,w,Kt);let Bt,$t=w.mipmaps,Se=a&&w.isVideoTexture!==!0&&Nt!==Xu,ke=Et.__version===void 0||Y===!0,Xt=E(w,ct,Kt);if(w.isDepthTexture)Nt=i.DEPTH_COMPONENT,a?w.type===ss?Nt=i.DEPTH_COMPONENT32F:w.type===Ni?Nt=i.DEPTH_COMPONENT24:w.type===Vs?Nt=i.DEPTH24_STENCIL8:Nt=i.DEPTH_COMPONENT16:w.type===ss&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===Xs&&Nt===i.DEPTH_COMPONENT&&w.type!==Af&&w.type!==Ni&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=Ni,Vt=r.convert(w.type)),w.format===Gr&&Nt===i.DEPTH_COMPONENT&&(Nt=i.DEPTH_STENCIL,w.type!==Vs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=Vs,Vt=r.convert(w.type))),ke&&(Se?e.texStorage2D(i.TEXTURE_2D,1,Nt,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Nt,ct.width,ct.height,0,Ft,Vt,null));else if(w.isDataTexture)if($t.length>0&&Kt){Se&&ke&&e.texStorage2D(i.TEXTURE_2D,Xt,Nt,$t[0].width,$t[0].height);for(let _t=0,k=$t.length;_t<k;_t++)Bt=$t[_t],Se?e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Bt.width,Bt.height,Ft,Vt,Bt.data):e.texImage2D(i.TEXTURE_2D,_t,Nt,Bt.width,Bt.height,0,Ft,Vt,Bt.data);w.generateMipmaps=!1}else Se?(ke&&e.texStorage2D(i.TEXTURE_2D,Xt,Nt,ct.width,ct.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct.width,ct.height,Ft,Vt,ct.data)):e.texImage2D(i.TEXTURE_2D,0,Nt,ct.width,ct.height,0,Ft,Vt,ct.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Se&&ke&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,Nt,$t[0].width,$t[0].height,ct.depth);for(let _t=0,k=$t.length;_t<k;_t++)Bt=$t[_t],w.format!==Gn?Ft!==null?Se?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,Bt.width,Bt.height,ct.depth,Ft,Bt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,Nt,Bt.width,Bt.height,ct.depth,0,Bt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,Bt.width,Bt.height,ct.depth,Ft,Vt,Bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,Nt,Bt.width,Bt.height,ct.depth,0,Ft,Vt,Bt.data)}else{Se&&ke&&e.texStorage2D(i.TEXTURE_2D,Xt,Nt,$t[0].width,$t[0].height);for(let _t=0,k=$t.length;_t<k;_t++)Bt=$t[_t],w.format!==Gn?Ft!==null?Se?e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,Bt.width,Bt.height,Ft,Bt.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,Nt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Bt.width,Bt.height,Ft,Vt,Bt.data):e.texImage2D(i.TEXTURE_2D,_t,Nt,Bt.width,Bt.height,0,Ft,Vt,Bt.data)}else if(w.isDataArrayTexture)Se?(ke&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,Nt,ct.width,ct.height,ct.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Ft,Vt,ct.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,ct.width,ct.height,ct.depth,0,Ft,Vt,ct.data);else if(w.isData3DTexture)Se?(ke&&e.texStorage3D(i.TEXTURE_3D,Xt,Nt,ct.width,ct.height,ct.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Ft,Vt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,ct.width,ct.height,ct.depth,0,Ft,Vt,ct.data);else if(w.isFramebufferTexture){if(ke)if(Se)e.texStorage2D(i.TEXTURE_2D,Xt,Nt,ct.width,ct.height);else{let _t=ct.width,k=ct.height;for(let xt=0;xt<Xt;xt++)e.texImage2D(i.TEXTURE_2D,xt,Nt,_t,k,0,Ft,Vt,null),_t>>=1,k>>=1}}else if($t.length>0&&Kt){Se&&ke&&e.texStorage2D(i.TEXTURE_2D,Xt,Nt,$t[0].width,$t[0].height);for(let _t=0,k=$t.length;_t<k;_t++)Bt=$t[_t],Se?e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Ft,Vt,Bt):e.texImage2D(i.TEXTURE_2D,_t,Nt,Ft,Vt,Bt);w.generateMipmaps=!1}else Se?(ke&&e.texStorage2D(i.TEXTURE_2D,Xt,Nt,ct.width,ct.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ft,Vt,ct)):e.texImage2D(i.TEXTURE_2D,0,Nt,Ft,Vt,ct);x(w,Kt)&&v(j),Et.__version=ut.version,w.onUpdate&&w.onUpdate(w)}S.__version=w.version}function Pt(S,w,G){if(w.image.length!==6)return;let j=F(S,w),Y=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+G);let ut=n.get(Y);if(Y.version!==ut.__version||j===!0){e.activeTexture(i.TEXTURE0+G);let Et=Ie.getPrimaries(Ie.workingColorSpace),pt=w.colorSpace===ti?null:Ie.getPrimaries(w.colorSpace),At=w.colorSpace===ti||Et===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let yt=w.isCompressedTexture||w.image[0].isCompressedTexture,Ht=w.image[0]&&w.image[0].isDataTexture,ct=[];for(let _t=0;_t<6;_t++)!yt&&!Ht?ct[_t]=h(w.image[_t],!1,!0,s.maxCubemapSize):ct[_t]=Ht?w.image[_t].image:w.image[_t],ct[_t]=W(w,ct[_t]);let Kt=ct[0],Ft=u(Kt)||a,Vt=r.convert(w.format,w.colorSpace),Nt=r.convert(w.type),Bt=y(w.internalFormat,Vt,Nt,w.colorSpace),$t=a&&w.isVideoTexture!==!0,Se=ut.__version===void 0||j===!0,ke=E(w,Kt,Ft);Z(i.TEXTURE_CUBE_MAP,w,Ft);let Xt;if(yt){$t&&Se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ke,Bt,Kt.width,Kt.height);for(let _t=0;_t<6;_t++){Xt=ct[_t].mipmaps;for(let k=0;k<Xt.length;k++){let xt=Xt[k];w.format!==Gn?Vt!==null?$t?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,k,0,0,xt.width,xt.height,Vt,xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,k,Bt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,k,0,0,xt.width,xt.height,Vt,Nt,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,k,Bt,xt.width,xt.height,0,Vt,Nt,xt.data)}}}else{Xt=w.mipmaps,$t&&Se&&(Xt.length>0&&ke++,e.texStorage2D(i.TEXTURE_CUBE_MAP,ke,Bt,ct[0].width,ct[0].height));for(let _t=0;_t<6;_t++)if(Ht){$t?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,ct[_t].width,ct[_t].height,Vt,Nt,ct[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Bt,ct[_t].width,ct[_t].height,0,Vt,Nt,ct[_t].data);for(let k=0;k<Xt.length;k++){let bt=Xt[k].image[_t].image;$t?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,k+1,0,0,bt.width,bt.height,Vt,Nt,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,k+1,Bt,bt.width,bt.height,0,Vt,Nt,bt.data)}}else{$t?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Vt,Nt,ct[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Bt,Vt,Nt,ct[_t]);for(let k=0;k<Xt.length;k++){let xt=Xt[k];$t?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,k+1,0,0,Vt,Nt,xt.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,k+1,Bt,Vt,Nt,xt.image[_t])}}}x(w,Ft)&&v(i.TEXTURE_CUBE_MAP),ut.__version=Y.version,w.onUpdate&&w.onUpdate(w)}S.__version=w.version}function Mt(S,w,G,j,Y,ut){let Et=r.convert(G.format,G.colorSpace),pt=r.convert(G.type),At=y(G.internalFormat,Et,pt,G.colorSpace);if(!n.get(w).__hasExternalTextures){let Ht=Math.max(1,w.width>>ut),ct=Math.max(1,w.height>>ut);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?e.texImage3D(Y,ut,At,Ht,ct,w.depth,0,Et,pt,null):e.texImage2D(Y,ut,At,Ht,ct,0,Et,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),I(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,Y,n.get(G).__webglTexture,0,lt(w)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,Y,n.get(G).__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(S,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,S),w.depthBuffer&&!w.stencilBuffer){let j=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(G||I(w)){let Y=w.depthTexture;Y&&Y.isDepthTexture&&(Y.type===ss?j=i.DEPTH_COMPONENT32F:Y.type===Ni&&(j=i.DEPTH_COMPONENT24));let ut=lt(w);I(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,j,w.width,w.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,j,w.width,w.height)}else i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,S)}else if(w.depthBuffer&&w.stencilBuffer){let j=lt(w);G&&I(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,j,i.DEPTH24_STENCIL8,w.width,w.height):I(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j,i.DEPTH24_STENCIL8,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,S)}else{let j=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let Y=0;Y<j.length;Y++){let ut=j[Y],Et=r.convert(ut.format,ut.colorSpace),pt=r.convert(ut.type),At=y(ut.internalFormat,Et,pt,ut.colorSpace),yt=lt(w);G&&I(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,At,w.width,w.height):I(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,At,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,At,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(S,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),U(w.depthTexture,0);let j=n.get(w.depthTexture).__webglTexture,Y=lt(w);if(w.depthTexture.format===Xs)I(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(w.depthTexture.format===Gr)I(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Rt(S){let w=n.get(S),G=S.isWebGLCubeRenderTarget===!0;if(S.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Lt(w.__webglFramebuffer,S)}else if(G){w.__webglDepthbuffer=[];for(let j=0;j<6;j++)e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[j]),w.__webglDepthbuffer[j]=i.createRenderbuffer(),Ut(w.__webglDepthbuffer[j],S,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=i.createRenderbuffer(),Ut(w.__webglDepthbuffer,S,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(S,w,G){let j=n.get(S);w!==void 0&&Mt(j.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Rt(S)}function R(S){let w=S.texture,G=n.get(S),j=n.get(w);S.addEventListener("dispose",C),S.isWebGLMultipleRenderTargets!==!0&&(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=w.version,o.memory.textures++);let Y=S.isWebGLCubeRenderTarget===!0,ut=S.isWebGLMultipleRenderTargets===!0,Et=u(S)||a;if(Y){G.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(a&&w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[pt]=[];for(let At=0;At<w.mipmaps.length;At++)G.__webglFramebuffer[pt][At]=i.createFramebuffer()}else G.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(a&&w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let pt=0;pt<w.mipmaps.length;pt++)G.__webglFramebuffer[pt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ut)if(s.drawBuffers){let pt=S.texture;for(let At=0,yt=pt.length;At<yt;At++){let Ht=n.get(pt[At]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&S.samples>0&&I(S)===!1){let pt=ut?w:[w];G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let At=0;At<pt.length;At++){let yt=pt[At];G.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[At]);let Ht=r.convert(yt.format,yt.colorSpace),ct=r.convert(yt.type),Kt=y(yt.internalFormat,Ht,ct,yt.colorSpace,S.isXRRenderTarget===!0),Ft=lt(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,Kt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,G.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ut(G.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Z(i.TEXTURE_CUBE_MAP,w,Et);for(let pt=0;pt<6;pt++)if(a&&w.mipmaps&&w.mipmaps.length>0)for(let At=0;At<w.mipmaps.length;At++)Mt(G.__webglFramebuffer[pt][At],S,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,At);else Mt(G.__webglFramebuffer[pt],S,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);x(w,Et)&&v(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ut){let pt=S.texture;for(let At=0,yt=pt.length;At<yt;At++){let Ht=pt[At],ct=n.get(Ht);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture),Z(i.TEXTURE_2D,Ht,Et),Mt(G.__webglFramebuffer,S,Ht,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,0),x(Ht,Et)&&v(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(a?pt=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(pt,j.__webglTexture),Z(pt,w,Et),a&&w.mipmaps&&w.mipmaps.length>0)for(let At=0;At<w.mipmaps.length;At++)Mt(G.__webglFramebuffer[At],S,w,i.COLOR_ATTACHMENT0,pt,At);else Mt(G.__webglFramebuffer,S,w,i.COLOR_ATTACHMENT0,pt,0);x(w,Et)&&v(pt),e.unbindTexture()}S.depthBuffer&&Rt(S)}function K(S){let w=u(S)||a,G=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let j=0,Y=G.length;j<Y;j++){let ut=G[j];if(x(ut,w)){let Et=S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,pt=n.get(ut).__webglTexture;e.bindTexture(Et,pt),v(Et),e.unbindTexture()}}}function V(S){if(a&&S.samples>0&&I(S)===!1){let w=S.isWebGLMultipleRenderTargets?S.texture:[S.texture],G=S.width,j=S.height,Y=i.COLOR_BUFFER_BIT,ut=[],Et=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(S),At=S.isWebGLMultipleRenderTargets===!0;if(At)for(let yt=0;yt<w.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let yt=0;yt<w.length;yt++){ut.push(i.COLOR_ATTACHMENT0+yt),S.depthBuffer&&ut.push(Et);let Ht=pt.__ignoreDepthValues!==void 0?pt.__ignoreDepthValues:!1;if(Ht===!1&&(S.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),At&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[yt]),Ht===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Et]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Et])),At){let ct=n.get(w[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ct,0)}i.blitFramebuffer(0,0,G,j,0,0,G,j,Y,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ut)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let yt=0;yt<w.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[yt]);let Ht=n.get(w[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,Ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}}function lt(S){return Math.min(s.maxSamples,S.samples)}function I(S){let w=n.get(S);return a&&S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function et(S){let w=o.render.frame;f.get(S)!==w&&(f.set(S,w),S.update())}function W(S,w){let G=S.colorSpace,j=S.format,Y=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||S.format===Ic||G!==os&&G!==ti&&(Ie.getTransfer(G)===Ve?a===!1?t.has("EXT_sRGB")===!0&&j===Gn?(S.format=Ic,S.minFilter=De,S.generateMipmaps=!1):w=Za.sRGBToLinear(w):(j!==Gn||Y!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}this.allocateTextureUnit=B,this.resetTextureUnits=nt,this.setTexture2D=U,this.setTexture2DArray=X,this.setTexture3D=Q,this.setTextureCube=q,this.rebindTextures=Gt,this.setupRenderTarget=R,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=V,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=I}function QA(i,t,e){let n=e.isWebGL2;function s(r,o=ti){let a,l=Ie.getTransfer(o);if(r===ni)return i.UNSIGNED_BYTE;if(r===Fu)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Ou)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Up)return i.BYTE;if(r===Fp)return i.SHORT;if(r===Af)return i.UNSIGNED_SHORT;if(r===Uu)return i.INT;if(r===Ni)return i.UNSIGNED_INT;if(r===ss)return i.FLOAT;if(r===Jn)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Op)return i.ALPHA;if(r===Gn)return i.RGBA;if(r===kp)return i.LUMINANCE;if(r===Gp)return i.LUMINANCE_ALPHA;if(r===Xs)return i.DEPTH_COMPONENT;if(r===Gr)return i.DEPTH_STENCIL;if(r===Ic)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===to)return i.RED;if(r===ku)return i.RED_INTEGER;if(r===Vp)return i.RG;if(r===Gu)return i.RG_INTEGER;if(r===Vu)return i.RGBA_INTEGER;if(r===Yl||r===ql||r===Kl||r===Zl)if(l===Ve)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Yl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ql)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Kl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Zl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Yl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ql)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Kl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Zl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===oh||r===ah||r===lh||r===ch)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===oh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ah)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===lh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ch)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Xu)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===fh||r===hh)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===fh)return l===Ve?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===hh)return l===Ve?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===uh||r===dh||r===ph||r===mh||r===gh||r===Ah||r===vh||r===xh||r===yh||r===wh||r===_h||r===Mh||r===Eh||r===bh)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===uh)return l===Ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===dh)return l===Ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ph)return l===Ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===mh)return l===Ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===gh)return l===Ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ah)return l===Ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===vh)return l===Ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===xh)return l===Ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===yh)return l===Ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===wh)return l===Ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===_h)return l===Ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Mh)return l===Ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Eh)return l===Ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===bh)return l===Ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===jl||r===Sh||r===Th)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===jl)return l===Ve?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Sh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Th)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Xp||r===Ph||r===Ch||r===Rh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===jl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Ph)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ch)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Rh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Vs?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Wc=class extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ei=class extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},JA={type:"move"},bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let h of t.hand.values()){let u=e.getJointPose(h,n),d=this._getHandJoint(c,h);u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=u.radius),d.visible=u!==null}let f=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],p=f.position.distanceTo(m.position),A=.02,g=.005;c.inputState.pinching&&p>A+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=A-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(JA)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ei;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Qc=class extends Es{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,m=null,p=null,A=null,g=null,h=e.getContextAttributes(),u=null,d=null,x=[],v=[],y=new mt,E=null,b=new Cn;b.layers.enable(1),b.viewport=new Ne;let T=new Cn;T.layers.enable(2),T.viewport=new Ne;let C=[b,T],_=new Wc;_.layers.enable(1),_.layers.enable(2);let M=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let F=x[Z];return F===void 0&&(F=new bo,x[Z]=F),F.getTargetRaySpace()},this.getControllerGrip=function(Z){let F=x[Z];return F===void 0&&(F=new bo,x[Z]=F),F.getGripSpace()},this.getHand=function(Z){let F=x[Z];return F===void 0&&(F=new bo,x[Z]=F),F.getHandSpace()};function N(Z){let F=v.indexOf(Z.inputSource);if(F===-1)return;let vt=x[F];vt!==void 0&&(vt.update(Z.inputSource,Z.frame,c||o),vt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function nt(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",nt),s.removeEventListener("inputsourceschange",B);for(let Z=0;Z<x.length;Z++){let F=v[Z];F!==null&&(v[Z]=null,x[Z].disconnect(F))}M=null,H=null,t.setRenderTarget(u),A=null,p=null,m=null,s=null,d=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(y.width,y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return p!==null?p:A},this.getBinding=function(){return m},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",nt),s.addEventListener("inputsourceschange",B),h.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(y),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let F={antialias:s.renderState.layers===void 0?h.antialias:!0,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:r};A=new XRWebGLLayer(s,e,F),s.updateRenderState({baseLayer:A}),t.setPixelRatio(1),t.setSize(A.framebufferWidth,A.framebufferHeight,!1),d=new Vn(A.framebufferWidth,A.framebufferHeight,{format:Gn,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:h.stencil})}else{let F=null,vt=null,Pt=null;h.depth&&(Pt=h.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,F=h.stencil?Gr:Xs,vt=h.stencil?Vs:Ni);let Mt={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:r};m=new XRWebGLBinding(s,e),p=m.createProjectionLayer(Mt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),d=new Vn(p.textureWidth,p.textureHeight,{format:Gn,type:ni,depthTexture:new Qr(p.textureWidth,p.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:h.stencil,colorSpace:t.outputColorSpace,samples:h.antialias?4:0});let Ut=t.properties.get(d);Ut.__ignoreDepthValues=p.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),dt.setContext(s),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function B(Z){for(let F=0;F<Z.removed.length;F++){let vt=Z.removed[F],Pt=v.indexOf(vt);Pt>=0&&(v[Pt]=null,x[Pt].disconnect(vt))}for(let F=0;F<Z.added.length;F++){let vt=Z.added[F],Pt=v.indexOf(vt);if(Pt===-1){for(let Ut=0;Ut<x.length;Ut++)if(Ut>=v.length){v.push(vt),Pt=Ut;break}else if(v[Ut]===null){v[Ut]=vt,Pt=Ut;break}if(Pt===-1)break}let Mt=x[Pt];Mt&&Mt.connect(vt)}}let L=new O,U=new O;function X(Z,F,vt){L.setFromMatrixPosition(F.matrixWorld),U.setFromMatrixPosition(vt.matrixWorld);let Pt=L.distanceTo(U),Mt=F.projectionMatrix.elements,Ut=vt.projectionMatrix.elements,Lt=Mt[14]/(Mt[10]-1),Rt=Mt[14]/(Mt[10]+1),Gt=(Mt[9]+1)/Mt[5],R=(Mt[9]-1)/Mt[5],K=(Mt[8]-1)/Mt[0],V=(Ut[8]+1)/Ut[0],lt=Lt*K,I=Lt*V,et=Pt/(-K+V),W=et*-K;F.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(W),Z.translateZ(et),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert();let S=Lt+et,w=Rt+et,G=lt-W,j=I+(Pt-W),Y=Gt*Rt/w*S,ut=R*Rt/w*S;Z.projectionMatrix.makePerspective(G,j,Y,ut,S,w),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}function Q(Z,F){F===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(F.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;_.near=T.near=b.near=Z.near,_.far=T.far=b.far=Z.far,(M!==_.near||H!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),M=_.near,H=_.far);let F=Z.parent,vt=_.cameras;Q(_,F);for(let Pt=0;Pt<vt.length;Pt++)Q(vt[Pt],F);vt.length===2?X(_,b,T):_.projectionMatrix.copy(b.projectionMatrix),q(Z,_,F)};function q(Z,F,vt){vt===null?Z.matrix.copy(F.matrixWorld):(Z.matrix.copy(vt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(F.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(F.projectionMatrix),Z.projectionMatrixInverse.copy(F.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Hc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(p===null&&A===null))return l},this.setFoveation=function(Z){l=Z,p!==null&&(p.fixedFoveation=Z),A!==null&&A.fixedFoveation!==void 0&&(A.fixedFoveation=Z)};let rt=null;function ot(Z,F){if(f=F.getViewerPose(c||o),g=F,f!==null){let vt=f.views;A!==null&&(t.setRenderTargetFramebuffer(d,A.framebuffer),t.setRenderTarget(d));let Pt=!1;vt.length!==_.cameras.length&&(_.cameras.length=0,Pt=!0);for(let Mt=0;Mt<vt.length;Mt++){let Ut=vt[Mt],Lt=null;if(A!==null)Lt=A.getViewport(Ut);else{let Gt=m.getViewSubImage(p,Ut);Lt=Gt.viewport,Mt===0&&(t.setRenderTargetTextures(d,Gt.colorTexture,p.ignoreDepthValues?void 0:Gt.depthStencilTexture),t.setRenderTarget(d))}let Rt=C[Mt];Rt===void 0&&(Rt=new Cn,Rt.layers.enable(Mt),Rt.viewport=new Ne,C[Mt]=Rt),Rt.matrix.fromArray(Ut.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(Ut.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),Mt===0&&(_.matrix.copy(Rt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Pt===!0&&_.cameras.push(Rt)}}for(let vt=0;vt<x.length;vt++){let Pt=v[vt],Mt=x[vt];Pt!==null&&Mt!==void 0&&Mt.update(Pt,F,c||o)}rt&&rt(Z,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),g=null}let dt=new ju;dt.setAnimationLoop(ot),this.setAnimationLoop=function(Z){rt=Z},this.dispose=function(){}}};function YA(i,t){function e(u,d){u.matrixAutoUpdate===!0&&u.updateMatrix(),d.value.copy(u.matrix)}function n(u,d){d.color.getRGB(u.fogColor.value,Zu(i)),d.isFog?(u.fogNear.value=d.near,u.fogFar.value=d.far):d.isFogExp2&&(u.fogDensity.value=d.density)}function s(u,d,x,v,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(u,d):d.isMeshToonMaterial?(r(u,d),m(u,d)):d.isMeshPhongMaterial?(r(u,d),f(u,d)):d.isMeshStandardMaterial?(r(u,d),p(u,d),d.isMeshPhysicalMaterial&&A(u,d,y)):d.isMeshMatcapMaterial?(r(u,d),g(u,d)):d.isMeshDepthMaterial?r(u,d):d.isMeshDistanceMaterial?(r(u,d),h(u,d)):d.isMeshNormalMaterial?r(u,d):d.isLineBasicMaterial?(o(u,d),d.isLineDashedMaterial&&a(u,d)):d.isPointsMaterial?l(u,d,x,v):d.isSpriteMaterial?c(u,d):d.isShadowMaterial?(u.color.value.copy(d.color),u.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(u,d){u.opacity.value=d.opacity,d.color&&u.diffuse.value.copy(d.color),d.emissive&&u.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(u.map.value=d.map,e(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,e(d.alphaMap,u.alphaMapTransform)),d.bumpMap&&(u.bumpMap.value=d.bumpMap,e(d.bumpMap,u.bumpMapTransform),u.bumpScale.value=d.bumpScale,d.side===Rn&&(u.bumpScale.value*=-1)),d.normalMap&&(u.normalMap.value=d.normalMap,e(d.normalMap,u.normalMapTransform),u.normalScale.value.copy(d.normalScale),d.side===Rn&&u.normalScale.value.negate()),d.displacementMap&&(u.displacementMap.value=d.displacementMap,e(d.displacementMap,u.displacementMapTransform),u.displacementScale.value=d.displacementScale,u.displacementBias.value=d.displacementBias),d.emissiveMap&&(u.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,u.emissiveMapTransform)),d.specularMap&&(u.specularMap.value=d.specularMap,e(d.specularMap,u.specularMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest);let x=t.get(d).envMap;if(x&&(u.envMap.value=x,u.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.reflectivity.value=d.reflectivity,u.ior.value=d.ior,u.refractionRatio.value=d.refractionRatio),d.lightMap){u.lightMap.value=d.lightMap;let v=i._useLegacyLights===!0?Math.PI:1;u.lightMapIntensity.value=d.lightMapIntensity*v,e(d.lightMap,u.lightMapTransform)}d.aoMap&&(u.aoMap.value=d.aoMap,u.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,u.aoMapTransform))}function o(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,d.map&&(u.map.value=d.map,e(d.map,u.mapTransform))}function a(u,d){u.dashSize.value=d.dashSize,u.totalSize.value=d.dashSize+d.gapSize,u.scale.value=d.scale}function l(u,d,x,v){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.size.value=d.size*x,u.scale.value=v*.5,d.map&&(u.map.value=d.map,e(d.map,u.uvTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,e(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function c(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.rotation.value=d.rotation,d.map&&(u.map.value=d.map,e(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,e(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function f(u,d){u.specular.value.copy(d.specular),u.shininess.value=Math.max(d.shininess,1e-4)}function m(u,d){d.gradientMap&&(u.gradientMap.value=d.gradientMap)}function p(u,d){u.metalness.value=d.metalness,d.metalnessMap&&(u.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,u.metalnessMapTransform)),u.roughness.value=d.roughness,d.roughnessMap&&(u.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,u.roughnessMapTransform)),t.get(d).envMap&&(u.envMapIntensity.value=d.envMapIntensity)}function A(u,d,x){u.ior.value=d.ior,d.sheen>0&&(u.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),u.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(u.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,u.sheenColorMapTransform)),d.sheenRoughnessMap&&(u.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,u.sheenRoughnessMapTransform))),d.clearcoat>0&&(u.clearcoat.value=d.clearcoat,u.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(u.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,u.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(u.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Rn&&u.clearcoatNormalScale.value.negate())),d.iridescence>0&&(u.iridescence.value=d.iridescence,u.iridescenceIOR.value=d.iridescenceIOR,u.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(u.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,u.iridescenceMapTransform)),d.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),d.transmission>0&&(u.transmission.value=d.transmission,u.transmissionSamplerMap.value=x.texture,u.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(u.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,u.transmissionMapTransform)),u.thickness.value=d.thickness,d.thicknessMap&&(u.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=d.attenuationDistance,u.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(u.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(u.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=d.specularIntensity,u.specularColor.value.copy(d.specularColor),d.specularColorMap&&(u.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,u.specularColorMapTransform)),d.specularIntensityMap&&(u.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,u.specularIntensityMapTransform))}function g(u,d){d.matcap&&(u.matcap.value=d.matcap)}function h(u,d){let x=t.get(d).light;u.referencePosition.value.setFromMatrixPosition(x.matrixWorld),u.nearDistance.value=x.shadow.camera.near,u.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qA(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(x,v){let y=v.program;n.uniformBlockBinding(x,y)}function c(x,v){let y=s[x.id];y===void 0&&(g(x),y=f(x),s[x.id]=y,x.addEventListener("dispose",u));let E=v.program;n.updateUBOMapping(x,E);let b=t.render.frame;r[x.id]!==b&&(p(x),r[x.id]=b)}function f(x){let v=m();x.__bindingPointIndex=v;let y=i.createBuffer(),E=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,E,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function m(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(x){let v=s[x.id],y=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let b=0,T=y.length;b<T;b++){let C=Array.isArray(y[b])?y[b]:[y[b]];for(let _=0,M=C.length;_<M;_++){let H=C[_];if(A(H,b,_,E)===!0){let N=H.__offset,nt=Array.isArray(H.value)?H.value:[H.value],B=0;for(let L=0;L<nt.length;L++){let U=nt[L],X=h(U);typeof U=="number"||typeof U=="boolean"?(H.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,N+B,H.__data)):U.isMatrix3?(H.__data[0]=U.elements[0],H.__data[1]=U.elements[1],H.__data[2]=U.elements[2],H.__data[3]=0,H.__data[4]=U.elements[3],H.__data[5]=U.elements[4],H.__data[6]=U.elements[5],H.__data[7]=0,H.__data[8]=U.elements[6],H.__data[9]=U.elements[7],H.__data[10]=U.elements[8],H.__data[11]=0):(U.toArray(H.__data,B),B+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,H.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function A(x,v,y,E){let b=x.value,T=v+"_"+y;if(E[T]===void 0)return typeof b=="number"||typeof b=="boolean"?E[T]=b:E[T]=b.clone(),!0;{let C=E[T];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return E[T]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(x){let v=x.uniforms,y=0,E=16;for(let T=0,C=v.length;T<C;T++){let _=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,H=_.length;M<H;M++){let N=_[M],nt=Array.isArray(N.value)?N.value:[N.value];for(let B=0,L=nt.length;B<L;B++){let U=nt[B],X=h(U),Q=y%E;Q!==0&&E-Q<X.boundary&&(y+=E-Q),N.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=X.storage}}}let b=y%E;return b>0&&(y+=E-b),x.__size=y,x.__cache={},this}function h(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function u(x){let v=x.target;v.removeEventListener("dispose",u);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Lo=class{constructor(t={}){let{canvas:e=e0(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1}=t;this.isWebGLRenderer=!0;let p;n!==null?p=n.getContextAttributes().alpha:p=o;let A=new Uint32Array(4),g=new Int32Array(4),h=null,u=null,d=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qe,this._useLegacyLights=!1,this.toneMapping=Ms,this.toneMappingExposure=1;let v=this,y=!1,E=0,b=0,T=null,C=-1,_=null,M=new Ne,H=new Ne,N=null,nt=new te(0),B=0,L=e.width,U=e.height,X=1,Q=null,q=null,rt=new Ne(0,0,L,U),ot=new Ne(0,0,L,U),dt=!1,Z=new qs,F=!1,vt=!1,Pt=null,Mt=new le,Ut=new mt,Lt=new O,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Gt(){return T===null?X:1}let R=n;function K(D,J){for(let it=0;it<D.length;it++){let st=D[it],$=e.getContext(st,J);if($!==null)return $}return null}try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",k,!1),e.addEventListener("webglcontextcreationerror",xt,!1),R===null){let J=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&J.shift(),R=K(J,D),R===null)throw K(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&R instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),R.getShaderPrecisionFormat===void 0&&(R.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let V,lt,I,et,W,S,w,G,j,Y,ut,Et,pt,At,yt,Ht,ct,Kt,Ft,Vt,Nt,Bt,$t,Se;function ke(){V=new p1(R),lt=new l1(R,V,t),V.init(lt),Bt=new QA(R,V,lt),I=new XA(R,V,lt),et=new A1(R),W=new BA,S=new WA(R,V,I,W,lt,Bt,et),w=new f1(v),G=new d1(v),j=new b0(R,lt),$t=new o1(R,V,j,lt),Y=new m1(R,j,et,$t),ut=new w1(R,Y,j,et),Ft=new y1(R,lt,S),Ht=new c1(W),Et=new DA(v,w,G,V,lt,$t,Ht),pt=new YA(v,W),At=new IA,yt=new OA(V,lt),Kt=new r1(v,w,G,I,ut,p,l),ct=new VA(v,ut,lt),Se=new qA(R,et,lt,I),Vt=new a1(R,V,et,lt),Nt=new g1(R,V,et,lt),et.programs=Et.programs,v.capabilities=lt,v.extensions=V,v.properties=W,v.renderLists=At,v.shadowMap=ct,v.state=I,v.info=et}ke();let Xt=new Qc(v,R);this.xr=Xt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let D=V.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=V.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(D){D!==void 0&&(X=D,this.setSize(L,U,!1))},this.getSize=function(D){return D.set(L,U)},this.setSize=function(D,J,it=!0){if(Xt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=D,U=J,e.width=Math.floor(D*X),e.height=Math.floor(J*X),it===!0&&(e.style.width=D+"px",e.style.height=J+"px"),this.setViewport(0,0,D,J)},this.getDrawingBufferSize=function(D){return D.set(L*X,U*X).floor()},this.setDrawingBufferSize=function(D,J,it){L=D,U=J,X=it,e.width=Math.floor(D*it),e.height=Math.floor(J*it),this.setViewport(0,0,D,J)},this.getCurrentViewport=function(D){return D.copy(M)},this.getViewport=function(D){return D.copy(rt)},this.setViewport=function(D,J,it,st){D.isVector4?rt.set(D.x,D.y,D.z,D.w):rt.set(D,J,it,st),I.viewport(M.copy(rt).multiplyScalar(X).floor())},this.getScissor=function(D){return D.copy(ot)},this.setScissor=function(D,J,it,st){D.isVector4?ot.set(D.x,D.y,D.z,D.w):ot.set(D,J,it,st),I.scissor(H.copy(ot).multiplyScalar(X).floor())},this.getScissorTest=function(){return dt},this.setScissorTest=function(D){I.setScissorTest(dt=D)},this.setOpaqueSort=function(D){Q=D},this.setTransparentSort=function(D){q=D},this.getClearColor=function(D){return D.copy(Kt.getClearColor())},this.setClearColor=function(){Kt.setClearColor.apply(Kt,arguments)},this.getClearAlpha=function(){return Kt.getClearAlpha()},this.setClearAlpha=function(){Kt.setClearAlpha.apply(Kt,arguments)},this.clear=function(D=!0,J=!0,it=!0){let st=0;if(D){let $=!1;if(T!==null){let Tt=T.texture.format;$=Tt===Vu||Tt===Gu||Tt===ku}if($){let Tt=T.texture.type,Ct=Tt===ni||Tt===Ni||Tt===Af||Tt===Vs||Tt===Fu||Tt===Ou,Wt=Kt.getClearColor(),Zt=Kt.getClearAlpha(),oe=Wt.r,se=Wt.g,ae=Wt.b;Ct?(A[0]=oe,A[1]=se,A[2]=ae,A[3]=Zt,R.clearBufferuiv(R.COLOR,0,A)):(g[0]=oe,g[1]=se,g[2]=ae,g[3]=Zt,R.clearBufferiv(R.COLOR,0,g))}else st|=R.COLOR_BUFFER_BIT}J&&(st|=R.DEPTH_BUFFER_BIT),it&&(st|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",k,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),At.dispose(),yt.dispose(),W.dispose(),w.dispose(),G.dispose(),ut.dispose(),$t.dispose(),Se.dispose(),Et.dispose(),Xt.dispose(),Xt.removeEventListener("sessionstart",dn),Xt.removeEventListener("sessionend",_e),Pt&&(Pt.dispose(),Pt=null),nn.stop()};function _t(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function k(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let D=et.autoReset,J=ct.enabled,it=ct.autoUpdate,st=ct.needsUpdate,$=ct.type;ke(),et.autoReset=D,ct.enabled=J,ct.autoUpdate=it,ct.needsUpdate=st,ct.type=$}function xt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function bt(D){let J=D.target;J.removeEventListener("dispose",bt),Ot(J)}function Ot(D){kt(D),W.remove(D)}function kt(D){let J=W.get(D).programs;J!==void 0&&(J.forEach(function(it){Et.releaseProgram(it)}),D.isShaderMaterial&&Et.releaseShaderCache(D))}this.renderBufferDirect=function(D,J,it,st,$,Tt){J===null&&(J=Rt);let Ct=$.isMesh&&$.matrixWorld.determinant()<0,Wt=dr(D,J,it,st,$);I.setMaterial(st,Ct);let Zt=it.index,oe=1;if(st.wireframe===!0){if(Zt=Y.getWireframeAttribute(it),Zt===void 0)return;oe=2}let se=it.drawRange,ae=it.attributes.position,Re=se.start*oe,sn=(se.start+se.count)*oe;Tt!==null&&(Re=Math.max(Re,Tt.start*oe),sn=Math.min(sn,(Tt.start+Tt.count)*oe)),Zt!==null?(Re=Math.max(Re,0),sn=Math.min(sn,Zt.count)):ae!=null&&(Re=Math.max(Re,0),sn=Math.min(sn,ae.count));let Je=sn-Re;if(Je<0||Je===1/0)return;$t.setup($,st,Wt,it,Zt);let fi,Oe=Vt;if(Zt!==null&&(fi=j.get(Zt),Oe=Nt,Oe.setIndex(fi)),$.isMesh)st.wireframe===!0?(I.setLineWidth(st.wireframeLinewidth*Gt()),Oe.setMode(R.LINES)):Oe.setMode(R.TRIANGLES);else if($.isLine){let P=st.linewidth;P===void 0&&(P=1),I.setLineWidth(P*Gt()),$.isLineSegments?Oe.setMode(R.LINES):$.isLineLoop?Oe.setMode(R.LINE_LOOP):Oe.setMode(R.LINE_STRIP)}else $.isPoints?Oe.setMode(R.POINTS):$.isSprite&&Oe.setMode(R.TRIANGLES);if($.isBatchedMesh)Oe.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else if($.isInstancedMesh)Oe.renderInstances(Re,Je,$.count);else if(it.isInstancedBufferGeometry){let P=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,tt=Math.min(it.instanceCount,P);Oe.renderInstances(Re,Je,tt)}else Oe.render(Re,Je)};function de(D,J,it){D.transparent===!0&&D.side===ge&&D.forceSinglePass===!1?(D.side=Rn,D.needsUpdate=!0,Hs(D,J,it),D.side=mi,D.needsUpdate=!0,Hs(D,J,it),D.side=ge):Hs(D,J,it)}this.compile=function(D,J,it=null){it===null&&(it=D),u=yt.get(it),u.init(),x.push(u),it.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(u.pushLight($),$.castShadow&&u.pushShadow($))}),D!==it&&D.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(u.pushLight($),$.castShadow&&u.pushShadow($))}),u.setupLights(v._useLegacyLights);let st=new Set;return D.traverse(function($){let Tt=$.material;if(Tt)if(Array.isArray(Tt))for(let Ct=0;Ct<Tt.length;Ct++){let Wt=Tt[Ct];de(Wt,it,$),st.add(Wt)}else de(Tt,it,$),st.add(Tt)}),x.pop(),u=null,st},this.compileAsync=function(D,J,it=null){let st=this.compile(D,J,it);return new Promise($=>{function Tt(){if(st.forEach(function(Ct){W.get(Ct).currentProgram.isReady()&&st.delete(Ct)}),st.size===0){$(D);return}setTimeout(Tt,10)}V.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let we=null;function Fe(D){we&&we(D)}function dn(){nn.stop()}function _e(){nn.start()}let nn=new ju;nn.setAnimationLoop(Fe),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(D){we=D,Xt.setAnimationLoop(D),D===null?nn.stop():nn.start()},Xt.addEventListener("sessionstart",dn),Xt.addEventListener("sessionend",_e),this.render=function(D,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Xt.enabled===!0&&Xt.isPresenting===!0&&(Xt.cameraAutoUpdate===!0&&Xt.updateCamera(J),J=Xt.getCamera()),D.isScene===!0&&D.onBeforeRender(v,D,J,T),u=yt.get(D,x.length),u.init(),x.push(u),Mt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Z.setFromProjectionMatrix(Mt),vt=this.localClippingEnabled,F=Ht.init(this.clippingPlanes,vt),h=At.get(D,d.length),h.init(),d.push(h),yn(D,J,0,v.sortObjects),h.finish(),v.sortObjects===!0&&h.sort(Q,q),this.info.render.frame++,F===!0&&Ht.beginShadows();let it=u.state.shadowsArray;if(ct.render(it,D,J),F===!0&&Ht.endShadows(),this.info.autoReset===!0&&this.info.reset(),Kt.render(h,D),u.setupLights(v._useLegacyLights),J.isArrayCamera){let st=J.cameras;for(let $=0,Tt=st.length;$<Tt;$++){let Ct=st[$];qi(h,D,Ct,Ct.viewport)}}else qi(h,D,J);T!==null&&(S.updateMultisampleRenderTarget(T),S.updateRenderTargetMipmap(T)),D.isScene===!0&&D.onAfterRender(v,D,J),$t.resetDefaultState(),C=-1,_=null,x.pop(),x.length>0?u=x[x.length-1]:u=null,d.pop(),d.length>0?h=d[d.length-1]:h=null};function yn(D,J,it,st){if(D.visible===!1)return;if(D.layers.test(J.layers)){if(D.isGroup)it=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(J);else if(D.isLight)u.pushLight(D),D.castShadow&&u.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Z.intersectsSprite(D)){st&&Lt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Mt);let Ct=ut.update(D),Wt=D.material;Wt.visible&&h.push(D,Ct,Wt,it,Lt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Z.intersectsObject(D))){let Ct=ut.update(D),Wt=D.material;if(st&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Lt.copy(D.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Lt.copy(Ct.boundingSphere.center)),Lt.applyMatrix4(D.matrixWorld).applyMatrix4(Mt)),Array.isArray(Wt)){let Zt=Ct.groups;for(let oe=0,se=Zt.length;oe<se;oe++){let ae=Zt[oe],Re=Wt[ae.materialIndex];Re&&Re.visible&&h.push(D,Ct,Re,it,Lt.z,ae)}}else Wt.visible&&h.push(D,Ct,Wt,it,Lt.z,null)}}let Tt=D.children;for(let Ct=0,Wt=Tt.length;Ct<Wt;Ct++)yn(Tt[Ct],J,it,st)}function qi(D,J,it,st){let $=D.opaque,Tt=D.transmissive,Ct=D.transparent;u.setupLightsView(it),F===!0&&Ht.setGlobalState(v.clippingPlanes,it),Tt.length>0&&oa($,Tt,J,it),st&&I.viewport(M.copy(st)),$.length>0&&Is($,J,it),Tt.length>0&&Is(Tt,J,it),Ct.length>0&&Is(Ct,J,it),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function oa(D,J,it,st){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;let Tt=lt.isWebGL2;Pt===null&&(Pt=new Vn(1,1,{generateMipmaps:!0,type:V.has("EXT_color_buffer_half_float")?Jn:ni,minFilter:Js,samples:Tt?4:0})),v.getDrawingBufferSize(Ut),Tt?Pt.setSize(Ut.x,Ut.y):Pt.setSize(zc(Ut.x),zc(Ut.y));let Ct=v.getRenderTarget();v.setRenderTarget(Pt),v.getClearColor(nt),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear();let Wt=v.toneMapping;v.toneMapping=Ms,Is(D,it,st),S.updateMultisampleRenderTarget(Pt),S.updateRenderTargetMipmap(Pt);let Zt=!1;for(let oe=0,se=J.length;oe<se;oe++){let ae=J[oe],Re=ae.object,sn=ae.geometry,Je=ae.material,fi=ae.group;if(Je.side===ge&&Re.layers.test(st.layers)){let Oe=Je.side;Je.side=Rn,Je.needsUpdate=!0,gs(Re,it,st,sn,Je,fi),Je.side=Oe,Je.needsUpdate=!0,Zt=!0}}Zt===!0&&(S.updateMultisampleRenderTarget(Pt),S.updateRenderTargetMipmap(Pt)),v.setRenderTarget(Ct),v.setClearColor(nt,B),v.toneMapping=Wt}function Is(D,J,it){let st=J.isScene===!0?J.overrideMaterial:null;for(let $=0,Tt=D.length;$<Tt;$++){let Ct=D[$],Wt=Ct.object,Zt=Ct.geometry,oe=st===null?Ct.material:st,se=Ct.group;Wt.layers.test(it.layers)&&gs(Wt,J,it,Zt,oe,se)}}function gs(D,J,it,st,$,Tt){D.onBeforeRender(v,J,it,st,$,Tt),D.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),$.onBeforeRender(v,J,it,st,D,Tt),$.transparent===!0&&$.side===ge&&$.forceSinglePass===!1?($.side=Rn,$.needsUpdate=!0,v.renderBufferDirect(it,J,st,$,D,Tt),$.side=mi,$.needsUpdate=!0,v.renderBufferDirect(it,J,st,$,D,Tt),$.side=ge):v.renderBufferDirect(it,J,st,$,D,Tt),D.onAfterRender(v,J,it,st,$,Tt)}function Hs(D,J,it){J.isScene!==!0&&(J=Rt);let st=W.get(D),$=u.state.lights,Tt=u.state.shadowsArray,Ct=$.state.version,Wt=Et.getParameters(D,$.state,Tt,J,it),Zt=Et.getProgramCacheKey(Wt),oe=st.programs;st.environment=D.isMeshStandardMaterial?J.environment:null,st.fog=J.fog,st.envMap=(D.isMeshStandardMaterial?G:w).get(D.envMap||st.environment),oe===void 0&&(D.addEventListener("dispose",bt),oe=new Map,st.programs=oe);let se=oe.get(Zt);if(se!==void 0){if(st.currentProgram===se&&st.lightsStateVersion===Ct)return Ce(D,Wt),se}else Wt.uniforms=Et.getUniforms(D),D.onBuild(it,Wt,v),D.onBeforeCompile(Wt,v),se=Et.acquireProgram(Wt,Zt),oe.set(Zt,se),st.uniforms=Wt.uniforms;let ae=st.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(ae.clippingPlanes=Ht.uniform),Ce(D,Wt),st.needsLights=Wl(D),st.lightsStateVersion=Ct,st.needsLights&&(ae.ambientLightColor.value=$.state.ambient,ae.lightProbe.value=$.state.probe,ae.directionalLights.value=$.state.directional,ae.directionalLightShadows.value=$.state.directionalShadow,ae.spotLights.value=$.state.spot,ae.spotLightShadows.value=$.state.spotShadow,ae.rectAreaLights.value=$.state.rectArea,ae.ltc_1.value=$.state.rectAreaLTC1,ae.ltc_2.value=$.state.rectAreaLTC2,ae.pointLights.value=$.state.point,ae.pointLightShadows.value=$.state.pointShadow,ae.hemisphereLights.value=$.state.hemi,ae.directionalShadowMap.value=$.state.directionalShadowMap,ae.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ae.spotShadowMap.value=$.state.spotShadowMap,ae.spotLightMatrix.value=$.state.spotLightMatrix,ae.spotLightMap.value=$.state.spotLightMap,ae.pointShadowMap.value=$.state.pointShadowMap,ae.pointShadowMatrix.value=$.state.pointShadowMatrix),st.currentProgram=se,st.uniformsList=null,se}function aa(D){if(D.uniformsList===null){let J=D.currentProgram.getUniforms();D.uniformsList=Fr.seqWithValue(J.seq,D.uniforms)}return D.uniformsList}function Ce(D,J){let it=W.get(D);it.outputColorSpace=J.outputColorSpace,it.batching=J.batching,it.instancing=J.instancing,it.instancingColor=J.instancingColor,it.skinning=J.skinning,it.morphTargets=J.morphTargets,it.morphNormals=J.morphNormals,it.morphColors=J.morphColors,it.morphTargetsCount=J.morphTargetsCount,it.numClippingPlanes=J.numClippingPlanes,it.numIntersection=J.numClipIntersection,it.vertexAlphas=J.vertexAlphas,it.vertexTangents=J.vertexTangents,it.toneMapping=J.toneMapping}function dr(D,J,it,st,$){J.isScene!==!0&&(J=Rt),S.resetTextureUnits();let Tt=J.fog,Ct=st.isMeshStandardMaterial?J.environment:null,Wt=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:os,Zt=(st.isMeshStandardMaterial?G:w).get(st.envMap||Ct),oe=st.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,se=!!it.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),ae=!!it.morphAttributes.position,Re=!!it.morphAttributes.normal,sn=!!it.morphAttributes.color,Je=Ms;st.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Je=v.toneMapping);let fi=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Oe=fi!==void 0?fi.length:0,P=W.get(st),tt=u.state.lights;if(F===!0&&(vt===!0||D!==_)){let rn=D===_&&st.id===C;Ht.setState(st,D,rn)}let ft=!1;st.version===P.__version?(P.needsLights&&P.lightsStateVersion!==tt.state.version||P.outputColorSpace!==Wt||$.isBatchedMesh&&P.batching===!1||!$.isBatchedMesh&&P.batching===!0||$.isInstancedMesh&&P.instancing===!1||!$.isInstancedMesh&&P.instancing===!0||$.isSkinnedMesh&&P.skinning===!1||!$.isSkinnedMesh&&P.skinning===!0||$.isInstancedMesh&&P.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&P.instancingColor===!1&&$.instanceColor!==null||P.envMap!==Zt||st.fog===!0&&P.fog!==Tt||P.numClippingPlanes!==void 0&&(P.numClippingPlanes!==Ht.numPlanes||P.numIntersection!==Ht.numIntersection)||P.vertexAlphas!==oe||P.vertexTangents!==se||P.morphTargets!==ae||P.morphNormals!==Re||P.morphColors!==sn||P.toneMapping!==Je||lt.isWebGL2===!0&&P.morphTargetsCount!==Oe)&&(ft=!0):(ft=!0,P.__version=st.version);let ht=P.currentProgram;ft===!0&&(ht=Hs(st,J,$));let wt=!1,zt=!1,ie=!1,jt=ht.getUniforms(),Ge=P.uniforms;if(I.useProgram(ht.program)&&(wt=!0,zt=!0,ie=!0),st.id!==C&&(C=st.id,zt=!0),wt||_!==D){jt.setValue(R,"projectionMatrix",D.projectionMatrix),jt.setValue(R,"viewMatrix",D.matrixWorldInverse);let rn=jt.map.cameraPosition;rn!==void 0&&rn.setValue(R,Lt.setFromMatrixPosition(D.matrixWorld)),lt.logarithmicDepthBuffer&&jt.setValue(R,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&jt.setValue(R,"isOrthographic",D.isOrthographicCamera===!0),_!==D&&(_=D,zt=!0,ie=!0)}if($.isSkinnedMesh){jt.setOptional(R,$,"bindMatrix"),jt.setOptional(R,$,"bindMatrixInverse");let rn=$.skeleton;rn&&(lt.floatVertexTextures?(rn.boneTexture===null&&rn.computeBoneTexture(),jt.setValue(R,"boneTexture",rn.boneTexture,S)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}$.isBatchedMesh&&(jt.setOptional(R,$,"batchingTexture"),jt.setValue(R,"batchingTexture",$._matricesTexture,S));let Sn=it.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0&&lt.isWebGL2===!0)&&Ft.update($,it,ht),(zt||P.receiveShadow!==$.receiveShadow)&&(P.receiveShadow=$.receiveShadow,jt.setValue(R,"receiveShadow",$.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(Ge.envMap.value=Zt,Ge.flipEnvMap.value=Zt.isCubeTexture&&Zt.isRenderTargetTexture===!1?-1:1),zt&&(jt.setValue(R,"toneMappingExposure",v.toneMappingExposure),P.needsLights&&Xl(Ge,ie),Tt&&st.fog===!0&&pt.refreshFogUniforms(Ge,Tt),pt.refreshMaterialUniforms(Ge,st,X,U,Pt),Fr.upload(R,aa(P),Ge,S)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Fr.upload(R,aa(P),Ge,S),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&jt.setValue(R,"center",$.center),jt.setValue(R,"modelViewMatrix",$.modelViewMatrix),jt.setValue(R,"normalMatrix",$.normalMatrix),jt.setValue(R,"modelMatrix",$.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let rn=st.uniformsGroups;for(let hi=0,Bi=rn.length;hi<Bi;hi++)if(lt.isWebGL2){let pr=rn[hi];Se.update(pr,ht),Se.bind(pr,ht)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ht}function Xl(D,J){D.ambientLightColor.needsUpdate=J,D.lightProbe.needsUpdate=J,D.directionalLights.needsUpdate=J,D.directionalLightShadows.needsUpdate=J,D.pointLights.needsUpdate=J,D.pointLightShadows.needsUpdate=J,D.spotLights.needsUpdate=J,D.spotLightShadows.needsUpdate=J,D.rectAreaLights.needsUpdate=J,D.hemisphereLights.needsUpdate=J}function Wl(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(D,J,it){W.get(D.texture).__webglTexture=J,W.get(D.depthTexture).__webglTexture=it;let st=W.get(D);st.__hasExternalTextures=!0,st.__hasExternalTextures&&(st.__autoAllocateDepthBuffer=it===void 0,st.__autoAllocateDepthBuffer||V.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(D,J){let it=W.get(D);it.__webglFramebuffer=J,it.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(D,J=0,it=0){T=D,E=J,b=it;let st=!0,$=null,Tt=!1,Ct=!1;if(D){let Zt=W.get(D);Zt.__useDefaultFramebuffer!==void 0?(I.bindFramebuffer(R.FRAMEBUFFER,null),st=!1):Zt.__webglFramebuffer===void 0?S.setupRenderTarget(D):Zt.__hasExternalTextures&&S.rebindTextures(D,W.get(D.texture).__webglTexture,W.get(D.depthTexture).__webglTexture);let oe=D.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(Ct=!0);let se=W.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(se[J])?$=se[J][it]:$=se[J],Tt=!0):lt.isWebGL2&&D.samples>0&&S.useMultisampledRTT(D)===!1?$=W.get(D).__webglMultisampledFramebuffer:Array.isArray(se)?$=se[it]:$=se,M.copy(D.viewport),H.copy(D.scissor),N=D.scissorTest}else M.copy(rt).multiplyScalar(X).floor(),H.copy(ot).multiplyScalar(X).floor(),N=dt;if(I.bindFramebuffer(R.FRAMEBUFFER,$)&&lt.drawBuffers&&st&&I.drawBuffers(D,$),I.viewport(M),I.scissor(H),I.setScissorTest(N),Tt){let Zt=W.get(D.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+J,Zt.__webglTexture,it)}else if(Ct){let Zt=W.get(D.texture),oe=J||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Zt.__webglTexture,it||0,oe)}C=-1},this.readRenderTargetPixels=function(D,J,it,st,$,Tt,Ct){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=W.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ct!==void 0&&(Wt=Wt[Ct]),Wt){I.bindFramebuffer(R.FRAMEBUFFER,Wt);try{let Zt=D.texture,oe=Zt.format,se=Zt.type;if(oe!==Gn&&Bt.convert(oe)!==R.getParameter(R.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ae=se===Jn&&(V.has("EXT_color_buffer_half_float")||lt.isWebGL2&&V.has("EXT_color_buffer_float"));if(se!==ni&&Bt.convert(se)!==R.getParameter(R.IMPLEMENTATION_COLOR_READ_TYPE)&&!(se===ss&&(lt.isWebGL2||V.has("OES_texture_float")||V.has("WEBGL_color_buffer_float")))&&!ae){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=D.width-st&&it>=0&&it<=D.height-$&&R.readPixels(J,it,st,$,Bt.convert(oe),Bt.convert(se),Tt)}finally{let Zt=T!==null?W.get(T).__webglFramebuffer:null;I.bindFramebuffer(R.FRAMEBUFFER,Zt)}}},this.copyFramebufferToTexture=function(D,J,it=0){let st=Math.pow(2,-it),$=Math.floor(J.image.width*st),Tt=Math.floor(J.image.height*st);S.setTexture2D(J,0),R.copyTexSubImage2D(R.TEXTURE_2D,it,0,0,D.x,D.y,$,Tt),I.unbindTexture()},this.copyTextureToTexture=function(D,J,it,st=0){let $=J.image.width,Tt=J.image.height,Ct=Bt.convert(it.format),Wt=Bt.convert(it.type);S.setTexture2D(it,0),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,it.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,it.unpackAlignment),J.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,st,D.x,D.y,$,Tt,Ct,Wt,J.image.data):J.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,st,D.x,D.y,J.mipmaps[0].width,J.mipmaps[0].height,Ct,J.mipmaps[0].data):R.texSubImage2D(R.TEXTURE_2D,st,D.x,D.y,Ct,Wt,J.image),st===0&&it.generateMipmaps&&R.generateMipmap(R.TEXTURE_2D),I.unbindTexture()},this.copyTextureToTexture3D=function(D,J,it,st,$=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Tt=D.max.x-D.min.x+1,Ct=D.max.y-D.min.y+1,Wt=D.max.z-D.min.z+1,Zt=Bt.convert(st.format),oe=Bt.convert(st.type),se;if(st.isData3DTexture)S.setTexture3D(st,0),se=R.TEXTURE_3D;else if(st.isDataArrayTexture||st.isCompressedArrayTexture)S.setTexture2DArray(st,0),se=R.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,st.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,st.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,st.unpackAlignment);let ae=R.getParameter(R.UNPACK_ROW_LENGTH),Re=R.getParameter(R.UNPACK_IMAGE_HEIGHT),sn=R.getParameter(R.UNPACK_SKIP_PIXELS),Je=R.getParameter(R.UNPACK_SKIP_ROWS),fi=R.getParameter(R.UNPACK_SKIP_IMAGES),Oe=it.isCompressedTexture?it.mipmaps[$]:it.image;R.pixelStorei(R.UNPACK_ROW_LENGTH,Oe.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Oe.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,D.min.x),R.pixelStorei(R.UNPACK_SKIP_ROWS,D.min.y),R.pixelStorei(R.UNPACK_SKIP_IMAGES,D.min.z),it.isDataTexture||it.isData3DTexture?R.texSubImage3D(se,$,J.x,J.y,J.z,Tt,Ct,Wt,Zt,oe,Oe.data):it.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),R.compressedTexSubImage3D(se,$,J.x,J.y,J.z,Tt,Ct,Wt,Zt,Oe.data)):R.texSubImage3D(se,$,J.x,J.y,J.z,Tt,Ct,Wt,Zt,oe,Oe),R.pixelStorei(R.UNPACK_ROW_LENGTH,ae),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Re),R.pixelStorei(R.UNPACK_SKIP_PIXELS,sn),R.pixelStorei(R.UNPACK_SKIP_ROWS,Je),R.pixelStorei(R.UNPACK_SKIP_IMAGES,fi),$===0&&st.generateMipmaps&&R.generateMipmap(se),I.unbindTexture()},this.initTexture=function(D){D.isCubeTexture?S.setTextureCube(D,0):D.isData3DTexture?S.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?S.setTexture2DArray(D,0):S.setTexture2D(D,0),I.unbindTexture()},this.resetState=function(){E=0,b=0,T=null,I.reset(),$t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===xf?"display-p3":"srgb",e.unpackColorSpace=Ie.workingColorSpace===_l?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Qe?Ws:Wu}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Ws?Qe:os}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Jc=class extends Lo{};Jc.prototype.isWebGL1Renderer=!0;var ol=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new te(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Jr=class extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var yu=new O,wu=new Ne,_u=new Ne,KA=new O,Mu=new le,Ia=new O,Ec=new Dn,Eu=new le,bc=new Co,al=class extends ee{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=sh,this.bindMatrix=new le,this.bindMatrixInverse=new le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ui),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ia),this.boundingBox.expandByPoint(Ia)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ia),this.boundingSphere.expandByPoint(Ia)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ec.copy(this.boundingSphere),Ec.applyMatrix4(s),t.ray.intersectsSphere(Ec)!==!1&&(Eu.copy(s).invert(),bc.copy(t.ray).applyMatrix4(Eu),!(this.boundingBox!==null&&bc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,bc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ne,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===sh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;wu.fromBufferAttribute(s.attributes.skinIndex,t),_u.fromBufferAttribute(s.attributes.skinWeight,t),yu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=_u.getComponent(r);if(o!==0){let a=wu.getComponent(r);Mu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(KA.copy(yu).applyMatrix4(Mu),o)}}return e.applyMatrix4(this.bindMatrixInverse)}boneTransform(t,e){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(t,e)}},Io=class extends Bn{constructor(){super(),this.isBone=!0,this.type="Bone"}},ii=class extends an{constructor(t=null,e=1,n=1,s,r,o,a,l,c=wn,f=wn,m,p){super(null,o,a,l,c,f,s,r,m,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bu=new le,ZA=new le,ll=class i{constructor(t=[],e=[]){this.uuid=tr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new le)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new le;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:ZA;bu.multiplyMatrices(a,e[r]),bu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ii(e,t,t,Gn,ss);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Io),this.bones.push(o),this.boneInverses.push(new le().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Yr=class extends Ue{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Br=new le,Su=new le,Ha=[],Tu=new Ui,jA=new le,_o=new ee,Mo=new Dn,qn=class extends ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yr(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jA)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Br),Tu.copy(t.boundingBox).applyMatrix4(Br),this.boundingBox.union(Tu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Br),Mo.copy(t.boundingSphere).applyMatrix4(Br),this.boundingSphere.union(Mo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(_o.geometry=this.geometry,_o.material=this.material,_o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mo.copy(this.boundingSphere),Mo.applyMatrix4(n),t.ray.intersectsSphere(Mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Br),Su.multiplyMatrices(n,Br),_o.matrixWorld=Su,_o.raycast(t,Ha);for(let o=0,a=Ha.length;o<a;o++){let l=Ha[o];l.instanceId=r,l.object=this,e.push(l)}Ha.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Yr(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Yc=class extends Fi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pu=new le,qc=new Co,za=new Dn,Na=new O,cl=class extends Bn{constructor(t=new Ae,e=new Yc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(s),za.radius+=r,t.ray.intersectsSphere(za)===!1)return;Pu.copy(s).invert(),qc.copy(t.ray).applyMatrix4(Pu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,m=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),A=Math.min(c.count,o.start+o.count);for(let g=p,h=A;g<h;g++){let u=c.getX(g);Na.fromBufferAttribute(m,u),Cu(Na,u,l,s,t,e,this)}}else{let p=Math.max(0,o.start),A=Math.min(m.count,o.start+o.count);for(let g=p,h=A;g<h;g++)Na.fromBufferAttribute(m,g),Cu(Na,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Cu(i,t,e,n,s,r,o){let a=qc.distanceSqToPoint(i);if(a<e){let l=new O;qc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}var fl=class extends an{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let f=n[s],p=n[s+1]-f,A=(o-f)/p;return(s+A)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new mt:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new O,s=[],r=[],o=[],a=new O,l=new le;for(let A=0;A<=t;A++){let g=A/t;s[A]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),m=Math.abs(s[0].y),p=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let A=1;A<=t;A++){if(r[A]=r[A-1].clone(),o[A]=o[A-1].clone(),a.crossVectors(s[A-1],s[A]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(on(s[A-1].dot(s[A]),-1,1));r[A].applyMatrix4(l.makeRotationAxis(a,g))}o[A].crossVectors(s[A],r[A])}if(e===!0){let A=Math.acos(on(r[0].dot(r[t]),-1,1));A/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(A=-A);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],A*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ho=class extends si{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e){let n=e||new mt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),m=Math.sin(this.aRotation),p=l-this.aX,A=c-this.aY;l=p*f-A*m+this.aX,c=p*m+A*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Kc=class extends Ho{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function _f(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,m){let p=(o-r)/c-(a-r)/(c+f)+(a-o)/f,A=(a-o)/f-(l-o)/(f+m)+(l-a)/m;p*=f,A*=f,s(o,a,p,A)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ua=new O,Sc=new _f,Tc=new _f,Pc=new _f,qr=class extends si{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(Ua.subVectors(s[0],s[1]).add(s[0]),c=Ua);let m=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Ua.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Ua),this.curveType==="centripetal"||this.curveType==="chordal"){let A=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(m),A),h=Math.pow(m.distanceToSquared(p),A),u=Math.pow(p.distanceToSquared(f),A);h<1e-4&&(h=1),g<1e-4&&(g=h),u<1e-4&&(u=h),Sc.initNonuniformCatmullRom(c.x,m.x,p.x,f.x,g,h,u),Tc.initNonuniformCatmullRom(c.y,m.y,p.y,f.y,g,h,u),Pc.initNonuniformCatmullRom(c.z,m.z,p.z,f.z,g,h,u)}else this.curveType==="catmullrom"&&(Sc.initCatmullRom(c.x,m.x,p.x,f.x,this.tension),Tc.initCatmullRom(c.y,m.y,p.y,f.y,this.tension),Pc.initCatmullRom(c.z,m.z,p.z,f.z,this.tension));return n.set(Sc.calc(l),Tc.calc(l),Pc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ru(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function $A(i,t){let e=1-i;return e*e*t}function tv(i,t){return 2*(1-i)*i*t}function ev(i,t){return i*i*t}function So(i,t,e,n){return $A(i,t)+tv(i,e)+ev(i,n)}function nv(i,t){let e=1-i;return e*e*e*t}function iv(i,t){let e=1-i;return 3*e*e*i*t}function sv(i,t){return 3*(1-i)*i*i*t}function rv(i,t){return i*i*i*t}function To(i,t,e,n,s){return nv(i,t)+iv(i,e)+sv(i,n)+rv(i,s)}var hl=class extends si{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(To(t,s.x,r.x,o.x,a.x),To(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zc=class extends si{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(To(t,s.x,r.x,o.x,a.x),To(t,s.y,r.y,o.y,a.y),To(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ul=class extends si{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jc=class extends si{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dl=class extends si{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(So(t,s.x,r.x,o.x),So(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends si{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(So(t,s.x,r.x,o.x),So(t,s.y,r.y,o.y),So(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],m=s[o>s.length-3?s.length-1:o+2];return n.set(Ru(a,l.x,c.x,f.x,m.x),Ru(a,l.y,c.y,f.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},gl=Object.freeze({__proto__:null,ArcCurve:Kc,CatmullRomCurve3:qr,CubicBezierCurve:hl,CubicBezierCurve3:Zc,EllipseCurve:Ho,LineCurve:ul,LineCurve3:jc,QuadraticBezierCurve:dl,QuadraticBezierCurve3:pl,SplineCurve:ml}),$c=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new gl[s.type]().fromJSON(s))}return this}},Al=class extends $c{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ul(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new dl(this.currentPoint.clone(),new mt(t,e),new mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new hl(this.currentPoint.clone(),new mt(t,e),new mt(n,s),new mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ml(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Ho(t,e,n,s,r,o,a,l);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Kr=class i extends Ae{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=on(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],f=1/e,m=new O,p=new mt,A=new O,g=new O,h=new O,u=0,d=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:u=t[x+1].x-t[x].x,d=t[x+1].y-t[x].y,A.x=d*1,A.y=-u,A.z=d*0,h.copy(A),A.normalize(),l.push(A.x,A.y,A.z);break;case t.length-1:l.push(h.x,h.y,h.z);break;default:u=t[x+1].x-t[x].x,d=t[x+1].y-t[x].y,A.x=d*1,A.y=-u,A.z=d*0,g.copy(A),A.x+=h.x,A.y+=h.y,A.z+=h.z,A.normalize(),l.push(A.x,A.y,A.z),h.copy(g)}for(let x=0;x<=e;x++){let v=n+x*f*s,y=Math.sin(v),E=Math.cos(v);for(let b=0;b<=t.length-1;b++){m.x=t[b].x*y,m.y=t[b].y,m.z=t[b].x*E,o.push(m.x,m.y,m.z),p.x=x/e,p.y=b/(t.length-1),a.push(p.x,p.y);let T=l[3*b+0]*y,C=l[3*b+1],_=l[3*b+0]*E;c.push(T,C,_)}}for(let x=0;x<e;x++)for(let v=0;v<t.length-1;v++){let y=v+x*t.length,E=y,b=y+t.length,T=y+t.length+1,C=y+1;r.push(E,b,C),r.push(T,C,b)}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var as=class i extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new O,f=new mt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let m=0,p=3;m<=e;m++,p+=3){let A=n+m/e*s;c.x=t*Math.cos(A),c.y=t*Math.sin(A),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[p]/t+1)/2,f.y=(o[p+1]/t+1)/2,l.push(f.x,f.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hn=class i extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],m=[],p=[],A=[],g=0,h=[],u=n/2,d=0;x(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(f),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(p,3)),this.setAttribute("uv",new Qt(A,2));function x(){let y=new O,E=new O,b=0,T=(e-t)/n;for(let C=0;C<=r;C++){let _=[],M=C/r,H=M*(e-t)+t;for(let N=0;N<=s;N++){let nt=N/s,B=nt*l+a,L=Math.sin(B),U=Math.cos(B);E.x=H*L,E.y=-M*n+u,E.z=H*U,m.push(E.x,E.y,E.z),y.set(L,T,U).normalize(),p.push(y.x,y.y,y.z),A.push(nt,1-M),_.push(g++)}h.push(_)}for(let C=0;C<s;C++)for(let _=0;_<r;_++){let M=h[_][C],H=h[_+1][C],N=h[_+1][C+1],nt=h[_][C+1];f.push(M,H,nt),f.push(H,N,nt),b+=6}c.addGroup(d,b,0),d+=b}function v(y){let E=g,b=new mt,T=new O,C=0,_=y===!0?t:e,M=y===!0?1:-1;for(let N=1;N<=s;N++)m.push(0,u*M,0),p.push(0,M,0),A.push(.5,.5),g++;let H=g;for(let N=0;N<=s;N++){let B=N/s*l+a,L=Math.cos(B),U=Math.sin(B);T.x=_*U,T.y=u*M,T.z=_*L,m.push(T.x,T.y,T.z),p.push(0,M,0),b.x=L*.5+.5,b.y=U*.5*M+.5,A.push(b.x,b.y),g++}for(let N=0;N<s;N++){let nt=E+N,B=H+N;y===!0?f.push(B,B+1,nt):f.push(B+1,B,nt),C+=3}c.addGroup(d,C,y===!0?1:2),d+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ks=class extends Al{constructor(t){super(t),this.uuid=tr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Al().fromJSON(s))}return this}},ov={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=sd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,f,m,p,A;if(n&&(r=hv(i,t,r,e)),i.length>80*e){a=c=i[0],l=f=i[1];for(let g=e;g<s;g+=e)m=i[g],p=i[g+1],m<a&&(a=m),p<l&&(l=p),m>c&&(c=m),p>f&&(f=p);A=Math.max(c-a,f-l),A=A!==0?32767/A:0}return zo(r,o,e,a,l,A,0),o}};function sd(i,t,e,n,s){let r,o;if(s===_v(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Du(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Du(r,i[r],i[r+1],o);return o&&El(o,o.next)&&(Uo(o),o=o.next),o}function Zs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(El(e,e.next)||Ye(e.prev,e,e.next)===0)){if(Uo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function zo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&gv(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?lv(i,n,s,r):av(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Uo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=cv(Zs(i),t,e),zo(i,t,e,n,s,r,2)):o===2&&fv(i,t,e,n,s,r):zo(Zs(i),t,e,n,s,r,1);break}}}function av(i){let t=i.prev,e=i,n=i.next;if(Ye(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,f=s<r?s<o?s:o:r<o?r:o,m=a<l?a<c?a:c:l<c?l:c,p=s>r?s>o?s:o:r>o?r:o,A=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=f&&g.x<=p&&g.y>=m&&g.y<=A&&zr(s,a,r,l,o,c,g.x,g.y)&&Ye(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function lv(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ye(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,f=s.y,m=r.y,p=o.y,A=a<l?a<c?a:c:l<c?l:c,g=f<m?f<p?f:p:m<p?m:p,h=a>l?a>c?a:c:l>c?l:c,u=f>m?f>p?f:p:m>p?m:p,d=tf(A,g,t,e,n),x=tf(h,u,t,e,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=d&&y&&y.z<=x;){if(v.x>=A&&v.x<=h&&v.y>=g&&v.y<=u&&v!==s&&v!==o&&zr(a,f,l,m,c,p,v.x,v.y)&&Ye(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=A&&y.x<=h&&y.y>=g&&y.y<=u&&y!==s&&y!==o&&zr(a,f,l,m,c,p,y.x,y.y)&&Ye(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=d;){if(v.x>=A&&v.x<=h&&v.y>=g&&v.y<=u&&v!==s&&v!==o&&zr(a,f,l,m,c,p,v.x,v.y)&&Ye(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=x;){if(y.x>=A&&y.x<=h&&y.y>=g&&y.y<=u&&y!==s&&y!==o&&zr(a,f,l,m,c,p,y.x,y.y)&&Ye(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function cv(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!El(s,r)&&rd(s,n,n.next,r)&&No(s,r)&&No(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Uo(n),Uo(n.next),n=i=r),n=n.next}while(n!==i);return Zs(n)}function fv(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&xv(o,a)){let l=od(o,a);o=Zs(o,o.next),l=Zs(l,l.next),zo(o,t,e,n,s,r,0),zo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function hv(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=sd(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(vv(c));for(s.sort(uv),r=0;r<s.length;r++)e=dv(s[r],e);return e}function uv(i,t){return i.x-t.x}function dv(i,t){let e=pv(i,t);if(!e)return t;let n=od(e,i);return Zs(n,n.next),Zs(e,e.next)}function pv(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let p=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,f=1/0,m;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&zr(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(m=Math.abs(o-e.y)/(r-e.x),No(e,i)&&(m<f||m===f&&(e.x>s.x||e.x===s.x&&mv(s,e)))&&(s=e,f=m)),e=e.next;while(e!==a);return s}function mv(i,t){return Ye(i.prev,i,t.prev)<0&&Ye(t.next,i,i.next)<0}function gv(i,t,e,n){let s=i;do s.z===0&&(s.z=tf(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Av(s)}function Av(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function tf(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function vv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function zr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function xv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!yv(i,t)&&(No(i,t)&&No(t,i)&&wv(i,t)&&(Ye(i.prev,i,t.prev)||Ye(i,t.prev,t))||El(i,t)&&Ye(i.prev,i,i.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function El(i,t){return i.x===t.x&&i.y===t.y}function rd(i,t,e,n){let s=Oa(Ye(i,t,e)),r=Oa(Ye(i,t,n)),o=Oa(Ye(e,n,i)),a=Oa(Ye(e,n,t));return!!(s!==r&&o!==a||s===0&&Fa(i,e,t)||r===0&&Fa(i,n,t)||o===0&&Fa(e,i,n)||a===0&&Fa(e,t,n))}function Fa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Oa(i){return i>0?1:i<0?-1:0}function yv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&rd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function No(i,t){return Ye(i.prev,i,i.next)<0?Ye(i,t,i.next)>=0&&Ye(i,i.prev,t)>=0:Ye(i,t,i.prev)<0||Ye(i,i.next,t)<0}function wv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function od(i,t){let e=new ef(i.i,i.x,i.y),n=new ef(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Du(i,t,e,n){let s=new ef(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Uo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ef(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function _v(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Qs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Bu(t),Lu(n,t);let o=t.length;e.forEach(Bu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Lu(n,e[l]);let a=ov.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Bu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Lu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Zr=class i extends Ae{constructor(t=new Ks([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,A=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:A-.1,h=e.bevelOffset!==void 0?e.bevelOffset:0,u=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Mv,v,y=!1,E,b,T,C;d&&(v=d.getSpacedPoints(f),y=!0,p=!1,E=d.computeFrenetFrames(f,!1),b=new O,T=new O,C=new O),p||(u=0,A=0,g=0,h=0);let _=a.extractPoints(c),M=_.shape,H=_.holes;if(!Qs.isClockWise(M)){M=M.reverse();for(let R=0,K=H.length;R<K;R++){let V=H[R];Qs.isClockWise(V)&&(H[R]=V.reverse())}}let nt=Qs.triangulateShape(M,H),B=M;for(let R=0,K=H.length;R<K;R++){let V=H[R];M=M.concat(V)}function L(R,K,V){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),R.clone().addScaledVector(K,V)}let U=M.length,X=nt.length;function Q(R,K,V){let lt,I,et,W=R.x-K.x,S=R.y-K.y,w=V.x-R.x,G=V.y-R.y,j=W*W+S*S,Y=W*G-S*w;if(Math.abs(Y)>Number.EPSILON){let ut=Math.sqrt(j),Et=Math.sqrt(w*w+G*G),pt=K.x-S/ut,At=K.y+W/ut,yt=V.x-G/Et,Ht=V.y+w/Et,ct=((yt-pt)*G-(Ht-At)*w)/(W*G-S*w);lt=pt+W*ct-R.x,I=At+S*ct-R.y;let Kt=lt*lt+I*I;if(Kt<=2)return new mt(lt,I);et=Math.sqrt(Kt/2)}else{let ut=!1;W>Number.EPSILON?w>Number.EPSILON&&(ut=!0):W<-Number.EPSILON?w<-Number.EPSILON&&(ut=!0):Math.sign(S)===Math.sign(G)&&(ut=!0),ut?(lt=-S,I=W,et=Math.sqrt(j)):(lt=W,I=S,et=Math.sqrt(j/2))}return new mt(lt/et,I/et)}let q=[];for(let R=0,K=B.length,V=K-1,lt=R+1;R<K;R++,V++,lt++)V===K&&(V=0),lt===K&&(lt=0),q[R]=Q(B[R],B[V],B[lt]);let rt=[],ot,dt=q.concat();for(let R=0,K=H.length;R<K;R++){let V=H[R];ot=[];for(let lt=0,I=V.length,et=I-1,W=lt+1;lt<I;lt++,et++,W++)et===I&&(et=0),W===I&&(W=0),ot[lt]=Q(V[lt],V[et],V[W]);rt.push(ot),dt=dt.concat(ot)}for(let R=0;R<u;R++){let K=R/u,V=A*Math.cos(K*Math.PI/2),lt=g*Math.sin(K*Math.PI/2)+h;for(let I=0,et=B.length;I<et;I++){let W=L(B[I],q[I],lt);Mt(W.x,W.y,-V)}for(let I=0,et=H.length;I<et;I++){let W=H[I];ot=rt[I];for(let S=0,w=W.length;S<w;S++){let G=L(W[S],ot[S],lt);Mt(G.x,G.y,-V)}}}let Z=g+h;for(let R=0;R<U;R++){let K=p?L(M[R],dt[R],Z):M[R];y?(T.copy(E.normals[0]).multiplyScalar(K.x),b.copy(E.binormals[0]).multiplyScalar(K.y),C.copy(v[0]).add(T).add(b),Mt(C.x,C.y,C.z)):Mt(K.x,K.y,0)}for(let R=1;R<=f;R++)for(let K=0;K<U;K++){let V=p?L(M[K],dt[K],Z):M[K];y?(T.copy(E.normals[R]).multiplyScalar(V.x),b.copy(E.binormals[R]).multiplyScalar(V.y),C.copy(v[R]).add(T).add(b),Mt(C.x,C.y,C.z)):Mt(V.x,V.y,m/f*R)}for(let R=u-1;R>=0;R--){let K=R/u,V=A*Math.cos(K*Math.PI/2),lt=g*Math.sin(K*Math.PI/2)+h;for(let I=0,et=B.length;I<et;I++){let W=L(B[I],q[I],lt);Mt(W.x,W.y,m+V)}for(let I=0,et=H.length;I<et;I++){let W=H[I];ot=rt[I];for(let S=0,w=W.length;S<w;S++){let G=L(W[S],ot[S],lt);y?Mt(G.x,G.y+v[f-1].y,v[f-1].x+V):Mt(G.x,G.y,m+V)}}}F(),vt();function F(){let R=s.length/3;if(p){let K=0,V=U*K;for(let lt=0;lt<X;lt++){let I=nt[lt];Ut(I[2]+V,I[1]+V,I[0]+V)}K=f+u*2,V=U*K;for(let lt=0;lt<X;lt++){let I=nt[lt];Ut(I[0]+V,I[1]+V,I[2]+V)}}else{for(let K=0;K<X;K++){let V=nt[K];Ut(V[2],V[1],V[0])}for(let K=0;K<X;K++){let V=nt[K];Ut(V[0]+U*f,V[1]+U*f,V[2]+U*f)}}n.addGroup(R,s.length/3-R,0)}function vt(){let R=s.length/3,K=0;Pt(B,K),K+=B.length;for(let V=0,lt=H.length;V<lt;V++){let I=H[V];Pt(I,K),K+=I.length}n.addGroup(R,s.length/3-R,1)}function Pt(R,K){let V=R.length;for(;--V>=0;){let lt=V,I=V-1;I<0&&(I=R.length-1);for(let et=0,W=f+u*2;et<W;et++){let S=U*et,w=U*(et+1),G=K+lt+S,j=K+I+S,Y=K+I+w,ut=K+lt+w;Lt(G,j,Y,ut)}}}function Mt(R,K,V){l.push(R),l.push(K),l.push(V)}function Ut(R,K,V){Rt(R),Rt(K),Rt(V);let lt=s.length/3,I=x.generateTopUV(n,s,lt-3,lt-2,lt-1);Gt(I[0]),Gt(I[1]),Gt(I[2])}function Lt(R,K,V,lt){Rt(R),Rt(K),Rt(lt),Rt(K),Rt(V),Rt(lt);let I=s.length/3,et=x.generateSideWallUV(n,s,I-6,I-3,I-2,I-1);Gt(et[0]),Gt(et[1]),Gt(et[3]),Gt(et[1]),Gt(et[2]),Gt(et[3])}function Rt(R){s.push(l[R*3+0]),s.push(l[R*3+1]),s.push(l[R*3+2])}function Gt(R){r.push(R.x),r.push(R.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ev(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new gl[s.type]().fromJSON(s)),new i(n,t.options)}},Mv={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],f=t[s*3+1];return[new mt(r,o),new mt(a,l),new mt(c,f)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],f=t[n*3+1],m=t[n*3+2],p=t[s*3],A=t[s*3+1],g=t[s*3+2],h=t[r*3],u=t[r*3+1],d=t[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new mt(o,1-l),new mt(c,1-m),new mt(p,1-g),new mt(h,1-d)]:[new mt(a,1-l),new mt(f,1-m),new mt(A,1-g),new mt(u,1-d)]}};function Ev(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var vi=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],m=new O,p=new O,A=[],g=[],h=[],u=[];for(let d=0;d<=n;d++){let x=[],v=d/n,y=0;d===0&&o===0?y=.5/e:d===n&&l===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){let b=E/e;m.x=-t*Math.cos(s+b*r)*Math.sin(o+v*a),m.y=t*Math.cos(o+v*a),m.z=t*Math.sin(s+b*r)*Math.sin(o+v*a),g.push(m.x,m.y,m.z),p.copy(m).normalize(),h.push(p.x,p.y,p.z),u.push(b+y,1-v),x.push(c++)}f.push(x)}for(let d=0;d<n;d++)for(let x=0;x<e;x++){let v=f[d][x+1],y=f[d][x],E=f[d+1][x],b=f[d+1][x+1];(d!==0||o>0)&&A.push(v,y,b),(d!==n-1||l<Math.PI)&&A.push(y,E,b)}this.setIndex(A),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fo=class i extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],f=new O,m=new O,p=new O;for(let A=0;A<=n;A++)for(let g=0;g<=s;g++){let h=g/s*r,u=A/n*Math.PI*2;m.x=(t+e*Math.cos(u))*Math.cos(h),m.y=(t+e*Math.cos(u))*Math.sin(h),m.z=e*Math.sin(u),a.push(m.x,m.y,m.z),f.x=t*Math.cos(h),f.y=t*Math.sin(h),p.subVectors(m,f).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(A/n)}for(let A=1;A<=n;A++)for(let g=1;g<=s;g++){let h=(s+1)*A+g-1,u=(s+1)*(A-1)+g-1,d=(s+1)*(A-1)+g,x=(s+1)*A+g;o.push(h,u,x),o.push(u,d,x)}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Oo=class i extends Ae{constructor(t=new pl(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,c=new mt,f=new O,m=[],p=[],A=[],g=[];h(),this.setIndex(g),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(p,3)),this.setAttribute("uv",new Qt(A,2));function h(){for(let v=0;v<e;v++)u(v);u(r===!1?e:0),x(),d()}function u(v){f=t.getPointAt(v/e,f);let y=o.normals[v],E=o.binormals[v];for(let b=0;b<=s;b++){let T=b/s*Math.PI*2,C=Math.sin(T),_=-Math.cos(T);l.x=_*y.x+C*E.x,l.y=_*y.y+C*E.y,l.z=_*y.z+C*E.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=f.x+n*l.x,a.y=f.y+n*l.y,a.z=f.z+n*l.z,m.push(a.x,a.y,a.z)}}function d(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let E=(s+1)*(v-1)+(y-1),b=(s+1)*v+(y-1),T=(s+1)*v+y,C=(s+1)*(v-1)+y;g.push(E,b,C),g.push(b,T,C)}}function x(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)c.x=v/e,c.y=y/s,A.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new gl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Yt=class extends Fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qu,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vl=class extends Yt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return on(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function ka(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function bv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var jr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nf=class extends jr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bh:r=t,a=2*e-n;break;case Lh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bh:o=t,l=2*n-e;break;case Lh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,m=this._offsetNext,p=this._weightPrev,A=this._weightNext,g=(n-e)/(s-e),h=g*g,u=h*g,d=-p*u+2*p*h-p*g,x=(1+p)*u+(-1.5-2*p)*h+(-.5+p)*g+1,v=(-1-A)*u+(1.5+A)*h+.5*g,y=A*u-A*h;for(let E=0;E!==a;++E)r[E]=d*o[f+E]+x*o[c+E]+v*o[l+E]+y*o[m+E];return r}},sf=class extends jr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(n-e)/(s-e),m=1-f;for(let p=0;p!==a;++p)r[p]=o[c+p]*m+o[l+p]*f;return r}},rf=class extends jr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ka(e,this.TimeBufferType),this.values=ka(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ka(t.times,Array),values:ka(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new rf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Va:e=this.InterpolantFactoryMethodDiscrete;break;case Xa:e=this.InterpolantFactoryMethodLinear;break;case $l:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Va;case this.InterpolantFactoryMethodLinear:return Xa;case this.InterpolantFactoryMethodSmooth:return $l}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&bv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$l,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(s)l=!0;else{let m=a*n,p=m-n,A=m+n;for(let g=0;g!==n;++g){let h=e[m+g];if(h!==e[p+g]||h!==e[A+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let m=a*n,p=o*n;for(let A=0;A!==n;++A)e[p+A]=e[m+A]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=Xa;var js=class extends xi{};js.prototype.ValueTypeName="bool";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=Va;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var of=class extends xi{};of.prototype.ValueTypeName="color";var af=class extends xi{};af.prototype.ValueTypeName="number";var lf=class extends jr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let f=c+a;c!==f;c+=4)ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},ko=class extends xi{InterpolantFactoryMethodLinear(t){return new lf(this.times,this.values,this.getValueSize(),t)}};ko.prototype.ValueTypeName="quaternion";ko.prototype.DefaultInterpolation=Xa;ko.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends xi{};$s.prototype.ValueTypeName="string";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=Va;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var cf=class extends xi{};cf.prototype.ValueTypeName="vector";var ff=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,m){return c.push(f,m),this},this.removeHandler=function(f){let m=c.indexOf(f);return m!==-1&&c.splice(m,2),this},this.getHandler=function(f){for(let m=0,p=c.length;m<p;m+=2){let A=c[m],g=c[m+1];if(A.global&&(A.lastIndex=0),A.test(f))return g}return null}}},Sv=new ff,hf=class{constructor(t){this.manager=t!==void 0?t:Sv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};hf.DEFAULT_MATERIAL_NAME="__DEFAULT";var uf=class extends Bn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}};var Cc=new le,Iu=new O,Hu=new O,df=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qs,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Iu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Iu),Hu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hu),e.updateMatrixWorld(),Cc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Cc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var pf=class extends df{constructor(){super(new Xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$r=class extends uf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.target=new Bn,this.shadow=new pf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var xl=class extends Ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Mf="\\[\\]\\.:\\/",Tv=new RegExp("["+Mf+"]","g"),Ef="[^"+Mf+"]",Pv="[^"+Mf.replace("\\.","")+"]",Cv=/((?:WC+[\/:])*)/.source.replace("WC",Ef),Rv=/(WCOD+)?/.source.replace("WCOD",Pv),Dv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ef),Bv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ef),Lv=new RegExp("^"+Cv+Rv+Dv+Bv+"$"),Iv=["material","materials","bones","map"],mf=class{constructor(t,e,n){let s=n||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},We=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tv,"")}static parseTrackName(t){let e=Lv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Iv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=mf;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function tn(i,t,e=0){let n=t+1563,s=(i-705)/(.00185*n)-2.1,r=638.3-147e4/n,o=(193-e)/193;return[-2.1+(s- -2.1)*o,134+(r-134)*o]}var Jt=(i,t=0)=>i.map(e=>tn(e[0],e[1],t));function mn(i,t=!1,e=1.5){let n=i.length,s=[],r=o=>t?i[(o+n)%n]:i[Math.max(0,Math.min(n-1,o))];for(let o=0;o<(t?n:n-1);o++){let a=r(o-1),l=r(o),c=r(o+1),f=r(o+2),m=Math.hypot(c[0]-l[0],c[1]-l[1]),p=Math.max(1,Math.round(m/e));for(let A=0;A<p;A++){let g=A/p,h=g*g,u=h*g;s.push([0,1].map(d=>.5*(2*l[d]+(c[d]-a[d])*g+(2*a[d]-5*l[d]+4*c[d]-f[d])*h+(3*l[d]-a[d]-3*c[d]+f[d])*u)))}}return t||s.push(i[n-1]),s}var xe=(i,t,e,n,s,r)=>Array.from({length:r+1},(o,a)=>{let l=(n+(s-n)*a/r)*Math.PI/180;return[i+Math.sin(l)*e,t-Math.cos(l)*e]}),Hv=Jt([[262,1335],[260,1290],[262,1260],[270,1215],[282,1172],[297,1137],[310,1110],[327,1085],[345,1062],[362,1040],[380,1017],[395,993],[407,970],[415,945],[424,920],[427,895],[427,872],[425,847],[422,827],[418,805],[415,770],[416,745],[422,705],[440,670]]),zv=[[-62,-29],[-54,-42],[-42,-52],[-26,-59],[-6,-62],[14,-60],[30,-54],[44,-45],[55,-32],[61,-17],[63,-3]],Nv=Jt([[982,777],[965,807],[945,837],[927,862],[918,884],[912,907],[909,932],[912,960],[917,1e3],[930,1035],[952,1070],[978,1105],[1e3,1135],[1022,1170],[1040,1210],[1050,1250],[1053,1300],[1050,1345]]),gn=[{p:mn([...Hv,...zv,...Nv]),w:10,walk:3,dash:1,edge:1,name:"loop"},{p:mn([...Jt([[338,1072],[315,1052],[245,990],[185,935],[135,885],[108,830],[100,740],[102,670],[110,600],[118,550],[137,505],[165,480]]),[-128,-112],[-97,-141],[-55,-157],[-10,-163],[28,-158],...Jt([[890,316],[930,323],[980,336],[1030,351],[1080,370],[1130,397],[1180,433],[1228,480],[1262,520],[1275,545]])]),w:7.5,walk:1.6,dash:1,edge:1,name:"back"},{p:mn(Jt([[112,893],[100,940],[84,1e3],[77,1040],[84,1090],[94,1135],[104,1180],[116,1255],[126,1330],[141,1400],[164,1490],[180,1560],[198,1630],[220,1700],[238,1790],[245,1870]])),w:6.5,walk:0,edge:1,name:"service"},{p:Jt([[105,1195],[170,1180],[270,1167]]),w:6,walk:0},{p:Jt([[190,1600],[260,1565],[330,1525]]),w:7,walk:0},{p:mn(Jt([[978,690],[1020,690],[1060,706],[1110,748],[1160,780],[1220,805],[1268,822]])),w:7,walk:1.6,edge:1,name:"staff"},{p:mn(Jt([[1118,765],[1120,810],[1108,850],[1078,872],[1046,886]])),w:6,walk:0},{p:mn(Jt([[948,610],[985,590],[1020,566],[1040,540]])),w:9,walk:1.5},{p:[[-320,214.5],[420,214.5]],w:14,walk:5,dash:1,edge:1,name:"street"},{p:Jt([[588,1700],[588,1870]]),w:6.6,walk:0},{p:Jt([[690,1700],[690,1870]]),w:6.6,walk:0},{p:Jt([[850,1725],[1135,1468]]),w:8.5,walk:0},{p:Jt([[1015,1640],[1100,1775]]),w:8,walk:0}],Uv=[[1024,1290],[1023,1320],[1018,1345],[1010,1380],[995,1408],[975,1425],[950,1434],[925,1433],[900,1425],[875,1405],[850,1385],[825,1365],[790,1350],[740,1340],[700,1337],[663,1336],[600,1338],[580,1340],[545,1345],[500,1360],[460,1382],[430,1405],[400,1428],[375,1440],[352,1442],[330,1430],[310,1405],[297,1370],[290,1320],[289,1285]],_i=[Jt([[232,1285],[232,1315],[237,1360],[250,1410],[262,1460],[280,1490],[302,1522],[345,1555],[370,1575],[400,1605],[450,1635],[500,1660],[530,1685],[545,1712],[745,1712],[760,1685],[800,1660],[850,1630],[890,1602],[905,1596],[930,1602],[955,1632],[1e3,1625],[1022,1601],[990,1595],[972,1570],[967,1545],[980,1525],[1010,1495],[1050,1450],[1075,1400],[1085,1350],[1083,1290],...Uv]),xe(0,0,27,0,360,72),Jt([[770,812],[806,806],[838,850],[866,872],[905,862],[905,925],[880,930],[862,903],[832,876],[800,845],[760,832]]),Jt([[-90,1602],[138,1602],[166,1800],[172,1885],[-90,1885]]),Jt([[1240,500],[1290,520],[1300,575],[1262,575],[1235,545]])],io=mn(Jt([[437,1430],[460,1410],[490,1390],[530,1375],[575,1366],[630,1362],[705,1365],[770,1377],[820,1400],[855,1430],[865,1460],[855,1485],[830,1500],[800,1502],[770,1495],[730,1480],[680,1472],[630,1470],[580,1475],[530,1490],[490,1502],[460,1497],[437,1475],[430,1455]]),!0),Vo=(()=>{let i=tn(646,1567);return Array.from({length:48},(t,e)=>{let n=e/48*Math.PI*2;return[i[0]+Math.cos(n)*18.4,i[1]+Math.sin(n)*7.2]})})(),Fv={r:12.7,rim:18},bf=mn(Jt([[612,1782],[672,1782],[674,1830],[660,1850],[643,1855],[625,1850],[611,1830]]),!0),bl=[io,Vo,xe(0,0,Fv.rim,0,360,72),bf],wi={c:tn(725,1165),r:12.4},Go=(i,t,e)=>({p:Jt([i,t]),w:e}),Sl=[{poly:xe(0,0,31.5,0,360,72)},{poly:[...xe(0,0,69,-29,14,20),...xe(0,0,77,14,-29,20)]},{poly:Jt([[1070,1148],[1500,1150],[1545,1190],[1140,1190],[1085,1165]])},{poly:Jt([[1085,1150],[1145,1180],[1172,1370],[1192,1525],[1165,1525],[1140,1440],[1070,1450],[1090,1420],[1130,1410]])},{poly:Jt([[285,1805],[577,1790],[560,1860],[285,1860]])},{poly:Jt([[707,1785],[775,1785],[800,1835],[960,1840],[960,1860],[715,1860]])},{poly:Jt([[380,1590],[430,1618],[490,1650],[545,1710],[480,1700],[480,1660],[390,1640]])},{poly:Jt([[745,1710],[800,1660],[905,1598],[900,1620],[800,1700],[770,1720]])},{poly:xe(...wi.c,20,-45,130,20).concat([wi.c])},{poly:xe(...wi.c,wi.r,0,360,48)},{poly:Jt([[430,1322],[600,1322],[600,1342],[545,1345],[500,1352]])},{poly:Jt([[663,1322],[870,1325],[830,1368],[740,1342],[663,1338]])},{poly:[...xe(0,0,76,-71,-41,10),...xe(0,0,84,-41,-71,10)]},{poly:Jt([[606,1708],[680,1708],[680,1784],[606,1784]])},Go([692,1e3],[692,1075],4.5),Go([285,700],[385,775],3),Go([1062,1445],[1140,1452],4)],Tl=[Go([442,989],[886,992],5.2),Go([810,1185],[975,1164],5),{poly:Jt([[800,1190],[880,1185],[850,1240],[800,1240]])},{poly:Jt([[432,1e3],[436,1212],[385,1216],[335,1180],[330,1100],[365,1050],[402,1008]])},{poly:Jt([[115,650],[215,660],[225,740],[250,765],[335,870],[310,905],[250,930],[180,905],[130,850],[115,800]])},{poly:Jt([[600,740],[690,836],[620,930],[596,930]])},{poly:Jt([[950,968],[1050,970],[1050,1012],[965,1012]])},{poly:Jt([[1e3,560],[1095,480],[1130,500],[1060,560],[1010,600]])},{poly:Jt([[940,270],[1110,330],[1120,370],[1070,340],[1e3,315],[940,300]])},{poly:Jt([[960,1630],[1110,1470],[1150,1500],[1160,1700],[1130,1780],[1050,1800],[880,1790],[850,1760]])},{poly:Jt([[215,1640],[340,1655],[335,1770],[270,1770],[250,1720]])},{poly:Jt([[95,1080],[290,1060],[280,1110],[100,1130]])},{poly:Jt([[1040,880],[1170,880],[1450,905],[1460,945],[1170,945],[1060,945]])}],so=Jt([[1146,1190],[1530,1190],[1712,1775],[1236,1775]]),er=Jt([[1172,1232],[1503,1234],[1650,1748],[1258,1740]]),ce={},qt=(i,t,e,n={})=>ce[i]={id:i,h:t,p:Array.isArray(e[0])?n.world?e:Jt(e,t):e,...n};qt("A1",7.5,[[430,1233],[857,1232],[862,1303],[427,1303]]);qt("AH",13,[[456,1108],[592,1108],[585,1246],[450,1244]]);qt("AN",9,[[440,980],[480,980],[480,1022],[592,1020],[592,1077],[465,1077],[462,1140],[427,1140],[430,1056],[438,1050]]);qt("PORCH",5.5,[[600,1312],[665,1312],[663,1350],[600,1348]]);qt("B1",17,[[495,742],[592,742],[597,945],[551,945],[551,930],[472,930],[470,880],[482,850],[490,820]]);qt("B2",25,[...xe(0,0,31,-36,-90,8),...xe(0,0,50,-90,-36,13)],{world:1});qt("BN",21,[...xe(0,0,30,19,-31,7),...xe(0,0,44,-31,19,10)],{world:1});qt("B3",25,[...xe(0,0,30,128,37,13),...xe(0,0,46,37,128,20)],{world:1});qt("C2A",22,[[175,395],[250,352],[335,315],[370,347],[300,400],[250,422],[225,445]]);qt("C2B",17,[[307,400],[385,365],[440,420],[360,470]]);qt("C2C",17,[...Jt([[265,556],[325,495],[390,450],[460,417],[480,439]],17),...xe(0,0,88,-40,-69,8),...Jt([[305,567]],17)],{world:1});var bs={r:83.5,a0:-71,a1:-45.2,d0:-65,d1:-53},Sf=(i,t,e,n,s)=>[...xe(0,0,i,e,n,s),...xe(0,0,t,n,e,s)];qt("C2FL",6.2,Sf(bs.r,89,bs.a0,bs.d0,3),{world:1});qt("C2FR",6.2,Sf(bs.r,89,bs.d1,bs.a1,4),{world:1});qt("C2T",21,Sf(84.1,94,-52.3,-45.2,3),{world:1});qt("B1P",5.2,[...xe(0,0,27.3,-122,-157,5),[-21.4,36.5],[-25.4,36.5],[-26.6,14.6]],{world:1});qt("C2D",15,[[122,592],[175,527],[262,557],[225,610]]);qt("C1A",20,[[425,282],[500,264],[572,252],[585,292],[515,325],[455,350],[430,345]]);qt("C1B",18,[[452,355],[540,325],[557,392],[495,408]]);qt("C1C",20,[[650,245],[843,250],[845,305],[655,307]]);qt("C1D",18,[[745,304],[868,308],[838,385],[738,368]]);qt("C1E",16,[...xe(0,0,82,17,-25,16),...xe(0,0,100,-25,17,16)],{world:1});qt("C1F",6.5,[...xe(0,0,76,13,-28,14),...xe(0,0,82,-28,13,14)],{world:1});qt("C3A",18,[[917,335],[965,343],[922,440],[878,425]]);qt("C3B",18,[[1040,370],[1082,392],[1002,462],[960,437]]);qt("C3C",18,[[855,460],[884,417],[986,438],[987,462],[965,502],[853,474]]);for(let i of["C3A","C3B","C3C"])ce[i].p=ce[i].p.map(t=>[t[0]+3.6,t[1]-4.8]);var no=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e];{let i=ce.C3A.p,t=ce.C3B.p;qt("C3M",14,[no(i[1],i[2],.42),no(t[0],t[3],.42),no(t[0],t[3],.62),no(i[1],i[2],.62)],{world:1})}qt("D1A",28,[[1e3,58],[1055,80],[1e3,178],[942,174]]);qt("D1B",28,[[1128,97],[1185,97],[1100,208],[1043,185]]);{let i=ce.D1A.p,t=ce.D1B.p;qt("D1R",5,[i[1],t[0],no(t[0],t[3],.36),no(i[1],i[2],.36)],{world:1})}qt("D1C",6,[[994,251],[1030,254],[1050,294],[1037,308],[957,287],[963,276]]);qt("SAIL",7,[[1152,252],[1180,255],[1215,338],[1198,359],[1102,312]]);qt("CANT",5,[[1055,515],[1150,472],[1168,500],[1080,552]]);qt("CAN2",4,[[1e3,590],[1065,572],[1080,590],[1010,612]]);qt("E1W",11,[[1060,873],[1162,873],[1172,1043],[1095,1043],[1062,950]]);qt("E1G",14,[[1168,943],[1422,943],[1448,1045],[1187,1045]]);qt("E1T",12,[[1100,1043],[1152,1045],[1157,1100],[1102,1100]]);qt("E1S",13,[[1152,1045],[1467,1045],[1492,1115],[1152,1115]]);qt("D2N",22,[[1322,752],[1522,752],[1560,770],[1558,820],[1490,795],[1328,795]]);qt("D2W",22,[[1328,795],[1366,795],[1350,832],[1316,832]]);qt("D2E",22,[[1490,795],[1558,820],[1585,918],[1530,905]]);qt("D2F",22,[[1455,898],[1582,915],[1597,987],[1480,985]]);qt("GL",4.4,[[525,1717],[566,1717],[566,1775],[525,1775]]);qt("GR",4.4,[[720,1717],[765,1717],[765,1775],[720,1775]]);qt("GO",5,[[345,1612],[385,1612],[382,1665],[477,1667],[477,1755],[335,1755]]);qt("SH1",4.5,[[217,1640],[305,1597],[332,1655],[247,1702]]);qt("SM1",4,[[192,685],[225,695],[187,752],[150,745]]);qt("SM2",4,[[92,1017],[140,1015],[142,1060],[97,1062]]);qt("SM3",4,[[180,1015],[225,1012],[228,1045],[183,1050]]);qt("SH2",4,[[145,1330],[180,1325],[190,1390],[155,1397]]);qt("SH3",4,[[163,1418],[200,1412],[218,1490],[180,1500]]);qt("NT",40,[[-184,34],[-160,34],[-160,54],[-184,54]],{world:1});for(let[i,t]of[["C2A",26.6],["C2D",17.2],["C1A",25],["C1B",20],["C1C",25],["C1D",20.4],["C3A",19.5],["C3B",19.8],["C3M",15]])ce[i].h=t;var He={x0:-190,z0:-240,w:420,d:480};var _n=(typeof window<"u"&&window.LITE)|0,me=(i,t,e=t)=>_n>1?e:_n?t:i;var Ov=Math.PI/180,{x0:ki,z0:cs,w:Pl,d:Cl}=He,An=2,qe=Pl/An+1,ri=Cl/An+1,un={A1:-1,AH:-1,PORCH:-1,AN:-3,B1:-3,B2:-3,BN:-3,B3:-3,B1P:-3,C2B:-6.2,C2C:-6.2,C2FL:-6.2,C2FR:-6.2,C2T:-6.2,C2A:-11,C2D:-8.6,C1E:-4.99,C1F:-4.99,C1A:-10.5,C1B:-7.5,C1C:-10.5,C1D:-8,C3A:-7.5,C3B:-7.8,C3C:-5.7,C3M:-7,D1A:-11.7,D1B:-11.7,D1R:-11.7,D1C:-11.7,SAIL:-11.7,CANT:-7,CAN2:-5.9,E1W:-2.6,E1G:-2.6,E1T:-2.6,E1S:-2.6,D2N:-3.4,D2W:-3.4,D2E:-3.4,D2F:-3.4,GL:0,GR:0,GO:0,SH1:-.1,SM1:-7.6,SM2:-4.6,SM3:-3.9,SH2:-1.6,SH3:-.8,NT:-8},Gi=-3,hs=-2.6,Dl=-5.95,Rl=.2,Kn={x0:-62.4,x1:-57.4,z0:59.4,z1:64,lo:-4.9,hi:-3,n:12},ro=[[-85,131,-1.2],[-83,108,-2.4],[-81,86,-3.6],[-71,62,-4.9],[-63,43,-5.6],[-66,18,-6.1],[-70,-5,-6.2],[-62,-29,-6.3],[-49,-47,-6.2],[-26,-59,-6],[-3,-62,-5.9],[20,-59,-5.8],[43,-46,-5.5],[58,-25,-5.2],[63,-3,-4.6],[55,20,-3.8],[44,40,-3.1],[46,64,-2.7],[52,86,-2.2],[58,110,-1.5],[62,133,-.8],[-60,155,-.5],[40,160,-.3],[-12,137,-.8],[-12,166,-.2],[-12,190,0],[-70,172,-.2],[55,180,-.1],[-121,45,-7],[-100,62,-5.4],[-145,-5,-9.5],[-152,-59,-11.5],[-130,-109,-12.5],[-87,-146,-13],[-32,-161,-13],[23,-159,-12.5],[72,-138,-11.8],[119,-108,-10.2],[144,-59,-8],[-133,40,-7.5],[-131,77,-4.9],[-117,111,-2.6],[-104,143,-1.2],[-89,177,-.1],[-120,105,-3],[94,3,-4.3],[125,22,-3.5],[73,38,-2.8],[84,-61,-6.9],[-100,10,-7.2],[-188,-238,-10],[-188,-120,-14],[-188,0,-10],[-188,80,-4.5],[-188,150,-.4],[-60,-238,-14.4],[30,-238,-14.6],[130,-238,-14],[228,-238,-12],[228,-120,-10],[228,-40,-6.5],[228,50,-4.6],[228,130,-3.6],[180,-10,-5],[190,170,-2.4],[228,200,-.4],[-188,200,Rl],[-90,205,Rl],[30,205,Rl],[120,203,-.6]],ad=(()=>{let t=ro.length,e=t+3,n=o=>o?o*Math.log(o):0,s=Array.from({length:e},()=>new Float64Array(e+1));for(let o=0;o<t;o++){let[a,l,c]=ro[o];for(let f=0;f<t;f++)s[o][f]=n(((a-ro[f][0])**2+(l-ro[f][1])**2)/100/100);s[o][o]+=6e-4,s[o][t]=s[t][o]=1,s[o][t+1]=s[t+1][o]=a/100,s[o][t+2]=s[t+2][o]=l/100,s[o][e]=c}for(let o=0;o<e;o++){let a=o;for(let l=o+1;l<e;l++)Math.abs(s[l][o])>Math.abs(s[a][o])&&(a=l);[s[o],s[a]]=[s[a],s[o]];for(let l=0;l<e;l++){if(l===o)continue;let c=s[l][o]/s[o][o];if(c)for(let f=o;f<=e;f++)s[l][f]-=c*s[o][f]}}let r=s.map((o,a)=>o[e]/o[a]);return(o,a)=>{let l=r[t]+r[t+1]*o/100+r[t+2]*a/100;for(let c=0;c<t;c++)l+=r[c]*n(((o-ro[c][0])**2+(a-ro[c][1])**2)/100/100);return l}})(),Mn=new Float32Array(qe*ri),ls=new Uint8Array(qe*ri),oo=(i,t,e,n,s)=>{for(let r=Math.max(0,Math.ceil((t-cs)/An));r<=Math.min(ri-1,Math.floor((n-cs)/An));r++)for(let o=Math.max(0,Math.ceil((i-ki)/An));o<=Math.min(qe-1,Math.floor((e-ki)/An));o++)s(ki+o*An,cs+r*An,r*qe+o)},kv=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n},Gv=(i,t,e)=>{let n=1e9;for(let s=0,r=i.length-1;s<i.length;r=s++){let o=i[r],a=i[s],l=a[0]-o[0],c=a[1]-o[1],f=Math.min(1,Math.max(0,((t-o[0])*l+(e-o[1])*c)/(l*l+c*c||1)));n=Math.min(n,Math.hypot(o[0]+l*f-t,o[1]+c*f-e))}return n},ld=(i,t,e)=>{let n=i.map(r=>r[0]),s=i.map(r=>r[1]);oo(Math.min(...n)-t,Math.min(...s)-t,Math.max(...n)+t,Math.max(...s)+t,(r,o,a)=>{if(kv(i,r,o))e(a,0,r,o);else if(t){let l=Gv(i,r,o);l<=t&&e(a,l,r,o)}})};{oo(ki,cs,ki+Pl,cs+Cl,(n,s,r)=>{Mn[r]=ad(n,s),Math.min(n-ki,ki+Pl-n,s-cs,cs+Cl-s)<5&&(ls[r]=1)}),_i.forEach((n,s)=>s!==1&&ld(n,1,r=>ls[r]=1));let i=new Float32Array(qe*ri).fill(1e9);for(let n of gn){if(n.name==="street")continue;let s=n.w/2+(n.walk||.5)+1,r=n.p;if(r.length<9){let a=[];for(let l=1;l<r.length;l++)for(let c=0;c<1;c+=.05)a.push([r[l-1][0]+(r[l][0]-r[l-1][0])*c,r[l-1][1]+(r[l][1]-r[l-1][1])*c]);a.push(r[r.length-1]),r=a}let o=r.map(a=>ad(...a));for(let a=0;a<6;a++)o=o.map((l,c)=>(o[Math.max(0,c-3)]+l+o[Math.min(o.length-1,c+3)])/3);r.forEach((a,l)=>oo(a[0]-s,a[1]-s,a[0]+s,a[1]+s,(c,f,m)=>{let p=Math.hypot(c-a[0],f-a[1])+(n.name==="loop"?0:2.5);p<s+(n.name==="loop"?0:2.5)&&p<i[m]&&(i[m]=p,Mn[m]=o[l],ls[m]=1)}))}let t=(n,s,r=1.3,o)=>ld(n,r,(a,l)=>{(l||o)&&ls[a]||(ls[a]=2,Mn[a]=s)}),e=(n,s,r,o)=>[[n,s],[r,s],[r,o],[n,o]];t(so,hs),t(xe(0,0,50.4,0,360,72),Gi,0),t(e(-49,0,-20,60),Gi),t(e(-56.5,58.4,34,67.5),Gi,0),t(xe(...wi.c,19.6,0,360,48),-1,0),t([[-22,77],[-6,80],[6,113],[-26,113]],-1,0),t(e(-34,184,12,199),0),t(e(74,40,176,104),hs-.1,0,1);for(let n in ce)un[n]!=null&&!"E1 D2".includes(n.slice(0,2))&&t(ce[n].p,un[n]);for(let n in ce)"E1 D2".includes(n.slice(0,2))&&t(ce[n].p,un[n]);t(xe(0,0,79.6,-78,-39,20).concat(xe(0,0,70,-39,-78,20)),-6.3,0),oo(-62,-90,40,-60,(n,s,r)=>{let o=Math.hypot(n,s),a=Math.atan2(n,-s)/Ov;o>70&&o<74.9&&a>-30&&a<16&&(ls[r]=2,Mn[r]=Dl+Math.max(0,o-71.4)/3.5*.9-(o>71.4?.06:0))}),oo(Kn.x0-2,Kn.z0-2,Kn.x1,Kn.z1+2,(n,s,r)=>{ls[r]=2,Mn[r]=Kn.lo+Math.max(0,(n-Kn.x0)/(Kn.x1-Kn.x0))*(Kn.hi-Kn.lo)-(n>Kn.x0+.5?.2:0)}),oo(ki,201,ki+Pl,cs+Cl,(n,s,r)=>{ls[r]=2,Mn[r]=Rl});for(let n=0;n<260;n++)for(let s=1;s<ri-1;s++)for(let r=1+(s+n&1);r<qe-1;r+=2){let o=s*qe+r;ls[o]||(Mn[o]+=((Mn[o-1]+Mn[o+1]+Mn[o-qe]+Mn[o+qe])/4-Mn[o])*1.75)}}var cd=Mn;function Xe(i,t){let e=Math.min(qe-1.001,Math.max(0,(i-ki)/An)),n=Math.min(ri-1.001,Math.max(0,(t-cs)/An)),s=e|0,r=n|0,o=e-s,a=n-r,l=r*qe+s;return(Mn[l]*(1-o)+Mn[l+1]*o)*(1-a)+(Mn[l+qe]*(1-o)+Mn[l+qe+1]*o)*a}var fs={v:null},be=(i,t)=>{let e=fs.v;fs.v=i;try{return t()}finally{fs.v=e}},ao=()=>{let i=[];return i.push=(...t)=>{for(let e of t)e.l=fs.v,Array.prototype.push.call(i,e);return i.length},i};var ai=fe,Ll=new O(.55,.62,.6).normalize(),us={uVis:{value:null},uV0:{value:new O},uV1:{value:new O(1,1,1)},uSunDir:{value:Ll},uFogSun:{value:new O(.98,.94,.86)},uBounce:{value:new O(.17,.155,.125)},uTime:{value:0},tN:{value:null},tN3:{value:null},tHill:{value:null},uHill:{value:new Ne(He.x0-An/2,He.z0-An/2,1/(qe*An),1/(ri*An))}};{let i=us.tHill.value=new ii(Uint16Array.from(cd,Ku.toHalfFloat),qe,ri,to,Jn);i.minFilter=i.magFilter=De,i.unpackAlignment=2,i.needsUpdate=!0}var fd=function(i){Object.assign(i.uniforms,us)};Fi.prototype.onBeforeCompile=fd;ai.common+=`
varying vec3 vWPos; uniform highp sampler2D tHill; uniform highp vec4 uHill; float hill( vec2 p ) { return texture2D( tHill, ( p - uHill.xy ) * uHill.zw ).r; }
`;ai.worldpos_vertex=`
vec4 worldPosition = wp_;
`;ai.project_vertex=`
vec4 wp_ = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
  mat4 im_ = instanceMatrix; float il_ = im_[ 0 ][ 3 ]; im_[ 0 ][ 3 ] = 0.0; wp_ = im_ * wp_; /* plants carry the level they stand on in an unused place of their matrix */
#endif
wp_ = modelMatrix * wp_; vWPos = wp_.xyz;
#if defined( LIFT_A )
  vWPos.y -= aL;
#elif ! defined( NOBEND )
#ifdef USE_INSTANCING
  wp_.y += il_ != 0.0 ? il_ - 1000.0 : hill( wp_.xz );
#else
  wp_.y += hill( wp_.xz );
#endif
#endif
vec4 mvPosition = viewMatrix * wp_; gl_Position = projectionMatrix * mvPosition;
`;ai.fog_pars_fragment+=`
uniform highp sampler3D uVis; uniform vec3 uV0; uniform vec3 uV1; uniform vec3 uSunDir; uniform vec3 uFogSun; uniform vec3 uBounce;
float skyVis( vec3 p, vec3 n ) { vec3 q = ( p + n * 1.7 - uV0 ) / uV1; q.y = clamp( q.y, 0.04, 0.96 );
  if ( q.x < 0.0 || q.z < 0.0 || q.x > 1.0 || q.z > 1.0 ) return 1.0; return texture( uVis, vec3( q.x, q.z, q.y ) ).r; }
`;ai.fog_fragment=`
#ifdef USE_FOG
{ vec3 fd = vWPos - cameraPosition; float fl = length( fd ); fd /= max( fl, 0.001 );
  float ff = 1.0 - exp( - max( fl - 25.0, 0.0 ) * fogDensity );
  gl_FragColor.rgb = mix( gl_FragColor.rgb, mix( fogColor, uFogSun, pow( max( dot( fd, uSunDir ), 0.0 ), 6.0 ) * 0.55 ), ff ); }
#endif
`;ai.aomap_fragment+=`
#ifdef STANDARD
{ vec3 nW_ = inverseTransformDirection( geometryNormal, viewMatrix ); float sv = skyVis( vWPos, nW_ );
  reflectedLight.indirectDiffuse *= mix( 0.14, 1.0, sv );
  reflectedLight.indirectDiffuse += diffuseColor.rgb * uBounce * ( 0.55 - 0.45 * nW_.y ) * ( 0.35 + 0.65 * sv );
  reflectedLight.indirectSpecular *= 0.12 + 0.88 * smoothstep( 0.05, 0.85, sv ); }
#endif
`;ai.shadowmap_pars_fragment=ai.shadowmap_pars_fragment.replace("float texture2DCompare(",`
${_n?"#define SOFT4":""}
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
float texture2DCompare(`);{let i=ai.lights_fragment_begin,t=i.indexOf("#pragma unroll_loop_start",i.indexOf("DirectionalLightShadow directionalLightShadow;")),e="#pragma unroll_loop_end",n=i.indexOf(e,t)+e.length;ai.lights_fragment_begin=i.slice(0,t)+`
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
`+i.slice(n)}ai.tonemapping_pars_fragment=ai.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`
vec3 CustomToneMapping( vec3 color ) { color = max( AgXToneMapping( color ), vec3( 0.0 ) );
  float l = dot( color, vec3( 0.2126, 0.7152, 0.0722 ) ); color = max( mix( vec3( l ), color, 1.32 ), vec3( 0.0 ) );
  return clamp( pow( color, vec3( 1.16 ) ) * 1.12, 0.0, 1.0 ); }`);var Vv=`
uniform sampler2D tN; uniform highp sampler3D tN3; uniform float uTime;
/* zT: same look as zF but read from a small stored cube, much cheaper; use zF where bumps are made from it */
float zS( vec3 x ) { vec3 i = floor( x ), f = x - i; f = f * f * ( 3.0 - 2.0 * f ); return texture( tN3, ( i + f + 0.5 ) / 32.0 ).r; }
float zT( vec3 p ) { return 0.6 * zS( p ) + 0.4 * zS( p * 2.17 + 3.1 ); }
float zh3( vec3 p ) { p = fract( p * 0.3183099 + 0.1 ); p *= 17.0; return fract( p.x * p.y * p.z * ( p.x + p.y + p.z ) ); }
${_n?`float zN( vec3 x ) { return zS( x ); }
float zNslow`:"float zN"}( vec3 x ) { vec3 i = floor( x ), f = fract( x ); f = f * f * ( 3.0 - 2.0 * f );
  return mix( mix( mix( zh3( i ), zh3( i + vec3( 1, 0, 0 ) ), f.x ), mix( zh3( i + vec3( 0, 1, 0 ) ), zh3( i + vec3( 1, 1, 0 ) ), f.x ), f.y ),
    mix( mix( zh3( i + vec3( 0, 0, 1 ) ), zh3( i + vec3( 1, 0, 1 ) ), f.x ), mix( zh3( i + vec3( 0, 1, 1 ) ), zh3( i + vec3( 1, 1, 1 ) ), f.x ), f.y ), f.z ); }
float zF( vec3 p ) { return 0.6 * zN( p ) + 0.4 * zN( p * 2.17 + 3.1 ); }
`;function Me(i,t,e={}){return i.onBeforeCompile=n=>{fd(n),Object.assign(n.uniforms,e.uniforms||{});let s=e.vars||"";n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+(e.lift?`#define LIFT_A
attribute float aL;
`:"")+s+(e.vertPars||"")),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+Vv+s+(e.fragPars||""));let r=o=>"#include <"+o+">";for(let[o,a]of e.vert||[])n.vertexShader=n.vertexShader.replace(r(o),()=>a.includes("@")?a.replace("@",r(o)):r(o)+`
{
`+a+`
}
`);for(let[o,a]of e.frag||[])n.fragmentShader=n.fragmentShader.replace(r(o),()=>a.includes("@")?a.replace("@",r(o)):r(o)+`
{
`+a+`
}
`)},i.customProgramCacheKey=()=>t,i}var Bl=7,ne=()=>(Bl=Bl*16807%2147483647,(Bl-1)/2147483646),at=(i,t)=>i+(t-i)*ne(),hd=i=>Bl=i,ye=(i,t,e)=>Math.min(e,Math.max(t,i)),oi=(i,t,e)=>i+(t-i)*e,Vi=(i,t,e)=>{let n=ye((e-i)/(t-i),0,1);return n*n*(3-2*n)};function En(i,t,e,n={}){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d",{willReadFrequently:!!n.read}),i,t,s);let r=new fl(s);return n.linear||(r.colorSpace=Qe),r.anisotropy=me(n.aniso??8,2),r.onUpdate=()=>{r.image=null,s.width=s.height=1},n.repeat!==!1&&(r.wrapS=r.wrapT=gi),r}function Xv(i,t){let e=Float32Array.from({length:t*t},ne),n=new Float32Array(i*i);for(let s=0;s<i;s++)for(let r=0;r<i;r++){let o=r/i*t,a=s/i*t,l=o|0,c=a|0,f=o-l,m=a-c;f=f*f*(3-2*f),m=m*m*(3-2*m);let p=(A,g)=>e[(c+g)%t*t+(l+A)%t];n[s*i+r]=oi(oi(p(0,0),p(1,0),f),oi(p(0,1),p(1,1),f),m)}return n}function ud(){let t=new Uint8Array(262144),e=(...a)=>{let l=a.map(m=>Xv(256,m)),c=a.map((m,p)=>.55**p),f=c.reduce((m,p)=>m+p);return m=>l.reduce((p,A,g)=>p+A[m]*c[g],0)/f},n=[e(32,64,128),e(16,32,64,128),e(6,12,24,48),e(64,128)];for(let a=0;a<256*256;a++)for(let l=0;l<4;l++)t[a*4+l]=ye((n[l](a)-.5)*1.7+.5,0,1)*255;let s=new ii(t,256,256);s.wrapS=s.wrapT=gi,s.magFilter=De,s.minFilter=Js,s.generateMipmaps=!0,s.anisotropy=me(4,1),s.needsUpdate=!0,s.onUpdate=()=>s.image=null,us.tN.value=s;let r=new Uint8Array(32768);for(let a=0;a<32768;a++)r[a]=ne()*255;let o=new Ys(r,32,32,32);return o.format=to,o.type=ni,o.minFilter=o.magFilter=De,o.wrapS=o.wrapT=o.wrapR=gi,o.unpackAlignment=1,o.needsUpdate=!0,o.onUpdate=()=>o.image=null,us.tN3.value=o,s}var Tf={};function Ee(i,t){let e=i+!!t;if(Tf[e])return Tf[e];let n=Tf[e]=new an;return n.onUpdate=()=>n.image=null,n.wrapS=n.wrapT=gi,n.anisotropy=me(8,2),t&&(n.colorSpace=Qe),n.ready=new Promise(s=>{let r=new Image;r.onload=()=>{n.image=r,n.needsUpdate=!0,s(n)},r.onerror=()=>s(n),r.src=window.TEX[i]}),Ee.all.push(n.ready),n}Ee.all=[];function dd(i,t,e,n,s,r,o){i.save(),i.translate(t,e),i.rotate(r);let a=i.createLinearGradient(0,-s,0,s);a.addColorStop(0,o[0]),a.addColorStop(.48,o[1]),a.addColorStop(.52,o[2]),a.addColorStop(1,o[0]),i.fillStyle=a,i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(n*.25,-s,n*.7,-s*.85,n,0),i.bezierCurveTo(n*.7,s*.85,n*.25,s,0,0),i.fill(),i.strokeStyle="rgba(225,235,160,.35)",i.lineWidth=Math.max(1,s*.07),i.beginPath(),i.moveTo(0,0),i.lineTo(n*.95,0),i.stroke(),i.restore()}var Pf=(i,t,e)=>{let n=s=>`hsl(${i+at(-7,7)},${t}%,${ye(e+s,4,80)}%)`;return[n(-4),n(0),n(4)]},lo=(i,t,e,n=95,s=74,r=19)=>En(me(512,256),me(512,256),o=>{_n&&o.scale(.5,.5);for(let a=0;a<n;a++){let l=a/n,c=at(0,6.28),f=Math.sqrt(ne())*175;dd(o,256+Math.cos(c)*f,256+Math.sin(c)*f,at(.75,1.1)*s,at(.8,1.15)*r,c+at(-1.1,1.1),Pf(i,t,e-9+l*15))}},{repeat:!1}),pd=()=>En(512,512,i=>{for(let t=0;t<26;t++){let e=at(20,492),n=-5,s=at(200,500),r=0;for(;n<s;){let o=e+at(-5,5),a=n+at(10,17);i.strokeStyle="#3c4a22",i.lineWidth=2,i.beginPath(),i.moveTo(e,n),i.lineTo(o,a),i.stroke(),e=o,n=a,dd(i,e,n,at(20,34),at(7,11),(r++%2?.5:2.6)+at(-.5,.5),Pf(92,44,24+at(-7,9)))}}},{repeat:!1}),md=()=>En(256,1024,i=>{for(let t=0;t<78;t++){let e=t/78,n=1010-e*985,s=235*Math.sin(Math.PI*Math.min(1,.16+e*.86))**.7+14,r=Pf(82,38,25+at(-5,8));i.strokeStyle=r[1],i.lineWidth=6.5,i.lineCap="round",i.beginPath(),i.moveTo(2,n),i.quadraticCurveTo(s*.55,n-22,s,n-6+at(-10,26)),i.stroke()}i.fillStyle="#8b8a4c",i.fillRect(0,0,7,1024)},{repeat:!1});var Mi=.35,{x0:Wi,z0:Ss,w:Xi,d:ds}=He,Be=Math.round(Xi/Mi),Qi=Math.round(ds/Mi),Ei=Be*Qi,Ts=1e6;function nr(i){let t=document.createElement("canvas");t.width=Be,t.height=Qi;let e=t.getContext("2d",{willReadFrequently:!0});e.scale(1/Mi,1/Mi),e.translate(-Wi,-Ss),e.fillStyle=e.strokeStyle="#fff",e.lineJoin=e.lineCap="round",i({q:e,poly:(r,o)=>{e.globalCompositeOperation=o?"destination-out":"source-over",e.beginPath(),r.forEach((a,l)=>l?e.lineTo(a[0],a[1]):e.moveTo(a[0],a[1])),e.closePath(),e.fill(),e.globalCompositeOperation="source-over"},line:(r,o,a)=>{e.lineWidth=o,e.lineCap=a||"butt",e.beginPath(),r.forEach((l,c)=>c?e.lineTo(l[0],l[1]):e.moveTo(l[0],l[1])),e.stroke()}});let n=e.getImageData(0,0,Be,Qi).data;t.width=t.height=1;let s=new Float32Array(Ei);for(let r=0;r<Ei;r++)s[r]=n[r*4+3]/255;return s}function gd(i){let t=Math.max(Be,Qi),e=new Int32Array(t),n=new Float32Array(t+1),s=new Float32Array(t),r=(o,a,l)=>{for(let f=0;f<o;f++)s[f]=a(f);let c=0;e[0]=0,n[0]=-Ts*Ts,n[1]=Ts*Ts;for(let f=1;f<o;f++){let m;do{let p=e[c];m=(s[f]+f*f-s[p]-p*p)/(2*f-2*p)}while(m<=n[c]&&--c>-1);c++,e[c]=f,n[c]=m,n[c+1]=Ts*Ts}c=0;for(let f=0;f<o;f++){for(;n[c+1]<f;)c++;l(f,(f-e[c])**2+s[e[c]])}};for(let o=0;o<Be;o++)r(Qi,a=>i[a*Be+o],(a,l)=>i[a*Be+o]=l);for(let o=0;o<Qi;o++)r(Be,a=>i[o*Be+a],(a,l)=>i[o*Be+a]=l);return i}function Cf(i){let t=new Float32Array(Ei);for(let e=0;e<2;e++){for(let n=1;n<Ei-1;n++)t[n]=(i[n-1]+2*i[n]+i[n+1])/4;for(let n=Be;n<Ei-Be;n++)i[n]=(t[n-Be]+2*t[n]+t[n+Be])/4}return i}function Xo(i){let t=new Float32Array(Ei),e=new Float32Array(Ei);for(let n=0;n<Ei;n++)t[n]=i[n]>.5?0:Ts,e[n]=i[n]>.5?Ts:0;gd(t),gd(e);for(let n=0;n<Ei;n++)t[n]=ye((Math.sqrt(t[n])-Math.sqrt(e[n])+(i[n]>.5?.5:-.5))*Mi,-30,30);return Cf(t)}var co=i=>{let t=Int16Array.from(i,e=>e*1e3);return(e,n)=>{let s=ye((e-Wi)/Mi-.5,0,Be-1.01),r=ye((n-Ss)/Mi-.5,0,Qi-1.01),o=s|0,a=r|0,l=s-o,c=r-a,f=a*Be+o;return oi(oi(t[f],t[f+1],l),oi(t[f+Be],t[f+Be+1],l),c)/1e3}};function Ad(i,t){let e=Xo(nr(R=>{gn.forEach(K=>R.line(K.p,K.w)),_i.forEach(K=>R.poly(K)),bl.forEach(K=>R.poly(K,!0))})),n=Xo(nr(R=>{gn.forEach(V=>V.walk&&R.line(V.p,V.w+V.walk*2)),Sl.forEach(V=>V.poly?R.poly(V.poly):R.line(V.p,V.w));let K=_i[0];R.q.lineWidth=5,R.q.beginPath(),K.forEach((V,lt)=>lt?R.q.lineTo(...V):R.q.moveTo(...V)),R.q.closePath(),R.q.stroke(),[io,Vo,bf].forEach(V=>R.poly(V,!0))})),s=Xo(nr(R=>Tl.forEach(K=>K.poly?R.poly(K.poly):R.line(K.p,K.w)))),r=Xo(nr(R=>R.poly(so))),o=new Set(["PORCH","SAIL","SH1","SH2","SH3","CAN2"]),a=Xo(nr(R=>{for(let K in ce)o.has(K)||R.poly(ce[K].p)})),l=nr(R=>{gn.forEach(K=>K.edge&&R.line(K.p,K.w+3)),R.poly(_i[0]),R.q.lineWidth=3;for(let K of[io,_i[0]])R.q.beginPath(),K.forEach((V,lt)=>lt?R.q.lineTo(...V):R.q.moveTo(...V)),R.q.closePath(),R.q.stroke();R.poly(xe(0,0,29,0,360,48),!0)}),c=nr(R=>{R.q.fillRect(Wi,Ss,Xi,ds),R.poly(mn([...gn[1].p.filter((K,V)=>V%12===0),tn(1300,640),tn(1640,720),tn(1660,1080),tn(1730,1790),tn(200,1810),tn(160,1500),tn(100,1200),tn(70,1e3)],!0,6),!0)});Cf(c),Cf(c);let f=R=>ye(R/12+.5,0,1)*255,m=(...R)=>{let K=new Uint8Array(Ei*4);for(let lt=0;lt<Ei;lt++)for(let I=0;I<4;I++)K[lt*4+I]=R[I](lt);let V=new ii(K,Be,Qi);return V.magFilter=V.minFilter=De,V.needsUpdate=!0,V.onUpdate=()=>V.image=null,V},p=m(R=>f(e[R]),R=>f(n[R]),R=>f(s[R]),R=>f(r[R])),A=m(R=>f(a[R]),R=>l[R]*255,R=>c[R]*255,()=>255),g={uT1:{value:p},uT2:{value:A},uB0:{value:new mt(Wi,Ss)},uBS:{value:new mt(Xi,ds)}},h={road:co(e),cream:co(n),cob:co(s),field:co(r),bld:co(a),wild:co(c),U:g,levels:[]};h.up=(R,K)=>{let V=0;for(let lt of h.levels){let I=lt(R,K);I>V&&(V=I)}return V};let u=Ee("pave",1),d=Ee("paveN"),x=Ee("asphalt2",1),v=Ee("asphalt2N"),y=Ee("moss",1),E=Ee("grass",1),b=Ee("grassN"),T=Ee("asphalt",1),C=Ee("asphaltN"),_=Ee("soil",1),M=`uniform sampler2D uT1; uniform sampler2D uT2; uniform vec2 uB0; uniform vec2 uBS;
    vec4 sd( sampler2D t, vec2 p ) { return texture2D( t, ( p - uB0 ) / uBS ); }
    vec3 two( sampler2D t, vec2 u, float n ) { return mix( texture2D( t, u ).rgb, texture2D( t, mat2( 0.8, 0.6, -0.6, 0.8 ) * u * 0.73 + 0.37 ).rgb, smoothstep( 0.35, 0.65, n ) ); }
    vec3 slabs( sampler2D t, vec2 p ) { return texture2D( t, p / 2.4 ).rgb; }
`,H="{ vec2 hp = vWPos.xz; vec2 hs = vec2( hill( hp + vec2( 1.5, 0.0 ) ) - hill( hp - vec2( 1.5, 0.0 ) ), hill( hp + vec2( 0.0, 1.5 ) ) - hill( hp - vec2( 0.0, 1.5 ) ) ) / 3.0; vec3 nw = normalize( vec3( gN.x * gK - hs.x, 1.0, - gN.y * gK - hs.y ) ); normal = normalize( ( viewMatrix * vec4( nw, 0.0 ) ).xyz ); }",N=Me(new Yt({roughness:.9}),"road",{uniforms:{...g,tA:{value:T},tAN:{value:C},tP:{value:u},tA2:{value:x},tA2N:{value:v}},fragPars:M+"uniform sampler2D tA2; uniform sampler2D tA2N; uniform sampler2D tA; uniform sampler2D tAN; uniform sampler2D tP; float gR; vec2 gN; float gK;",frag:[["map_fragment",`vec2 p = vWPos.xz; vec4 a = sd( uT1, p ) * 12.0 - 6.0, b = sd( uT2, p ); vec4 n = texture2D( tN, p / 23.0 ), n2 = texture2D( tN, p / 5.0 );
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
roughnessFactor = gR;`],["normal_fragment_maps",H]]});h.pave=[u,d];let nt=Me(new Yt({roughness:.95}),"land",{uniforms:{...g,tMo:{value:y},tG:{value:E},tGN:{value:b},tP:{value:u},tPN:{value:d},tS:{value:_}},fragPars:M+"uniform sampler2D tMo; uniform sampler2D tG; uniform sampler2D tGN; uniform sampler2D tP; uniform sampler2D tPN; uniform sampler2D tS; float gO; float gR; vec2 gN; float gK;",frag:[["map_fragment",`vec2 p = vWPos.xz; vec4 a = sd( uT1, p ) * 12.0 - 6.0, b = sd( uT2, p ); bool inB = all( greaterThan( p, uB0 + 0.5 ) ) && all( lessThan( p, uB0 + uBS - 0.5 ) );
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
roughnessFactor = gR;`],["normal_fragment_maps","if ( gO < 0.5 ) "+H]]}),B=(R,K,V,lt,I,et)=>{let W=new $e(V,lt);W.rotateX(-Math.PI/2),W.translate(I,K,et);let S=new ee(W,R);return S.receiveShadow=!0,S.renderOrder=2,i.add(S),S},L=Wi+Xi/2,U=Ss+ds/2,X=(R,K,V)=>{let lt=B(R,K,Xi,ds,L,U),I=new $e(Xi,ds,qe-1,ri-1),et=[];I.rotateX(-Math.PI/2),I.translate(L,K,U);for(let W=0;W<ri-1;W++)for(let S=0;S<qe-1;S++)if(V(h.road(Wi+(S+.5)*An,Ss+(W+.5)*An))){let w=W*qe+S,G=w+1,j=w+qe,Y=j+1;et.push(w,j,G,j,Y,G)}I.setIndex(et),lt.geometry.dispose(),lt.geometry=I};X(N,0,R=>R<2),X(nt,.15,R=>R>-2);{let R=(S,w)=>{let G=[];for(let Y=-1300;Y<-w-1;Y+=26)G.push(S+Y);let j=Math.round(w*2/4);for(let Y=0;Y<=j;Y++)G.push(S-w+w*2*Y/j);for(let Y=w+26;Y<=1326;Y+=26)G.push(S+Y);return G},K=R(L,Xi/2-.25),V=R(U,ds/2-.25),lt=[],I=[];for(let S of V)for(let w of K){let G=Math.max(Math.abs(w-L)-Xi/2,Math.abs(S-U)-ds/2,0),j=Vi(180,1200,G);lt.push(w,.13+j*(26+34*Math.sin(w*.0041+1)*Math.cos(S*.0037)+16*Math.sin(w*.011+S*.009)),S)}for(let S=0;S<V.length-1;S++)for(let w=0;w<K.length-1;w++){if(Math.abs((K[w]+K[w+1])/2-L)<Xi/2-.3&&Math.abs((V[S]+V[S+1])/2-U)<ds/2-.3)continue;let G=S*K.length+w,j=G+K.length;I.push(G,j,G+1,j,j+1,G+1)}let et=new Ae;et.setAttribute("position",new Qt(lt,3)),et.setIndex(I),et.computeVertexNormals();let W=new ee(et,nt);W.receiveShadow=!0,i.add(W)}for(let R of[-1,1]){let K=new Yt({color:5591631,roughness:.95});B(K,.19,600,14,R<0?Wi-300:Wi+Xi+300,214.5)}let Q=e,q=new Map,rt=new Map,ot=(R,K,V)=>(K*Be+R)*2+V,dt=(R,K,V)=>{let lt=ot(R,K,V);if(!rt.has(lt)){let I=Q[K*Be+R],et=V?Q[(K+1)*Be+R]:Q[K*Be+R+1],W=I/(I-et);rt.set(lt,[Wi+(R+.5+(V?0:W))*Mi,Ss+(K+.5+(V?W:0))*Mi])}return lt};for(let R=2;R<Qi-3;R++)for(let K=2;K<Be-3;K++){let V=R*Be+K,lt=Q[V]<0,I=Q[V+1]<0,et=Q[V+Be+1]<0,W=Q[V+Be]<0;if(lt===I&&I===et&&et===W)continue;let S=()=>dt(K,R,0),w=()=>dt(K+1,R,1),G=()=>dt(K,R+1,0),j=()=>dt(K,R,1),Y=(Et,pt)=>q.set(Et,pt),ut=lt*8+I*4+et*2+W*1;({1:()=>Y(j(),G()),2:()=>Y(G(),w()),3:()=>Y(j(),w()),4:()=>Y(w(),S()),5:()=>{Y(w(),S()),Y(j(),G())},6:()=>Y(G(),S()),7:()=>Y(j(),S()),8:()=>Y(S(),j()),9:()=>Y(S(),G()),10:()=>{Y(S(),j()),Y(G(),w())},11:()=>Y(S(),w()),12:()=>Y(w(),j()),13:()=>Y(w(),G()),14:()=>Y(G(),j())})[ut]()}let Z=[],F=[],vt=[],Pt=[],Mt=new Set(q.keys()),Ut=new Set(q.values()),Lt=[...[...Mt].filter(R=>!Ut.has(R)),...Mt];for(let R of Lt){if(!q.has(R))continue;let K=R,V=[rt.get(K)];for(;q.has(K);){let W=q.get(K);q.delete(K),K=W,V.push(rt.get(K))}if(V.length<8)continue;let lt=K===R,I=[];for(let W=0;W<V.length;W+=2)I.push(V[W]);I[I.length-1]!==V[V.length-1]&&I.push(V[V.length-1]);for(let W=0;W<2;W++)I=I.map((S,w)=>w&&w<I.length-1?[(I[w-1][0]+2*S[0]+I[w+1][0])/4,(I[w-1][1]+2*S[1]+I[w+1][1])/4]:S);lt&&(I[I.length-1]=I[0]);let et=0;for(let W=0;W<I.length;W++){let S=I[Math.max(0,W-1)],w=I[Math.min(I.length-1,W+1)],G=w[0]-S[0],j=w[1]-S[1],Y=Math.hypot(G,j)||1,ut=j/Y,Et=-G/Y,pt=I[W];h.road(pt[0]+ut*.4,pt[1]+Et*.4)<h.road(pt[0]-ut*.4,pt[1]-Et*.4)&&(ut=-ut,Et=-Et),W&&(et+=Math.hypot(pt[0]-I[W-1][0],pt[1]-I[W-1][1]));let At=Z.length/3;for(let[yt,Ht,ct,Kt]of[[-.05,-.02,-1,0],[-.03,.15,-1,.2],[-.02,.165,-.4,1],[.16,.165,0,1],[.17,.1,1,.3]]){Z.push(pt[0]+ut*yt,Ht,pt[1]+Et*yt);let Ft=Math.hypot(ct,Kt);F.push(ut*ct/Ft,Kt/Ft,Et*ct/Ft),vt.push(et,l[ye(Math.round((pt[1]-Ss)/Mi),0,Qi-1)*Be+ye(Math.round((pt[0]-Wi)/Mi),0,Be-1)])}if(W)for(let yt=0;yt<4;yt++){let Ht=At+yt,ct=Ht-5;Pt.push(ct,ct+1,Ht,Ht,ct+1,Ht+1)}}}let Rt=new Ae;Rt.setAttribute("position",new Qt(Z,3)),Rt.setAttribute("normal",new Qt(F,3)),Rt.setAttribute("uv",new Qt(vt,2)),Rt.setIndex(Pt);let Gt=new ee(Rt,Me(new Yt({roughness:.85,side:ge}),"kerb",{uniforms:{tC:{value:Ee("conc",1)}},fragPars:"uniform sampler2D tC;",vars:"varying vec2 vK;",vert:[["begin_vertex","vK = uv;"]],frag:[["map_fragment","float n = zT( vWPos * 9.0 ), q = fract( vK.x / 1.2 ), w = fwidth( vK.x ) + 0.01; float bw = smoothstep( 0.0, w, q ) * smoothstep( 0.5 + w, 0.5, q ); vec3 c = mix( vec3( 0.42, 0.40, 0.38 ), mix( vec3( 0.045 ), vec3( 0.74 ), bw ), step( 0.5, vK.y ) ); vec3 cc = texture2D( tC, vec2( vK.x * 0.45, ( vWPos.y + vWPos.x * 0.2 ) * 0.45 ) ).rgb / vec3( 0.315, 0.296, 0.248 ); float chip = smoothstep( 0.60, 0.72, zT( vWPos * 5.0 + 9.0 ) ) * step( 0.5, vK.y ); c = mix( c, vec3( 0.36, 0.34, 0.31 ), chip * 0.7 ); diffuseColor.rgb = c * mix( vec3( 1.0 ), cc, 0.8 ) * ( 0.72 + 0.4 * n ) + 0.008;"],["normal_fragment_begin",`@
normal = normalize( vNormal );`]]}));Gt.receiveShadow=!0,i.add(Gt);{let R=[],K=[];for(let I of gn){if(!I.dash)continue;let et=0;for(let W=1;W<I.p.length;W++){let S=I.p[W-1],w=I.p[W],G=Math.hypot(w[0]-S[0],w[1]-S[1]),j=Math.ceil(G/.75),Y=(w[0]-S[0])/G,ut=(w[1]-S[1])/G;for(let Et=0;Et<j;Et++){let pt=G*Et/j,At=G*(Et+1)/j;if((et+pt)%6<2.6||Math.hypot(S[0],S[1])<72){let yt=R.length/3;for(let[Ht,ct]of[[pt,-.07],[pt,.07],[At+.01,.07],[At+.01,-.07]])R.push(S[0]+Y*Ht-ut*ct,.02,S[1]+ut*Ht+Y*ct);K.push(yt,yt+1,yt+2,yt,yt+2,yt+3)}}et+=G}}let V=new Ae;V.setAttribute("position",new Qt(R,3)),V.setAttribute("normal",new Qt(R.map((I,et)=>et%3===1?1:0),3)),V.setIndex(K);let lt=new ee(V,new Yt({color:13223874,roughness:.75,side:ge,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));lt.receiveShadow=!0,i.add(lt)}return e=n=s=r=a=l=c=Q=null,q.clear(),rt.clear(),h}var Ke=(i,t,e)=>[i,t,e],Il=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],vd=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Wv=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],z={white:[.8,.795,.775],cream:[.66,.625,.57],grey:[.36,.345,.33],dark:[.105,.1,.105],mid:[.22,.212,.212],lime:[.012,.36,.045],stone:[.27,.255,.235],conc:[.47,.45,.42],frame:[.72,.72,.71],black:[.02,.02,.022],teal:[.05,.16,.15],wood:[.2,.105,.05],blue:[.02,.1,.55],green:[.16,.26,.215],roofw:[.74,.745,.74],slate:[.27,.32,.36],step:[.115,.115,.12],royal:[.01,.04,.2],limeb:[.4,.6,.01],aqua:[.004,.33,.32],awn:[.004,.16,.075],tile:[.17,.235,.125],brick:[.27,.075,.045],blueg:[.03,.075,.17],block:[.37,.355,.335],cap:[.64,.61,.55],rubble:Object.assign([1,1,1],{mat:"stone"})},sr=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[],this.l=[]}quad(t,e,n,s,r,o,a){let l=this.p.length/3,c=Wv(vd(Il(e,t),Il(n,t)),r)>0;for(let f of[t,e,n,s]){let m=fs.v??Xe(f[0],f[2]);this.p.push(f[0],f[1]+m,f[2]),this.l.push(m)}for(let f=0;f<4;f++)this.n.push(...r),this.c.push(...a||z.white);this.u.push(...o||[0,0,1,0,1,1,0,1]),c?this.i.push(l,l+1,l+2,l,l+2,l+3):this.i.push(l,l+2,l+1,l,l+3,l+2)}geo(){let t=new Ae;return t.setAttribute("position",new Qt(this.p,3)),t.setAttribute("normal",new Qt(this.n,3)),t.setAttribute("uv",new Qt(this.u,2)),t.setAttribute("color",new Qt(this.c,3)),t.setAttribute("aL",new Qt(this.l,1)),t.setIndex(this.i),t}},ps=class{constructor(){this.wall=new sr,this.glass=new sr,this.lawn=new sr,this.metal=new sr,this.stone=new sr}},vn={},xd=i=>vn[i]||(vn[i]=new ps),Zn=ao(),Wo=ao();function gt(i,t,e,n,s,r,o,a,l=0,c=a&&a.mat||"wall"){if(fs.v==null&&s<=7&&o<=7)return be(Xe(t,n),()=>gt(i,t,e,n,s,r,o,a,l,c));let f=Math.cos(l),m=Math.sin(l),p=(d,x,v)=>Ke(t+d*f+v*m,e+x,n-d*m+v*f),A=(d,x,v)=>Ke(d*f+v*m,x,-d*m+v*f),g=s/2,h=o/2,u=i[c];u.quad(p(-g,0,h),p(g,0,h),p(g,r,h),p(-g,r,h),A(0,0,1),[0,0,s,0,s,r,0,r],a),u.quad(p(-g,0,-h),p(g,0,-h),p(g,r,-h),p(-g,r,-h),A(0,0,-1),[0,0,s,0,s,r,0,r],a),u.quad(p(g,0,-h),p(g,0,h),p(g,r,h),p(g,r,-h),A(1,0,0),[0,0,o,0,o,r,0,r],a),u.quad(p(-g,0,-h),p(-g,0,h),p(-g,r,h),p(-g,r,-h),A(-1,0,0),[0,0,o,0,o,r,0,r],a),u.quad(p(-g,r,-h),p(g,r,-h),p(g,r,h),p(-g,r,h),A(0,1,0),[0,0,s,0,s,o,0,o],a),e>.3&&u.quad(p(-g,0,-h),p(g,0,-h),p(g,0,h),p(-g,0,h),A(0,-1,0),[0,0,s,0,s,o,0,o],a)}function In(i,t,e,n,s="wall",r=1){let o=typeof e=="function"?e:()=>e,a=Qs.triangulateShape(t.map(c=>new mt(c[0],c[1])),[]),l=i[s];for(let c of a){let[f,m,p]=c.map(h=>Ke(t[h][0],o(t[h][0],t[h][1]),t[h][1])),A=vd(Il(m,f),Il(p,f)),g=Math.hypot(...A)||1;A=A.map(h=>h/g),A[1]*r<0&&(A=A.map(h=>-h)),l.quad(f,m,p,p,A,[f[0],f[2],m[0],m[2],p[0],p[2],p[0],p[2]],n)}}function re(i,t,e,n,s,r,o,a,l,c){let f=Math.PI/180,m=Math.max(1,Math.ceil((r-s)/4)),p=i[l&&l.mat||"wall"],A=c?i[c]:p,g=(h,u,d)=>Ke(t[0]+Math.sin(u*f)*h,d,t[1]-Math.cos(u*f)*h);for(let h=0;h<m;h++){let u=s+(r-s)*h/m,d=s+(r-s)*(h+1)/m,x=(u+d)/2*f,v=Ke(Math.sin(x),0,-Math.cos(x)),y=Ke(-v[0],0,-v[2]),E=u*f*e,b=d*f*e,T=u*f*n,C=d*f*n;p.quad(g(e,u,o),g(e,d,o),g(e,d,a),g(e,u,a),y,[E,o,b,o,b,a,E,a],l),p.quad(g(n,u,o),g(n,d,o),g(n,d,a),g(n,u,a),v,[T,o,C,o,C,a,T,a],l),A.quad(g(e,u,a),g(e,d,a),g(n,d,a),g(n,u,a),Ke(0,1,0),[E,0,b,0,C,n-e,T,n-e],l),o>.3&&p.quad(g(e,u,o),g(e,d,o),g(n,d,o),g(n,u,o),Ke(0,-1,0),[E,0,b,0,C,n-e,T,n-e],l)}for(let[h,u]of[[s,-1],[r,1]])p.quad(g(e,h,o),g(n,h,o),g(n,h,a),g(e,h,a),Ke(Math.cos(h*f)*u,0,Math.sin(h*f)*u),[e,o,n,o,n,a,e,a],l)}function bi(i,t,e){let n=t[0]-i[0],s=t[1]-i[1],r=Math.hypot(n,s),o=[n/r,s/r],a=[o[1],-o[0]];return{a:i,b:t,len:r,d:o,n:a,z:e,m:[(i[0]+t[0])/2,(i[1]+t[1])/2],P:(l,c,f=0)=>Ke(i[0]+o[0]*l+a[0]*f,c,i[1]+o[1]*l+a[1]*f)}}var Ln=(i,t,e,n,s,r,o,a=o&&o.mat||"wall")=>e-t>.005&&s-n>.005&&i.z[a].quad(i.P(t,n,r),i.P(e,n,r),i.P(e,s,r),i.P(t,s,r),Ke(i.n[0],0,i.n[1]),[t,n,e,n,e,s,t,s],o);function It(i,t,e,n,s,r,o,a){let l=i.z[a&&a.mat||"wall"],c=Ke(i.n[0],0,i.n[1]),f=Ke(i.d[0],0,i.d[1]),m=f.map(h=>-h),p=e-t,A=s-n,g=o-r;Ln(i,t,e,n,s,o,a),l.quad(i.P(t,s,r),i.P(e,s,r),i.P(e,s,o),i.P(t,s,o),Ke(0,1,0),[0,0,p,0,p,g,0,g],a),l.quad(i.P(t,n,r),i.P(e,n,r),i.P(e,n,o),i.P(t,n,o),Ke(0,-1,0),[0,0,p,0,p,g,0,g],a),l.quad(i.P(t,n,r),i.P(t,n,o),i.P(t,s,o),i.P(t,s,r),m,[0,n,g,n,g,s,0,s],a),l.quad(i.P(e,n,r),i.P(e,n,o),i.P(e,s,o),i.P(e,s,r),f,[0,n,g,n,g,s,0,s],a)}function Qv(i,t,e,n,s,r,o){let a=i.z.wall,l=Ke(i.d[0],0,i.d[1]),c=l.map(u=>-u),f=o.rev||o.col,m=e-t;if(a.quad(i.P(t,n,0),i.P(t,n,-r),i.P(t,s,-r),i.P(t,s,0),l,[0,n,r,n,r,s,0,s],f),a.quad(i.P(e,n,0),i.P(e,n,-r),i.P(e,s,-r),i.P(e,s,0),c,[0,n,r,n,r,s,0,s],f),a.quad(i.P(t,n,0),i.P(e,n,0),i.P(e,n,-r),i.P(t,n,-r),Ke(0,1,0),[0,0,m,0,m,r,0,r],o.sill||f),a.quad(i.P(t,s,0),i.P(e,s,0),i.P(e,s,-r),i.P(t,s,-r),Ke(0,-1,0),[0,0,m,0,m,r,0,r],f),o.solid)return Ln(i,t,e,n,s,-r,o.solid);Ln(i,t,e,n,s,-r,z.teal,"glass");let p=o.fr||z.frame,A=.05,g=o.mull||9,h=Math.max(1,Math.round(m/g));if(!(m<.7)){for(let u=0;u<=h;u++){let d=t+m*u/h;Ln(i,Math.max(t,d-A),Math.min(e,d+A),n,s,-r+.05,p)}Ln(i,t,e,n,n+.08,-r+.05,p),Ln(i,t,e,s-.08,s,-r+.05,p),o.trans&&Ln(i,t,e,n+o.trans-.04,n+o.trans+.04,-r+.05,p)}}var ir={blank:()=>[],grooves:(i,t,e,n)=>{for(let s of[.32,.4,.48])Ln(i,0,i.len,e+n*s,e+n*s+.05,.006,[.45,.44,.43]);return[]},slots:(i,t,e,n)=>{let s=[],r=Math.max(1,Math.floor((i.len-.8)/5.2)),o=i.len/r;for(let a=0;a<r;a++){let l=Math.min(4,Math.max(1,Math.floor((o-.7)/.95)));for(let c=0;c<l;c++){let f=o*(a+.5)+(c-(l-1)/2)*.95;s.push([f-.26,f+.26,1.05,2.45])}}return s},small:(i,t,e,n)=>{let s=Math.floor((i.len-.5)/2.9),r=i.len/Math.max(1,s),o=[];for(let a=0;a<s;a++){let l=r*(a+.5);o.push([l-.42,l+.42,1.05,2.3])}return o},hostel:(i,t,e,n)=>{let s=Math.max(1,Math.floor(i.len/3.4)),r=i.len/s,o=[];for(let a=0;a<s;a++){let l=r*(a+.5);o.push([l-.95,l+.25,.9,2.3],[l+.55,l+.95,1.35,2.3]),It(i,l-1.15,l+1.2,e+2.42,e+2.52,0,.55,z.white)}return o},ribbon:(i,t,e,n)=>(It(i,0,i.len,e+n*.74,e+n*.74+.14,0,.75,z.white),[[0,i.len,1,n*.74]]),curtain:(i,t,e,n)=>(It(i,0,i.len,e-.14,e+.16,-.05,.1,z.white),[[.02,i.len-.02,.16,n-.14]]),balcony:(i,t,e,n)=>{if(t===0)return i.len>1.6?[[.5,i.len-.5,.1,2.7]]:[];It(i,0,i.len,e-.22,e,-.1,1.25,z.white),It(i,0,i.len,e,e+.62,1.02,1.3,z.white),i.z.lawn.quad(i.P(0,e+.6,.75),i.P(i.len,e+.6,.75),i.P(i.len,e+.6,1.05),i.P(0,e+.6,1.05),Ke(0,1,0),null,[.1,.13,.04]);for(let s=.4;s<i.len;s+=.62)Zn.push({p:i.P(s,e+.72,1.33),n:i.n,s:at(.8,1.25)});return[[Math.min(.3,i.len*.1),i.len-Math.min(.3,i.len*.1),.02,n-.5]]},fins:(i,t,e,n)=>(i.len>2&&It(i,i.len*.12,i.len*.88,e+2.55,e+2.72,0,.95,z.white),ir.small(i,t,e,n)),arcade:(i,t,e,n)=>[[.02,i.len-.02,0,n-.55]],sq:(i,t,e,n)=>{It(i,0,i.len,e-.1,e+.12,0,.42,z.white);let s=Math.max(1,Math.round(i.len/3.1)),r=i.len/s,o=[];for(let a=0;a<s;a++){let l=r*(a+.5),c=(a*5+t*3)%4,f=c===0?.95:c===3?.42:.62;r>2*f+.2&&o.push([l-f,l+f,1.05,2.45])}return o},bays:(i,t,e,n)=>{ir.grooves(i,t,e,n);let s=Math.max(1,Math.round(i.len/6.4)),r=i.len/s,o=[];for(let a=0;a<s;a++){let l=r*a+.5,c=r*(a+1)-.5;if(a%3===0&&s>1){o.push([l+.6,l+1.2,1.1,2.4]);continue}for(let f of[l,(l+c)/2,c])It(i,f-.12,f+.12,e,e+n,0,.75,z.grey);if(It(i,l,c,e-.12,e+.14,0,.8,z.grey),t)for(let f=l+.3;f<c;f+=.5)Zn.push({p:i.P(f,e+at(.7,1.1),.82),n:i.n,s:at(.8,1.25)});o.push([l+.15,c-.15,.5,n-.5])}return o},flats:(i,t,e,n)=>{let s=Math.max(1,Math.round(i.len/4.9)),r=i.len/s,o=[];for(let a=0;a<s;a++){let l=r*a,c=l+.35,f=c+Math.min(2.5,r*.55);It(i,c-.1,f+.1,e-.1,e+.08,0,1,z.white),t&&(It(i,c-.1,f+.1,e+.95,e+1.02,.93,1,z.grey),It(i,c-.1,f+.1,e+.5,e+.54,.95,.99,z.grey)),o.push([c,f,.1,2.45]),r>4&&o.push([f+.6,f+1.25,1.3,2.2])}return o},tints:(i,t,e,n)=>{let s=Math.max(1,Math.floor(i.len/3.4)),r=i.len/s,o=[],a=[[.62,.23,.06],[.6,.19,.15],[.66,.42,.08],z.white];for(let l=0;l<s;l++){let c=r*(l+.5);o.push([c-.95,c+.25,.9,2.3],[c+.55,c+.95,1.35,2.3]),It(i,c-1.3,c+1.3,e+2.42,e+2.62,0,.8,a[(Math.floor(l/3)*2+t*3+(l%3?0:1))%4])}return o},punched:(i,t,e,n)=>{ir.grooves(i,t,e,n);let s=Math.max(1,Math.floor(i.len/2.4)),r=i.len/s,o=[];for(let a=0;a<s;a++){let l=r*(a+.5);o.push([l-.3,l+.3,1.35,2.55])}return o},stack:(i,t,e,n)=>{for(let s=0;s<6;s++)It(i,.7,i.len-.7,e+1+s*.32,e+1.06+s*.32,-.12,-.05,z.frame);return i.len>2.4?[[.7,i.len-.7,.95,2.9]]:[]},framed:(i,t,e,n)=>{let s=Math.max(1,Math.round(i.len/3.6)),r=i.len/s;It(i,0,i.len,e-.3,e+.12,0,1.3,z.white);for(let o=0;o<=s;o++){let a=Math.min(i.len-.2,Math.max(.2,r*o));It(i,a-.2,a+.2,e,e+n,.85,1.3,z.block)}if(It(i,0,i.len,e+n-.42,e+n,.85,1.3,z.block),t)for(let o of[.5,.95])It(i,0,i.len,e+o,e+o+.05,1.05,1.1,z.grey);return Array.from({length:s},(o,a)=>[r*a+.35,r*(a+1)-.35,.15,n-.7])},planted:(i,t,e,n)=>{if(!t)return ir.wide(i,t,e,n);for(let s=.3;s<i.len;s+=.5)Zn.push({p:i.P(s,e+.78,1.38),n:i.n,s:at(.95,1.4)}),ne()<.5&&Zn.push({p:i.P(s,e+.95,1.3),n:i.n,s:at(.8,1.1)});return It(i,0,i.len,e,e+.6,1.02,1.32,z.white),ir.framed(i,t,e,n)},slats:(i,t,e,n)=>{if(!t)return ir.wide(i,t,e,n);for(let s of[-.25,.32,.9])It(i,0,i.len,e+s,e+s+.3,0,1.35,z.white);if(It(i,0,i.len,e+1.5,e+1.55,1.25,1.3,z.grey),t%2||t>2)for(let s=.3;s<i.len;s+=.55)Zn.push({p:i.P(s,e+1.15,1.42),n:i.n,s:at(.75,1.05)});return i.len>3?[[.8,i.len*.45,1.3,3.1],[i.len*.6,i.len-.6,1.3,3.1]]:[]},ledge:(i,t,e,n)=>{let s=Math.max(1,Math.round(i.len/3.6)),r=i.len/s,o=[];for(let a=0;a<s;a++){let l=r*(a+.5);It(i,l-1.45,l+1.45,e+3,e+3.16,0,.75,z.cap),o.push([l-1.15,l-.1,.95,2.75],[l+.1,l+1.15,.95,2.75])}return o},base:(i,t,e,n)=>{let s=Math.max(1,Math.round(i.len/2.6)),r=i.len/s;return Array.from({length:s},(o,a)=>[r*(a+.5)-.42,r*(a+.5)+.42,1.1,2.7])},wide:(i,t,e,n)=>i.len>2?[[.5,i.len-.5,.5,n-.9]]:[],doors:(i,t,e,n)=>[[.15,i.len-.15,1.05,n-.55]],doorsH:(i,t,e,n)=>[[.15,i.len-.15,1.5,n-.3]],lobby:(i,t,e,n)=>[[2.2,i.len-2.2,.12,3.6]],panels:(i,t,e,n)=>{let s=Math.max(1,Math.round(i.len/5.2)),r=i.len/s;return Array.from({length:s},(o,a)=>[r*a+.7,r*(a+1)-.7,t?.5:.15,n-.35])},shopwin:i=>[[.5,i.len-.4,.35,2.95]],cube:i=>[[.9,i.len-.9,.15,3.3]],door1:i=>[[i.len*.3,i.len*.3+1.5,.15,2.6]]},Jv={balcony:1.1,curtain:.16,arcade:2.6,ribbon:.22,stack:.22,framed:.25,planted:.25,slats:.3,doors:.3,doorsH:.3,lobby:1.2,panels:.3,shopwin:.8,cube:1.5,wide:.35,base:.28,bays:.35,flats:.9},Yv={bays:1.3,flats:1.25,curtain:1.5,ribbon:1.25,balcony:1.4,arcade:1.4,framed:1.3,planted:1.3,doors:1.4,doorsH:1.4,lobby:3.4,shopwin:3.4,cube:1.1,wide:1.3,panels:2.4,door1:.75};function qv(i,t,e,n,s,r=0){let o=t/e;for(let a=0;a<e;a++){let l=typeof n=="function"?n(a,i):n,c=a*o,f=typeof s=="function"?s(a,i):s,m=0,p=ir[l](i,a,c,o).sort((g,h)=>g[0]-h[0]),A=a?c:r;for(let[g,h,u,d]of p)Ln(i,m,g,A,c+o,0,f),Ln(i,g,h,A,c+u,0,f),Ln(i,g,h,c+d,c+o,0,f),Qv(i,g,h,c+u,c+d,Jv[l]||.2,{col:f,rev:l==="cube"||l==="base"?z.white:f.mat?z.cap:f,mull:Yv[l]||9,trans:l==="curtain"?o*.62:l==="cube"?1.6:0,fr:l==="arcade"||l==="lobby"?z.black:z.frame}),m=h;Ln(i,m,i.len,A,c+o,0,f)}}var yd=i=>{let t=0;return i.forEach((e,n)=>{let s=i[(n+1)%i.length];t+=e[0]*s[1]-s[0]*e[1]}),t>0?i:i.slice().reverse()},wd=i=>un[i]??Xe(...ce[i].p.reduce((t,e,n,s)=>[t[0]+e[0]/s.length,t[1]+e[1]/s.length],[0,0])),ue=(i,t)=>be(wd(i),()=>Kv(i,t));function Kv(i,t){let e=ce[i],n=xd(t.zone),s=yd(e.p),r=e.h,o=t.para??.95,a=s.map((c,f)=>bi(c,s[(f+1)%s.length],n)).filter(c=>c.len>.05);for(let c of a){let f=t.style?t.style(c):"small",m=t.col?t.col(c):z.white;qv(c,r,t.floors,f||"grooves",m,-.1);let p=typeof m=="function"?z.white:m;Ln(c,0,c.len,r,r+o,0,p),It(c,-.02,c.len+.02,r+o,r+o+.1,-.32,.07,z.white);{let A=Ke(-c.n[0],0,-c.n[1]);n.wall.quad(c.P(0,r,-.3),c.P(c.len,r,-.3),c.P(c.len,r+o,-.3),c.P(0,r+o,-.3),A,[0,0,c.len,0,c.len,o,0,o],p)}{let A=0;for(let g=0;g<=8;g++)for(let h of[.1,1.2]){let u=c.P(c.len*g/8,0,h);A=Math.min(A,Xe(u[0],u[2])-fs.v)}A<-.1&&Ln(c,0,c.len,A-.5,-.1,0,z.rubble)}if(t.plinth&&It(c,-.05,c.len+.05,-.1,t.plinth,0,.12,z.rubble),t.bush&&t.bush(c))for(let A=.4;A<c.len;A+=.7)Wo.push({p:c.P(A,r+o+.05,-.1),s:at(.45,.75)}),ne()<.55&&Zn.push({p:c.P(A,r+o+.12,.12),n:c.n,s:at(.5,.85)})}let l=t.roof||"conc";In(n,s,r,l==="conc"?z.conc:l==="white"?z.roofw:l==="green"?z.green:void 0,l==="lawn"?"lawn":l==="white"||l==="green"?"metal":"wall");for(let[c,f,m,p,A,g]of t.tops||[])gt(n,c,r,f,m,A,p,z.white,g),gt(n,c,r+A,f,m+.3,.12,p+.3,z.white,g);return{b:e,es:a,z:n}}var Qo=(i,t)=>be(wd(i),()=>Zv(i,t));function Zv(i,t){let e=ce[i],n=xd(t.zone),s=yd(e.p),r=t.y||(()=>e.h),o=t.col||z.green;In(n,s,r,o,"metal"),In(n,s,(a,l)=>r(a,l)-.22,z.white,"wall",-1),s.forEach((a,l)=>{let c=s[(l+1)%s.length],f=bi(a,c,n),m=r(...a),p=r(...c);n.wall.quad(f.P(0,m-.22,0),f.P(f.len,p-.22,0),f.P(f.len,p,0),f.P(0,m,0),Ke(f.n[0],0,f.n[1]),null,z.white);let A=Math.max(1,Math.round(f.len/(t.post||6)));for(let g=0;g<A;g++){let[h,,u]=f.P(f.len*g/A+.35,0,-.45);rr.push([h,u,.22]),gt(n,h,0,u,.24,r(h,u)-.15,.24,z.white)}})}var rr=[];function Si(i,t,e,n,s,r,o,a="#e9e4d8",l){let f=document.createElement("canvas").getContext("2d");f.font='600 128px "Segoe UI",Arial';let m=Math.ceil(f.measureText(t).width)+30,p=l?330:170,A=En(m,p,h=>{h.textAlign="center",h.textBaseline="middle",h.font='600 128px "Segoe UI",Arial',h.fillStyle="rgba(0,0,0,.5)",h.fillText(t,m/2+5,92),h.fillStyle=a,h.fillText(t,m/2,86),l&&(h.fillStyle="rgba(0,0,0,.5)",h.fillText(l,m/2+5,246),h.fillStyle=a,h.fillText(l,m/2,240))},{repeat:!1}),g=new ee(new $e(o*m/170,o*p/170),new Yt({map:A,transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));return g.material.defines.NOBEND=1,g.position.set(e,n+(fs.v??Xe(e,s)),s),g.rotation.y=r,i.add(g),g}function jv(i){let t=Me(new Yt({vertexColors:!0,roughness:.86}),"wall",{lift:1,uniforms:{tPl:{value:Ee("plaster",1)},tPlN:{value:Ee("plasterN")},tCo:{value:Ee("conc",1)},tC2:{value:Ee("conc2",1)}},fragPars:"uniform sampler2D tPl; uniform sampler2D tPlN; uniform sampler2D tCo; uniform sampler2D tC2; float gH; float gW; vec3 gT; vec3 gB; vec2 gTN;",frag:[["color_fragment",`vec3 wp = vWPos; float up = inverseTransformDirection( normalize( vNormal ), viewMatrix ).y; float s = zT( vec3( wp.x * 1.7, wp.y * 0.16, wp.z * 1.7 ) ), g = zT( wp * 0.55 ), fine = zN( wp * 28.0 ), nr = 1.0 - smoothstep( 6.0, 30.0, length( vViewPosition ) );
      float drt = smoothstep( 0.42, 0.9, s ) * 0.17 + smoothstep( 0.5, 0.9, g ) * 0.10; drt += 0.30 * exp( - max( wp.y - 0.1, 0.0 ) * 2.6 ) * ( 0.4 + s ); if ( up > 0.6 ) drt = 0.10 + 0.34 * smoothstep( 0.35, 0.75, zT( wp * 0.35 + 7.0 ) );
      diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( 0.50, 0.45, 0.37 ), clamp( drt, 0.0, 0.75 ) ) * ( 1.0 + ( fine - 0.5 ) * 0.07 * nr ); float cs = zF( wp * 6.5 ), hair = smoothstep( 0.035, 0.0, abs( zF( vec3( wp.xz * 0.9, wp.y * 0.7 ) + 11.0 ) - 0.5 ) ) * smoothstep( 0.55, 0.75, g ) * nr; diffuseColor.rgb *= ( 0.955 + 0.09 * cs ) * ( 1.0 - 0.22 * hair );
      /* photographed plaster on walls, weathered concrete on roofs, ledges and floors */
      vec3 nW = inverseTransformDirection( normalize( vNormal ), viewMatrix ); bool fl = abs( up ) > 0.6; gT = fl ? vec3( 1.0, 0.0, 0.0 ) : normalize( vec3( nW.z, 0.0, - nW.x ) ); gB = fl ? vec3( 0.0, 0.0, -1.0 ) : vec3( 0.0, 1.0, 0.0 ); vec2 u1 = vec2( dot( wp, gT ), dot( wp, gB ) ); float br = smoothstep( 0.4, 0.6, zT( wp * 0.33 + 2.0 ) );
      vec3 pl = texture2D( tPl, u1 / 2.7 ).rgb / vec3( 0.514, 0.519, 0.497 ), co = texture2D( tCo, u1 / 3.3 ).rgb / vec3( 0.315, 0.296, 0.248 ), c2 = texture2D( tC2, u1 / 6.1 + 0.3 ).rgb / 0.481; float dk = 1.0 - smoothstep( 0.10, 0.5, dot( vColor, vec3( 0.333 ) ) );
      vec3 wt = mix( vec3( 1.0 ), pl, 0.95 ) * mix( vec3( 1.0 ), c2, 0.55 + 0.35 * br ); wt = mix( wt, co, fl ? 0.62 : 0.30 * dk + 0.30 * smoothstep( 0.55, 0.85, s ) ); wt = pow( max( wt, vec3( 0.02 ) ), vec3( 1.25 ) ); diffuseColor.rgb *= clamp( wt, 0.25, 1.6 );
      gTN = ( texture2D( tPlN, u1 / 2.7 ).xy * 2.0 - 1.0 ) * ( 1.0 - smoothstep( 25.0, 90.0, length( vViewPosition ) ) ); gW = clamp( 0.84 + ( cs - 0.5 ) * 0.22 + drt * 0.25, 0.5, 1.0 ); gH = ( fine + cs * 2.2 - hair * 1.5 ) * nr;`],["roughnessmap_fragment",`@
roughnessFactor = gW;`],["normal_fragment_maps","normal = normalize( normal + ( viewMatrix * vec4( gT * gTN.x + gB * gTN.y, 0.0 ) ).xyz * 0.95 ); vec3 px = dFdx( - vViewPosition ), py = dFdy( - vViewPosition ), r1 = cross( py, normal ), r2 = cross( normal, px ); float dt = dot( px, r1 ); vec3 gr = sign( dt ) * ( dFdx( gH ) * r1 + dFdy( gH ) * r2 ) * 0.0016; vec3 q = abs( dt ) * normal - gr; if ( dot( q, q ) > 1e-18 ) normal = normalize( q );"]]}),e=Me(new Yt({color:726035,roughness:.05,metalness:0,envMapIntensity:1.5}),"glass",{lift:1,vars:"varying vec2 vM; varying vec3 vNw;",vert:[["begin_vertex","vM = uv; vNw = normalize( mat3( modelMatrix ) * objectNormal );"]],frag:[["emissivemap_fragment",`vec3 Vw = - inverseTransformDirection( normalize( vViewPosition ), viewMatrix ), Nw = normalize( vNw ), Tw = normalize( cross( Nw, vec3( 0.0, 1.0, 0.0 ) ) ); vec3 d = vec3( dot( Vw, Tw ), Vw.y, max( - dot( Vw, Nw ), 0.02 ) );
      vec3 rm = vec3( 4.4, 3.6, 5.5 ); vec2 cl = vM / rm.xy, id = floor( cl ), f = cl - id; vec3 o = vec3( f * rm.xy, 0.0 ); float tx = ( d.x > 0.0 ? rm.x - o.x : - o.x ) / ( abs( d.x ) < 1e-4 ? 1e-4 : d.x ), ty = ( d.y > 0.0 ? rm.y - o.y : - o.y ) / ( abs( d.y ) < 1e-4 ? 1e-4 : d.y ), tz = rm.z / d.z; float t = min( min( tx, ty ), tz ); vec3 h = o + d * t;
      float r = zh3( vec3( id, 3.7 ) ), r2 = zh3( vec3( id, 9.1 ) ); vec3 c = t == tz ? vec3( 0.30, 0.29, 0.26 ) : ( t == ty ? ( d.y > 0.0 ? vec3( 0.36 ) : vec3( 0.17, 0.14, 0.11 ) ) : vec3( 0.25, 0.25, 0.235 ) );
      if ( t == ty && d.y > 0.0 ) { vec2 q = abs( fract( h.xz / vec2( 2.2, 1.8 ) ) - 0.5 ); c += vec3( 1.5, 1.45, 1.3 ) * step( q.x, 0.30 ) * step( q.y, 0.09 ) * step( 0.45, r ); }
      if ( t == tz ) c *= 0.75 + 0.5 * step( 0.5, fract( h.x * 0.6 + r ) ) * step( h.y, 2.1 ); c *= ( 0.35 + 0.65 * exp( - h.z * 0.32 ) ) * mix( 0.35, 1.0, r );
      float bl = step( 1.0 - r2 * 0.75 * step( 0.45, r2 ), f.y + 0.02 ); c = mix( c, vec3( 0.42, 0.41, 0.38 ) * ( 0.85 + 0.15 * step( 0.5, fract( vM.y * 9.0 ) ) ), bl );
      float fr = pow( clamp( 1.0 - dot( - Vw, Nw ), 0.0, 1.0 ), 4.0 ); totalEmissiveRadiance += c * vec3( 0.62, 0.86, 0.80 ) * 0.42 * ( 1.0 - fr ) * ( 0.4 + 0.6 * skyVis( vWPos, Nw ) );`]]}),n=Me(new Yt({roughness:1,color:16777215}),"rooflawn",{lift:1,uniforms:{tG:{value:Ee("grass",1)}},fragPars:"uniform sampler2D tG;",frag:[["map_fragment","vec2 p = vWPos.xz; vec3 g = texture2D( tG, p / 1.7 ).rgb; float l = dot( g, vec3( 0.3, 0.6, 0.1 ) ), n = zT( vWPos * 0.4 ); diffuseColor.rgb = mix( vec3( 0.19, 0.25, 0.055 ), vec3( 0.32, 0.25, 0.11 ), smoothstep( 0.35, 0.7, n ) ) * ( 0.35 + l * 3.0 );"]]}),s=Me(new Yt({vertexColors:!0,roughness:.48,metalness:.25,side:ge}),"metal",{lift:1,uniforms:{tC2:{value:Ee("conc2",1)}},fragPars:"uniform sampler2D tC2;",frag:[["color_fragment","vec3 mt = texture2D( tC2, vec2( vWPos.x + vWPos.y, vWPos.z ) / 4.7 ).rgb / 0.481; diffuseColor.rgb *= ( 0.86 + 0.2 * zT( vWPos * 0.5 ) ) * pow( mt, vec3( 1.6 ) ); float rs = smoothstep( 0.62, 0.8, zF( vec3( vWPos.x * 1.3, vWPos.y * 0.3, vWPos.z * 1.3 ) + 5.0 ) ); diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * vec3( 0.62, 0.45, 0.32 ), rs * 0.5 );"],["normal_fragment_maps","float k = cos( ( vWPos.x * 0.96 + vWPos.z * 0.28 ) * 21.0 ) * 0.22 * ( 1.0 - smoothstep( 20.0, 80.0, length( vViewPosition ) ) ); normal = normalize( normal + ( viewMatrix * vec4( k * 0.96, 0.0, k * 0.28, 0.0 ) ).xyz );"]]}),r=Ee("stone",1),o=Ee("stoneN");r.repeat.set(1/2.5,1/2.5),o.repeat.set(1/2.5,1/2.5);let a=Me(new Yt({map:r,normalMap:o,normalScale:new mt(1.5,1.5),vertexColors:!0,roughness:.92}),"stone",{lift:1,frag:[["color_fragment","float n = zT( vWPos * 0.8 ), l = dot( diffuseColor.rgb, vec3( 0.3, 0.6, 0.1 ) ); diffuseColor.rgb = mix( vec3( l ), diffuseColor.rgb, 0.5 ) * vec3( 1.02, 1.0, 1.0 ); diffuseColor.rgb *= ( 0.78 + 0.42 * n ) * ( 1.0 - 0.28 * exp( - max( vWPos.y - 0.1, 0.0 ) * 3.0 ) );"]]});return{wall:t,glass:e,lawn:n,metal:s,stone:a}}function _d(i){let t=new Bo({depthPacking:vf});t.defines={NOBEND:1};let e=jv(),n={M:e,meshes:[]};for(let s in vn)for(let r of["wall","glass","lawn","metal","stone"])if(vn[s][r].i.length){let o=new ee(vn[s][r].geo(),e[r]);o.castShadow=r!=="glass",o.receiveShadow=!0,o.userData.m=r,o.userData.lifted=!0,o.customDepthMaterial=t,i.add(o),n.meshes.push(o)}for(let s in vn)delete vn[s];return n}var Jo=tn,On=Math.PI,ze=On/180,ve=[0,0],Te=(i,t)=>[Math.sin(t*ze)*i,-Math.cos(t*ze)*i],li=i=>vn[i]||(vn[i]=new ps),or=(i,t=.85,e={})=>new Yt({color:i,roughness:t,...e}),ar=ao(),Ko=ao(),fo=i=>Math.atan2(i.m[0],-i.m[1])/ze,Pe=(i,t,e)=>rr.push([i,t,e]),qo=(i,t,e,n)=>{let s=Math.max(1,Math.ceil((e-t)*ze*i/(n*1.2)));for(let r=0;r<=s;r++)Pe(...Te(i,t+(e-t)*r/s),n)},Df=(i,t,e,n)=>{let[s,r]=Te(i,t);Zn.push({p:[s,e,r],n:[-Math.sin(t*ze),Math.cos(t*ze)],s:n})},Yo=i=>Math.atan2(i.n[0],i.n[1]),ho=(i,t,e,n,s,r)=>(o,a)=>{let l=o-i[0],c=a-i[1],f=Math.hypot(l,c);if(f<t||f>e)return 0;let m=Math.atan2(l,-c)/ze;for(;m<n;)m+=360;for(;m>=n+360;)m-=360;return m<=s?r(f,m):0};function bd(i,t,e,n,s,r,o,a,l=.15){for(let c=0;c<o;c++)re(t,ve,e+c*a,n,s,r,.1,.15+l*(c+1),z.step);i.levels.push(ho(ve,e,n,s,r,c=>.15+l*Math.min(o,Math.floor((c-e)/a)+1)))}var Bf=(i,t,e,n)=>{let[s,r]=Te(t,e);gt(i,s,n,r,.16,.42,.16,z.black,-e*ze)},Lf=(i,t,e,n,s,r,o,a,l=4)=>{gt(i,t,e,n,s,r,o,z.rubble,a),gt(i,t,e+r,n,s+.24,.1,o+.24,z.cap,a);for(let c=0;c<l;c++){let f=(c/Math.max(1,l-1)-.5)*(s-.7),m=at(-.2,.2)*o;Ko.push([t+Math.cos(a)*f+Math.sin(a)*m,n-Math.sin(a)*f+Math.cos(a)*m,e+r+.22])}};function Md(i,t,e,n,s,r,o,a,l){let c=li("ring");re(c,ve,26.9,27.5,t,e,0,r,z.mid),re(c,ve,26.9,27.5,n,s,0,r,z.mid),re(c,ve,26.9,27.5,e,n,3.9,r,z.mid),qo(27.2,t,e-.6,.42),qo(27.2,n+.6,s,.42),bd(i,c,27.55,31.2,e,n,6,.29),Sd(c,t,s,27.5,31,4.5),Bf(c,27.62,e+.8,2.9),Bf(c,27.62,n-.8,2.9);let f=Te(26.78,l);Si(c.scene,o,f[0],3.25,f[1],-l*ze,.58,"#f0eee8",a)}function Sd(i,t,e,n,s,r){let o=Math.max(1,Math.round((e-t)/6));for(let a=0;a<o;a++){let l=t+(e-t)*a/o,c=t+(e-t)*(a+1)/o;for(let f=0;f<7;f++){let m=(A,g)=>Te(n+(s-n)*g,A),p=[m(l,f/7),m(c,f/7),m(c,(f+.55)/7),m(l,(f+.55)/7)];In(i,p,r,[.55,.66,.66],"metal"),In(i,p,r-.06,[.4,.5,.5],"metal",-1)}}}function Hl(i,t,e,n){re(i,ve,27.3,27.75,t,e,n-.75,n,z.mid),Sd(i,t,e,27.75,31,n-.1);let s=Math.max(1,Math.round((e-t)/7));for(let r=0;r<=s;r++){let o=t+(e-t)*r/s,[a,l]=Te(27.55,o);gt(i,a,0,l,.42,n-.7,.5,z.mid,-o*ze),Pe(a,l,.36);let c=Te(29.3,o);gt(i,c[0],n-.55,c[1],.16,.4,3.1,z.mid,-o*ze)}}function Rf(i,t,e,n){for(let s=t;s<=e+.01;s+=(e-t)/8){let[r,o]=Te(28.3,s);gt(i,r,.3,o,.05,n-.4,.05,z.black,-s*ze)}for(let s=.5;s<n-.2;s+=.5)re(i,ve,28.27,28.32,t,e,s,s+.04,z.black);for(let s=0;s<(e-t)*7;s++)Df(28.2,at(t,e),at(1.3,n),at(.7,1));qo(28.3,t,e,.3)}function Td(i,t){let e=li("ring");e.scene=i,Md(t,-64,-58,-39,-27,5.6,"LIBRARY","B2",-32.5),Md(t,60,65,85,97,5.6,"ADMINISTRATION","B3",91),Hl(e,-91,-64,4.5),Hl(e,-27,19,4.5),Hl(e,37,60,4.5),Hl(e,97,128,4.5),Rf(e,-24,-16,4),Rf(e,100,107,4),Rf(e,114,121,4);{let p=Te(26.55,-139.5);Si(i,"STUDENT CENTER",p[0],4.42,p[1],139.5*ze,.56,"#f0eee8","B1");for(let A of[-150.2,-143,-136,-128.8]){let[g,h]=Te(27.05,A);gt(e,g,0,h,.7,3.4,.35,z.white,-A*ze),Pe(g,h,.45),Bf(e,26.85,A,2.4)}re(e,ve,26.7,27.4,-157,-122,3.35,5.35,z.mid)}for(let[p,A]of[[-90,-66],[-15,12],[38,58],[122,128]]){re(e,ve,26.75,27.25,p,A,0,.62,z.rubble),re(e,ve,26.68,27.3,p,A,.62,.7,z.cap),qo(27,p,A,.4);for(let g=p+1;g<A;g+=1.9)ar.push([...Te(27,g),.95,.8])}let n=.9,s=194,r=234,o=p=>.15+(n-.15)*ye((18-p)/4.2,0,1),a=new Kr([[18.05,.08],[17.95,.16],[13.8,n],[13.2,n]].map(p=>new mt(...p)),120,-14*ze,320*ze),l=a.attributes.uv,c=a.attributes.position;for(let p=0;p<c.count;p++)l.setXY(p,c.getX(p)/2.4,c.getZ(p)/2.4);let f=new ee(a,or(11905692,.88,{map:t.pave[0],side:ge}));f.castShadow=!1,f.receiveShadow=!0,i.add(f),f.material.color.setRGB(.9,.88,.86);for(let p=0;p<5;p++)re(e,ve,13.2,17.7-p*.42,s,r,.1,.15+.15*(p+1),p===4?z.conc:z.step);t.levels.push(ho(ve,12,18,s,r,p=>.15+.15*Math.min(5,Math.max(0,Math.floor((17.7-p)/.42)+1))),ho(ve,12,18,r-360,s,o));let m=Me(or(16777215,.55),"granite",{frag:[["color_fragment","float n = zF( vWPos * 2.3 ), m = zN( vWPos * 60.0 ); diffuseColor.rgb = mix( vec3( 0.36, 0.35, 0.34 ), vec3( 0.74, 0.73, 0.71 ), smoothstep( 0.28, 0.62, n ) ) * ( 0.86 + 0.2 * m );"]]});for(let p of[189,239]){re(e,ve,13.9,17.9,p-5,p+5,0,1.35,z.rubble),re(e,ve,13.8,18,p-5.4,p+5.4,1.35,1.47,z.cap);let[A,g]=Te(15.9,p),h=new ee(new vi(1.15,48,32),m);h.position.set(A,2.55,g),h.castShadow=h.receiveShadow=!0,i.add(h);for(let u of[14.9,16.9])Pe(...Te(u,p),1.4)}for(let p of[18,52,86,120,152,262,296,330]){let[A,g]=Te(16.4,p);Lf(e,A,.1,g,2.6,1,1.5,-p*ze),Pe(A,g,1.25),Pe(...Te(16.4,p-3),.8),Pe(...Te(16.4,p+3),.8)}for(let p of[35,70,104,170,278,313]){let[A,g]=Te(13.65,p);gt(e,A,.9,g,.5,.08,.35,z.cap,-p*ze),gt(e,A,.98,g,.16,.2,.2,z.black,-p*ze+.5)}}var Pd=[.05,.08,.02];function Cd(i,t){let e=bs,n=li("c2"),s=o=>(o.n[0]*-o.m[0]+o.n[1]*-o.m[1])/Math.hypot(...o.m)>.8,r=o=>a=>!s(a)&&Math.abs(fo(a)-o)<1.2?z.aqua:z.mid;ue("C2FL",{zone:"c2",floors:1,roof:"conc",para:.1,style:o=>s(o)&&fo(o)>-69&&fo(o)<-66.5?"wide":"blank",col:r(e.d0)}),ue("C2FR",{zone:"c2",floors:1,roof:"conc",para:.1,style:o=>s(o)&&fo(o)<-51?"wide":"blank",col:r(e.d1)}),re(n,ve,e.r,84.15,e.d0,e.d1,4.4,6.4,z.mid),re(n,ve,84.1,89,e.d0,e.d1,6,6.3,z.white),bd(t,n,78.98,88.2,e.d0,e.d1,9,.48);for(let o of[-61.2,-57]){let[a,l]=Te(83.95,o);gt(n,a,0,l,.85,4.45,.85,z.white,-o*ze),Pe(a,l,.62)}for(let o of[-62.8,-59.1,-55.4]){let[a,l]=Te(87.6,o),c=Math.cos(o*ze),f=Math.sin(o*ze);for(let m of[-1.15,1.15])gt(n,a+c*m,1.5,l+f*m,.4,2.5,.5,z.block,-o*ze);gt(n,a,3.6,l,2.7,.42,.5,z.block,-o*ze)}re(n,ve,78.7,83.4,e.d0-.5,e.d0,0,1.75,z.rubble),re(n,ve,78.6,83.4,e.d0-.6,e.d0+.1,1.75,1.87,z.cap),re(n,ve,79.4,83.4,e.d1,e.d1+2.2,0,1.35,z.rubble),re(n,ve,79.3,83.4,e.d1,e.d1+2.3,1.35,1.45,z.cap);for(let o=79;o<83.4;o+=.7)Pe(...Te(o,e.d0-.25),.4);for(let o of[80.4,82.2])for(let a of[.7,1.6])Pe(...Te(o,e.d1+a),.95),Ko.push([...Te(o,e.d1+a),1.7]);for(let o of[1.75,2.25])re(n,ve,80.6,80.65,e.a0+.5,e.d0-.6,o-.75,o-.7,z.frame);re(n,ve,85.5,85.8,-70,-63.4,6.2,9.6,Pd);for(let o=0;o<95;o++)Df(85.42,at(-69.8,-63.6),at(7.5,9.9),at(.9,1.25));re(n,ve,85.2,88.6,-70.2,-52.3,9.6,11.3,z.white);for(let o of[6.9,7.3])re(n,ve,84.4,84.45,-63.2,-52.4,o,o+.05,z.frame);ue("C2T",{zone:"c2",floors:5,roof:"conc",style:o=>s(o)?"blank":"punched",col:()=>z.white,para:.6}),re(n,ve,84.02,84.12,-52.2,-45.3,17.2,18.7,z.grey);for(let o=17.3;o<18.65;o+=.2)re(n,ve,83.96,84.06,-52.2,-45.3,o,o+.08,z.block);for(let o of[-52.1,-49.7])re(n,ve,83,84.2,o-.28,o+.28,6.4,15.6,z.block);re(n,ve,82.7,84.3,-52.5,-48.6,15.4,15.9,z.block),re(n,ve,82.9,84.2,-52.4,-48.6,9.9,10.4,z.block);for(let o=1;o<6;o++)re(n,ve,83.5,83.54,-51.8+o*.33,-51.77+o*.33,6.4,15.4,z.black);for(let o=0;o<46;o++)Df(83.45,at(-51.7,-50.1),at(7.2,15.2),at(.6,.95));re(n,ve,84.05,84.2,-48.3,-46.6,11.2,13.6,[.05,.07,.07]);{let o=Te(e.r-.14,-48.4);Si(i,"FACULTY OF COMPUTING",o[0],3.35,o[1],48.4*ze,.55,"#dcdad4")}for(let o of[-44.3,-42.6,-40.9]){let[a,l]=Te(85.6,o);gt(n,a,0,l,.7,4,.9,z.mid,-o*ze),Pe(a,l,.55)}be(un.C1D,()=>{let o=li("c1"),a=[[764,311.5],[840,323],[831.5,374],[757,363]].map(f=>Jo(f[0],f[1],18)),l=(f,m)=>[0,1].map(p=>(a[0][p]*(1-f)+a[1][p]*f)*(1-m)+(a[3][p]*(1-f)+a[2][p]*f)*m),c=-Math.atan2(a[1][1]-a[0][1],a[1][0]-a[0][0]);for(let f=0;f<6;f++)for(let m of[.23,.77]){let[p,A]=l(m,(f+.5)/6);gt(o,p,ce.C1D.h+.25,A,9,.12,2.3,[.015,.03,.1],c)}})}var he={a0:-14,a1:113,s0:-38,r:13.1,w:1.15,h:.36,n:5};function Rd(i,t){let e=wi.c,n=li("a"),s=wi.r,r=.1+he.h*he.n,o=he.r+he.w*he.n,a=En(1024,1024,g=>{g.fillStyle="#cbb8a4",g.fillRect(0,0,1024,1024);let d=(x,v)=>{g.fillStyle=v,g.beginPath(),g.moveTo(512+Math.cos(x)*512*.82,512+Math.sin(x)*512*.82),g.lineTo(512+Math.cos(x+.3)*512*.5,512+Math.sin(x+.3)*512*.5),g.lineTo(512+Math.cos(x-.3)*512*.5,512+Math.sin(x-.3)*512*.5),g.fill()};g.fillStyle="#8f8a88",g.beginPath(),g.arc(512,512,512*.84,0,7),g.fill();for(let x=.5;x<.84;x+=.022){g.strokeStyle="rgba(50,45,45,.28)",g.lineWidth=2,g.beginPath(),g.arc(512,512,512*x,0,7),g.stroke();let v=Math.round(x*210);for(let y=0;y<v;y++){let E=(y+ne()*.3)/v*6.283;g.beginPath(),g.moveTo(512+Math.cos(E)*512*x,512+Math.sin(E)*512*x),g.lineTo(512+Math.cos(E)*512*(x+.022),512+Math.sin(E)*512*(x+.022)),g.stroke()}}for(let x=0;x<4;x++)d(.15+x*On/2,"rgba(176,84,76,.8)"),d(.15+On/4+x*On/2,"rgba(96,94,98,.75)");g.fillStyle="#d8c9b4",g.beginPath(),g.arc(512,512,512*.52,0,7),g.fill(),g.strokeStyle="rgba(90,75,60,.45)",g.lineWidth=3;for(let x=0;x<8;x++){let v=x*On/4+.15;g.beginPath(),g.moveTo(512,512),g.lineTo(512+Math.cos(v)*512*.52,512+Math.sin(v)*512*.52),g.stroke()}g.beginPath(),g.arc(512,512,512*.52,0,7),g.stroke();for(let x=0;x<3e4;x++)g.fillStyle=`rgba(${x%2?"40,30,20":"255,250,240"},.08)`,g.fillRect(ne()*1024,ne()*1024,3,3)}),l=new ee(new as(s,64),or(16777215,.85,{map:a}));l.rotation.x=-On/2,l.position.set(e[0],.175,e[1]),l.receiveShadow=!0,i.add(l);for(let g=0;g<he.n;g++){let h=he.r+g*he.w,u=.1+he.h*(g+1);re(n,e,h,h+.5,he.a0,he.a1,.1,u,z.cap),re(n,e,h+.5,h+he.w,he.a0,he.a1,.1,u-.04,z.conc,"lawn"),re(n,e,h,o,he.s0,he.a0,.1,u,z.cap),re(n,e,h-he.w/2,o,he.s0,he.a0,.1,u-he.h/2,z.cap)}re(n,e,he.r-.5,o+.4,he.s0-1.6,he.s0,0,r+.35,z.rubble),re(n,e,o,o+.4,he.s0,he.a1,0,r+.12,z.cap);let c=7,f=(g,h)=>{let u=ye((h-he.s0)/9,0,1)*ye((he.a1-h)/12,0,1),d=ye((g-o-.3)/c,0,1);return .12+(r-.16)*u*(1-d*d*(3-2*d))},m=(g,h)=>{let u=Te(g,h);return[e[0]+u[0],f(g,h),e[1]+u[1]]};for(let g=he.s0;g<he.a1-.1;g+=3.02)for(let h=0;h<7;h++){let u=o+.3+h,d=m(u,g),x=m(u,g+3.02),v=m(u+1,g+3.02),y=m(u+1,g),E=f(u,g)-f(u+1,g),b=Te(1,g+1.5),T=Math.hypot(E,1),C=g>-25&&g<-9;n[C?"wall":"lawn"].quad(d,x,v,y,[b[0]*E/T,1/T,b[1]*E/T],null,C?z.block:void 0)}t.levels.push(ho(e,he.r,o,he.s0,he.a1,g=>.1+he.h*(Math.floor((g-he.r)/he.w)+1)),ho(e,o,o+.4,he.s0,he.a1,()=>r+.12),ho(e,o+.4,o+c,he.s0,he.a1,f));for(let g=he.r;g<o+.4;g+=.8){let h=Te(g,he.s0-.9);Pe(e[0]+h[0],e[1]+h[1],.4)}let p=mn(Jt([[612.5,1071],[611.6,1108],[617,1145],[633.6,1177],[655,1200],[680,1221]],4),!1,1.6),A=9;for(let g=1;g<p.length;g++){let h=bi(p[g-1],p[g],n),u=h.n[0]<0?h:bi(p[g],p[g-1],n),d=3.7;It(u,-.03,u.len+.03,2.85,d+.1,-.5,0,z.cap),It(u,-.03,u.len+.03,d-.25,d,-.05,2.1,z.cap);for(let x of[d+.5,d+.95])It(u,0,u.len,x,x+.05,-.4,-.35,z.frame);if(A+=u.len,A>3.1){A=0,It(u,0,.55,0,d,-.75,.15,z.cap);let x=u.P(.28,0,-.3);Pe(x[0],x[2],.5),It(u,.2,.36,2.1,2.55,-.88,-.75,z.black),It(u,0,.06,d,d+1,-.4,-.34,z.frame);let v=u.P(.28,0,1.9);gt(n,v[0],0,v[2],.3,d-.2,.3,z.cap),Pe(v[0],v[2],.3)}}}function Dd(i,t){let e=li("gate"),n=4.4,s=x=>Jo(x,1746,n)[0],r=Jo(643,1717,n)[1],o=Jo(643,1775,n)[1],a=(r+o)/2,l=o-r;for(let x of["GL","GR"])ue(x,{zone:"gate",floors:1,roof:"conc",style:v=>v.n[1]<-.7?"curtain":"blank",col:()=>z.block,para:0});for(let[x,v]of[[s(525),s(612)],[s(674),s(765)]]){gt(e,(x+v)/2,n-.05,a,v-x+.8,.8,l+.9,z.cap),In(e,[[x,r],[v,r],[v,o],[x,o]],n+.8,void 0,"lawn");for(let y=x;y<v;y+=.75)for(let E of[r-.25,o+.25])Wo.push({p:[y,n+.85,E],s:at(.4,.6)}),ne()<.45&&Zn.push({p:[y,n+.8,E+(E<a?-.25:.25)],n:[0,E<a?-1:1],s:at(.45,.75)})}let c=s(612),f=s(674),m=(c+f)/2,p=f-c;for(let x of[c,f]){gt(e,x,0,a,.7,n,l,z.mid);for(let v=r;v<=o;v+=.7)Pe(x,v,.5)}gt(e,m,0,a+.9,p,n,.7,z.mid);for(let x=c;x<f;x+=.8)Pe(x,a+.9,.55);for(let x=0;x<4;x++)gt(e,c+p*(x+.5)/4,n+.75,a,.2,.3,l+1.6,z.dark);for(let x=r-.4;x<o+.5;x+=.95)gt(e,m,n+1.02,x,p+2,.16,.12,z.dark);let A=a+.55,g=(x,v,y,E)=>{let b=new ee(x,t);b.position.set(v,y,E),b.rotation.x=-On/2,b.receiveShadow=!0,i.add(b)},h=4.1;for(let x=0;x<3;x++){let v=1.35-x*.4,y=1.05;gt(e,m,0,A-y*(x+.5),p-1,v,y,z.step),g(new $e(p-1.3,y-.12),m,v+.015,A-y*(x+.5))}let u=A-3.15;re(e,[m,u],h,h+.35,-90,90,0,.55,z.step),g(new as(h,40,0,On),m,.42,u),Pe(m,u,h+.3),Pe(m-3,u,1.6),Pe(m+3,u,1.6);let d=new ee(new $e(p-1.3,n-1.75),Me(new Yt({transparent:!0,color:16777215,roughness:.15,depthWrite:!1}),"fall",{frag:[["color_fragment","float s = texture2D( tN, vec2( vWPos.x * 0.55, vWPos.y * 0.05 + uTime * 0.22 ) ).r, f = texture2D( tN, vec2( vWPos.x * 1.7, vWPos.y * 0.12 + uTime * 0.38 ) ).g; diffuseColor = vec4( vec3( 0.62, 0.70, 0.72 ), 0.06 + 0.5 * smoothstep( 0.45, 0.85, s * 0.6 + f * 0.5 ) );"]]}));d.position.set(m,1.4+(n-1.75)/2,A-.03),d.rotation.y=On,i.add(d);for(let x of[-1,1]){let v=x<0?s(566)-.1:s(720)+.1,y=r-.9;gt(e,v,.1,y,.35,1.1,.35,[.62,.4,.02]);for(let E=0;E<6;E++)gt(e,v-x*.3,1+E*.55,y,.1,.55,.06,E%2?[.7,.7,.7]:[.55,.02,.02]);Pe(v,y,.4)}{let[x,v]=Jo(400,1806),y=v+.65,E=8.4;gt(e,x,0,y,E+.8,.9,.9,z.rubble),gt(e,x,.9,y,E+1,.1,1.05,z.cap),gt(e,x,1,y,E,2.75,.22,[.075,.085,.1]);for(let C=0;C<9;C++)Ko.push([x-E/2+(C+.5)*E/9,y+.95,.42]),Pe(x-E/2+(C+.5)*E/9,y+.3,.7);let b=En(1536,502,C=>{C.fillStyle="#3a4048",C.fillRect(0,0,1536,502),C.fillStyle="#f4f4f1",C.textBaseline="middle",C.textAlign="left";let _=[["NSBM \u0DC4\u0DBB\u0DD2\u0DAD \u0DC3\u0DBB\u0DC3\u0DC0\u0DD2\u0DBA",104],["NSBM \u0BAA\u0B9A\u0BC1\u0BAE\u0BC8\u0BAA\u0BCD \u0BAA\u0BB2\u0BCD\u0B95\u0BB2\u0BC8\u0B95\u0BCD\u0B95\u0BB4\u0B95\u0BAE\u0BCD",251],["NSBM GREEN UNIVERSITY",398]];for(let[M,H]of _){let N=96;do C.font="600 "+N+'px "Segoe UI","Nirmala UI","Iskoola Pota",Latha,Arial';while(C.measureText(M).width>1130&&--N>40);C.fillText(M,370,H)}C.fillStyle="#7cc242",C.beginPath(),C.moveTo(70,150),C.quadraticCurveTo(70,330,180,350),C.quadraticCurveTo(190,190,70,150),C.fill(),C.fillStyle="#2f9a57",C.fillRect(188,160,110,130),C.fillStyle="#2b63ae",C.beginPath(),C.moveTo(120,130),C.quadraticCurveTo(190,130,186,330),C.quadraticCurveTo(170,190,120,130),C.fill()},{repeat:!1}),T=new ee(new $e(E-.1,2.65),or(16777215,.55,{map:b}));T.position.set(x,2.37,y+.125),T.receiveShadow=!0,i.add(T)}}function Bd(i,t,e,n){let s=or(13225168,.26,{metalness:.85}),r=new ei,o=13,a=new qn(new Fo(1,.017,8,72),s,o+3),l=new le,c=new ln,f=2.15;r.position.set(t,3.75,e),r.rotation.set(.12,0,-.42);for(let g=0;g<o;g++){let h=(g/(o-1)-.5)*2.5,u=f*Math.cos(h);l.compose(new O(0,f*Math.sin(h),0),c.setFromEuler(new Ai(On/2,0,0)),new O(u,u,1.6)),a.setMatrixAt(g,l)}for(let g=0;g<3;g++)l.compose(new O,c.setFromEuler(new Ai(0,g*On/3,0)),new O(f,f,1.2)),a.setMatrixAt(o+g,l);let m=new ee(new Fo(2.75,.075,8,60,On*.95),s);m.rotation.set(On/2,0,2.6),m.scale.z=2.6,m.position.y=-.5;let p=new ee(new hn(.015,.075,2.6,12),s);p.position.y=f+1.1;let A=new ee(new hn(.16,.3,1.7,20),s);A.position.set(t+.3,1.75,e),r.add(a,m,p,n),n.position.set(0,0,0),n.scale.setScalar(.78),i.add(r,A),r.traverse(g=>{g.isMesh&&(g.castShadow=g.receiveShadow=!0)}),A.castShadow=!0}function Ld(i){let t=c=>c.n[1]<-.7&&c.len>10,e=c=>c.n[1]<-.7&&c.len<=10,n=c=>c.n[0]>.7&&c.len<10,{es:s,z:r}=ue("GO",{zone:"gate",floors:1,roof:"green",para:.5,style:c=>t(c)?"shopwin":e(c)?"cube":n(c)?"door1":"small",col:c=>e(c)||n(c)?z.royal:z.white}),o=s.find(t),a=s.find(e),l=s.find(n);if(o){let c=u=>{let d=u/7*On/2;return[1.75*Math.sin(d),2.75+1.2*Math.cos(d)]},f=o.z.metal;for(let u=0;u<7;u++){let[d,x]=c(u),[v,y]=c(u+1),E=(u+.5)/7*On/2,b=[o.n[0]*Math.sin(E),Math.cos(E),o.n[1]*Math.sin(E)];f.quad(o.P(.2,x,d),o.P(o.len-.1,x,d),o.P(o.len-.1,y,v),o.P(.2,y,v),b,null,z.awn);for(let T of[.2,o.len-.1])f.quad(o.P(T,2.75,0),o.P(T,x,d),o.P(T,y,v),o.P(T,2.75,0),[o.d[0],0,o.d[1]],null,z.awn)}It(o,.2,o.len-.1,2.5,2.76,1.7,1.75,z.awn),It(o,0,o.len,.1,.3,0,1.3,z.conc);for(let u of[.25,o.len/3,o.len*2/3])It(o,u-.2,u+.2,0,3.2,-.1,.1,z.white);let m=o.P(o.len/2+1.3,4.72,.04),p=o.P(o.len/2-2.6,4.72,.04);Si(i,"THE NSBM SHOP",...m,Yo(o),.85,"#1c4f86"),Si(i,"GIFTS AND SOUVENIRS",...p,Yo(o),.33,"#5b6670");let A=En(1536,256,u=>{u.clearRect(0,0,1536,256);let d=["#c1272d","#1d8a52","#1c4f86","#e8e6e0","#a4c639","#23262d"];for(let x=0;x<15;x++){let v=60+x*98+at(-12,12),y=36+at(-6,10),E=at(.85,1.05);u.fillStyle=d[Math.floor(ne()*6)],u.beginPath();for(let[b,T]of[[-14,0],[14,0],[42,18],[34,46],[23,40],[24,104],[-24,104],[-23,40],[-34,46],[-42,18]])u.lineTo(v+b*E,y+T*E);u.fill(),u.fillStyle="rgba(255,255,255,.75)",u.fillRect(v+4,y+26*E,12,9),x%3===0&&(u.fillStyle="#c9a78c",u.beginPath(),u.arc(v,y-17,13,0,7),u.fill(),u.fillStyle="#23262d",u.fillRect(v-19*E,y+106*E,38*E,88))}u.fillStyle="#6b4a30",u.fillRect(0,214,1536,9);for(let x=0;x<70;x++)u.fillStyle=d[x%6],u.fillRect(x*22+at(0,6),196+at(0,6),14,17)},{repeat:!1}),g=new ee(new $e(o.len-1.3,2.2),or(16777215,.8,{map:A,transparent:!0,depthWrite:!1}));g.position.set(...o.P(o.len/2,1.55,-.7)),g.rotation.y=Yo(o),i.add(g);let h=o.P(2.6,0,2.7);Lf(r,h[0],.1,h[2],3.4,.5,1.1,Yo(o),5);for(let u of[-1.2,0,1.2])Pe(h[0]+u,h[2],.75)}if(a&&(It(a,.3,.9,.1,3.9,0,.13,z.limeb),It(a,a.len-.9,a.len-.3,.1,3.9,0,.13,z.limeb),It(a,.3,a.len-.3,3.3,3.9,0,.13,z.limeb),It(a,.9,a.len-.9,.1,.3,-1.4,.5,z.cap)),l){let c=m=>Math.hypot(l.P(m,0)[0]-a.m[0],l.P(m,0)[2]-a.m[1]),f=c(0)<c(l.len)?0:l.len-.55;It(l,0,l.len,4.85,5.3,0,.1,z.limeb),It(l,f,f+.55,0,4.9,0,.1,z.limeb)}}function Id(i,t){let e=t.es.filter(o=>o.n[0]<-.7).sort((o,a)=>Math.abs(o.m[1]-66)-Math.abs(a.m[1]-66))[0];if(!e)return;let n=e.len,s=n/2;It(e,1.2,n-1.2,3.65,5.5,0,3.9,z.slate),It(e,1.2,1.9,0,3.7,0,3.9,z.slate),It(e,n-1.9,n-1.2,0,3.7,0,3.9,z.slate);for(let o of[1.55,n-1.55])for(let a of[.6,1.8,3.2]){let l=e.P(o,0,a);Pe(l[0],l[2],.6)}let r=4;for(let o=0;o<r;o++){let a=2.6+(n-5.2)*o/(r-1);It(e,a-.38,a+.38,0,3.7,2.3,3.1,z.white),It(e,a-.1,a+.1,2.2,2.65,3.1,3.24,z.black);let l=e.P(a,0,2.7);Pe(l[0],l[2],.55)}It(e,.6,n-.6,.1,.17,0,9,[.27,.275,.285]),Si(i,"RECREATION CENTER",...e.P(s,4.55,3.98),Yo(e),.78,"#e6e2d6","E2");for(let o of[.9,n-.9]){let a=e.P(o,0,6.5),l=Math.atan2(e.n[0],e.n[1]);Lf(li("e"),a[0],.1,a[2],1.5,.8,4.4,l,3);for(let c of[4.9,6.5,8.1]){let f=e.P(o,0,c);Pe(f[0],f[2],.85)}}}function Hd(i,t){let e=[];for(let[r,o]of Object.entries(t)){let a=o.es.filter(v=>v.n[1]>.5).sort((v,y)=>y.len-v.len)[0];if(!a)continue;let l=ce[r].h,c=Math.min(5.6,a.len*.42),f=r==="D1A"?.1:a.len-c-.1,m=f+c,p=l/9,A=1.5,g=a.z,h=[a.n[0],0,a.n[1]];for(let v of[f,m-.3])It(a,v,v+.3,0,l+1.6,0,A+.08,z.white);It(a,f,m,l+.9,l+2.6,0,A+.1,z.white),Ln(a,f,m,0,l+1,A-.06,z.teal,"glass");for(let[v,y]of[[f-.01,-1],[m+.01,1]])g.glass.quad(a.P(v,6.3,.1),a.P(v,6.3,A),a.P(v,l+1,A),a.P(v,l+1,.1),[a.d[0]*y,0,a.d[1]*y],[0,6,1.4,6,1.4,l,0,l],z.teal);for(let v=0;v<9;v++){let y=v*p;It(a,f,m,y-.12,y+.12,A-.1,A+.03,z.white),It(a,(f+m)/2-.04,(f+m)/2+.04,y,y+p,A-.1,A,z.frame);for(let[E,b,T]of[[f+.5,m-.5,y+.1],[m-.5,f+.5,y+p/2]])g.wall.quad(a.P(E,T,A-.03),a.P(b,T+p/2-.15,A-.03),a.P(b,T+p/2+.1,A-.03),a.P(E,T+.25,A-.03),h,null,z.white)}let u=ce[r].p,d=[(u[0][0]+u[1][0])/2,(u[0][1]+u[1][1])/2],x=[(u[2][0]+u[3][0])/2,(u[2][1]+u[3][1])/2];for(let v of[.12,.17,.22,.45,.5,.8])for(let y of[-1,1])e.push([d[0]+(x[0]-d[0])*v+y*1.1,l,d[1]+(x[1]-d[1])*v])}let n=new qn(new hn(.75,.8,1.9,18),or(14672610,.5),e.length),s=new le;e.forEach((r,o)=>n.setMatrixAt(o,s.makeTranslation(r[0],r[1]+.95,r[2]))),n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,i.add(n)}function zd(i){let t=i.es.filter(e=>e.n[1]>.4).sort((e,n)=>n.len-e.len)[0];if(t){for(let e=0;e<3;e++)It(t,.6,t.len-.6,.1,.2+e*.12,0,2.2-e*.45,z.step);It(t,-.1,t.len+.1,4.9,7,-.1,.9,z.white);for(let e of[.02,.24,.76,.98]){let n=e*t.len;It(t,n-.45,n+.45,0,5,0,.85,z.white)}}}function Nd(i){let t=gn[0].p,e=li("a"),n=(o,a)=>Math.atan2(o,-a)/ze,s=(o,a)=>Math.hypot(o,a)<80,r=(o,a,l,c)=>{let f=null,m=l;for(let p=1;p<t.length-1;p+=2){let A=t[p-1],g=t[p+1],h=Math.hypot(g[0]-A[0],g[1]-A[1])||1,u=t[p][0]-(g[1]-A[1])/h*o,d=t[p][1]+(g[0]-A[0])/h*o,x=(Math.abs(o)+3)/Math.abs(o),v=Xe(t[p][0]+(u-t[p][0])*x,t[p][1]+(d-t[p][1])*x)-Xe(u,d),y=u<0&&d>56&&d<68||s(u,d)&&Math.hypot(u,d)>66&&n(u,d)>-31&&n(u,d)<5||i.cob(u,d)<.5,E=!y&&(a(u,d)||Math.abs(v)>.7)&&i.bld(u,d)>.7&&i.road(u,d)>2.7;{let b=ye(v>0?l+v*.75:v<-.7?.85:l,.4,3.2);m=f?m+(b-m)*.22:b}if(!E){f=null;continue}if(f){let b=bi(f,[u,d],e);if(b.len<5&&b.len>.1){It(b,-.03,b.len+.03,0,m,-.22,.22,z.rubble),It(b,-.03,b.len+.03,m,m+.1,-.3,.3,z.cap);let T=Math.ceil(b.len/.55);for(let C=0;C<T;C++){let _=b.P(b.len*(C+.5)/T,0);Pe(_[0],_[2],.34)}if(c)for(let C=0;C<3;C++){let _=b.P(b.len*(C+.5)/3,0,.75*(b.n[0]*(f[0]-t[p][0])+b.n[1]*(f[1]-t[p][1])>0?1:-1));ar.push([_[0],_[2],m*.75,1.15])}}}f=[u,d]}};r(8.35,(o,a)=>o<-10&&a>63&&a<99,.9,!1),r(8.35,(o,a)=>s(o,a)&&n(o,a)>-78&&n(o,a)<-60,1,!0),r(8.35,(o,a)=>s(o,a)&&(n(o,a)>-60&&n(o,a)<12||n(o,a)>26&&n(o,a)<80),.4,!1),r(8.35,(o,a)=>o>10&&a>70&&a<92,.8,!0),r(-8.35,(o,a)=>s(o,a)&&(n(o,a)>-44.5&&n(o,a)<-30||n(o,a)>14&&n(o,a)<26),.85,!1),r(-8.35,(o,a)=>o>10&&a>12&&a<42,1,!0)}function Ud(){let i=li("ring"),t=ce.BN.h;re(i,ve,32,42.6,-28,9,t+3.3,t+3.6,z.white);for(let e=-27;e<=8.1;e+=5)for(let n of[33,41.8]){let[s,r]=Te(n,e);gt(i,s,t,r,.35,3.35,.35,z.white,-e*ze)}re(i,ve,36,36.3,-27,8,t,t+3.3,[.05,.07,.08]);for(let[e,n,s,r]of[[44.6,-30,11,2.7],[46.6,40,66,1.9]]){re(i,ve,e,e+.7,n,s,0,r,Pd),qo(e+.35,n,s,.6);for(let o=n;o<s;o+=1.05){for(let a=.55;a<r;a+=.8)ar.push([...Te(e+.55,o+at(-.2,.2)),a,1.15]);ar.push([...Te(e+.35,o),r,1.1])}}{let e=ce.B1.h,[n,s]=[-33,38];gt(i,n,e+3.2,s,9,.3,8,z.white);for(let r of[-4,-1.3,1.3,4])for(let o of[-3.5,3.5])gt(i,n+r,e,s+o,.28,3.2,.28,z.white);gt(i,n,e+3.5,s,4,1.6,3.6,z.white)}}function Fd(i,t){let e=i.z,n=t>0?i:bi(i.b,i.a,e),s=n.len,r=ye(Math.hypot(...n.m)-76.8,2.2,9),o=s/2;It(n,o-2.7,o+2.7,3.7,4.15,0,r,z.white),It(n,o-2.4,o+2.4,.1,.2,0,r,z.step);for(let a of[-2.3,2.3])for(let l of[r-.4,r*.45]){It(n,o+a-.2,o+a+.2,0,3.7,l-.2,l+.2,z.white);let c=n.P(o+a,0,l);Pe(c[0],c[2],.32)}be(un.C3M,()=>{ue("C3M",{zone:"c3",floors:4,roof:"conc",style:()=>"ribbon",col:()=>z.block});let a=ce.C3M.p,l=(a[0][0]+a[1][0])/2,c=(a[0][1]+a[1][1])/2,f=-Math.atan2(a[1][1]-a[0][1],a[1][0]-a[0][0]);gt(e,l,0,c,4.6,14.6,3,z.blueg,f,"metal");for(let m=1.8;m<14;m+=1.8)gt(e,l,m,c,4.7,.1,3.1,z.frame,f);Pe(l,c,2.6)})}function Ed(i,t,e,n,s){let r=[0,1].map(h=>(t[0][h]+t[1][h]+t[2][h]+t[3][h])/4),o=t.map(h=>{let u=Math.hypot(h[0]-r[0],h[1]-r[1]);return[r[0]+(h[0]-r[0])*(1+s/u),e,r[1]+(h[1]-r[1])*(1+s/u)]}),a=(h,u)=>[(h[0]+u[0])/2,e+n,(h[2]+u[2])/2],[l,c,f,m]=o,p=a(l,m),A=a(c,f),g=(h,u)=>{let d=[(h[0]+u[0])/2-r[0],(h[2]+u[2])/2-r[1]],x=Math.hypot(...d),v=Math.hypot(n,x);i.metal.quad(h,u,A,p,[d[0]/x*n/v,x/v,d[1]/x*n/v],null,z.tile)};g(l,c),g(m,f);for(let[h,u,d]of[[l,m,p],[c,f,A]]){let x=[d[0]-r[0],d[2]-r[1]],v=Math.hypot(...x),y=[x[0]/v,0,x[1]/v],E=b=>[b[0]-y[0]*s*.8,b[1],b[2]-y[2]*s*.8];i.wall.quad(E(h),E(u),E(d),E(d),y,null,z.white)}}function Od(){let i=li("c3");ce.CANT.h=7,ue("CANT",{zone:"c3",floors:2,roof:"conc",style:t=>e=>e?"sq":t.len>14?"panels":"base",col:()=>t=>t?z.white:z.rubble,para:0}),be(un.CANT,()=>Ed(i,ce.CANT.p,7.05,3,1.3)),be(un.CAN2,()=>{let t=ce.CAN2.p;Ed(i,t,3.7,1.9,.8),t.forEach((e,n)=>{let s=t[(n+1)%4],r=n%2?1:3;for(let o=0;o<r;o++){let a=e[0]+(s[0]-e[0])*o/r,l=e[1]+(s[1]-e[1])*o/r;gt(i,a,0,l,.55,3.75,.55,z.white),Pe(a,l,.42)}})})}function kd(){let i=li("e"),t=ce.E1G.p,e=8,n=ce.E1G.h+.95,s=(r,o)=>{let a=[0,1].map(l=>(t[0][l]*(1-r)+t[1][l]*r)*(1-o)+(t[3][l]*(1-r)+t[2][l]*r)*o);return[a[0],n+2.1*(1-(2*o-1)**2),a[1]]};for(let r=0;r<e;r++){let o=2*(r+.5)/e-1;i.metal.quad(s(.01,r/e),s(.99,r/e),s(.99,(r+1)/e),s(.01,(r+1)/e),[0,.97,.24*o],null,z.roofw)}for(let[r,o]of[[.01,-1],[.99,1]])for(let a=0;a<e;a++){let l=s(r,a/e),c=s(r,(a+1)/e);i.wall.quad([l[0],n-.1,l[2]],[c[0],n-.1,c[2]],c,l,[o,0,0],null,z.white)}}var uo=[];function Gd(){let i=li("gate"),t=214.5;for(let[s,r]of[[-185,-36],[12,225]]){gt(i,(s+r)/2,-.05,t,r-s,.23,1.7,z.conc),In(i,[[s,t-.7],[r,t-.7],[r,t+.7],[s,t+.7]],.19,void 0,"lawn");for(let o=s+3;o<r;o+=7.5)uo.push([o,t,.62]),Pe(o,t,.3);for(let o=s+1;o<r;o+=2.5)ar.push([o,t+at(-.2,.2),.38,.7])}let e=(s,r,...o)=>be(Xe(s,r),()=>n(s,r,...o)),n=(s,r,o,a,l,c,f,m)=>{let p=Math.cos(c),A=Math.sin(c),g=(h,u)=>[s+h*p+u*A,r-h*A+u*p];gt(i,s,0,r,o,l,a,z.white,c),gt(i,s,l,r,o+.5,.5,a+.5,z.cap,c);for(let[h,u]of m){let d=g(h*o,-.12);gt(i,d[0],0,d[1],u,l+1.2,a+.9,z.brick,c)}for(let h=0;h<f;h++){let u=l/f*h+1.1,d=Math.round(o/2.8),x=Math.round(a/3.4);for(let v=0;v<d;v++){let y=((v+.5)/d-.5)*o;if(m.some(([b,T])=>Math.abs(y-b*o)<T/2+.7))continue;let E=g(y,-a/2-.03);gt(i,E[0],u,E[1],1.3,1.5,.1,[.035,.05,.055],c)}for(let v of[-1,1])for(let y=0;y<x;y++){let E=g(v*(o/2+.03),((y+.5)/x-.5)*a);gt(i,E[0],u,E[1],.1,1.5,1.5,[.035,.05,.055],c)}}};e(82,292,36,28,9,.1,2,[]),e(36,286,30,22,15,.3,4,[[.36,6]]),e(40,316,24,34,17,-.35,4,[[-.4,5],[.4,5]]),e(-13,306,24,46,18,-.12,5,[[0,13]]),e(-60,314,22,50,23,-.22,6,[[.38,6]]);for(let s=-100;s<125;s+=6.5)Math.abs(s+6)>9&&uo.push([s+at(-.6,.6),231,at(.85,1.15)]);gt(i,60,0,228.6,120,1.1,.3,z.cap),gt(i,-62,0,228.6,92,1.1,.3,z.cap)}var zf=Math.PI/180,If=Math.PI,Hf=(i,t)=>[Math.sin(t*zf)*i,-Math.cos(t*zf)*i],Zo=i=>vn[i]||(vn[i]=new ps),Ji=(i,t,e)=>rr.push([i,t,e]),jo=(i,t,e,n,s,r,o,a,l=128,c)=>{let f=En(Math.round(t*l),Math.round(e*l),a,{repeat:!1}),m=new ee(new $e(t,e),new Yt({map:f,roughness:.5,...c?{emissive:16777215,emissiveMap:f,emissiveIntensity:c}:{},polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));return m.position.set(n,s,r),m.rotation.y=o,i.add(m),m};function Xd(i,t){{let e=Zo("c1"),n=6,s=.16,r=.5,o=71.6;be(Dl,()=>{for(let a=0;a<n;a++)re(e,[0,0],o+a*r,76.2,-27.5,1,0,.15+s*(a+1),z.step);for(let a of[-28.2,1]){re(e,[0,0],o-.2,75.6,a,a+.7,0,1.55,z.rubble),re(e,[0,0],o-.3,75.6,a-.08,a+.78,1.55,1.66,z.cap);for(let l=o;l<75.6;l+=.6)Ji(...Hf(l,a+.35),.4)}}),t.levels.push((a,l)=>{let c=Math.hypot(a,l);if(c<o||c>76.2)return 0;let f=Math.atan2(a,-l)/zf;return f>-27.5&&f<1?Dl+.15+s*Math.min(n,Math.floor((c-o)/r)+1)-Xe(a,l):0});for(let a=2;a<19;a+=1){let l=Hf(71.8,a+.5),c=1.25;be(Xe(...l),()=>{re(e,[0,0],71.6,72.05,a,a+1.02,-.3,c,z.rubble),re(e,[0,0],71.52,72.13,a,a+1.02,c,c+.1,z.cap)}),Ji(...l,.7)}}{let e=Zo("a"),n=Kn,s=n.n,r=(n.x1-n.x0)/s,o=(n.hi-n.lo)/s,a=(n.z0+n.z1)/2,l=n.z1-n.z0;be(n.lo,()=>{for(let c=0;c<s;c++){let f=n.x0+c*r;gt(e,(f+n.x1)/2,-.2,a,n.x1-f,.35+o*(c+1),l,z.step)}for(let[c,f]of[[n.z0-.3,1.1],[n.z1+.3,1.1]])for(let m=0;m<s;m+=2)gt(e,n.x0+(m+1)*r,-.6,c,r*2+.02,.75+f+o*(m+1.5),.55,z.rubble),gt(e,n.x0+(m+1)*r,.15+f+o*(m+1.5),c,r*2+.02,.12,.7,z.cap);for(let c of[-1,1])for(let f=0;f<s;f++)gt(e,n.x0+(f+.5)*r,1.05+o*(f+1),a+c*(l/2-.1),r+.03,.06,.06,z.frame)});for(let c=n.x0;c<n.x1;c+=.5)Ji(c,n.z0-.3,.4),Ji(c,n.z1+.3,.4);t.levels.push((c,f)=>c<n.x0||c>n.x1+.3||f<n.z0||f>n.z1?0:n.lo+.15+o*Math.min(s,Math.floor((c-n.x0)/r)+1)-Xe(c,f)),be(Gi,()=>{for(let[d,x]of[[55.2,59.2],[63.9,64.3]]){gt(e,-53.8,0,(d+x)/2,-50.6- -57,3.7,x-d,z.white);for(let v=d;v<=x;v+=.8)for(let y=-57;y<=-50.6;y+=.8)Ji(y,v,.45)}gt(e,-53.8,3.7-.35,59.75,-50.6- -57+.1,.5,64.3-55.2,z.white),gt(e,-53.8,3.7+.1,59.75,-50.6- -57-.3,2.6,64.3-55.2-.3,[.05,.035,.025]),gt(e,-53.8,3.7+2.7,59.75,-50.6- -57+.5,1.15,64.3-55.2+.5,z.block);for(let d of[-57,-50.6])for(let x=0;x<=4;x++)gt(e,d,3.7+.1,55.2+(64.3-55.2)*x/4,.1,2.6,.1,z.black);let u=(d,x,v)=>{let y=d.createLinearGradient(0,0,0,v);y.addColorStop(0,"#6b4212"),y.addColorStop(.5,"#b3782a"),y.addColorStop(1,"#4a2c10"),d.fillStyle=y,d.fillRect(0,0,x,v);for(let E=0;E<60;E++)d.fillStyle=`rgba(${E%2?"255,214,140":"40,22,8"},${at(.1,.35)})`,d.fillRect(at(0,x),at(v*.1,v),at(8,60),at(6,40));for(let E=0;E<9;E++){let b=x*(E+.5)/9,T=v*at(.12,.3),C=d.createRadialGradient(b,T,2,b,T,46);C.addColorStop(0,"#fff3cf"),C.addColorStop(.2,"rgba(255,214,130,.8)"),C.addColorStop(1,"rgba(255,190,90,0)"),d.fillStyle=C,d.fillRect(b-46,T-46,92,92)}for(let E=0;E<6;E++){let b=x*at(.08,.92);d.fillStyle="#1d130c",d.beginPath(),d.arc(b,v*.6,17,0,7),d.fill(),d.beginPath(),d.ellipse(b,v*.82,32,46,0,0,7),d.fill()}d.fillStyle="#0d0b0a";for(let E=0;E<=3;E++)d.fillRect(x*E/3-5,0,10,v);d.fillRect(0,0,x,8),d.fillRect(0,v-8,x,8)};for(let[d,x]of[[-50.6-.1,If/2],[-57+.1,-If/2]])jo(i,64.3-55.2-.2,2.5,d,3.7+1.4,59.75,x,u,110,.55),jo(i,2.9,.85,d+(x>0?.4:-.4),3.7+3.3,59.75+(x>0?-1.9:1.9),x,(v,y,E)=>{v.fillStyle="#4a4744",v.fillRect(0,0,y,E),v.fillStyle="#ff2a12",v.font="700 "+E*.92+'px "Arial Narrow","Segoe UI",Arial',v.textAlign="center",v.textBaseline="middle",v.fillText("BARISTA",y/2,E*.55,y*.94)},128,1.1)}),be(Gi,()=>{for(let c=0;c<9;c++)gt(e,-48.6+c*.8,3.6,61.6,.14,.3,4.6,z.mid);for(let c of[59.5,63.7]){gt(e,-45.4,3.25,c,7.2-.3,.35,.3,z.mid);for(let f of[-48.6,-42.2])gt(e,f,0,c,.4,3.3,.4,z.mid),Ji(f,c,.35)}})}{let e=[],n=[],s=[],l=Xe(-157,-92),c=h=>.95-.62*h/46,f=(h,u,d)=>new O(h,u,d),m=(h,u,d,x)=>{let v=u.clone().sub(h),y=Math.abs(v.y)<.9*v.length()?f(0,1,0):f(1,0,0),E=y.cross(v).normalize(),b=v.clone().cross(E).normalize(),T=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([C,_])=>E.clone().multiplyScalar(C*d).addScaledVector(b,_*d));for(let C=0;C<4;C++){let _=T[C],M=T[(C+1)%4],H=_.clone().add(M).normalize();for(let N of[h.clone().add(_),h.clone().add(M),u.clone().add(M),h.clone().add(_),u.clone().add(M),u.clone().add(_)])e.push(N.x,N.y,N.z),n.push(H.x,H.y,H.z),s.push(...x)}},p=22;for(let h=0;h<p;h++){let u=46*h/p,d=46*(h+1)/p,x=c(u),v=c(d),y=Math.floor(h/3.2)%2?[.75,.74,.72]:[.52,.05,.03],E=[[1,1],[-1,1],[-1,-1],[1,-1]];E.forEach(([b,T],C)=>{let[_,M]=E[(C+1)%4];m(f(b*x,u,T*x),f(b*v,d,T*v),.055,y),m(f(b*x,u,T*x),f(_*v,d,M*v),.03,y),m(f(b*v,d,T*v),f(_*v,d,M*v),.03,y)})}m(f(0,46-.5,0),f(0,46+4.5,0),.04,[.6,.6,.6]);let A=new Ae;for(let[h,u]of[["position",e],["normal",n],["color",s]])A.setAttribute(h,new Qt(u,3));let g=new ee(A,new Yt({vertexColors:!0,roughness:.5,metalness:.3,side:ge}));g.position.set(-157,0,-92),g.castShadow=g.receiveShadow=!0,i.add(g),Ji(-157,-92,1.6),gt(Zo("c2"),-157+3.5,0,-92,3,2.6,2.4,z.white),Ji(-157+3.5,-92,1.9)}{let{es:e,z:n}=ue("NT",{zone:"new",floors:11,roof:"conc",para:.3,style:()=>"panels",col:()=>z.conc,tops:[[-177,39,6,6,7,0],[-167,48,4,5,3.5,0]]}),s=ce.NT.h,r=[[.01,.3,.2],[.33,.52,.05],[.02,.2,.42],[.01,.36,.28],[.42,.36,.22]];be(un.NT,()=>{for(let o of e){let l=s/11;for(let c=0;c<5;c++)for(let f=0;f<11;f++){let m=Math.sin(c*12.9+f*4.1+o.a[0])*43758.5,p=m-Math.floor(m);if(p<.3)continue;let A=r[Math.floor(c*.8+f*.35+p*1.2)%5],g=o.len*c/5,h=o.len*(c+1)/5,u=1.1+p*.15;n.metal.quad(o.P(g,f*l+.2,u),o.P(h,f*l+.2,u),o.P(h,(f+1)*l,u+.1),o.P(g,(f+1)*l,u+.1),[o.n[0],0,o.n[1]],null,A)}for(let c=0;c<=o.len;c+=3){let f=o.P(c,0,1.4);gt(n,f[0],0,f[2],.07,s+1.5,.07,z.grey)}for(let c=3.6;c<s;c+=3.65){let f=o.P(o.len/2,0,1.4);gt(n,f[0],c,f[2],o.len+2,.06,.06,z.grey,Math.atan2(-o.d[1],o.d[0]))}}})}{let[e,n]=Vd(t,62.5,84),s=Zo("e"),r=-If/2+.25;be(Xe(e,n),()=>{gt(s,e,.05,n,2.6,.55,1.3,z.rubble,r),gt(s,e,.6,n,1.75,3.1,.42,z.cap,r),jo(i,1.35,2.5,e+Math.sin(r)*.23,2.15,n+Math.cos(r)*.23,r,(o,a,l)=>{o.fillStyle="#9d9788",o.fillRect(0,0,a,l),o.strokeStyle="#6d6759",o.lineWidth=5,o.strokeRect(8,8,a-16,l-16),o.fillStyle="#5b5548";for(let c=0;c<9;c++)o.fillRect(a*.16,l*(.16+c*.083),a*(c===8?.35:.68)*at(.85,1),5)})}),Ji(e,n,1.1)}{let[e,n]=Vd(t,-92,88),s=Zo("gate");gt(s,e,0,n,2.6,1.9,.3,z.cap,.5),Ji(e,n,1.1),jo(i,2.3,1.1,e+Math.sin(.5)*.17,1.25,n+Math.cos(.5)*.17,.5,(r,o,a)=>{r.fillStyle="#cfc9bb",r.fillRect(0,0,o,a),r.fillStyle="#4c4a45",r.textAlign="center",r.textBaseline="middle",r.font="600 "+a*.34+'px "Segoe UI",Arial',r.fillText("PARKING",o/2,a*.36),r.font="600 "+a*.2+'px "Segoe UI",Arial',r.fillText("LOT NO. 6",o/2,a*.7)})}{let[e,n]=Hf(18.4,172),s=Math.atan2(e,n);jo(i,1,.6,e,.55,n,s,(r,o,a)=>{r.fillStyle="#123f9c",r.fillRect(0,0,o,a),r.fillStyle="#fff",r.textAlign="center",r.textBaseline="middle",r.font="700 "+a*.32+"px Arial",r.fillText("KEEP LEFT",o/2,a*.3),r.fillRect(o*.32,a*.66,o*.42,a*.1),r.beginPath(),r.moveTo(o*.2,a*.71),r.lineTo(o*.4,a*.52),r.lineTo(o*.4,a*.9),r.fill()}).material.side=ge}}function Vd(i,t,e){for(let n=0;n<14;n+=.7)for(let s=0;s<6.28;s+=.5){let r=[t+Math.cos(s)*n,e+Math.sin(s)*n];if(i.road(...r)>3&&i.cream(...r)>1.4&&i.cob(...r)>1.4&&i.bld(...r)>2)return r}return[t,e]}var bn=tn,Ci=Math.PI,po=Ci/180,zl=(i,t)=>[Math.sin(t*po)*i,-Math.cos(t*po)*i],jn=(i,t,e)=>{let n=t-i.m[0],s=e-i.m[1],r=Math.hypot(n,s)||1;return(i.n[0]*n+i.n[1]*s)/r},Ti=(i,t=.7)=>i.n[1]>t,ms=(i,t=.7)=>i.n[1]<-t,Ps=(i,t=.7)=>i.n[0]>t,lr=(i,t=.7)=>i.n[0]<-t,Nf=[],xn=(i,t,e)=>Nf.push([i,t,e]),Pi=i=>vn[i]||(vn[i]=new ps);function Wd(i,t){let e=(h,u=.85,d={})=>new Yt({color:h,roughness:u,...d}),n=(h,u,d=0,x=0,v=0,y=i)=>{let E=new ee(h,u);return E.position.set(d,x,v),E.castShadow=E.receiveShadow=!0,y.add(E),E},s=fo,r=h=>u=>{let d=jn(u,0,0),x=s(u);return d>.75?h(x):d>-.75?v=>v?"stack":"base":x<-68?"punched":x<-52?"planted":x<-36?"framed":x<66?"sq":x<88?v=>v?"curtain":"base":x<100?"planted":"punched"};ue("B2",{zone:"ring",floors:6,roof:"lawn",style:r(h=>h<-83?"planted":h<-70?"punched":h<-63?"grooves":h<-43?u=>u?"curtain":"doors":"planted"),bush:()=>!0,plinth:.5,tops:[[-37,-16,8,7,3.2,.3]]}),ue("BN",{zone:"ring",floors:6,roof:"white",style:r(h=>h<-24?"planted":"framed"),bush:h=>jn(h,0,0)>.7,tops:[[-9,-37.5,6,5,3,.2]]}),ue("B3",{zone:"ring",floors:6,roof:"lawn",style:r(h=>h<51?"planted":h<58?"punched":h<79?u=>u?"curtain":"doors":h<86?u=>u?"grooves":"doors":h<100?"planted":h<114?"grooves":"fins"),bush:()=>!0,plinth:.5,tops:[[37,-12,7,9,3.4,-.3],[38,4,5,6,2,.1]]});let o=h=>h.n[0]<-.6,a=h=>o(h)&&h.m[1]>44;ue("B1",{zone:"ring",floors:4,roof:"lawn",style:h=>Ps(h)?h.m[1]>38?"curtain":"balcony":a(h)?"planted":o(h)?u=>["base","curtain","ledge","ledge"][u]:Ti(h,.5)?u=>u?"slots":"wide":"grooves",col:h=>a(h)?z.white:o(h)?u=>u?z.block:z.rubble:Ps(h)&&h.m[1]>38?z.cream:z.white,bush:h=>Ps(h)||Ti(h)||o(h),tops:[[-41,50,7,9,3,0],[-31,24,6,16,2.6,0]]}),ue("B1P",{zone:"ring",floors:1,roof:"white",style:h=>jn(h,0,0)>.7?"arcade":"curtain",col:h=>jn(h,0,0)>.7?z.mid:z.white,para:.3}),be(Gi,()=>Td(i,t));let l=(h,u=.62)=>d=>jn(d,0,0)>u?h(d):"slots";ue("C1F",{zone:"c1",floors:1,roof:"conc",style:h=>jn(h,0,0)>.8&&s(h)>-20&&s(h)<0?"arcade":"blank",col:()=>z.dark,para:.5}),ue("C1E",{zone:"c1",floors:4,roof:"lawn",style:h=>jn(h,0,0)>.62?s(h)>6?"balcony":s(h)<-14?"grooves":"curtain":jn(h,0,0)<-.62&&Math.abs(s(h)+5)<9?"curtain":"slots",col:h=>jn(h,0,0)<-.62?z.block:z.white,bush:h=>jn(h,0,0)>.6,tops:[[14,-86,9,7,3.4,0]]}),be(un.C1F,()=>{for(let h=-19;h<=0;h+=3.2){let[u,d]=zl(75.4,h);gt(Pi("c1"),u,0,d,.85,5.6,1,z.white,-h*po),xn(u,d,.75)}for(let h=-18;h<=0;h+=6){let[u,d]=zl(78.4,h);gt(Pi("c1"),u,.1,d,5,5.4,.1,z.lime,-h*po)}{let h=Pi("c1"),[u,d]=zl(78.5,9),x=-9*po;for(let v of[-1.6,1.6])gt(h,u+Math.cos(x)*v,6.5,d-Math.sin(x)*v,.55,11,.9,z.grey,x);for(let v of[10,13.8,17])gt(h,u,v,d,3.8,.5,1.6,z.grey,x);for(let v=8;v<16;v+=1)Zn.push({p:[u+at(-1.1,1.1),v+1,d+.3],n:[0,1],s:at(.7,1.1)})}{let h=zl(75.85,6.5);Si(i,"FACULTY OF SCIENCE",h[0],4.2,h[1],-6.5*po,.75,"#efe6d2","C1")}}),ue("C1A",{zone:"c1",floors:5,roof:"lawn",style:h=>ms(h,.4)?"bays":Ti(h,.3)?"framed":"sq"}),ue("C1B",{zone:"c1",floors:4,roof:"white",style:h=>lr(h,.6)?"slots":"grooves"}),ue("C1C",{zone:"c1",floors:5,roof:"lawn",style:h=>Ti(h)?"framed":ms(h)?"bays":"fins",bush:h=>Ti(h)}),ue("C1D",{zone:"c1",floors:4,roof:"white",style:h=>Ps(h,.4)?"slots":"grooves"}),ue("C2A",{zone:"c2",floors:6,roof:"lawn",style:h=>Ps(h,.2)&&Ti(h,.2)?"balcony":"fins",bush:()=>!0}),ue("C2B",{zone:"c2",floors:4,roof:"white",style:()=>"grooves"});{let h=d=>jn(d,0,0)>.8,u=d=>h(d)&&s(d)>-46;ue("C2C",{zone:"c2",floors:4,roof:"lawn",style:d=>h(d)?u(d)?"slats":x=>{let v=s(d);return x===0?v>-66&&v<-52?"doorsH":"blank":x===1?"curtain":x===2?"blank":v<-62?"wide":"curtain"}:Ti(d,.3)?"stack":"slots",col:d=>u(d)?z.block:z.white,bush:()=>!0})}ue("C2D",{zone:"c2",floors:3,roof:"white",style:h=>u=>u?Ti(h,.5)?"slots":"grooves":"base",col:()=>h=>h?z.white:z.rubble}),be(un.C2C,()=>Cd(i,t)),be(Gi,()=>Ud(i));for(let h of["C3A","C3B"])ue(h,{zone:"c3",floors:5,roof:"white",style:()=>"sq"});ue("C3C",{zone:"c3",floors:5,roof:"conc",style:h=>jn(h,0,0)>.6?u=>u?"sq":"wide":"slots",plinth:.5,tops:[[bn(960,445,18)[0]+3.6,bn(960,445,18)[1]-4.8,6,6,3,.4]]}),be(un.C3C,()=>{let h=vn.c3&&[...ce.C3C.p].map((v,y,E)=>bi(v,E[(y+1)%E.length],vn.c3)).filter(v=>v.len>8).sort((v,y)=>Math.hypot(...v.m)-Math.hypot(...y.m))[0],u=jn(h,0,0)>0?1:-1,d=h.n[0]*u,x=h.n[1]*u;Si(i,"FACULTY OF ENGINEERING  C3",h.m[0]+d*.2,5.35,h.m[1]+x*.2,Math.atan2(d,x),.75,"#4a4744"),Fd(h,u)}),ue("A1",{zone:"a",floors:2,roof:"conc",style:h=>Ti(h)?"curtain":ms(h)&&h.len>20?"panels":"grooves",para:.6}),ue("AH",{zone:"a",floors:2,roof:"green",style:()=>"grooves"}),ue("AN",{zone:"a",floors:2,roof:"conc",style:h=>ms(h)?"arcade":"small",bush:h=>Ps(h)||ms(h)}),be(un.PORCH,()=>{let h=ce.PORCH,u=Pi("a"),d=h.p.map(T=>T[0]),x=h.p.map(T=>T[1]),v=Math.min(...d),y=Math.max(...d),E=Math.min(...x),b=Math.max(...x)+1.5;gt(u,(v+y)/2,4.6,(E+b)/2,y-v,.9,b-E,z.white);for(let T of[v+.5,y-.5])for(let C of[b-.6,(E+b)/2])gt(u,T,0,C,.7,4.6,.9,z.grey),xn(T,C,.6);Si(i,"NSBM GREEN UNIVERSITY",(v+y)/2,5.07,b+.02,0,.62,"#2c5a34")});{let h={};for(let u of["D1A","D1B"])h[u]=ue(u,{zone:"d1",floors:9,roof:"conc",style:d=>d.len>20?u==="D1A"==d.n[0]>0?"tints":"hostel":"small"});be(un.D1A,()=>Hd(i,h))}be(un.D1C,()=>zd(ue("D1C",{zone:"d1",floors:1,roof:"conc",style:h=>Ti(h,.3)?"arcade":"grooves",para:.8}))),Qo("SAIL",{zone:"d1",col:z.roofw,y:(h,u)=>5.2+3.2*Math.max(0,Math.min(1,(u+150)/40)),post:9}),ue("D1R",{zone:"d1",floors:1,roof:"conc",style:h=>ms(h,.4)?"arcade":"blank",para:.7}),Od(),be(hs,()=>Id(i,ue("E1W",{zone:"e",floors:3,roof:"lawn",style:h=>lr(h,.7)&&Math.abs(h.m[1]-66)<7?u=>u?"curtain":"lobby":lr(h,.5)?"curtain":"grooves",bush:h=>lr(h,.5)||ms(h)}))),ue("E1G",{zone:"e",floors:3,roof:"white",style:()=>"grooves",col:h=>ms(h)?z.slate:z.white}),be(hs,()=>kd()),ue("E1T",{zone:"e",floors:3,roof:"conc",style:h=>lr(h)?"curtain":"grooves",col:()=>z.slate}),be(hs,()=>{let h=ce.E1S,u=Pi("e"),d=h.p.map(T=>T[0]),x=Math.min(...d),v=Math.max(...d),y=h.p.map(T=>T[1]),E=Math.min(...y),b=Math.max(...y);In(u,[[x,E],[v,E],[v,b+1.5],[x,b+1.5]],(T,C)=>11.6+(C-E)*.12,z.roofw,"metal"),In(u,[[x,E],[v,E],[v,b+1.5],[x,b+1.5]],(T,C)=>11.3+(C-E)*.12,z.white,"wall",-1);for(let T=0;T<8;T++)gt(u,(x+v)/2,3.2+T*.45,b-1.2-T*1.15,v-x-1,.45,1.15,T%2?z.conc:z.grey);gt(u,(x+v)/2,2.6,b-.4,v-x,1.6,.3,z.white),gt(u,(x+v)/2,0,E+.3,v-x,11,.4,z.white);for(let T=x+.6;T<v;T+=7.4)gt(u,T,0,b-.7,.6,11.6,.6,z.white),xn(T,b-.7,.5);gt(u,(x+v)/2,.1,b-3.2,v-x,2.6,.2,z.black)});for(let[h,u]of[["D2N","S"],["D2W","E"],["D2E","W"],["D2F","S"]])ue(h,{zone:"d2",floors:7,roof:h==="D2F"?"lawn":"conc",style:d=>d.len>7&&(ms(d)||(u==="S"?Ti(d):u==="E"?Ps(d):lr(d)||Ps(d)))?"flats":"small",col:d=>h==="D2E"&&lr(d)?z.slate:z.white});be(0,()=>Ld(i)),Qo("SH1",{zone:"gate",post:6}),Qo("SH2",{zone:"gate"}),Qo("SH3",{zone:"gate"}),ue("SM1",{zone:"c2",floors:1,roof:"conc",style:()=>"small",bush:()=>!0,para:.4});for(let h of["SM2","SM3"])ue(h,{zone:"gate",floors:1,roof:"lawn",style:()=>"small",bush:()=>!0,para:.4});{let h=Pi("gate"),u=(d,x,v)=>{let y=bn(d,v),E=bn(x,v),b=E[0]-y[0],T=Math.round(b/4.2);gt(h,(y[0]+E[0])/2,.1,y[1],b,1.15,.22,z.white);for(let C=0;C<=T;C++)gt(h,y[0]+b*C/T,.1,y[1],.45,1.6,.45,z.white);for(let C=0;C<b;C+=.9)xn(y[0]+C,y[1],.42)};u(285,478,1803),u(830,1720,1818)}let c=e(12168860,.8),f=e(3421242,.45),m=Me(e(5983298,.95),"rock",{frag:[["color_fragment","float n = zF( vWPos * 1.3 ), m = zF( vWPos * 7.0 ); diffuseColor.rgb = mix( vec3( 0.10, 0.075, 0.06 ), vec3( 0.36, 0.29, 0.23 ), n * 0.55 + m * 0.45 ) * ( 0.7 + 0.5 * m );"]]}),p=n(new Kr([[12.55,0],[12.55,.5],[12.7,.56],[13.25,.56],[13.35,.48],[13.35,.1]].map(h=>new mt(...h)),96),c);p.position.y=.5,p.material=Me(e(12168860,.8,{side:ge}),"rim",{frag:[["color_fragment","diffuseColor.rgb *= 0.7 + 0.45 * zF( vWPos * 6.0 );"]]});let A=n(new as(12.6,64),Me(new Yt({color:866858,roughness:.04,envMapIntensity:1.25}),"water",{frag:[["normal_fragment_maps","vec2 p = vWPos.xz; float t = uTime; vec2 r = ( texture2D( tN, p * 0.11 + t * 0.018 ).rg + texture2D( tN, p * 0.23 - t * 0.026 ).gr - 1.0 ) * 0.11; float l = length( p ); r += p / max( l, 0.1 ) * sin( l * 5.0 - t * 5.0 ) * 0.09 * exp( - l * 0.34 ); normal = normalize( ( viewMatrix * vec4( r.x, 1.0, r.y, 0.0 ) ).xyz );"],["color_fragment","float lp = length( vWPos.xz ); if ( lp < 14.0 ) { /* blue tiled pool with wide steps, as in the photos */ float st = 0.0; for ( int i = 0; i < 3; i ++ ) st += smoothstep( 0.10, 0.0, abs( lp + ( texture2D( tN, vWPos.xz * 0.12 + uTime * 0.02 ).g - 0.5 ) * 0.5 - 11.4 + float( i ) * 1.1 ) ); vec2 ca = texture2D( tN, vWPos.xz * 0.21 + uTime * 0.03 ).rg * texture2D( tN, vWPos.xz * 0.17 - uTime * 0.025 ).gr; diffuseColor.rgb = mix( vec3( 0.018, 0.30, 0.50 ), vec3( 0.05, 0.44, 0.62 ), smoothstep( 6.0, 12.6, lp ) ) * ( 0.85 + 0.9 * smoothstep( 0.22, 0.5, ca.x + ca.y * 0.3 ) * 0.5 ) * ( 1.0 - 0.28 * st ); }"]]}));A.rotation.x=-Ci/2,A.position.y=.88,A.castShadow=!1,n(new hn(3.4,3.4,.1,48),e(6193004,.5),0,.81,0);for(let h=0;h<64;h+=1){let u=h/64*2*Ci;h%1===0&&xn(Math.cos(u)*12.95,Math.sin(u)*12.95,.72)}{let u=new Ae,d=new Float32Array(900*3),x=new Float32Array(900*3);for(let b=0;b<900;b++){let T=ne()*2*Ci,C=at(.15,.9)*(b%3?1:.3);x.set([Math.cos(T)*C,at(6.2,8.2)*(b%3?.82:1),Math.sin(T)*C],b*3),d.set([ne()*2,at(.6,1.5),0],b*3)}u.setAttribute("position",new Ue(x,3)),u.setAttribute("aS",new Ue(d,3));let v={value:0},y=new Fn({transparent:!0,depthWrite:!1,uniforms:{uT:v},vertexShader:"attribute vec3 aS; uniform float uT; varying float vA; void main() { float t = mod( uT + aS.x * 5.0, 1.65 ); vec3 p = vec3( position.x * t, 0.4 + position.y * t - 4.9 * t * t, position.z * t ); vA = p.y < 0.38 ? 0.0 : 1.0 - t * 0.42; vec4 v = modelViewMatrix * vec4( p, 1.0 ); gl_Position = projectionMatrix * v; gl_PointSize = clamp( aS.y * ( 1.0 + t * 1.8 ) * 62.0 / - v.z, 1.0, 40.0 ); }",fragmentShader:"varying float vA; void main() { float d = length( gl_PointCoord - 0.5 ); gl_FragColor = vec4( vec3( 0.93, 0.96, 0.97 ), smoothstep( 0.5, 0.05, d ) * 0.30 * vA ); }"}),E=new cl(u,y);E.frustumCulled=!1,E.position.y=.5+Gi,i.add(E),t.fountain=v}Rd(i,t),Dd(i,A.material),Nd(t),Gd(),Xd(i,t);{let h=new vi(1,40,26),u=h.attributes.position,d=new O;for(let v=0;v<u.count;v++){d.fromBufferAttribute(u,v);let y=1+.16*Math.sin(d.x*4+1)*Math.cos(d.z*5)+.08*Math.sin(d.x*11+d.y*7)*Math.cos(d.z*13);u.setXYZ(v,d.x*y,d.y*y,d.z*y)}h.computeVertexNormals();let x=(v,y,E,b,T,C=0)=>{let[_,M]=bn(v,y),H=n(h,m,_,.1,M);H.scale.set(E,b,T),H.rotation.y=C;let N=Math.max(1,Math.round(E/T));for(let nt=0;nt<N;nt++){let B=(nt-(N-1)/2)*2*T*.85;xn(_+Math.cos(C)*B,M-Math.sin(C)*B,T*.92)}};x(735,1207,12.5,2.4,5),x(1042,812,3,2.6,4.4,.3),x(752,1024,6,.8,1.6),x(706,908,1.4,1,1.1),x(815,885,.9,.7,.8,1),x(965,1222,1.5,1,1.2,.5),x(840,1070,1.1,.8,.9,2),x(665,860,.9,.7,.7)}{let[h,u]=bn(646,1552),d=Pi("a");for(let v=0;v<3;v++)gt(d,h,.1,u+.5,11-v*2,.3*(v+1),6-v*1.4,v%2?[.12,.125,.14]:[.17,.175,.19]);gt(d,h,.1,u+5.2,5,.2,4.6,[.15,.155,.17]);let x=En(1024,512,v=>{v.fillStyle="#b9bcc0",v.fillRect(0,0,1024,512),v.fillStyle="#747a80";let y=(E,b,T,C)=>{for(let _=0;_<C;_++)v.beginPath(),v.arc(E+at(-T,T),b+at(-T,T)*.8,at(10,T*.55),0,7),v.fill()};y(220,160,70,22),y(300,330,52,18),y(540,150,48,18),y(560,290,60,20),y(720,160,100,34),y(850,350,40,12),y(700,250,28,8),v.strokeStyle="rgba(40,45,50,.35)",v.lineWidth=2;for(let E=0;E<12;E++)v.strokeRect(E*85.3,0,.1,512),v.strokeRect(0,E*42.6,1024,.1)});Bd(i,h,u,n(new vi(1.75,56,40),e(16777215,.32,{map:x,metalness:.55}))),n(new hn(.8,1.1,.5,32),f,h,1.05,u),xn(h,u,3.4),xn(h-3.4,u+.4,2.4),xn(h+3.4,u+.4,2.4);for(let v of[-1,1])gt(d,h+v*9.2,.1,u+1.3,5.5,.35,4,[.2,.205,.22]),xn(h+v*9.2,u+1.3,2.4)}be(hs,()=>{let h=er,u=Pi("e"),d=[.62,.6,.56],x=(C,_)=>{let M=bi(C,_,u);u.wall.quad(M.P(0,.175,-.05),M.P(M.len,.175,-.05),M.P(M.len,.175,.05),M.P(0,.175,.05),[0,1,0],null,d)};h.forEach((C,_)=>x(C,h[(_+1)%4]));let v=(C,_,M=.5)=>[C[0]+(_[0]-C[0])*M,C[1]+(_[1]-C[1])*M];x(v(h[0],h[3]),v(h[1],h[2]));let y=v(h[0],h[2]);for(let C=0;C<32;C++){let _=C/32*2*Ci,M=(C+1)/32*2*Ci;x([y[0]+Math.cos(_)*9,y[1]+Math.sin(_)*9],[y[0]+Math.cos(M)*9,y[1]+Math.sin(M)*9])}for(let[C,_]of[[v(h[0],h[1]),1],[v(h[3],h[2]),-1]]){for(let M of[-3.66,3.66])gt(u,C[0]+M,.1,C[1],.12,2.5,.12,z.white),xn(C[0]+M,C[1],.2);gt(u,C[0],2.5,C[1],7.44,.12,.12,z.white);for(let[M,H]of[[8,5.5*1]])x([C[0]-10,C[1]],[C[0]-10,C[1]+_*12]),x([C[0]+10,C[1]],[C[0]+10,C[1]+_*12]),x([C[0]-10,C[1]+_*12],[C[0]+10,C[1]+_*12])}for(let[C,_]of[[1540,1215],[1590,1390],[1640,1590],[1168,1215],[1200,1480]]){let[M,H]=bn(C,_);gt(u,M,0,H,.22,15,.22,z.grey),gt(u,M,15,H,2.2,1,.3,z.white),xn(M,H,.3)}let E=bn(1140,1200),b=bn(1192,1520),T=bi(E,b,u);for(let C=0;C<3;C++)It(T,0,T.len,.1,.55+C*.4,-.4-(C+1)*.9+(T.n[0]>0,0),-.4-C*.9,C%2?z.conc:[.6,.58,.54]);for(let C=0;C<26;C++){let _=[bn(1530,1185),bn(1712,1775)],M=_[0][0]+(_[1][0]-_[0][0])*C/25,H=_[0][1]+(_[1][1]-_[0][1])*C/25;gt(u,M,0,H,.1,3,.1,z.grey),xn(M,H,.3)}});{let h=bn(1224,926),u=bn(1357,941),d=Pi("e");In(d,[[h[0],h[1]],[u[0],h[1]],[u[0],u[1]],[h[0],u[1]]],.2,[.02,.33,.48],"metal");for(let x=0;x<5;x++)xn(h[0]+(u[0]-h[0])*(x+.5)/5,(h[1]+u[1])/2,2.6)}for(let[h,u]of[[1158,1155],[1385,1172],[1412,1172],[1435,1180],[1138,1190],[535,1810],[752,1810]]){let[d,x]=bn(h,u),v=Pi("e");In(v,[[d-1.6,x-1.6],[d+1.6,x-1.6],[d,x]],(y,E)=>2.2+.8*(1-Math.max(Math.abs(y-d),Math.abs(E-x))/1.6),z.blue,"metal"),In(v,[[d+1.6,x-1.6],[d+1.6,x+1.6],[d,x]],(y,E)=>2.2+.8*(1-Math.max(Math.abs(y-d),Math.abs(E-x))/1.6),z.blue,"metal"),In(v,[[d+1.6,x+1.6],[d-1.6,x+1.6],[d,x]],(y,E)=>2.2+.8*(1-Math.max(Math.abs(y-d),Math.abs(E-x))/1.6),z.blue,"metal"),In(v,[[d-1.6,x+1.6],[d-1.6,x-1.6],[d,x]],(y,E)=>2.2+.8*(1-Math.max(Math.abs(y-d),Math.abs(E-x))/1.6),z.blue,"metal");for(let y of[-1.5,1.5])for(let E of[-1.5,1.5])gt(v,d+y,0,x+E,.06,2.25,.06,z.grey),xn(d+y,x+E,.12)}{let h=gn[0].p,u=15;for(let d=1;d<h.length;d++){let x=h[d-1],v=h[d],y=Math.hypot(v[0]-x[0],v[1]-x[1]);if(u+=y,u>27){u=0;let E=-(v[1]-x[1])/y,b=(v[0]-x[0])/y,T=E*x[0]+b*x[1]>0?1:-1,C=v[0]+E*T*7.6,_=v[1]+b*T*7.6;if(t.bld(C,_)<1||t.road(C,_)<.6)continue;let M=Pi("a"),H=Math.atan2(-E*T,-b*T);gt(M,C,0,_,.11,4.9,.11,z.black,H),gt(M,C,.1,_,.4,.3,.4,z.cap,H),gt(M,C-E*T*.55,4.35,_-b*T*.55,.07,.07,1.1,z.black,H),gt(M,C-E*T*1.05,4.18,_-b*T*1.05,.3,.12,.6,z.black,H),xn(C,_,.25)}}}return{..._d(i),water:A,planters:Ko,hedges:ar,streetTrees:uo,parked:tx(i,t)}}function tx(i,t){let e=(M,H)=>t.road(M,H)<0?.005:.155,n=M=>{let H=new Ks;return M.forEach(([N,nt],B)=>B?H.lineTo(N,nt):H.moveTo(N,nt)),H},s=(M,H,N)=>{let nt=new Zr(M,{depth:H-N*2,bevelEnabled:!0,bevelThickness:N,bevelSize:N*.6,bevelSegments:3,curveSegments:4});return nt.translate(0,0,-(H-N*2)/2),nt.rotateY(-Ci/2),nt},r=(M,H)=>{M=M.index?M.toNonIndexed():M;let N=M.attributes.position.count,nt=new Float32Array(N*3);for(let B=0;B<N;B++)nt.set(H,B*3);return M.setAttribute("color",new Ue(nt,3)),M.deleteAttribute("uv"),M},o=M=>{let H=new Ae;for(let N of["position","normal","color"]){let nt=M.reduce((U,X)=>U+X.attributes[N].array.length,0),B=new Float32Array(nt),L=0;for(let U of M)B.set(U.attributes[N].array,L),L+=U.attributes[N].array.length;H.setAttribute(N,new Ue(B,3))}return H},a=n([[-2.1,.32],[-2.16,.62],[-2.05,.86],[-1.2,.97],[1.45,1],[2.02,.93],[2.1,.7],[2.06,.32]]),l=n([[-1.28,.95],[-.42,1.4],[.95,1.42],[1.75,.98]]),c=n([[-.46,1.39],[-.3,1.46],[.85,1.47],[1.02,1.41]]),f=(M,H)=>{let N=new hn(.32,.32,.22,20);return N.rotateZ(Ci/2),N.translate(M,.32,H),r(N,[.015,.015,.016])},m=(M,H)=>{let N=new hn(.2,.2,.235,12);return N.rotateZ(Ci/2),N.translate(M,.32,H),r(N,[.42,.42,.44])},p=(M,H,N,nt,B,L,U)=>{let X=new Yn(M,H,N);return X.translate(nt,B,L),r(X,U)},A=o([r(s(a,1.74,.13),[1,1,1]),r(s(c,1.34,.08),[1,1,1])]),g=[r(s(l,1.5,.12),[.012,.016,.018])];for(let M of[-1.32,1.28])for(let H of[-.78,.78])g.push(f(H,M),m(H,M));for(let M of[-.6,.6])g.push(p(.34,.13,.06,M,.72,-2.17,[.5,.5,.5]),p(.34,.13,.06,M,.78,2.09,[.35,.01,.01]));g.push(p(1.5,.16,.06,0,.42,2.09,[.02,.02,.02]),p(1.5,.16,.06,0,.42,-2.09,[.02,.02,.02]),p(.5,.11,.03,0,.6,2.14,[.6,.5,.05]));let h=[],u=(M,H,N,nt,B=.15)=>{let L=bn(...M),U=bn(...H);for(let X=0;X<N;X++)if(ne()>B){let Q=(X+.5)/N;h.push([L[0]+(U[0]-L[0])*Q,L[1]+(U[1]-L[1])*Q,nt+(ne()<.5?Ci:0)+at(-.04,.04)])}};u([1020,1585],[1110,1490],8,-.75),u([1080,1655],[1160,1555],7,-.75,.3),u([905,1770],[1005,1690],7,-.6),u([1015,1690],[1070,1790],6,.95,.25),u([855,1670],[935,1620],5,-.45,.4),u([-20,1668],[130,1668],10,0),u([-20,1752],[130,1752],10,0,.1),u([-20,1795],[130,1795],10,0,.1),u([835,1870],[1180,1874],14,0,.35),u([1205,1876],[1420,1880],6,.5,.4),u([396,1165],[396,1095],4,1.57,.3);let d=new le,x=new ln,v=new O(0,1,0),y=new qn(A,new vl({vertexColors:!0,roughness:.32,metalness:.1,clearcoat:1,clearcoatRoughness:.06}),h.length),E=new qn(o(g),new Yt({vertexColors:!0,roughness:.12}),h.length),b=[14277339,14277339,1119256,8225414,7212306,1582655,12106944,2829616,9864826,13212180];h.forEach(([M,H,N],nt)=>{d.compose(new O(M,e(M,H),H),x.setFromAxisAngle(v,N),new O(1,1,1)),y.setMatrixAt(nt,d),E.setMatrixAt(nt,d),y.setColorAt(nt,new te(b[Math.floor(ne()*b.length)]));for(let B of[-1.25,0,1.25])xn(M+Math.sin(N)*B,H+Math.cos(N)*B,1.05)});for(let M of[y,E])M.castShadow=M.receiveShadow=!0,M.frustumCulled=!1,i.add(M);let T=n([[-5.4,.45],[-5.5,1.2],[-5.35,2.7],[-5.1,3.05],[5.1,3.05],[5.4,2.8],[5.45,.45]]),C=o([r(s(T,2.45,.14),[.78,.79,.78]),p(2.5,1,9.4,0,2.15,-.1,[.015,.02,.022]),p(2.1,1.35,.1,0,2.05,5.49,[.015,.02,.022]),p(2.5,.22,10.4,0,1.15,0,[.06,.33,.16]),...[-3.4,3.2].flatMap(M=>[-1.08,1.08].map(H=>{let N=new hn(.5,.5,.3,22);return N.rotateZ(Ci/2),N.translate(H,.5,M),r(N,[.015,.015,.016])}))]),_=new Yt({vertexColors:!0,roughness:.25});for(let[M,H,N]of[[205,828,1.15],[277,885,.42],[296,878,.42],[312,865,.42]]){let[nt,B]=bn(M,H),L=new ee(C,_);L.position.set(nt,e(nt,B),B),L.rotation.y=N,L.castShadow=L.receiveShadow=!0,i.add(L);for(let U of[-4,-2,0,2,4])xn(nt+Math.sin(N)*U,B+Math.cos(N)*U,1.45)}return h.length}var $o=tn,Ul=Math.PI,Le=O,fr=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}v(t,e,n,s,r){return this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.u.push(n,s),this.c.push(r,r,r),this.p.length/3-1}geo(){let t=new Ae;for(let[e,n,s]of[["position",this.p,3],["normal",this.n,3],["uv",this.u,2],["color",this.c,3]])t.setAttribute(e,new Qt(n,s));return t.setIndex(this.i),t}};function Jd(i,t,e,n,s,r=1,o){let a=o||new Le(at(-1,1),at(-1,1),at(-1,1)).normalize(),l=new Le(at(-1,1),at(-1,1),at(-1,1)).cross(a).normalize(),c=a.clone().cross(l);l.multiplyScalar(e/2),c.multiplyScalar(e*r/2);let f=[[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,1,0,1]].map(([m,p,A,g])=>i.v(t.clone().addScaledVector(l,m).addScaledVector(c,p),n,A,g,s));i.i.push(f[0],f[1],f[2],f[0],f[2],f[3])}function Nl(i,t,e,n,s,r){let o=e.clone().sub(t),a=o.length();o.normalize();let l=new Le(Math.abs(o.y)<.9?0:1,Math.abs(o.y)<.9?1:0,0).cross(o).normalize(),c=o.clone().cross(l),f=i.p.length/3;for(let m=0;m<2;m++)for(let p=0;p<=r;p++){let A=p/r*2*Ul,g=l.clone().multiplyScalar(Math.cos(A)).addScaledVector(c,Math.sin(A));i.v((m?e:t).clone().addScaledVector(g,m?s:n),g,p/r,m*a,1)}for(let m=0;m<r;m++){let p=f+m,A=p+r+1;i.i.push(p,p+1,A,A,p+1,A+1)}}function mo({h:i,r:t,base:e,cards:n,size:s,seg:r=7,flatY:o=.7,trunk:a=.2}){let l=new fr,c=new fr,f=new Le(at(-.3,.3),e,at(-.3,.3)),m=new Le(0,e+(i-e)*.48,0),p=[];Nl(l,new Le(0,-.2,0),f,a,a*.72,r);let A=(g,h,u,d,x)=>{let v=g.clone().addScaledVector(h,u);if(Nl(l,g,v,d,d*.62,Math.max(4,r-2)),x>1&&p.push(g.clone().lerp(v,.75)),p.push(v),x<(r>5?3:1))for(let y=0;y<3;y++)A(v,h.clone().add(new Le(at(-.8,.8),at(-.15,.6),at(-.8,.8))).normalize(),u*at(.6,.82),d*.6,x+1)};for(let g=0;g<5;g++){let h=g/5*2*Ul+at(-.3,.3);A(f,new Le(Math.cos(h)*.75,at(.55,1.1),Math.sin(h)*.75).normalize(),(i-e)*.3,a*.5,0)}for(let g=0;g<n;g++){let h;if(g%2&&p.length)h=p[Math.floor(ne()*p.length)].clone().add(new Le(at(-.6,.6),at(-.4,.5),at(-.6,.6)).multiplyScalar(t*.3));else{let v=new Le(at(-1,1),at(-.75,1),at(-1,1)).normalize().multiplyScalar(Math.pow(ne(),.3));h=m.clone().add(new Le(v.x*t,v.y*(i-e)*.5,v.z*t)),h.y+=Math.sin(h.x*2.1+h.z*1.7)*t*.1}let u=h.clone().sub(m);u.y/=o*1.15;let d=ye(u.length()/t,0,1.15),x=u.clone().normalize().add(new Le(0,.35,0)).normalize();Jd(c,h,s*at(.75,1.25),x,.42+.58*d*d*(.75+.25*ye(x.y+.5,0,1)))}return[l.geo(),c.geo()]}function Qd(i,t,e){let n=new fr,s=new fr,r=c=>new Le(1.1*c*c,c*9.4,.3*Math.sin(c*3)),o=7;for(let c=0;c<o;c++)Nl(n,r(c/o),r((c+1)/o),.19-.07*c/o+(c?0:.09),.19-.07*(c+1)/o,t);let a=r(1);for(let c=0;c<i;c++){let f=c*2.4+at(-.2,.2),m=1.15-1.5*(c/i),p=at(3.3,4),A=new Le(Math.cos(f),0,Math.sin(f)),g=new Le(-A.z,0,A.x),h=a.clone(),u=m,d=[h.clone()];for(let x=0;x<e;x++)h=h.clone().add(A.clone().multiplyScalar(Math.cos(u)*p/e)).add(new Le(0,Math.sin(u)*p/e,0)),u-=(1.9+.3*m)/e,d.push(h);for(let x of[-1,1])for(let v=0;v<e;v++){let y=[d[v],d[v+1]].map(C=>C.clone()),E=new Le(0,-.42,0),b=.85,T=[[0,0],[0,1],[1,1],[1,0]].map(([C,_])=>{let M=y[C].clone();return _&&M.addScaledVector(g,x*b).add(E),l(s,M,_,(v+C)/e)});s.i.push(T[0],T[1],T[2],T[0],T[2],T[3])}}function l(c,f,m,p){return c.v(f,new Le(f.x-a.x,2.2,f.z-a.z).normalize(),m*.97+.01,p*.97+.01,.65+.35*p)}for(let c=0;c<6;c++){let f=c/6*2*Ul;Nl(n,a.clone().add(new Le(Math.cos(f)*.22,-.42,Math.sin(f)*.22)),a.clone().add(new Le(Math.cos(f)*.24,-.12,Math.sin(f)*.24)),.1,.12,6)}return[n.geo(),s.geo()]}function ta(i,t,e=.5){let n=new fr;for(let s=0;s<i;s++){let r=1-2*(s+.5)/i,o=s*2.39996,a=Math.sqrt(1-r*r),l=new Le(Math.cos(o)*a,r,Math.sin(o)*a);r<-.75||Jd(n,l.clone().multiplyScalar(e*at(.72,1)),t,l.clone().add(new Le(0,.3,0)).normalize(),.5+.5*ye(r+.6,0,1),1,l.clone().add(new Le(at(-.7,.7),at(-.7,.7),at(-.7,.7))).normalize())}return n.geo()}var ex=i=>({vertPars:"uniform float uTime;",vert:[["begin_vertex",`#ifdef USE_INSTANCING
  vec3 ip = instanceMatrix[ 3 ].xyz; float sw = ${i} * ( 0.3 + max( position.y, 0.0 ) * 0.1 ); transformed.x += sin( uTime * 1.3 + ip.x * 0.7 + position.y * 0.9 + position.z ) * sw * 0.055; transformed.z += cos( uTime * 1.1 + ip.z * 0.7 + position.x * 1.3 ) * sw * 0.045; transformed.y += sin( uTime * 2.3 + position.x * 3.0 + ip.x ) * sw * 0.015;
#endif`]]}),cr=(i,t,e=1,n={})=>Me(new Yt({map:i,alphaTest:.42,side:ge,vertexColors:!0,roughness:.5,envMapIntensity:.8,alphaToCoverage:!0,...n}),"leaf"+t,{...ex(e.toFixed(2)),fragPars:"float gCov;",frag:[["alphatest_fragment",`gCov = clamp( ( diffuseColor.a - 0.42 ) / max( fwidth( diffuseColor.a ), 1e-4 ) + 0.75, 0.0, 1.0 ); diffuseColor.a = gCov; float lt_ = zN( vWPos * 7.0 ); diffuseColor.rgb *= 0.84 + 0.32 * lt_;
@
`],["opaque_fragment",`@
gl_FragColor.a = gCov;`],["normal_fragment_begin",`@
normal = normalize( vNormal + ( vec3( zN( vWPos * 11.0 ), zN( vWPos * 11.0 + 31.0 ), zN( vWPos * 11.0 + 67.0 ) ) - 0.5 ) * 0.9 * ( 1.0 - smoothstep( 15.0, 60.0, length( vViewPosition ) ) ) );`],["emissivemap_fragment","vec3 vw = ( - inverseTransformDirection( normalize( vViewPosition ), viewMatrix ) ); float back = pow( max( dot( vw, uSunDir ), 0.0 ), 3.0 ); totalEmissiveRadiance += diffuseColor.rgb * vec3( 0.9, 1.0, 0.35 ) * ( 0.10 + 0.55 * back ) * skyVis( vWPos, vec3( 0.0, 1.0, 0.0 ) );"]]}),Ri=class i{constructor(t,e,n,s,r=900){this.scene=t,this.parts=e,this.farParts=n,this.nd=s,this.md=r,this.items=[]}add(t,e,n,s=1,r=ne()*6.3,o,a=1,l,c){c=c??Xe(t,n);let f=new le().compose(new Le(t,e,n),new ln().setFromEuler(new Ai(l||0,r,0,"YXZ")),new Le(s,s*a,s));f.elements[3]=c+1e3,this.items.push({x:t,y:e,z:n,s,l:c,m:f.elements,c:o||[1,1,1]})}build(t,e){this.r=t,this.h=e;let n=(s,r)=>{let o=null;return s.map(([a,l])=>{let c=new qn(a,l,Math.max(1,this.items.length));return c.setColorAt(0,new te(1,1,1)),o?(c.instanceMatrix=o.instanceMatrix,c.instanceColor=o.instanceColor):(o=c,c.instanceMatrix.setUsage(yf),c.instanceColor.setUsage(yf)),c.frustumCulled=!1,c.receiveShadow=!0,c.castShadow=r,this.scene.add(c),c})};this.near=n(this.parts,!0),this.far=this.farParts?n(this.farParts,!1):null,this.fill(null)}around(t,e){let n=0,s=this.near.slice(0,1);for(let r of this.items)if(!(Math.abs(r.x-t.x)>e||Math.abs(r.z-t.z)>e)){for(let o of s)o.instanceMatrix.array.set(r.m,n*16),o.instanceColor.array.set(r.c,n*3);n++}this.send(this.near,n);for(let r of this.far||[])r.visible=!1}send(t,e){if(e)for(let[n,s]of[[t[0].instanceMatrix,16],[t[0].instanceColor,3]])n.clearUpdateRanges(),n.addUpdateRange(0,e*s),n.needsUpdate=!0;for(let n of t)n.count=e,n.visible=e>0}fill(t,e){let n=0,s=0,r=this.near.slice(0,1),o=this.far&&this.far.slice(0,1),a=i.sp;for(let l of this.items){let c=!1;if(t){let f=Math.hypot(l.x-t.x,l.z-t.z);if(f>this.md||(a.center.set(l.x,l.y+l.l+this.h*l.s,l.z),a.radius=this.r*l.s+1.5,!e.intersectsSphere(a)))continue;c=o&&f>this.nd}if(c){for(let f of o)f.instanceMatrix.array.set(l.m,s*16),f.instanceColor.array.set(l.c,s*3);s++}else{for(let f of r)f.instanceMatrix.array.set(l.m,n*16),f.instanceColor.array.set(l.c,n*3);n++}}this.send(this.near,n),this.far&&this.send(this.far,s)}};Ri.sp=new Dn;function Yd(i,t,e,n,s){let r=Me(new Yt({roughness:.95}),"bark",{uniforms:{tB:{value:Ee("bark",1)}},fragPars:"uniform sampler2D tB; float gH;",frag:[["color_fragment","float n = zT( vec3( vWPos.x * 9.0, vWPos.y * 2.2, vWPos.z * 9.0 ) ), m = zT( vWPos * 1.4 ); diffuseColor.rgb = mix( vec3( 0.09, 0.07, 0.052 ), vec3( 0.33, 0.28, 0.22 ), n * 0.45 + m * 0.55 ); vec3 nW = abs( inverseTransformDirection( normalize( vNormal ), viewMatrix ) ); vec3 b1 = mix( texture2D( tB, vWPos.xy / 0.8 ).rgb, texture2D( tB, vWPos.zy / 0.8 + 0.3 ).rgb, smoothstep( 0.35, 0.65, nW.x / ( nW.x + nW.z + 1e-4 ) ) ); float bl = dot( b1, vec3( 0.3, 0.6, 0.1 ) ) / 0.2; gH = bl; diffuseColor.rgb *= pow( bl, 1.4 ) * 1.05;"],["normal_fragment_maps","{ vec3 px = dFdx( - vViewPosition ), py = dFdy( - vViewPosition ), r1 = cross( py, normal ), r2 = cross( normal, px ); float dt = dot( px, r1 ); vec3 gr = sign( dt ) * ( dFdx( gH ) * r1 + dFdy( gH ) * r2 ) * 0.012; vec3 q = abs( dt ) * normal - gr; if ( dot( q, q ) > 1e-18 ) normal = normalize( q ); }"]]}),o=lo(96,46,25),a=lo(88,50,27,130,56,15),l=lo(98,48,24,210,44,13),c=lo(58,72,40,170,60,12),f=md(),m=pd(),p=lo(70,62,38,330,26,5),A=cr(o,"b"),g=cr(a,"s"),h=cr(l,"h",.5),u=cr(c,"c",.5),d=cr(f,"p",1.1,{alphaTest:.35}),x=cr(m,"v",.35),v=cr(p,"f",1.2),y=mo({h:8.2,r:3.7,base:2.1,cards:520,size:1.5,trunk:.24}),E=mo({h:8.2,r:3.7,base:2.1,cards:95,size:3.1,seg:4,trunk:.24}),b=mo({h:5,r:2.1,base:1.4,cards:330,size:.95,trunk:.12}),T=mo({h:5,r:2.1,base:1.4,cards:60,size:1.95,seg:4,trunk:.12}),C=mo({h:7.2,r:5.2,base:2.3,cards:520,size:1.7,trunk:.27,flatY:.42}),_=mo({h:7.2,r:5.2,base:2.3,cards:95,size:3.4,seg:4,trunk:.27,flatY:.42}),M=Qd(26,9,7),H=Qd(15,4,3),N={big:new Ri(i,[[y[0],r],[y[1],A]],[[E[0],r],[E[1],A]],55),small:new Ri(i,[[b[0],r],[b[1],g]],[[T[0],r],[T[1],g]],42),palm:new Ri(i,[[M[0],r],[M[1],d]],[[H[0],r],[H[1],d]],60),flame:new Ri(i,[[C[0],r],[C[1],v]],[[_[0],r],[_[1],v]],55),hedge:new Ri(i,[[ta(105,.44),h]],[[ta(24,.95),h]],26),croton:new Ri(i,[[ta(80,.5),u]],[[ta(18,1),u]],26),roof:new Ri(i,[[ta(26,.8),h]],null,0),vine:new Ri(i,[[new $e(1.15,1.35,1,3).translate(0,-.55,0),x]],null,0)};N.vine.parts[0][0].setAttribute("color",new Qt(new Array(N.vine.parts[0][0].attributes.position.count*3).fill(1),3));let nt=(I=.16)=>{let et=at(1-I,1+I);return[et*at(.92,1.12),et,et*at(.8,1.05)]},B=(I,et,W)=>t.road(I,et)>W&&t.bld(I,et)>W+.8,L=(I,et)=>{let W=t.up(I,et);return W>.2?W-.15:0},U=(I,et,W=1)=>{N.big.add(I,.1+L(I,et),et,W,void 0,nt()),s(I,et,.34*W)},X=(I,et,W=1)=>{N.small.add(I,.1+L(I,et),et,W,void 0,nt()),s(I,et,.2*W)},Q=(I,et,W=1)=>{N.palm.add(I,.05,et,W,void 0,nt(.1)),s(I,et,.3*W)};for(let[I,et,W]of[[747,868,1],[668,1003,.75],[712,1003,.75],[230,1520,1],[330,1595,.9],[500,1740,1],[790,1735,1],[155,1115,.7],[128,1455,.7],[290,690,.8],[265,700,.7],[200,830,.8],[160,830,.8],[265,870,.95],[220,880,.9],[285,935,.9],[325,930,.9],[345,960,.9],[330,830,.8],[360,810,.9],[375,860,.95],[350,890,.9],[380,900,.85],[300,770,.8],[330,790,.8],[125,960,.8],[485,785,.75],[450,720,.7],[880,1245,.8],[885,1300,.7],[1130,800,.9],[1120,850,.85],[1160,870,.8],[1200,830,.8],[1285,870,.7],[1045,1020,.7],[1010,1040,.6],[1510,1050,.8],[960,1410,.6],[880,1650,.7],[935,1620,.7],[1040,1510,.75],[1015,1520,.7],[1145,1500,.75],[1140,1475,.7],[1150,1560,.7],[175,500,.8],[160,480,.8],[110,1e3,.6],[1590,1110,.9],[250,660,.7]]){let[S,w]=$o(I,et);B(S,w,.5)&&U(S,w,W*at(.92,1.08))}for(let[I,et,W]of[[640,960,1],[688,955,.9],[735,950,1],[775,960,.8],[828,955,1],[855,930,.8],[800,1e3,.9],[835,1010,.8],[870,1030,.8],[905,1080,.7],[815,1140,.9],[600,1130,.7],[470,560,.7],[820,540,.7],[850,550,.6],[1005,355,.8],[1105,440,.8],[340,1180,.8],[905,1260,.8],[990,1215,.7],[1105,1210,.7],[1107,1240,.7],[1112,1270,.7],[1115,1305,.65],[1115,1335,.65],[1112,1365,.65],[1108,1395,.7],[380,700,.7],[360,1390,.8],[975,1350,.7],[700,1040,.6]]){let[S,w]=$o(I,et);B(S,w,.3)&&X(S,w,W*at(.95,1.25))}for(let[I,et]of[[285,660],[235,930],[110,960],[70,1530],[1095,1125],[1290,770],[1515,1100],[1565,1095],[1570,1140],[1680,1090],[1660,1200],[1655,1330],[30,1190],[20,1260],[50,1330],[30,1450],[1130,480]]){let[W,S]=$o(I,et);B(W,S,.4)&&Q(W,S,at(.8,1.05))}for(let I=900;I<1700;I+=46){let[et,W]=$o(I,1808);U(et,W-1.2,at(.5,.72))}for(let[I,et,W]of[[320,1240,1],[364,1099,.62],[500,528,.8],[446,640,.8],[932,1e3,.75],[1080,1120,.7],[318,1010,.85]]){let[S,w]=$o(I,et);B(S,w,.4)&&(N.flame.add(S,.1,w,W,void 0,nt(.1)),s(S,w,.36*W))}let q=(I,et,W,S,w=0,G=!0)=>{let j=0,Y=I.length,ut=0,Et=0;I.forEach(pt=>{ut+=pt[0]/Y,Et+=pt[1]/Y});for(let pt=G?0:1;pt<Y;pt++){let At=I[(pt+Y-1)%Y],yt=I[pt],Ht=Math.hypot(yt[0]-At[0],yt[1]-At[1]);if(!Ht||(j+=Ht,j<W))continue;j=0;let ct=-(yt[1]-At[1])/Ht,Kt=(yt[0]-At[0])/Ht;t.road(yt[0]+ct,yt[1]+Kt)<t.road(yt[0]-ct,yt[1]-Kt)&&(ct=-ct,Kt=-Kt);let Ft=yt[0]+ct*et,Vt=yt[1]+Kt*et,Nt=ne()<w;(Nt?N.croton:N.hedge).add(Ft,.15+(Nt?.4:.5)*S,Vt,S*(Nt?at(.8,1.05):at(1.05,1.3)),void 0,nt(.12),at(.85,1)),s(Ft,Vt,.5*S)}};q(io,1.35,.95,1.15,.2),q(Vo.filter((I,et)=>et<9||et>15),1.1,.9,1.15,.12);let rt=_i[0].slice(-29);q(mn(rt.slice(0,13),!1,.5),3.7,1.05,1.1,.3,!1),q(mn(rt.slice(17),!1,.5),3.7,1.05,1.1,.3,!1),q(mn(Jt([[640,850],[634,900],[634,950]]),!1,.5),0,1,.9,.1,!1);for(let I of e){let[et,W,S]=I,w=ne()<.4;N[w?"croton":"hedge"].add(et,S,W,at(.75,1),void 0,nt(.14),1,0,I.l)}for(let I of n){let[et,W,S,w]=I;N[ne()<.1?"croton":"hedge"].add(et,S,W,w*at(.92,1.08),void 0,nt(.12),.9,0,I.l)}for(let I=0;I<90;I++){let et=at(-160,170),W=at(-110,190);B(et,W,1.5)&&!t.up(et,W)&&t.cream(et,W)>1&&t.cob(et,W)>1&&t.field(et,W)>2&&t.wild(et,W)<.3&&N[ne()<.7?"hedge":"croton"].add(et,.5,W,at(.8,1.5))}for(let I of Wo)N.roof.add(I.p[0],I.p[1],I.p[2],I.s*1.35,void 0,nt(.2),.7,0,I.l);for(let I of Zn)N.vine.add(I.p[0]+I.n[0]*at(0,.1),I.p[1],I.p[2]+I.n[1]*at(0,.1),I.s,Math.atan2(I.n[0],I.n[1])+at(-.25,.25),nt(.18),1,0,I.l);for(let[I,et,W]of uo)N.small.add(I,.1,et,W,void 0,nt(.14));for(let I=0;I<me(1500,900,600);I++){let et=ne()*2*Ul,W=135+330*Math.pow(ne(),1.35),S=10+Math.cos(et)*W*.95,w=-20+Math.sin(et)*W*1.08;w>196&&w<234||w>230&&w<346&&S>-80&&S<108||S>He.x0&&S<He.x0+He.w&&w>He.z0&&w<He.z0+He.d&&(t.wild(S,w)<.8||!B(S,w,4)||t.field(S,w)<6)||S<-115&&S>-190&&w>140||w<-150&&w>-235&&Math.abs(S-20)>60&&ne()<.75||(ne()<.42?N.palm.add(S,0,w,at(.9,1.35),void 0,nt(.12)):N.big.add(S,-.1,w,at(.95,1.7),void 0,nt(.2)))}N.big.build(5.2,4.6),N.small.build(3.4,2.8),N.palm.build(6.5,6.5),N.flame.build(6.6,4.6),N.hedge.build(.75,0),N.croton.build(.75,0),N.roof.build(.8,0),N.vine.build(1.2,-.5);let ot=new xl,dt=[],Z=[],F=[],vt=30,Pt=me(34e3,9e3,4e3),Mt=me(28,18);for(let I=0;I<6;I++){let et=at(0,6.28),W=at(0,.055),S=Math.cos(et)*W,w=Math.sin(et)*W,G=at(.05,.115),j=.0065,Y=at(0,6.28),ut=Math.cos(Y)*.035,Et=Math.sin(Y)*.035,pt=dt.length/3;dt.push(S-j*Math.sin(Y),0,w+j*Math.cos(Y),S+j*Math.sin(Y),0,w-j*Math.cos(Y),S+ut,G,w+Et),Z.push(0,1,0,0,1,0,0,1,0),F.push(pt,pt+1,pt+2)}ot.setAttribute("position",new Qt(dt,3)),ot.setAttribute("normal",new Qt(Z,3)),ot.setIndex(F);let Ut=new Float32Array(Pt*4);for(let I=0;I<Pt;I++)Ut.set([ne()*Mt,ne()*Mt,ne()*6.28,at(.7,1.35)],I*4);ot.setAttribute("aO",new Yr(Ut,4)),ot.instanceCount=Pt;let Lt={value:new Le},Rt=new ee(ot,Me(new Yt({side:ge,roughness:.8}),"blades",{uniforms:{...t.U,uC:Lt},vars:"varying float vH; varying vec2 vR;",vertPars:"uniform sampler2D uT1; uniform sampler2D uT2; uniform vec2 uB0; uniform vec2 uBS; uniform vec3 uC; uniform float uTime; attribute vec4 aO;",vert:[["begin_vertex",`vec2 S_ = vec2( ${Mt}.0 ), wp = uC.xz + mod( aO.xy - uC.xz, S_ ) - S_ * 0.5; vec2 tu = ( wp - uB0 ) / uBS; vec4 a = texture2D( uT1, tu ) * 12.0 - 6.0, b = texture2D( uT2, tu ); float ok = step( 0.35, a.r ) * step( 0.12, a.g ) * step( 0.12, a.b ) * step( 0.5, a.a ) * step( 0.35, b.r * 12.0 - 6.0 );
      float ds = distance( wp, uC.xz ), k = ok * aO.w * ( 1.0 - smoothstep( ${Mt/2-5}.0, ${Mt/2}.0, ds ) ); float cs = cos( aO.z ), sn = sin( aO.z ); vec3 q = position; q.xz = mat2( cs, sn, - sn, cs ) * q.xz; q *= k; q.xz += position.y * 0.35 * vec2( sin( uTime * 1.7 + wp.x * 0.8 ), cos( uTime * 1.3 + wp.y * 0.7 ) ) * k; vH = position.y / 0.11; vR = wp; transformed = q + vec3( wp.x, 0.15, wp.y ); if ( k < 0.02 ) transformed = vec3( 0.0, -50.0, 0.0 );`]],frag:[["color_fragment","float n = texture2D( tN, vR / 31.0 ).b * 0.6 + texture2D( tN, vR / 140.0 ).b * 0.35 + 0.08; diffuseColor.rgb = mix( vec3( 0.13, 0.20, 0.035 ), vec3( 0.29, 0.25, 0.10 ), smoothstep( 0.44, 0.74, n ) ) * ( 0.42 + 0.95 * vH ) * ( 0.8 + 0.4 * zh3( vec3( floor( vR * 90.0 ), 1.0 ) ) );"],["normal_fragment_begin",`@
normal = normalize( vNormal );`],["emissivemap_fragment","float bk = pow( max( dot( ( - inverseTransformDirection( normalize( vViewPosition ), viewMatrix ) ), uSunDir ), 0.0 ), 2.0 ); totalEmissiveRadiance += diffuseColor.rgb * vec3( 0.95, 1.0, 0.35 ) * ( 0.06 + 0.6 * bk ) * vH * skyVis( vWPos, vec3( 0.0, 1.0, 0.0 ) );"]]}));Rt.frustumCulled=!1,Rt.receiveShadow=!0,i.add(Rt);let Gt=!0,R=0,K=new Le,V=new Le,lt=new Le;return{F:N,around(I,et){Gt=!0;for(let W in N)N[W].around(I,et)},update(I,et,W,S){Lt.value.copy(et);let w=S.matrixWorld.elements;if(lt.set(w[8],w[9],w[10]),!(!Gt&&K.distanceToSquared(I)<.12&&V.dot(lt)>.99997&&Math.abs(R-S.fov)<.4)){Gt=!1,K.copy(I),V.copy(lt),R=S.fov;for(let G in N)N[G].fill(I,W)}},setNear(I){Gt=!0,N.big.nd=N.flame.nd=55*I,N.small.nd=42*I,N.palm.nd=60*I,N.hedge.nd=26*I,N.croton.nd=26*I,ot.instanceCount=Pt*Math.min(1,I)}}}var nx="varying vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4( position.xy, 0.0, 1.0 ); }",ix=`varying vec2 vUv; uniform highp sampler2D tD; uniform vec2 uPx; uniform vec2 uTan; uniform vec2 uNF;
float vz( float d ) { return uNF.x * uNF.y / ( uNF.y - d * ( uNF.y - uNF.x ) ); }
vec3 at( vec2 u ) { float z = vz( texture2D( tD, u ).x ); return vec3( ( u * 2.0 - 1.0 ) * uTan * z, - z ); }
void main() { float d0 = texture2D( tD, vUv ).x; if ( d0 > 0.999999 ) { gl_FragColor = vec4( 1.0, 4000.0, 0.0, 1.0 ); return; }
  vec3 p = at( vUv ), r = at( vUv + vec2( uPx.x, 0.0 ) ), l = at( vUv - vec2( uPx.x, 0.0 ) ), t = at( vUv + vec2( 0.0, uPx.y ) ), b = at( vUv - vec2( 0.0, uPx.y ) );
  vec3 dx = abs( r.z - p.z ) < abs( p.z - l.z ) ? r - p : p - l, dy = abs( t.z - p.z ) < abs( p.z - b.z ) ? t - p : p - b, n = normalize( cross( dx, dy ) );
  float dist = - p.z, R = 0.35 + 0.02 * min( dist, 30.0 ), rad = clamp( R / ( 2.0 * uTan.y * dist ), uPx.y * 4.0, 0.16 ), rot = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ) * 6.2831853, sum = 0.0;
  for ( int i = 0; i < 10; i ++ ) { float a = ( float( i ) + 0.5 ) / 10.0, an = float( i ) * 2.39996 + rot; vec2 o = vec2( cos( an ) * uTan.y / uTan.x, sin( an ) ) * rad * a; vec3 v = at( vUv + o ) - p; float vv = dot( v, v ), f = max( R * R - vv, 0.0 ) / ( R * R ); sum += f * f * f * max( ( dot( v, n ) - 0.008 - 0.0025 * dist ) / ( 0.004 + vv ), 0.0 ); }
  float ao = max( 0.0, 1.0 - sum * R * 0.42 ); gl_FragColor = vec4( mix( ao, 1.0, smoothstep( 60.0, 130.0, dist ) ), dist, 0.0, 1.0 ); }`,sx="varying vec2 vUv; uniform sampler2D tA; uniform vec2 uPx; void main() { vec2 c = texture2D( tA, vUv ).rg; float s = 0.0, w = 0.0; for ( int y = 0; y < 4; y ++ ) for ( int x = 0; x < 4; x ++ ) { vec2 q = texture2D( tA, vUv + ( vec2( float( x ), float( y ) ) - 1.5 ) * uPx ).rg; float k = max( 0.0, 1.0 - abs( q.g - c.g ) / ( 0.15 + 0.03 * c.g ) ) + 1e-3; s += q.r * k; w += k; } gl_FragColor = vec4( s / w, c.g, 0.0, 1.0 ); }",rx="varying vec2 vUv; uniform sampler2D tA; uniform vec2 uPx; void main() { vec3 c = vec3( 0.0 ); for ( int i = 0; i < 4; i ++ ) { vec2 o = vec2( i == 0 || i == 2 ? -1.0 : 1.0, i < 2 ? -1.0 : 1.0 ); c += min( max( texture2D( tA, vUv + o * uPx ).rgb, vec3( 0.0 ) ), vec3( 9.0 ) ); } gl_FragColor = vec4( c * 0.25, 1.0 ); }",ox="varying vec2 vUv; uniform sampler2D tA; uniform sampler2D tB; uniform vec2 uPx; void main() { vec3 c = texture2D( tA, vUv ).rgb * 0.25; for ( int i = 0; i < 4; i ++ ) { vec2 o = vec2( i == 0 || i == 2 ? -1.0 : 1.0, i < 2 ? -1.0 : 1.0 ); c += texture2D( tA, vUv + o * uPx ).rgb * 0.1875; } gl_FragColor = vec4( mix( texture2D( tB, vUv ).rgb, c, 0.55 ), 1.0 ); }",ax=`varying vec2 vUv; uniform sampler2D tC; uniform sampler2D tAO; uniform sampler2D tG; uniform vec2 uPx; uniform float uAO; uniform float uSeed;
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
  gl_FragColor.rgb += ( fract( sin( dot( gl_FragCoord.xy + uSeed, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ) - 0.5 ) * 0.014; }`;function qd(i,t,e){let n=mt,s=i.capabilities.isWebGL2&&i.extensions.has("EXT_color_buffer_float"),r={level:s&&!_n?2:0,ok:s};if(!s)return r.setSize=()=>{},r.render=()=>i.render(t,e),r;let o={type:Jn,depthBuffer:!1,minFilter:De,magFilter:De},a=()=>new Vn(4,4,o),l=new Vn(4,4,{type:Jn,samples:4,minFilter:De,magFilter:De});l.depthTexture=new Qr(4,4,Ni);let c=a(),f=a(),m=[0,1,2,3,4].map(a),p=[0,1,2,3].map(a),A=new ii(new Uint8Array([255,255,255,255]),1,1);A.needsUpdate=!0;let g=(_,M)=>new Fn({vertexShader:nx,fragmentShader:_,depthTest:!1,depthWrite:!1,uniforms:Object.fromEntries(Object.entries(M).map(([H,N])=>[H,{value:N}]))}),h=g(ix,{tD:l.depthTexture,uPx:new n,uTan:new n,uNF:new n}),u=g(sx,{tA:c.texture,uPx:new n}),d=g(rx,{tA:null,uPx:new n}),x=g(ox,{tA:null,tB:null,uPx:new n}),v=g(ax,{tC:l.texture,tAO:A,tG:null,uPx:new n,uAO:1,uSeed:0}),y=new Ae;y.setAttribute("position",new Qt([-1,-1,0,3,-1,0,-1,3,0],3));let E=new ee(y,v),b=new Jr,T=new Xr(-1,1,1,-1,0,1);E.frustumCulled=!1,b.add(E);let C=(_,M)=>{E.material=_,i.setRenderTarget(M),i.render(b,T)};return r.setSize=(_,M)=>{if(!r.level)return;_=Math.max(8,Math.floor(_)),M=Math.max(8,Math.floor(M)),l.samples=_*M>23e5?2:4,l.setSize(_,M);let H=Math.ceil(_/2),N=Math.ceil(M/2);c.setSize(H,N),f.setSize(H,N),m.forEach((nt,B)=>nt.setSize(Math.max(2,_>>B+2),Math.max(2,M>>B+2))),p.forEach((nt,B)=>nt.setSize(Math.max(2,_>>B+2),Math.max(2,M>>B+2))),h.uniforms.uPx.value.set(1/_,1/M),u.uniforms.uPx.value.set(1/H,1/N),v.uniforms.uPx.value.set(1/_,1/M)},r.render=()=>{if(!r.level){i.setRenderTarget(null),i.render(t,e);return}if(i.setRenderTarget(l),i.render(t,e),r.level>1){let H=Math.tan(e.fov*Math.PI/360);h.uniforms.uTan.value.set(H*e.aspect,H),h.uniforms.uNF.value.set(e.near,e.far),C(h,c),C(u,f)}let _=l;m.forEach((H,N)=>{d.uniforms.tA.value=_.texture,d.uniforms.uPx.value.set(1/_.width,1/_.height),C(d,H),_=H});for(let H=3;H>=0;H--)x.uniforms.tA.value=_.texture,x.uniforms.tB.value=m[H].texture,x.uniforms.uPx.value.set(1/_.width,1/_.height),C(x,p[H]),_=p[H];let M=v.uniforms;M.tG.value=_.texture,M.tAO.value=r.level>1?f.texture:A,M.uSeed.value=(M.uSeed.value+7.13)%61,C(v,null)},r}var ea=O,Uf=Math.PI;function Kd(i,t,e,n,s){hd(4711);let r=(L,U=.85,X={})=>new Yt({color:L,roughness:U,...X}),o=new le,a=new ln,l=new ea(0,1,0),c=[],f=(L,U,X,Q=!0)=>{if(!X.length)return;let q=new qn(L,U,X.length);return X.forEach(([rt,ot,dt,Z,F=1],vt)=>q.setMatrixAt(vt,o.compose(new ea(rt,ot,dt),a.setFromAxisAngle(l,Z),new ea(F,F,F)))),q.castShadow=Q,q.receiveShadow=!0,q.frustumCulled=!1,i.add(q),q},m=L=>{let U=new Ae;for(let[X,Q]of[["position",3],["normal",3],["uv",2]])U.setAttribute(X,new Ue(Float32Array.from(L.flatMap(q=>[...q.attributes[X].array])),Q));return U},p=(L,U,X,Q,q,rt,ot=0)=>{let dt=new Yn(L,U,X).toNonIndexed();return dt.rotateX(ot),dt.translate(Q,q,rt),dt},A=(L,U,X)=>{for(let Q of n)if(Math.abs(Q[0]-L)<X+Q[2]&&Math.abs(Q[1]-U)<X+Q[2]&&Math.hypot(Q[0]-L,Q[1]-U)<X+Q[2])return!1;return!0},g=gn[0].p,h=[];for(let L=3;L<g.length-3;L+=2){let U=g[L-1],X=g[L+1],Q=Math.hypot(X[0]-U[0],X[1]-U[1])||1,q=-(X[1]-U[1])/Q,rt=(X[0]-U[0])/Q;for(let ot of[-1,1])for(let dt of[8.4,8.1,7.8]){let Z=g[L][0]+q*ot*dt,F=g[L][1]+rt*ot*dt;if(t.road(Z,F)>1.4&&t.cream(Z,F)<-.2&&t.bld(Z,F)>1.6&&t.up(Z,F)<.2&&A(Z,F,1.35)){h.push([Z,F,Math.atan2(-q*ot,-rt*ot)]);break}}}let u=(L,U,X)=>c.every(Q=>Math.hypot(Q[0]-L,Q[1]-U)>X),d=[],x=[],v=[];for(let[L,U,X]of h){if(!u(L,U,17))continue;c.push([L,U]);let Q=c.length%5,q=e(L,U);if(Q===3){v.push([L,U,X]);continue}d.push([L,q,U,X]);for(let rt of[-.7,0,.7])s(L+Math.cos(X)*rt,U-Math.sin(X)*rt,.3);if(Q%2){let rt=[L+Math.cos(X)*1.45,U-Math.sin(X)*1.45];x.push([rt[0],q,rt[1],X]),s(...rt,.28)}}let y=Me(r(10119746,.7),"slat",{uniforms:{tB:{value:Ee("bark",1)}},vars:"varying vec3 vL;",vert:[["begin_vertex","vL = position;"]],fragPars:"uniform sampler2D tB;",frag:[["color_fragment","float g = dot( texture2D( tB, vec2( ( vL.y + vL.z ) * 2.3, vL.x * 0.22 ) ).rgb, vec3( 0.333 ) ) / 0.18; diffuseColor.rgb *= 0.55 + 0.45 * g;"]]}),E=Me(r(11052187,.9),"concS",{uniforms:{tC:{value:Ee("conc",1)}},fragPars:"uniform sampler2D tC;",frag:[["color_fragment","diffuseColor.rgb *= texture2D( tC, ( vWPos.xz + vWPos.y ) * 0.8 ).rgb / vec3( 0.315, 0.296, 0.248 );"]]});f(m([...[-.17,-.06,.05,.16].map(L=>p(1.7,.035,.095,0,.455,L)),...[0,1,2].map(L=>p(1.7,.095,.03,0,.6+L*.115,-.25-L*.03,-.22))]),y,d),f(m([-.6,.6].flatMap(L=>[p(.11,.43,.42,L,.215,0),p(.06,.5,.05,L,.66,-.255,-.22)])),E,d);{let L=new hn(.23,.19,.72,24).toNonIndexed(),U=new hn(.25,.25,.06,24).toNonIndexed(),X=new vi(.24,24,8,0,7,0,Uf/2).toNonIndexed();L.translate(0,.42,0),U.translate(0,.79,0),X.scale(1,.5,1),X.translate(0,.81,0),f(m([L,U,X]),r(2059060,.5),x),f(new hn(.2,.22,.08,20).translate(0,.04,0),r(2763565,.6),x)}let b=En(256,256,L=>{L.fillStyle="#a7a49b",L.fillRect(0,0,256,256);for(let U=0;U<2600;U++)L.fillStyle=`rgba(${ne()<.5?"255,255,250":"40,36,30"},${ne()*.14})`,L.fillRect(ne()*256,ne()*256,2,2);L.fillStyle="#17181a",L.fillRect(44,44,168,168);for(let U=0;U<9;U++){let X=L.createLinearGradient(0,50+U*18,0,62+U*18);X.addColorStop(0,"#8b8a86"),X.addColorStop(1,"#4b4a48"),L.fillStyle=X,L.fillRect(48,51+U*18,160,11)}L.fillStyle="#6a5a4a",L.fillRect(122,48,12,160),L.strokeStyle="rgba(20,18,15,.7)",L.lineWidth=3,L.strokeRect(2,2,252,252)},{repeat:!1}),T=[];for(let L=6;L<g.length-4;L+=9){let U=g[L-1],X=g[L+1],Q=Math.hypot(X[0]-U[0],X[1]-U[1])||1,q=L%2?1:-1;for(let rt of[5.3,6,10.5]){let ot=g[L][0]-(X[1]-U[1])/Q*q*rt,dt=g[L][1]+(X[0]-U[0])/Q*q*rt;if(t.road(ot,dt)>.75&&t.bld(ot,dt)>1&&t.up(ot,dt)<.2&&A(ot,dt,.5)){T.push([ot,e(ot,dt)+.008,dt,Math.atan2(X[0]-U[0],X[1]-U[1])]);break}}}{let L=new $e(.95,.95);L.rotateX(-Uf/2),f(L,r(16777215,.8,{map:b,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),T,!1)}{let L=new $e(.085,.05,2,1),U=L.attributes.position;L.rotateX(-Uf/2);for(let rt=0;rt<U.count;rt++){let ot=U.getX(rt);U.setXYZ(rt,ot,Math.abs(ot)*.28+.004,U.getZ(rt)*(Math.abs(ot)>.02?.35:1))}L.computeVertexNormals();let X=[];for(let rt=0;rt<26e3&&X.length<3200;rt++){let ot=1+Math.floor(ne()*(g.length-2)),dt=g[ot][0]+at(-15,15),Z=g[ot][1]+at(-15,15),F=t.road(dt,Z),vt=Math.abs(F+.12);t.bld(dt,Z)<.3||ne()>(F<0?Math.exp(-vt*3.2):.1+.5*Math.exp(-F*1.2))||Math.sin(dt*.31)*Math.cos(Z*.27)+ne()*.9<.1||X.push([dt,e(dt,Z)+.003,Z,ne()*6.28,at(.7,1.5)])}let Q=f(L,new Yt({roughness:.8,side:ge}),X,!1),q=[9071148,7162402,10846767,6052388,8077085];Q&&X.forEach((rt,ot)=>Q.setColorAt(ot,new te(q[Math.floor(ne()*5)]).multiplyScalar(at(.7,1.2))))}let C=[],_=new Ae;_.setAttribute("position",new Qt([0,0,.32,.05,0,-.05,-.05,0,-.05,0,0,-.42,.05,0,-.05,-.05,0,-.05,.04,0,.1,.62,0,-.02,.04,0,-.13,-.04,0,.1,-.62,0,-.02,-.04,0,-.13],3)),_.setIndex([0,1,2,3,2,1,6,7,8,9,11,10]),_.computeVertexNormals();let M={value:0},H=new qn(_,Me(r(16777215,.8,{side:ge}),"bird",{uniforms:{uFl:M},vertPars:"uniform float uFl;",vert:[["begin_vertex","float fl_ = sin( uFl * 7.5 + float( gl_InstanceID ) * 1.7 ) * smoothstep( -0.35, 0.25, sin( uFl * 0.7 + float( gl_InstanceID ) ) ); transformed.y += abs( position.x ) * ( 0.18 + 0.75 * fl_ );"]]}),16);H.frustumCulled=!1,H.castShadow=!1,i.add(H);for(let L=0;L<16;L++){let U=L<9;C.push({c:U?[20,-30]:[-30,60],r:(U?58:42)+at(-7,7),y:(U?34:27)+at(-3,3),a:(U?L*.07:2+L*.13)+at(-.02,.02),v:U?.115:-.14}),H.setColorAt(L,new te(U?16053486:1381914))}let N=new ea,nt=new ea(1.15,1.15,1.15),B=0;return{talk:v,update(L){B+=L,M.value=B,C.forEach((U,X)=>{let Q=U.a+B*U.v;N.set(U.c[0]+Math.cos(Q)*U.r,U.y+Math.sin(B*.4+X)*1.2,U.c[1]+Math.sin(Q)*U.r);let q=Math.atan2(-Math.sin(Q)*Math.sign(U.v),Math.cos(Q)*Math.sign(U.v));H.setMatrixAt(X,o.compose(N,a.setFromAxisAngle(l,q),nt))}),H.instanceMatrix.needsUpdate=!0}}}var Ff={walk:{K:40,dur:1.125,stride:1.4303,q:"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",r:"PwFb/Q//FgFD/cX+wgBJ/WL/kwBq/XD/GQCW/UgA4v+6/WIAkf/V/WMAH/+7/cMA1P5J/rEAof6c/mYAd/7U/rAAbv7n/koAXf7g/n8AVP7J/g0AVP6q/qP/W/6I/s7/Yv5n/lT/av5I/uf+fv4j/jr/hf7u/eD+tv60/Uz/6v6H/QX/K/9z/ff+hP9z/d//9P+C/RUAVACd/UcAogDD/RAB6ADu/fsASQEW/mgBZwE4/h4BeQFP/tQAbgFU/hIBgAFE/p8AmAEj/kAAqQH8/VoApwHb/ev/lwHF/QcAjgG2/ZP/fgGi/Rj/YgGC/VX/"},walk2:{K:40,dur:1.1083,stride:1.3423,q:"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",r:"ewGk/OD/TwFm/Lj/AAE0/G8A6gAX/I8AigAT/MAAVgAk/JIBAABH/HAB0v97/B8Bhv+6/EkBa//8/N8AMP83/WYA/f5f/YoA2/5u/QUA1v5s/YP/wv5n/Zv/uf5t/Tb/xP58/dX+xf6J/RD/uP6J/cL+0v54/Yr+zv5b/RP//P48/RP///4l/S3/L/8c/WH/Uv8k/UwAdP8//VoAsf9w/VoA//+v/cMARQDy/XoAegAy/ikAqABo/mQAyQCL/iEA5QCS/sX/IAGC/ggAKAFl/qX/QgE9/nj/fgH//eT/kQGo/cD/kQFG/aD/kQHt/B0A"},walk3:{K:40,dur:1.1583,stride:1.3097,q:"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",r:"bQHV/aP/TQHA/UT/BgG8/Yz/3gDQ/X7/hAD8/QAAOgA5/vz/5/+D/pgAn//V/m0AHf8k/8EA9f5k/2kA1f6I/6QAsv6M/zUAiP52/0QAZv5P/8v/VP4c/83/Tv7g/ln/R/6e/mL/Tf5V/vL+U/4C/g3/Yf6l/cn+b/5L/Sn/jf4M/ej+xP4C/av+A/9B/VH/Vf+j/Wb/1f8F/kIAIABW/koAfgCZ/u8A3wDR/s0AHgH0/jUBPgEB/+sAZQH3/iEBkQHX/sEArgGo/tkAuAF6/l4AuwFY/nUAywFB/hQAsAEq/kEAvgEO/uT/lQHw/QsA"},brisk:{K:40,dur:1.0833,stride:1.5163,q:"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",r:"IwJg/ND+/gHf+9b+uwGD++b/cgFn+0AABwF0+5oAogA8/O0A7//H/L0Bdf87/bYBDv+k/YcB7v4P/jMByP50/oYBm/7E/v8Af/7w/rsAYf77/g4AQv75/jsAMP79/rj/S/4C/6P/F/79/ur+C/7q/j//GP7L/v3+E/6Z/uL+Iv5W/tD+ZP4U/sr/ff7q/QwA4/6v/VYAVf8D/mkA/f8t/h4BZwBU/gIBtwB8/pkA5gCr/kQADwHZ/mMAKgH3/vX/bgH4/qT/iQHa/if/6wGn/nv/5wFr/h7//gEo/tz+/gHW/Zz+EQJt/Q7/DALs/O3+"},run:{K:40,dur:.7333,stride:2.3009,q:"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",r:"yABM/20A5QAn/y0A3wDL/u7/ugA3/qP/awB5/SIBZQCv/M8AJwDv+3YA6f8/+9v/fv+r+uv+dP9J+gsAgP8j+nL/X/88+u/+g/+V+oj+e/8w+zD+X/8I/Kb/Yv/r/M7/dP+5/fH/b/9l/gQAdv/n/gsAUP83/5wBTv9L/2wBUf8g/zwBYP+3/gQBfP8U/r4Alv9K/SICt/97/MMBEgC8+0ABGQAW+2UARQCW+p3/UgBH+kMAaAA0+pj/kwBi+v/+lwDT+ob+hAB9+yD+bQBQ/JP/XAAf/Wb/XQDW/U//lwBw/kT/mADq/ib/rAA3/68A"},fast:{K:40,dur:.7417,stride:2.6742,q:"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",r:"wQAQAPH/zgDS/6X/vABo/1L/jwDX/vkAYwAq/rsABgBq/R8A2f+l/H//Zv/s+3IAZv+N+5H/XP9o+97+c/+G+0v+U//g+6r9OP9l/D7/dP/8/BD/o/+T/eL+rP8m/uH+0v+u/iMBwf8a/+MAt/9Z/6wAgv9g/1sAkP80/xQCdv/j/q0Bff9x/lkBov/f/QcBtv88/cEA+v+g/DsCSQAp/GsBHQDo+18ATgDk+57/XwAg/I8AiQCT/NP/qAAw/UT/oQDn/cn+fwCn/mH+SgBV//L/TwDK/5T/MAD+/zT/PgAPAOz+XQAcAJAAlAAkAEUA"},idle:{K:72,dur:13,stride:0,q:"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",r:"AADg/wAAZQDX/wsAxADP/xYAFgHH/yAAWQHC/ykAjgG9/zEAtgG5/zcA1AG3/zwA6gG1/z8A+gGz/0AABQKy/z8ADgKy/zwAFAKx/zcAGAKx/zEAGwKw/ykAHQKw/yAAHwKw/xYAIAKw/wsAIAKw/wAAIAKw//X/HwKw/+r/HQKw/+D/GwKw/9f/GAKx/8//FAKx/8n/DgKy/8T/BQKy/8H/+gGz/8D/6gG1/8H/1AG3/8T/tgG5/8n/jgG9/8//WQHC/9f/FgHH/+D/xADP/+r/ZQDX//X/AADg/wAAm//X/wsAPP/P/xYA6v7H/yAAp/7C/ykAcv69/zEASv65/zcALP63/zwAFv61/z8ABv6z/0AA+/2y/z8A8v2y/zwA7P2x/zcA6P2x/zEA5f2w/ykA4/2w/yAA4f2w/xYA4P2w/wsA4P2w/wAA4P2w//X/4f2w/+r/4/2w/+D/5f2w/9f/6P2x/8//7P2x/8n/8v2y/8T/+/2y/8H/Bv6z/8D/Fv61/8H/LP63/8T/Sv65/8n/cv69/8//p/7C/9f/6v7H/+D/PP/P/+r/m//X//X/"},talk:{K:72,dur:11,stride:0,q:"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",r:"AADg/wAAZQDX/wsAxADP/xYAFgHH/yAAWQHC/ykAjgG9/zEAtgG5/zcA1AG3/zwA6gG1/z8A+gGz/0AABQKy/z8ADgKy/zwAFAKx/zcAGAKx/zEAGwKw/ykAHQKw/yAAHwKw/xYAIAKw/wsAIAKw/wAAIAKw//X/HwKw/+r/HQKw/+D/GwKw/9f/GAKx/8//FAKx/8n/DgKy/8T/BQKy/8H/+gGz/8D/6gG1/8H/1AG3/8T/tgG5/8n/jgG9/8//WQHC/9f/FgHH/+D/xADP/+r/ZQDX//X/AADg/wAAm//X/wsAPP/P/xYA6v7H/yAAp/7C/ykAcv69/zEASv65/zcALP63/zwAFv61/z8ABv6z/0AA+/2y/z8A8v2y/zwA7P2x/zcA6P2x/zEA5f2w/ykA4/2w/yAA4f2w/xYA4P2w/wsA4P2w/wAA4P2w//X/4f2w/+r/4/2w/+D/5f2w/9f/6P2x/8//7P2x/8n/8v2y/8T/+/2y/8H/Bv6z/8D/Fv61/8H/LP63/8T/Sv65/8n/cv69/8//p/7C/9f/6v7H/+D/PP/P/+r/m//X//X/"}};var Ze=O,Of=Math.PI,sa=i=>new te(i),Qf={},Hn=(i,t)=>{let e=atob(i),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return new t(n.buffer)},Cs=(i,t)=>Float32Array.from(i,e=>e*t),kf={},kl=[];function ia(i,t={}){if(kf[i])return kf[i];let e=kf[i]=new an,n=new Image;return e.onUpdate=()=>e.image=null,kl.push(new Promise(s=>{n.onload=()=>{e.image=n,e.needsUpdate=!0,s()},n.onerror=s,n.src=window.WARD[i]})),t.linear||(e.colorSpace=Qe),e.wrapS=e.wrapT=gi,e.anisotropy=me(8,2),e}var $d=()=>Promise.all(kl);function tp(){let i=window.BODY,t=Hn(i.sk,Uint8Array),e=Hn(i.sw,Uint8Array),n=Hn(i.quads,Uint16Array),s=Hn(i.uvi,Uint16Array),r=Hn(i.vt,Int16Array),o=(v,y,E,b)=>v.setAttribute(y,new Ue(E,b)),a=new Map,l=[],c=[],f=new Uint16Array(n.length);for(let v=0;v<n.length;v++){let y=n[v]*65536+s[v];a.has(y)||(a.set(y,l.length),l.push(n[v]),c.push(s[v])),f[v]=a.get(y)}let m=l.length,p=new Uint16Array(m*4),A=new Float32Array(m*4),g=new Float32Array(m*2);for(let v=0;v<m;v++){for(let y=0;y<4;y++)p[v*4+y]=t[l[v]*4+y],A[v*4+y]=e[l[v]*4+y]/255;g[v*2]=r[c[v]*2]/8e3,g[v*2+1]=r[c[v]*2+1]/8e3}let h=new Ue(p,4),u=new Ue(A,4),d=new Ue(g,2),x=new Ue(new Float32Array(m).fill(1),1);for(let v of window.PEOPLE){for(let y of v.parts){let E=y.g=new Ae;if(y.body){let b=Hn(y.vis,Uint8Array),T=[],C=[],_=Cs(Hn(y.body,Int16Array),1/16e3),M=new Ae;for(let B=0;B<n.length;B+=4)C.push(n[B],n[B+1],n[B+2],n[B],n[B+2],n[B+3]),b[B>>5]>>(B>>2&7)&1&&T.push(f[B],f[B+1],f[B+2],f[B],f[B+2],f[B+3]);o(M,"position",_,3),M.setIndex(C),M.computeVertexNormals();let H=M.attributes.normal.array,N=new Float32Array(m*3),nt=new Float32Array(m*3);for(let B=0;B<m;B++)for(let L=0;L<3;L++)N[B*3+L]=_[l[B]*3+L],nt[B*3+L]=H[l[B]*3+L];o(E,"position",N,3),o(E,"normal",nt,3),E.setIndex(T),E.setAttribute("uv",d),E.setAttribute("aC",x),E.setAttribute("skinIndex",h),E.setAttribute("skinWeight",u)}else o(E,"position",Cs(Hn(y.pos,Int16Array),1/16e3),3),o(E,"normal",Cs(Hn(y.nrm,Int8Array),1/127),3),o(E,"uv",Cs(Hn(y.uv,Int16Array),1/8e3),2),o(E,"aC",Cs(Hn(y.cut,Int16Array),1/1e4),1),o(E,"skinIndex",Uint16Array.from(Hn(y.sk,Uint8Array)),4),o(E,"skinWeight",Cs(Hn(y.sw,Uint8Array),1/255),4),E.setIndex(new Ue(Hn(y.idx,Uint16Array),1))}Qf[v.name]=v;for(let y of v.parts)for(let E in y)typeof y[E]=="string"&&y[E].length>400&&(y[E]=null)}window.PEOPLE=window.BODY=null}var Ol={},lx=()=>Ol.eye||(Ol.eye=En(256,256,i=>{let t=i.createRadialGradient(128,128,40,128,128,128);t.addColorStop(0,"#f1eae0"),t.addColorStop(.4,"#e4d8cb"),t.addColorStop(.75,"#bd9686"),t.addColorStop(1,"#855548"),i.fillStyle=t,i.fillRect(0,0,256,256),t=i.createRadialGradient(128,128,8,128,128,52),t.addColorStop(0,"#6b4122"),t.addColorStop(.6,"#4d2c15"),t.addColorStop(.86,"#241309"),t.addColorStop(1,"rgba(36,20,12,0)"),i.fillStyle=t,i.beginPath(),i.arc(128,128,52,0,7),i.fill(),i.fillStyle="#050302",i.beginPath(),i.arc(128,128,18,0,7),i.fill()})),hr="varying float vC; varying vec2 vU; varying vec3 vP;",ra=[["begin_vertex","vC = aC; vU = uv; vP = position;"]],ur="attribute float aC;",Gl="{ vec3 dx = dFdx( - vViewPosition ), dy = dFdy( - vViewPosition ), za = cross( dy, normal ), zb = cross( normal, dx ); float dt = dot( dx, za ); vec3 zg = sign( dt ) * ( dFdx( gZ ) * za + dFdy( gZ ) * zb ) * ( 1.0 - smoothstep( 3.0, 14.0, length( vViewPosition ) ) ); vec3 zq = abs( dt ) * normal - zg; if ( dot( zq, zq ) > 1e-20 ) normal = normalize( zq ); }",ep=i=>{if(!i.face)return null;if(i.face.tex)return i.face.tex;let t=i.face.tex=new an,e=new Image;return t.onUpdate=()=>t.image=null,kl.push(new Promise(n=>{e.onload=()=>{t.image=e,t.needsUpdate=!0,n()},e.onerror=n,e.src=i.face.img,i.face.img=null})),t.colorSpace=Qe,t.wrapS=gi,t.anisotropy=8,t.generateMipmaps=!1,t.minFilter=De,t},np=`uniform sampler2D uHead; uniform vec4 uFc; vec2 headUV( vec3 p ) { vec3 q = p / uFc.x; q.y += uFc.y; float a = atan( q.x, q.z - 0.45 ) / 3.14159265; return vec2( 0.5 + 0.5 * sign( a ) * pow( abs( a ), 0.75 ), 1.0 - ( uFc.w - q.y ) / ( uFc.w - uFc.z ) ); }
`,cx=`{ vec2 hu = headUV( vP ); float hy = vP.y / uFc.x + uFc.y, on = smoothstep( uFc.z + 0.04, uFc.z + 0.22, hy ) * step( abs( vP.x / uFc.x ), 1.15 ); vec3 ph = texture2D( uHead, clamp( hu, 0.002, 0.998 ) ).rgb; vec3 own = diffuseColor.rgb * ( 0.94 + 0.1 * n1 + 0.08 * ( n2 - 0.5 ) ); float dark = 1.0 - smoothstep( 0.03, 0.12, dot( ph, vec3( 0.33 ) ) );
    ph *= 1.0 + ( n3 - 0.5 ) * 0.16 + ( n2 - 0.5 ) * 0.1; c = mix( own, ph, on ); gZ = ( ( n2 - 0.5 ) * 0.00045 + ( n3 - 0.5 ) * 0.0003 ) * ( 1.0 + dark ); gR = mix( 0.6, clamp( 0.52 - 0.1 * nose - 0.12 * exp( - pow( ( f.y - 0.55 ) * 3.0, 2.0 ) ) * face + ( n2 - 0.5 ) * 0.3 + dark * 0.3, 0.3, 0.95 ), on ); }`;function fx(i,t){let e=i.marks,n=i.face,s=ep(i),r=window.WARDM["skin_"+i.sex];return Me(new Yt({color:16777215,map:ia("skin_"+i.sex),roughness:.56,side:ge,shadowSide:mi}),n?"skinP":"skin",{uniforms:{...n?{uHead:{value:s},uFc:{value:new Ne(n.k,n.floor,n.c.y0,n.c.y1)}}:{},uEye:{value:new Ze(...e.eyeL)},uHs:{value:e.hs},uTone:{value:sa(t)},uMean:{value:new Ze(...r)}},vars:hr,vertPars:ur,vert:ra,fragPars:(n?np:"")+"uniform vec3 uEye; uniform float uHs; uniform vec3 uTone; uniform vec3 uMean; float gZ; float gR;",frag:[["color_fragment",`vec3 f = ( vP - vec3( 0.0, uEye.yz ) ) / uHs; f.x = abs( f.x ); float ex = uEye.x / uHs, face = smoothstep( -0.75, -0.45, f.z ) * smoothstep( -1.45, -1.2, f.y );
    float n1 = zF( vP * 46.0 ), n2 = zF( vP * 170.0 + 3.0 ), n3 = zN( vP * 620.0 ); vec3 tx = diffuseColor.rgb / uMean; diffuseColor.rgb = uTone * clamp( mix( vec3( dot( tx, vec3( 0.333 ) ) ), tx, 0.85 ), 0.05, 1.9 ); vec3 c = diffuseColor.rgb * ( 0.95 + 0.08 * n1 + 0.08 * ( n2 - 0.5 ) );
    vec2 q2 = ( f.xy - vec2( 0.0, -0.36 ) ) * vec2( 5.0, 4.5 ), ed = ( f.xy - vec2( ex, -0.015 ) ) * vec2( 2.6, 4.4 ); float nose = exp( - dot( q2, q2 ) ) * face; c *= 1.0 - 0.10 * exp( - dot( ed, ed ) * 1.1 ) * face;
    gZ = ( n2 - 0.5 ) * 0.0006 + ( n3 - 0.5 ) * 0.0004; gR = clamp( 0.55 - 0.13 * nose + ( n2 - 0.5 ) * 0.3, 0.25, 0.9 ); ${n?cx:""} diffuseColor.rgb = gl_FrontFacing ? c : c * 0.08;`],["roughnessmap_fragment",`@
roughnessFactor = gR;`],["normal_fragment_maps",Gl],["emissivemap_fragment","float nl = dot( normal, normalize( ( viewMatrix * vec4( uSunDir, 0.0 ) ).xyz ) ); totalEmissiveRadiance += diffuseColor.rgb * vec3( 0.42, 0.13, 0.06 ) * smoothstep( -0.45, 0.05, nl ) * ( 1.0 - smoothstep( 0.05, 0.5, nl ) );"]]})}var hx=()=>Ol.w||(Ol.w=Ee("weaveN"));function ux(i,t,e){let n=i.tex==="mine"?"male_casualsuit03":i.tex,s=window.WARDM[n],r=t?s.low:s.keep&&i.tex!=="mine"?.11:i.tex==="mine"?.33:.62,o=new Ne(1,1,1,0);if(e!=null){let a=sa(e);o.set(a.r/r,a.g/r,a.b/r,1)}return Me(new Yt({map:ia(i.tex),normalMap:ia(n+"N",{linear:1}),normalScale:new mt(1.25,1.25),roughness:.9,side:ge}),"wear",{uniforms:{uTint:{value:o},tW:{value:hx()},uWs:{value:t?34:26},uPin:{value:i.tex==="mine"?1:0}},vars:hr,vertPars:ur,vert:ra,fragPars:"uniform vec4 uTint; uniform sampler2D tW; uniform float uWs; uniform float uPin; float gZ; float gN1;",frag:[["color_fragment",`if ( vC < 0.0 ) discard; vec3 t0 = diffuseColor.rgb; float l = dot( t0, vec3( 0.3, 0.59, 0.11 ) ), sat = max( t0.r, max( t0.g, t0.b ) ) - min( t0.r, min( t0.g, t0.b ) ); float keep = ( 1.0 - uTint.w );
    diffuseColor.rgb = mix( l * uTint.rgb, t0, max( keep, uPin * max( smoothstep( 0.72, 0.80, l ), smoothstep( 0.36, 0.44, sat ) ) ) ); gN1 = 1.0 - smoothstep( 2.0, 9.0, length( vViewPosition ) ); vec3 wv = texture2D( tW, vU * uWs ).xyz * 2.0 - 1.0; gZ = zF( vP * vec3( 13.0, 8.0, 13.0 ) );
    diffuseColor.rgb *= ( 1.0 - 0.22 * gN1 * ( 1.0 - wv.z ) * 2.0 ) * ( 0.92 + 0.16 * gZ ) * ( 0.8 + 0.2 * smoothstep( 0.0, 0.06, vC ) ); gZ *= 0.010;`],["normal_fragment_maps",`@
{ vec3 w2 = texture2D( tW, vU * uWs ).xyz * 2.0 - 1.0; normal = normalize( normal + ( vec3( w2.xy, 0.0 ) ) * 0.35 * gN1 ); }
`+Gl],["emissivemap_fragment","{ float rim = pow( 1.0 - clamp( dot( normal, normalize( vViewPosition ) ), 0.0, 1.0 ), 4.0 ); totalEmissiveRadiance += ( diffuseColor.rgb + 0.01 ) * rim * 0.22 * skyVis( vWPos, vec3( 0.0, 1.0, 0.0 ) ); }"]]})}var dx=(i,t)=>Me(new Yt({map:ia(i),roughness:.62,side:ge}),"shoe"+(t?1:0),{vars:hr,vertPars:ur,vert:ra,frag:[["color_fragment","if ( vC < 0.0 ) discard; "+(t?"float l = dot( diffuseColor.rgb, vec3( 0.333 ) ), toe = smoothstep( 0.150, 0.158, vP.z + ( 0.05 - vP.y ) * 0.35 ) * ( 1.0 - smoothstep( 0.055, 0.062, vP.y ) ), so = max( smoothstep( 0.034, 0.030, vP.y ), toe ); float lace = smoothstep( 0.6, 0.75, l ) * smoothstep( 0.06, 0.075, vP.y ) * smoothstep( 0.03, 0.05, vP.z ); vec3 up = vec3( 0.018, 0.034, 0.075 ) * ( 0.55 + 0.9 * l ); diffuseColor.rgb = mix( mix( up, vec3( 0.66, 0.65, 0.62 ), lace * 0.75 ), vec3( 0.68, 0.67, 0.63 ) * ( 0.8 + 0.25 * l ), so );":"")+" diffuseColor.rgb *= 0.7 + 0.3 * smoothstep( 0.0, 0.04, vP.y );"]]}),px=(i,t)=>Me(new Yt({map:ia(i),alphaTest:t?.22:.4,roughness:.6,side:ge,alphaToCoverage:!0}),"strand"+(t?1:0),{vars:hr,vertPars:ur,vert:ra,fragPars:"float gCov;",frag:[["alphatest_fragment",`gCov = clamp( ( diffuseColor.a - ${t?"0.22":"0.4"} ) / max( fwidth( diffuseColor.a ), 1e-4 ) + 0.75, 0.0, 1.0 ); diffuseColor.a = gCov;
@
`],["opaque_fragment",`@
gl_FragColor.a = gCov;`],...t?[]:[["emissivemap_fragment","{ vec3 a = dFdx( - vViewPosition ), b = dFdy( - vViewPosition ), T = normalize( a * dFdy( vU.x ) - b * dFdx( vU.x ) + vec3( 1e-6 ) ), L = normalize( ( viewMatrix * vec4( uSunDir, 0.0 ) ).xyz ), H = normalize( L + normalize( vViewPosition ) ); float t1 = dot( T, H ) + ( diffuseColor.g * 6.0 - 0.15 ) * 0.4, wr = clamp( dot( normal, L ) * 0.7 + 0.3, 0.0, 1.0 ); totalEmissiveRadiance += ( vec3( 0.09, 0.085, 0.08 ) * pow( max( 1.0 - t1 * t1, 0.0 ), 60.0 ) + vec3( 0.05, 0.035, 0.022 ) * pow( max( 1.0 - ( t1 + 0.16 ) * ( t1 + 0.16 ), 0.0 ), 18.0 ) ) * wr; }"]]]});function mx(i,t,e){let n=i.marks;return Me(new Yt({color:sa(i.hair.color),roughness:e?.5:.68,side:e?ge:mi}),"hair"+(e?1:0),{uniforms:{uL:{value:t},uLen:{value:i.hair.len},uMid:{value:new Ze(...n.mid)},uBk:{value:new Ze(...n.back)}},vars:hr,vertPars:ur+"uniform float uL; uniform float uLen;",vert:[["begin_vertex","vC = aC; vU = uv; vP = position; transformed += objectNormal * ( uLen * uL + 0.0012 ) * smoothstep( -0.1, 0.25, aC ); transformed.y -= uLen * uL * uL * 0.25;"]],fragPars:"uniform float uL; uniform vec3 uMid; uniform vec3 uBk; float gZ;",frag:[["color_fragment",e?"vec3 e = normalize( vP - uMid ), b = normalize( uBk - uMid ), u = normalize( cross( b, vec3( 1.0, 0.0, 0.0 ) ) ); float an = atan( e.x, dot( e, u ) ), al = dot( e, b ), s = texture2D( tN, vec2( an * 1.3, al * 0.05 ) ).r, s2 = texture2D( tN, vec2( an * 2.7, al * 0.07 ) ).g; if ( vC + ( s2 - 0.5 ) * 0.22 - 0.02 < 0.0 ) discard; gZ = ( s - 0.5 ) * 0.0011; diffuseColor.rgb *= 0.55 + 0.9 * s * ( 0.5 + s2 );":"vec3 e = normalize( vP - uMid ); vec2 hu = e.xz / ( 1.15 + e.y ) * 1.5; hu += ( zF( vP * 24.0 ) - 0.5 ) * 0.05; float s = texture2D( tN, hu * 1.9 - uL * vec2( 0.006, 0.016 ) ).r, s2 = zF( vP * 46.0 ), s3 = texture2D( tN, hu * 0.42 ).g; if ( vC + ( s2 - 0.5 ) * 0.22 - uL * 0.04 < 0.0 || s + ( s3 - 0.5 ) * 0.35 < 0.12 + uL * 0.5 ) discard; gZ = ( s - 0.5 ) * 0.0012; diffuseColor.rgb *= 0.3 + 0.75 * uL + ( s - 0.5 ) * 0.45;"],["normal_fragment_maps",Gl]]})}function gx(i,t){let e=i.face;return Me(new Yt({color:sa(i.hair.color),roughness:.72}),"beard",{uniforms:{uL:{value:t},uHead:{value:ep(i)},uFc:{value:new Ne(e.k,e.floor,e.c.y0,e.c.y1)}},vars:hr,vertPars:ur+"uniform float uL;",vert:[["begin_vertex","vC = aC; vU = uv; vP = position; float ch = smoothstep( 0.04, 0.10, position.z ) * smoothstep( 1.640, 1.575, position.y ); transformed += objectNormal * ( 0.0065 + 0.005 * ch ) * uL * smoothstep( 0.0, 0.35, aC ); transformed.y -= ( 0.0045 + 0.006 * ch ) * uL * uL;"]],fragPars:np+"uniform float uL; float gZ;",frag:[["color_fragment","if ( vC < 0.0 ) discard; vec3 ph = texture2D( uHead, headUV( vP ) ).rgb; float dk = 1.0 - smoothstep( 0.012, 0.075, dot( ph, vec3( 0.333 ) ) ); vec2 sq = vec2( atan( vP.x, vP.z ) * 9.0, vP.y * 1.6 ); sq.x += ( zF( vP * 30.0 ) - 0.5 ) * 0.5; float s = texture2D( tN, sq ).r * 0.6 + zN( vP * 900.0 ) * 0.4; if ( dk < 0.25 || s * dk < 0.2 + 0.42 * uL ) discard; gZ = ( s - 0.5 ) * 0.0009; diffuseColor.rgb = mix( ph, diffuseColor.rgb, 0.6 ) * ( 0.55 + 0.7 * uL + ( s - 0.5 ) * 0.9 );"],["normal_fragment_maps",Gl]]})}function Ax(i){return Me(new Yt({color:sa(i.hair.color),roughness:.62,side:ge,alphaToCoverage:!0}),"quiff",{vars:hr,vertPars:ur,vert:ra,fragPars:"float gCov; float gS; float gA; float h1( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }",frag:[["color_fragment","float id = floor( vC * 997.0 + 0.5 ), cx = vU.x * 9.0 + 0.25 * sin( vU.y * 7.0 + id ), k = floor( cx ), rn = h1( vec2( k + 1.0, id ) ), far = smoothstep( 0.25, 0.9, fwidth( cx ) ); gCov = max( far, clamp( ( 0.48 - 0.38 * vU.y * vU.y - abs( cx - k - 0.5 ) ) / max( fwidth( cx ), 1e-4 ) + 0.5, 0.0, 1.0 ) ); if ( gCov < 0.2 || vU.y > 0.62 + 0.4 * rn || h1( vec2( k + 7.0, id ) ) < 0.12 * ( 1.0 - far ) ) discard; gS = rn; gA = smoothstep( 0.0, 0.55, vU.y ); diffuseColor.rgb *= ( 0.6 + 0.9 * rn ) * ( 0.25 + 0.75 * gA );"],["emissivemap_fragment","{ vec3 a = dFdx( - vViewPosition ), b = dFdy( - vViewPosition ); vec3 T = a * dFdy( vU.x ) - b * dFdx( vU.x ); T = normalize( T + vec3( 1e-6 ) ); vec3 L = normalize( ( viewMatrix * vec4( uSunDir, 0.0 ) ).xyz ), V = normalize( vViewPosition ), H = normalize( L + V ); float t1 = dot( T, H ) + ( gS - 0.5 ) * 0.25, t2 = t1 + 0.16, wr = clamp( dot( normal, L ) * 0.7 + 0.3, 0.0, 1.0 ); totalEmissiveRadiance += ( vec3( 0.16, 0.155, 0.15 ) * pow( max( 1.0 - t1 * t1, 0.0 ), 90.0 ) + vec3( 0.10, 0.07, 0.05 ) * pow( max( 1.0 - t2 * t2, 0.0 ), 22.0 ) * gS ) * wr * gA; }"],["opaque_fragment",`@
gl_FragColor.a = gCov;`]]})}var jd={},Di=(i,t)=>jd[i]||(jd[i]=t()),Gf=[-1,0,1,2,1,4,5,1,7,8,0,10,11,0,13,14];function Jf(i,t){let e=Qf[t.who]||Qf[{m3:"m2",m4:"m1"}[t.who]];t={...t,who:e.name};let n=new ei,s=new ei,r=e.joints.map(A=>new Ze(...A)),o=r.map(()=>new Io);n.add(s),i.add(n),o.forEach((A,g)=>{A.position.copy(r[g]),Gf[g]>=0&&(A.position.sub(r[Gf[g]]),o[Gf[g]].add(A))}),o[0].updateMatrixWorld(!0);let a=new ll(o);s.add(o[0]);let l=[],c=(A,g,h=!0)=>{let u=new al(A,g);return u.bind(a,new le),u.boundingSphere=new Dn(new Ze(0,.9,0),1.4),u.castShadow=h,u.receiveShadow=!0,u.frustumCulled=!1,u.userData.move=h,s.add(u),u};for(let A of e.parts)if(A.mat==="skin")c(A.g,Di(t.who+"skin"+(t.skin||""),()=>fx(e,t.skin||A.color)));else if(A.mat==="wear"){let g=A.name==="low",h=(g?t.low:t.top)??(A.color>=0?A.color:null);c(A.g,Di("w"+A.tex+g+h,()=>ux(A,g,h)),A.name!=="cuff")}else if(A.mat==="shoe")c(A.g,Di("sh"+A.tex+!!e.face,()=>dx(A.tex,!!e.face)));else if(A.mat==="strand"){let g=A.name!=="hairc",h=c(A.g,Di("st"+A.tex,()=>px(A.tex,g)),!g);g&&l.push(h)}else if(A.mat==="eye")l.push(e.face?c(A.g,Di("eye"+A.name,()=>{let g=new an,h=new Image;return kl.push(new Promise(u=>{h.onload=()=>{g.image=h,g.needsUpdate=!0,u()},h.onerror=u,h.src=e.face.eyes[A.name==="eyeL"?0:1]})),g.colorSpace=Qe,new Yt({map:g,roughness:.12,envMapIntensity:.55})}),!1):c(A.g,Di("eye",()=>new Yt({map:lx(),color:13485246,roughness:.1})),!1));else if(A.mat==="beard")for(let g=0,h=me(8,6);g<h;g++)l.push(c(A.g,Di(t.who+"bd"+g,()=>gx(e,g/(h-1))),!1));else if(A.mat==="quiff"){let g=c(A.g,Di(t.who+"qf",()=>Ax(e)));g.name="quiff"}else{let g=e.face?5:7;for(let h=0;h<g;h++){let u=c(A.g,Di(t.who+"hs"+h,()=>mx(e,h/(g-1),!1)),h===g-2);h!==1&&h!==g-2&&l.push(u)}}if(t.bag!=null){let A=new Yt({color:t.bag,roughness:.85}),g=new Ks,h=.135,u=.4,d=.06;g.moveTo(-h+d,0),g.lineTo(h-d,0),g.quadraticCurveTo(h,0,h,d),g.lineTo(h,u-d*1.6),g.quadraticCurveTo(h,u,h-d*1.6,u),g.lineTo(-h+d*1.6,u),g.quadraticCurveTo(-h,u,-h,u-d*1.6),g.lineTo(-h,d),g.quadraticCurveTo(-h,0,-h+d,0);let x=(y,E,b,T)=>{let C=new ee(new Zr(g,{depth:E,bevelEnabled:!0,bevelSize:.02,bevelThickness:.025,bevelSegments:4}),A);C.scale.set(y,y,1),C.position.set(0,b,T),C.castShadow=C.receiveShadow=!0,C.userData.move=!0,o[1].add(C)},v=-.135-r[1].z;x(1,.1,r[1].y>1?-.02:.02,v-.125),x(.72,.035,.04,v-.185);for(let y of[-1,1]){let E=new qr([new Ze(y*.085,.36,v+.02),new Ze(y*.1,.425,v+.09),new Ze(y*.105,.37,v+.235),new Ze(y*.11,.2,v+.262),new Ze(y*.13,.06,v+.16),new Ze(y*.11,.05,v+.02)]),b=new ee(new Oo(E,30,.014,6),A);b.castShadow=!0,b.userData.move=!0,o[1].add(b)}}if(t.tag){let A=Di("tag"+t.tag,()=>new Yt({color:t.tag,roughness:.7})),g=-.135-r[1].z,h=(u,d)=>{let x=new ee(u,d);return x.castShadow=!0,x.userData.move=!0,o[1].add(x),x};for(let u of[-1,1])h(new Oo(new qr([new Ze(u*.07,.425,g+.13),new Ze(u*.072,.37,g+.235),new Ze(u*.045,.26,g+.285),new Ze(u*.006,.13,g+.3)]),20,.006,5),A);h(new Yn(.06,.085,.004),Di("card",()=>new Yt({color:15921902,roughness:.4}))).position.set(0,.085,g+.302)}if(e.face){let A=r[9].clone().sub(r[8]).normalize(),g=new ei,h=new Yt({color:13225168,metalness:1,roughness:.28}),u=(E,b,T)=>{let C=new ee(E,b);return C.position.y=T,C.castShadow=!0,C.userData.move=!0,g.add(C),C},d=(E,b,T,C)=>{let _=u(new hn(1,1,C,40,1,!0),T,b);return _.scale.set(E*.82,1,E),_};g.quaternion.setFromUnitVectors(new Ze(0,1,0),A),g.position.copy(r[9]).sub(r[8]).addScaledVector(A,-.028),o[8].add(g),h.side=ge;let x=.0345;for(let E=0;E<26;E++){let b=E/26*2*Of,T=u(new Yn(.0035,.017,.0078),h,0);T.position.set(Math.cos(b)*x*.84,0,Math.sin(b)*x*1.02),T.rotation.y=-b}let v=u(new hn(.0205,.0205,.009,40),h,0);v.rotation.z=Of/2,v.position.x=x*.84+.003;let y=u(new as(.0172,40),new Yt({color:724241,roughness:.12}),0);y.rotation.y=Of/2,y.position.x=x*.84+.0078;for(let[E,b]of[[.009,.6],[.013,2.4]]){let T=u(new Yn(4e-4,E,.0011),h,0);T.position.set(x*.84+.0082,Math.cos(b)*E/2,Math.sin(b)*E/2),T.rotation.x=b}d(x+.0025,-.02,new Yt({color:15131868,roughness:.6,side:ge}),.009),d(x+.0035,-.034,new Yt({color:1319708,roughness:.6,side:ge}),.009)}t.s&&n.scale.setScalar(t.s);let f=r[10].distanceTo(r[11]),m=r[11].distanceTo(r[12]),p=[];return n.traverse(A=>{A.isMesh&&A.userData.move&&p.push(A)}),{g:n,body:s,B:o,J:r,fine:l,ph:ne(),look:0,t:ne()*20,w:0,v:0,lean:0,leg:(f+m)/.8597*(t.s||1),sc:(f+m)/.8597,ank:r[12].y,mv:ci[t.move]||ci.walk,id:ci[t.idle]||ci.idle,sh:p,r:new Float32Array(3),q:new Float32Array(64)}}var ci={};for(let i in Ff){let t=Ff[i];ci[i]={K:t.K,dur:t.dur,stride:t.stride,q:Cs(Hn(t.q,Int16Array),1/32e3),r:Cs(Hn(t.r,Int16Array),1/16e3)}}function na(i,t,e,n){if(n<.002)return;let s=(e-Math.floor(e))*t.K,r=Math.floor(s)%t.K,o=(r+1)%t.K,a=s-Math.floor(s),l=i.q,c=t.q;for(let f=0;f<3;f++)i.r[f]+=(t.r[r*3+f]*(1-a)+t.r[o*3+f]*a)*n;for(let f=0;f<16;f++){let m=f*4,p=(r*16+f)*4,A=(o*16+f)*4,g=c[p]*c[A]+c[p+1]*c[A+1]+c[p+2]*c[A+2]+c[p+3]*c[A+3]<0?-a:a,h=c[p]*(1-a)+c[A]*g,u=c[p+1]*(1-a)+c[A+1]*g,d=c[p+2]*(1-a)+c[A+2]*g,x=c[p+3]*(1-a)+c[A+3]*g,v=l[m]*h+l[m+1]*u+l[m+2]*d+l[m+3]*x<0?-n:n;l[m]+=h*v,l[m+1]+=u*v,l[m+2]+=d*v,l[m+3]+=x*v}}var vx=new ln,go=new ln,xx=new Ai,Fl=new Ze,Vf=new Ze,Xf=[new Ze,new Ze],Wf=(i,t,e,n)=>i.quaternion.premultiply(vx.setFromEuler(xx.set(t,e,n)));function Yf(i,t,e,n=0){i.t+=e,i.v+=(t-i.v)*Math.min(1,e*10);let s=i.v/i.leg;i.w+=(Vi(.05,.75,s)-i.w)*Math.min(1,e*9);let r=i.w,o=Vi(1.9,2.7,s),a=Vi(3.1,3.8,s)*o,l=Vi(1.32,1.7,s)*(1-o)*(i.mv===ci.walk?.85:.4),c=1-o-l,f=o-a,m=(i.mv.stride*c+ci.brisk.stride*l+ci.run.stride*f+ci.fast.stride*a)*i.leg*oi(.45,1,r),p=i.ph;i.ph=(i.ph+t*e/m)%1,r<.02&&t<.05&&(i.ph=0),i.q.fill(0),i.r.fill(0),na(i,i.id,i.t/i.id.dur,1-r),na(i,i.mv,i.ph,r*c),na(i,ci.brisk,i.ph,r*l),na(i,ci.run,i.ph,r*f),na(i,ci.fast,i.ph,r*a);let A=i.B,g=i.J;for(let x=0;x<16;x++)A[x].quaternion.set(i.q[x*4],i.q[x*4+1],i.q[x*4+2],i.q[x*4+3]).normalize();A[0].position.set(g[0].x+i.r[0]*i.sc,g[0].y+i.r[1]*i.sc,g[0].z+i.r[2]*i.sc);let h=9;for(let x of[10,13]){Fl.copy(A[x].position).applyQuaternion(A[0].quaternion).add(A[0].position),go.copy(A[0].quaternion).multiply(A[x].quaternion),Fl.add(Vf.copy(A[x+1].position).applyQuaternion(go)),go.multiply(A[x+1].quaternion),Fl.add(Vf.copy(A[x+2].position).applyQuaternion(go)),go.multiply(A[x+2].quaternion),Xf[0].set(0,.005-i.ank,-.055),Xf[1].set(0,.005-i.ank,.145);for(let v of Xf)h=Math.min(h,Fl.y+Vf.copy(v).applyQuaternion(go).y)}A[0].position.y-=h>0?h*(1-o*r):h,i.lean+=(ye(n,-1,1)*r-i.lean)*Math.min(1,e*6);let u=i.lean,d=i.look;return Wf(A[1],Math.sin(i.t*1.6)*.006,u*.12,-u*(.04+.05*o)),Wf(A[2],0,d*.35+u*.1,0),Wf(A[3],0,d*.6+u*.14,0),i.step=r>.3&&Math.floor(p*2)!==Math.floor(i.ph*2),i.step}var en=i=>document.querySelector(i),Rs=tn,Ds=O,Yi=Math.PI,Bs=(i,t)=>[Math.sin(t*Yi/180)*i,-Math.cos(t*Yi/180)*i],Ls=i=>new Promise(t=>{en("#load").textContent=i,requestAnimationFrame(()=>setTimeout(t,10))}),Vl=!!_n||matchMedia("(pointer: coarse)").matches;async function yx(){await Ls("Opening the campus\u2026");let i=window.ENV;{let P=new Ds(...i.sun);P.y=0,P.normalize().multiplyScalar(Math.cos(.8)),Ll.set(P.x,Math.sin(.8),P.z).normalize()}let t=en("#c"),e=new Lo({canvas:t,antialias:!0,powerPreference:"high-performance"});e.toneMapping=gf,e.toneMappingExposure=1,e.shadowMap.enabled=!0,e.shadowMap.type=yl,t.addEventListener("webglcontextlost",P=>{if(P.preventDefault(),_n===2)return window.fail("The graphics memory of this device is full. Close other apps and open the page again.");try{sessionStorage.nsbmBoot=9}catch{}_n?location.reload():window.fail("The graphics stopped. Please reload the page.")});let n=devicePixelRatio||1,s=Math.min(n,me(1.5,1.75,1.1)),r=me(.6,.8,.7),o=Math.min(s,me(1,1.25,.9)),a=new Jr,l=new Cn(58,1,.12,3200);a.fog=new ol(12372950,.00105);let c=qd(e,a,l);e.debug.onShaderError=(P,tt,ft,ht)=>{console.error("shader",P.getProgramInfoLog(tt),P.getShaderInfoLog(ft),P.getShaderInfoLog(ht)),c.level=0};let f=()=>{e.setPixelRatio(c.level?s:o),e.setSize(innerWidth,innerHeight,!1),c.setSize(innerWidth*o,innerHeight*o),l.aspect=innerWidth/innerHeight,l.updateProjectionMatrix()};addEventListener("resize",f),f(),ud();let m=atob(i.data),p=new Uint8Array(m.length);for(let P=0;P<m.length;P++)p[P]=m.charCodeAt(P);let A=new ii(new Uint16Array(p.buffer),i.w,i.h,Gn,Jn);A.mapping=Po,A.magFilter=A.minFilter=De,A.needsUpdate=!0;let g=new Wr(e);a.environment=g.fromEquirectangular(A).texture,A.dispose(),window.ENV=null;let h=Ee("sky",1);h.generateMipmaps=!1,h.minFilter=De,h.wrapT=Qn,h.anisotropy=1;let u=new ee(new vi(2600,32,20),new Fn({side:Rn,depthWrite:!1,defines:{NOBEND:1},uniforms:{map:{value:h},haze:{value:new te(12832985)}},vertexShader:`#include <common>
void main() {
#include <begin_vertex>
#include <project_vertex>
}`,fragmentShader:`#include <common>
uniform sampler2D map; uniform vec3 haze;
void main() {
vec3 d = normalize( vWPos - cameraPosition ); vec2 u = equirectUv( d ); vec3 c = texture2D( map, vec2( u.x, clamp( ( u.y - 0.46875 ) / 0.53125, 0.002, 0.998 ) ) ).rgb; c = mix( haze, c, smoothstep( 0.0, 0.17, d.y ) );
gl_FragColor = vec4( c, 0.0 );
#include <colorspace_fragment>
}`}));u.frustumCulled=!1,u.renderOrder=-10,a.add(u);let d=new Ds(12,0,-8),x=new $r(16773596,4.1),v=new $r(16777215,0),y=new $r(16777215,0);for(let[P,tt,ft,ht,wt,zt]of[[x,232,Math.min(me(4096,2048,1024),e.capabilities.maxTextureSize),330,me(-35e-5,-6e-4,-.001),me(.1,.2,.35)],[v,13,me(1024,512),45,me(-8e-4,-.0014),me(.015,.03)],[y,46,me(2048,1024),120,me(-6e-4,-.001),me(.045,.09)]]){P.castShadow=!0;let ie=P.shadow.camera;ie.left=ie.bottom=-tt,ie.right=ie.top=tt,ie.near=1,ie.far=ht*2,P.shadow.mapSize.set(ft,ft),P.shadow.bias=wt,P.shadow.normalBias=zt,P.userData.d=ht,a.add(P,P.target)}let E=(P,tt)=>{P.target.position.copy(tt),P.position.copy(tt).addScaledVector(Ll,P.userData.d)};E(x,d),x.shadow.autoUpdate=y.shadow.autoUpdate=!1,await Ls("Paving the roads\u2026");let b=Ad(a);await Ls("Raising the buildings\u2026");let T=Wd(a,b);await Ls("Measuring the daylight\u2026"),us.uVis.value=wx();{let P=He;us.uV0.value.set(P.x0,0,P.z0),us.uV1.value.set(P.w,36,P.d)}await Ls("Planting the gardens\u2026");let C=[...Nf,...rr],_=Yd(a,b,T.planters,T.hedges,(P,tt,ft)=>C.push([P,tt,ft]));await Ls("Students are arriving\u2026"),tp();let M=4,H=new Map,N=(P,tt)=>P*4096+tt;for(let P of C)for(let tt=Math.floor((P[0]-P[2]-.4)/M);tt<=Math.floor((P[0]+P[2]+.4)/M);tt++)for(let ft=Math.floor((P[1]-P[2]-.4)/M);ft<=Math.floor((P[1]+P[2]+.4)/M);ft++){let ht=N(tt,ft);H.has(ht)||H.set(ht,[]),H.get(ht).push(P)}let nt=wi.c,B=Rs(1140,1200),L=Rs(1192,1520),U=Math.hypot(L[0]-B[0],L[1]-B[1]),X=[(L[0]-B[0])/U,(L[1]-B[1])/U];function Q(P,tt){let ft=.15*Vi(-.06,.06,b.road(P,tt)),ht=(P-B[0])*X[0]+(tt-B[1])*X[1],wt=(P-B[0])*X[1]-(tt-B[1])*X[0];return ht>0&&ht<U&&wt<-.4&&wt>-3.1?Math.max(ft,.55+.4*Math.floor((-.4-wt)/.9)+hs-Xe(P,tt)):Math.max(ft,b.up(P,tt))}await Ls("Sweeping the paths\u2026");let q=[],rt=Kd(a,b,Q,C,(P,tt,ft)=>q.push([P,tt,ft]));for(let P of q){C.push(P);for(let tt=Math.floor((P[0]-P[2]-.4)/M);tt<=Math.floor((P[0]+P[2]+.4)/M);tt++)for(let ft=Math.floor((P[1]-P[2]-.4)/M);ft<=Math.floor((P[1]+P[2]+.4)/M);ft++){let ht=N(tt,ft);H.has(ht)||H.set(ht,[]),H.get(ht).push(P)}}function ot(P,tt=.3){for(let ht=0;ht<3;ht++){let wt=b.bld(P.x,P.z);if(wt<tt){let ie=b.bld(P.x+.3,P.z)-b.bld(P.x-.3,P.z),jt=b.bld(P.x,P.z+.3)-b.bld(P.x,P.z-.3),Ge=Math.hypot(ie,jt)||1;P.x+=ie/Ge*(tt-wt),P.z+=jt/Ge*(tt-wt)}for(let[zt,ie,jt]of H.get(N(Math.floor(P.x/M),Math.floor(P.z/M)))||[]){let Ge=P.x-zt,Sn=P.z-ie,rn=Math.hypot(Ge,Sn),hi=jt+tt;if(rn<hi){let Bi=rn||1;P.x=zt+Ge/Bi*hi,P.z=ie+Sn/Bi*hi}}}let ft=He;P.x=ye(P.x,ft.x0+12,ft.x0+ft.w-12),P.z=ye(P.z,ft.z0+12,222)}let dt=Jf(a,{who:"hero"}),Z=Rs(646,1672),F={p:new Ds(Z[0],0,Z[1]),v:new Ds,ry:Yi,vy:0,y:0,air:!1},vt=[{who:"f1",top:3043187},{who:"m1",top:8007477},{who:"f3",top:12165242,skin:10119236},{who:"m2",top:3493998,low:2500396},{who:"f2",bag:3879984},{who:"m4",top:14144973,skin:11105359,bag:2046515},{who:"f3",top:14275788,low:3814706},{who:"m3"},{who:"f1",top:5522798,skin:12159590},{who:"f2",top:9275081,low:1778752,walk:[1,.3,7.1],bag:2829104},{who:"f1",top:15178382,low:1778752,walk:[1,.3,6.3],tag:2053828},{who:"m4",top:5210030,walk:[1,.288,6.7],tag:2053828},{who:"m3",top:6260400,low:2765894,walk:[2,.55,-6.2],bag:1847122,skin:9396804},{who:"f3",top:15790314,walk:[2,.55,-7],tag:2053828},{who:"m2",top:1842466,low:12034172,walk:[2,.537,-6.6],skin:11105359,tag:2053828},{who:"f1",top:16053488,low:2303533,walk:[0,.5,7],bag:12032620},{who:"m1",top:13058890,low:2765894,walk:[0,.5,6.2]}],Pt=[],Mt=gn[0].p,Ut=(P,tt,ft)=>{let ht=[];for(let wt=P;wt<tt;wt+=2){let zt=Mt[Math.max(0,wt-1)],ie=Mt[Math.min(Mt.length-1,wt+1)],jt=Math.hypot(ie[0]-zt[0],ie[1]-zt[1])||1;ht.push([Mt[wt][0]-(ie[1]-zt[1])/jt*ft,Mt[wt][1]+(ie[0]-zt[0])/jt*ft])}return ht},Lt=Mt.length,Rt=[Ut(4,Lt*.42|0,6.4),Ut(Lt*.55|0,Lt-4,-6.4),Ut(Lt*.55|0,Lt-4,6.5),mn(Jt([[640,996],[760,995],[870,996]])),xe(0,0,14.6,25,165,40),Ut(Lt*.3|0,Lt*.62|0,6.6)];rt.talk.sort((P,tt)=>Math.hypot(P[0]-Z[0],P[1]-Z[1])-Math.hypot(tt[0]-Z[0],tt[1]-Z[1])).slice(0,3).forEach(([P,tt,ft],ht)=>{for(let wt of[-1,1]){let zt=P+Math.cos(ft)*.55*wt,ie=tt-Math.sin(ft)*.55*wt;vt.push({...[{who:"m1",top:4157272,low:2830138},{who:"f1",top:13214011},{who:"m4",top:8207174},{who:"m2",top:15263455,bag:2371647},{who:"f3",top:7114677},{who:"f2"}][ht*2+(wt>0?1:0)],at:[zt,ie,Math.atan2(P-zt,tt-ie)+at(-.25,.25)]})}}),_n&&vt.splice(9,vt.length,..._n>1?[]:[...vt.slice(9,11),...vt.filter(P=>P.at).slice(0,2)]);let Gt=[[4,Lt*.3|0],[Lt*.3|0,Lt*.62|0],[Lt*.62|0,Lt-4]];vt.forEach((P,tt)=>{let ft=Jf(a,{...P,s:at(.97,1.04),move:["walk","walk2","walk3"][tt%3],idle:tt%2?"talk":"idle"});if(P.walk){let[ht,wt,zt]=P.walk;Pt.push({h:ft,path:Ut(...Gt[ht],zt),s:wt,dir:ht?1:-1,v:1.22});return}if(P.at){Pt.push({h:ft,x:P.at[0],z:P.at[1],a:P.at[2]}),C.push([P.at[0],P.at[1],.3]);return}if(tt<Rt.length)Pt.push({h:ft,path:Rt[tt],s:ne()*.8,dir:tt%2?1:-1,v:at(1.1,1.38)});else{let[ht,wt,zt]=[[...Bs(15.2,135),-.97],[...Bs(15.2,141),2.17],[nt[0]-3,nt[1]-2,1.2]][tt-Rt.length]||[5,24,0];Pt.push({h:ft,x:ht,z:wt,a:zt}),C.push([ht,wt,.3])}});for(let P of Pt)if(P.path){P.len=[0];for(let tt=1;tt<P.path.length;tt++)P.len.push(P.len[tt-1]+Math.hypot(P.path[tt][0]-P.path[tt-1][0],P.path[tt][1]-P.path[tt-1][1]));P.T=P.len[P.len.length-1],P.s*=P.T}await Ls("Letting the sun in\u2026"),await Promise.all([...Ee.all,$d()]),window.TEX=window.WARD=null;{let P=new Set,tt=function(){this.array=null};a.traverse(ft=>{let ht=ft.geometry;if(!(!ht||P.has(ht))){P.add(ht),ht.boundingSphere||ht.computeBoundingSphere(),ft.userData.lifted||(ht.boundingSphere.radius+=16);for(let wt of[ht.index,...Object.values(ht.attributes)])wt&&!wt.isInterleavedBufferAttribute&&wt.usage===Ya&&wt.onUpload(tt)}})}dt.g.position.set(F.p.x,0,F.p.z),F.p.y=Xe(F.p.x,F.p.z),E(v,F.p),a.traverse(P=>{P.isMesh&&P.userData.move&&(P.castShadow=!1)}),E(y,F.p),x.shadow.needsUpdate=y.shadow.needsUpdate=!0;let R=[],K=[];a.traverse(P=>{P.isMesh&&(P.userData.move?K.push(P):P.castShadow&&R.push(P))}),l.position.set(0,7,30),l.lookAt(0,3,0),u.position.copy(l.position),e.render(a,l);let V=new Do(me(256,128),{type:Jn}),lt=new Ro(.6,3e3,V);lt.position.set(0,4.5,0),T.water.visible=!1,u.position.set(0,4.5,0),a.add(lt),lt.update(e,a),a.remove(lt),T.water.visible=!0;let I=g.fromCubemap(V.texture).texture;V.dispose(),g.dispose(),T.water.material.envMap=I,T.M.glass.envMap=I,T.water.material.needsUpdate=T.M.glass.needsUpdate=!0,a.traverse(P=>{P.isMesh&&(P.castShadow=!!P.userData.move)});let et=F.p.clone(),W=new Vn(2,2),S=new Cn(1,1,.1,.2),w=0;function G(P){if(w-=P,!(w>0||Math.hypot(F.p.x-et.x,F.p.z-et.z)<me(11,15))){w=me(.6,1.5),et.copy(F.p),et.x+=ye(F.v.x*1.5,-7,7),et.z+=ye(F.v.z*1.5,-7,7),et.y=Xe(et.x,et.z),E(y,et),_.around(et,me(64,54));for(let tt of R)tt.castShadow=!0;for(let tt of K)tt.castShadow=!1;v.shadow.autoUpdate=!1,y.shadow.needsUpdate=!0,S.position.set(F.p.x,400,F.p.z),S.lookAt(F.p.x,900,F.p.z+1),e.setRenderTarget(W),e.render(a,S),e.setRenderTarget(null);for(let tt of R)tt.castShadow=!1;for(let tt of K)tt.castShadow=!0;for(let tt of Pt)tt.cs=null;v.shadow.autoUpdate=!0}}let j=(P,tt,ft)=>({n:P,x:tt[0],z:tt[1],r:ft,ok:!1}),Y=[j("Main Gate",Rs(643,1735),13),j("Globe Garden",Rs(646,1600),12),j("Main Auditorium  A1",Rs(632,1350),13),j("Amphitheatre  A3",nt,12),j("Student Center  B1",Bs(24,-139),6),j("Pond Steps",Bs(16.5,214),4),j("Library  B2",Bs(25,-48),7),j("Administration  B3",Bs(24,76),7),j("Faculty of Science  C1",Bs(72,-8),9),j("Faculty of Computing  C2",Bs(76,-59),9),j("Engineering & Science  C3",[49,-50],10),j("Student Hostels  D1",Rs(1e3,322),16),j("The NSBM Shop",Rs(440,1652),8),j("Recreation Center  E2",[61,65],9),j("Canteen",[68,-37],8),j("University Grounds",[(er[0][0]+er[2][0])/2,(er[0][1]+er[2][1])/2],20)];try{let P=JSON.parse(localStorage.nsbmTour2||"[]");Y.forEach((tt,ft)=>tt.ok=!!P[ft])}catch{}let ut=()=>{let P=Y.filter(tt=>tt.ok).length;en("#count").textContent=P+" / "+Y.length,en("#bar i").style.width=P/Y.length*100+"%"};ut();let Et=0,pt=(P,tt)=>{en("#toast b").textContent=P,en("#toast span").textContent=tt,en("#toast").classList.add("on"),Et=4.5},At=2.2,yt=document.createElement("canvas");yt.width=He.w*At,yt.height=He.d*At;{let P=yt.getContext("2d");P.scale(At,At),P.translate(-He.x0,-He.z0),P.lineJoin="round",P.fillStyle="#6f9150",P.fillRect(-300,-300,900,900);let tt=(ht,wt)=>{P.fillStyle=wt,P.beginPath(),ht.forEach((zt,ie)=>ie?P.lineTo(...zt):P.moveTo(...zt)),P.closePath(),P.fill()},ft=(ht,wt,zt)=>{P.strokeStyle=zt,P.lineWidth=wt,P.beginPath(),ht.forEach((ie,jt)=>jt?P.lineTo(...ie):P.moveTo(...ie)),P.stroke()};tt(so,"#a98d62");for(let ht of gn)ht.walk&&ft(ht.p,ht.w+ht.walk*2,"#ddd0ba");for(let ht of[...Tl,...Sl])ht.poly?tt(ht.poly,"#cbbfab"):ft(ht.p,ht.w,"#cbbfab");for(let ht of gn)ft(ht.p,ht.w,"#5a5a5e");for(let ht of _i)tt(ht,"#5a5a5e");for(let ht of bl)tt(ht,"#6f9150");tt(xe(0,0,18,0,360,40),"#ddd0ba"),tt(xe(0,0,12.7,0,360,40),"#3c8f86");for(let ht in ce)tt(ce[ht].p.map(wt=>[wt[0]+1.2,wt[1]+1.6]),"rgba(0,0,0,.28)"),tt(ce[ht].p,"#f5f3ee")}let Ht=en("#mini"),ct=Ht.getContext("2d"),Kt=en("#map canvas"),Ft=Kt.getContext("2d"),Vt=!1,Nt=(P,tt,ft,ht,wt)=>{P.save(),P.translate(tt,ft),P.rotate(ht),P.fillStyle="#fff",P.strokeStyle="#17324a",P.lineWidth=wt*.22,P.beginPath(),P.moveTo(0,-wt),P.lineTo(wt*.72,wt*.8),P.lineTo(0,wt*.38),P.lineTo(-wt*.72,wt*.8),P.closePath(),P.stroke(),P.fill(),P.restore()},Bt=(P,tt,ft,ht,wt,zt)=>{P.beginPath(),P.arc(tt,ft,wt,0,7),P.fillStyle=ht?"#2f9a57":zt?"#ffb300":"#ffffff",P.fill(),P.lineWidth=wt*.35,P.strokeStyle="#17324a",P.stroke()},$t=null;function Se(){let P=Ht.width,tt=1.35,ft=F.p.x,ht=F.p.z;ct.save(),ct.clearRect(0,0,P,P),ct.beginPath(),ct.arc(P/2,P/2,P/2,0,7),ct.clip(),ct.translate(P/2,P/2),ct.scale(tt,tt),ct.rotate(xt-Yi),ct.drawImage(yt,-(ft-He.x0)*At,-(ht-He.z0)*At),ct.restore();let wt=(zt,ie)=>{let jt=xt-Yi,Ge=Math.cos(jt),Sn=Math.sin(jt);return[zt*Ge-ie*Sn,zt*Sn+ie*Ge]};for(let zt of Y){let[ie,jt]=wt((zt.x-ft)*At*tt,(zt.z-ht)*At*tt),Ge=Math.hypot(ie,jt),Sn=P/2-13;if(Ge>Sn){if(zt!==$t)continue;ie*=Sn/Ge,jt*=Sn/Ge}Bt(ct,P/2+ie,P/2+jt,zt.ok,zt===$t?8:6,zt===$t)}Nt(ct,P/2,P/2,-F.ry+xt,12)}function ke(){let P=Math.min(innerWidth*.9/yt.width,innerHeight*.84/yt.height);Kt.width=yt.width*P*2,Kt.height=yt.height*P*2,Kt.style.width=Kt.width/2+"px",Kt.style.height=Kt.height/2+"px";let tt=P*2;Ft.drawImage(yt,0,0,Kt.width,Kt.height),Ft.font="600 "+26*Math.max(.75,P)+'px "Segoe UI",Arial',Ft.textAlign="center";for(let ft of Y){let ht=(ft.x-He.x0)*At*tt,wt=(ft.z-He.z0)*At*tt;Bt(Ft,ht,wt,ft.ok,9,ft===$t),Ft.lineWidth=6,Ft.strokeStyle="rgba(20,36,48,.85)",Ft.strokeText(ft.n,ht,wt-18),Ft.fillStyle="#fff",Ft.fillText(ft.n,ht,wt-18)}Nt(Ft,(F.p.x-He.x0)*At*tt,(F.p.z-He.z0)*At*tt,Yi-F.ry,20)}let Xt={},_t=!1,k=!1,xt=Yi,bt=.16,Ot=3.6,kt=3.6,de=!1,we=!1,Fe=null,dn=(P,tt,ft=.0023)=>{xt-=P*ft,bt=ye(bt+tt*ft,we?-1.3:-.35,1.25)},_e=P=>{P==="KeyV"&&(we=!we),P==="KeyM"&&(Vt=!Vt,en("#map").classList.toggle("on",Vt),Vt&&ke()),P==="KeyH"&&document.body.classList.toggle("clean"),P==="Space"&&!F.air&&(F.vy=3.7,F.air=!0),P==="KeyG"&&(_t=!0,c.level=c.level?0:c.ok?me(2,1):0,o=Math.min(s,c.level?me(1,1.25,1):me(.85,1,.8)),f(),_.setNear(c.level?me(1,.6):me(.65,.4)),pt(c.level?"Best graphics":"Fast graphics",Vl?"Tap HD to change":"Press G to change"))};addEventListener("keydown",P=>{(P.code==="Space"||P.code.startsWith("Arrow"))&&P.preventDefault(),!P.repeat&&de&&_e(P.code),Xt[P.code]=!0}),addEventListener("keyup",P=>Xt[P.code]=!1),addEventListener("blur",()=>{for(let P in Xt)Xt[P]=!1});let nn=!1;t.addEventListener("mousedown",()=>{if(de&&(nn=!0,document.pointerLockElement!==t))try{let P=t.requestPointerLock();P&&P.catch&&P.catch(()=>{})}catch{}}),addEventListener("mouseup",()=>nn=!1),addEventListener("mousemove",P=>{de&&(nn||document.pointerLockElement===t)&&dn(P.movementX,P.movementY)}),addEventListener("wheel",P=>{de&&(Ot=ye(Ot*(1+Math.sign(P.deltaY)*.12),1.7,11))},{passive:!0});let yn={},qi=en("#stick"),oa=en("#stick i"),Is=()=>Object.values(yn).filter(P=>!P.move),gs=0,Hs=(P,tt,ft=0,ht=0)=>{qi.style.left=P+"px",qi.style.top=tt+"px",qi.style.bottom="auto";let wt=Math.max(1,Math.hypot(ft,ht)/46);oa.style.transform=`translate(${ft/wt}px,${ht/wt}px)`},aa=()=>{qi.style.left=qi.style.top=qi.style.bottom=oa.style.transform=""};t.addEventListener("touchstart",P=>{P.preventDefault();for(let tt of P.changedTouches){let ft=tt.clientX<innerWidth*.45&&!Object.values(yn).some(ht=>ht.move);yn[tt.identifier]={x:tt.clientX,y:tt.clientY,x0:tt.clientX,y0:tt.clientY,move:ft},ft&&Hs(tt.clientX,tt.clientY)}gs=0},{passive:!1}),t.addEventListener("touchmove",P=>{if(P.preventDefault(),!de)return;for(let ft of P.changedTouches){let ht=yn[ft.identifier];if(!ht)continue;let wt=ft.clientX-ht.x0,zt=ft.clientY-ht.y0,ie=Math.hypot(wt,zt);if(ht.move){let jt=ie>55?1/ie:.01818181818181818;Fe=[wt*jt,zt*jt,ie>95],Hs(ht.x0,ht.y0,wt,zt)}else Is().length<2&&dn(ft.clientX-ht.x,ft.clientY-ht.y,.005);ht.x=ft.clientX,ht.y=ft.clientY}let tt=Is();if(tt.length>1){let ft=Math.hypot(tt[0].x-tt[1].x,tt[0].y-tt[1].y);gs&&(Ot=ye(Ot*gs/Math.max(ft,1),1.7,11)),gs=ft}},{passive:!1});for(let P of["touchend","touchcancel"])t.addEventListener(P,tt=>{for(let ft of tt.changedTouches)yn[ft.identifier]?.move&&(Fe=null,aa()),delete yn[ft.identifier];gs=0});if(Vl){document.body.classList.add("touch");let P=(tt,ft)=>en(tt).addEventListener("pointerdown",ht=>{ht.preventDefault(),de&&ft()});P("#bRun",()=>{k=!k,en("#bRun").classList.toggle("on",k)}),P("#bJump",()=>_e("Space")),P("#bView",()=>_e("KeyV")),P("#bMap",()=>_e("KeyM")),P("#bHD",()=>_e("KeyG")),P("#map",()=>Vt&&_e("KeyM"))}let Ce=null,dr=null;function Xl(){try{Ce=new(window.AudioContext||window.webkitAudioContext),dr=Ce.createBuffer(1,Ce.sampleRate*2,Ce.sampleRate);let P=dr.getChannelData(0);for(let wt=0;wt<P.length;wt++)P[wt]=Math.random()*2-1;let tt=Ce.createBufferSource(),ft=Ce.createBiquadFilter(),ht=Ce.createGain();tt.buffer=dr,tt.loop=!0,ft.type="lowpass",ft.frequency.value=420,ht.gain.value=.012,tt.connect(ft).connect(ht).connect(Ce.destination),tt.start()}catch{Ce=null}}function Wl(P,tt){if(!Ce)return;let ft=Ce.createBufferSource(),ht=Ce.createBiquadFilter(),wt=Ce.createGain(),zt=Ce.currentTime;ft.buffer=dr,ht.type="bandpass",ht.frequency.value=tt?520+Math.random()*200:1050+Math.random()*500,ht.Q.value=.8,wt.gain.setValueAtTime(0,zt),wt.gain.linearRampToValueAtTime((P?.11:.055)*(tt?.8:1),zt+.006),wt.gain.exponentialRampToValueAtTime(4e-4,zt+(tt?.13:.085)),ft.connect(ht).connect(wt).connect(Ce.destination),ft.start(zt,Math.random()*1.5,.2)}function D(){if(!Ce)return;let P=Ce.currentTime,tt=2300+Math.random()*1900,ft=2+Math.floor(Math.random()*4),ht=Ce.createStereoPanner?Ce.createStereoPanner():null;ht&&(ht.pan.value=Math.random()*1.6-.8,ht.connect(Ce.destination));for(let wt=0;wt<ft;wt++){let zt=Ce.createOscillator(),ie=Ce.createGain(),jt=P+wt*.16;zt.frequency.setValueAtTime(tt,jt),zt.frequency.exponentialRampToValueAtTime(tt*(1.15+Math.random()*.3),jt+.06),zt.frequency.exponentialRampToValueAtTime(tt*.9,jt+.12),ie.gain.setValueAtTime(0,jt),ie.gain.linearRampToValueAtTime(.013,jt+.02),ie.gain.exponentialRampToValueAtTime(2e-4,jt+.13),zt.connect(ie).connect(ht||Ce.destination),zt.start(jt),zt.stop(jt+.15)}}en("#go").onclick=()=>{if(de=!0,en("#title").classList.add("off"),document.body.classList.add("play"),Xl(),setTimeout(()=>{try{sessionStorage.nsbmBoot=0}catch{}},2e4),Vl){try{let tt=document.documentElement.requestFullscreen?.({navigationUI:"hide"});tt&&tt.catch(()=>{})}catch{}let P=()=>navigator.wakeLock?.request("screen").catch(()=>{});P(),addEventListener("visibilitychange",()=>document.hidden||P())}if(!Vl)try{let P=t.requestPointerLock();P&&P.catch&&P.catch(()=>{})}catch{}pt("Welcome to campus","Find all "+Y.length+" places. The yellow dot shows the next one.")},en("#load").style.display="none",en("#go").style.display="";let J=new Dn(new Ds,1.3),it=new qs,st=new le,$=new Ds,Tt=new Ds,Ct=new Ds,Wt=performance.now(),Zt=0,oe=0,se=0,ae=3,Re=0,sn=Q(F.p.x,F.p.z);F.y=sn;let Je=3;function fi(P){Re+=P,us.uTime.value=Re,b.fountain.value=Re;let tt=l.aspect<1?58+(1-l.aspect)*26:58,ft=0,ht=0;de&&(ft=(Xt.KeyD||Xt.ArrowRight?1:0)-(Xt.KeyA||Xt.ArrowLeft?1:0),ht=(Xt.KeyW||Xt.ArrowUp?1:0)-(Xt.KeyS||Xt.ArrowDown?1:0),Fe&&(ft=Fe[0],ht=-Fe[1]));let wt=Math.min(1,Math.hypot(ft,ht)),zt=Xt.ShiftLeft||Xt.ShiftRight||Fe&&(Fe[2]||k),ie=wt*(zt?4:1.42),jt=Math.sin(xt),Ge=Math.cos(xt);Ct.set(0,0,0),wt>.05&&Ct.set(jt*ht-Ge*ft,0,Ge*ht+jt*ft).normalize().multiplyScalar(ie);let Sn=Math.min(1,P*(wt>.05?4.5:6.5));F.v.x+=(Ct.x-F.v.x)*Sn,F.v.z+=(Ct.z-F.v.z)*Sn,wt<=.05&&Math.hypot(F.v.x,F.v.z)<.04&&F.v.set(0,0,0);let rn=F.p.x,hi=F.p.z;F.p.x+=F.v.x*P,F.p.z+=F.v.z*P,ot(F.p);let Bi=Q(F.p.x,F.p.z);Bi>F.y+.62&&(F.p.x=rn,F.p.z=hi,Bi=Q(rn,hi));let pr=Math.hypot(F.p.x-rn,F.p.z-hi)/Math.max(P,.001);F.air?(F.vy-=10.5*P,F.y+=F.vy*P,F.y<=Bi&&F.vy<0&&(F.y=Bi,F.air=!1)):F.y+=(Bi-F.y)*Math.min(1,P*14);let qf=0;if(we)F.ry=xt;else if(wt>.05){let Dt=Math.atan2(Ct.x,Ct.z)-F.ry;Dt=Math.atan2(Math.sin(Dt),Math.cos(Dt)),qf=ye(Dt,-1,1),F.ry+=Dt*Math.min(1,P*6.5)}dt.g.position.set(F.p.x,F.y,F.p.z),dt.g.rotation.y=F.ry;let Kf=Math.atan2(Math.sin(xt-F.ry),Math.cos(xt-F.ry));dt.look+=((Math.abs(Kf)<1.7&&wt<.05?ye(Kf,-.75,.75):0)-dt.look)*Math.min(1,P*4),Yf(dt,Math.min(pr,5.4),P,qf)&&pr>.4&&!F.air&&Wl(zt,b.road(F.p.x,F.p.z)>0&&b.cream(F.p.x,F.p.z)>0&&b.cob(F.p.x,F.p.z)>0),dt.body.visible=!we;for(let Dt of Pt){let zn=0;if(Dt.path){zn=Math.hypot(Dt.h.g.position.x-F.p.x,Dt.h.g.position.z-F.p.z)<1.1?0:Dt.v,Dt.s+=Dt.dir*zn*P,Dt.s>Dt.T-.5&&(Dt.s=Dt.T-.5,Dt.dir=-1),Dt.s<.5&&(Dt.s=.5,Dt.dir=1);let Hi=1;for(;Hi<Dt.len.length-1&&Dt.len[Hi]<Dt.s;)Hi++;let mr=Dt.path[Hi-1],fa=Dt.path[Hi],Zf=(Dt.s-Dt.len[Hi-1])/(Dt.len[Hi]-Dt.len[Hi-1]||1);Dt.x=oi(mr[0],fa[0],Zf),Dt.z=oi(mr[1],fa[1],Zf);let Ql=Math.atan2((fa[0]-mr[0])*Dt.dir,(fa[1]-mr[1])*Dt.dir),ha=Ql-(Dt.a??Ql);ha=Math.atan2(Math.sin(ha),Math.cos(ha)),Dt.a=(Dt.a??Ql)+ha*Math.min(1,P*5)}let Li=Math.hypot(Dt.x-l.position.x,Dt.z-l.position.z);if(J.center.set(Dt.x,Q(Dt.x,Dt.z)+Xe(Dt.x,Dt.z)+.9,Dt.z),Dt.h.g.visible=Li<me(95,60)&&(Li<12||it.intersectsSphere(J)),!Dt.h.g.visible)continue;let Ii=Math.hypot(Dt.x-F.p.x,Dt.z-F.p.z)<16;if(Dt.cs!==Ii){Dt.cs=Ii;for(let Nn of Dt.h.sh)Nn.castShadow=Ii}for(let Nn of Dt.h.fine)Nn.visible=Li<me(8,4.5);Dt.h.g.position.set(Dt.x,Q(Dt.x,Dt.z),Dt.z),Dt.h.g.rotation.y=Dt.a,Yf(Dt.h,zn,P)}let la=Xe(F.p.x,F.p.z);if(!de)l.position.set(6+13*Math.sin(Re*.07),10.5+1.5*Math.sin(Re*.11),47),l.lookAt(0,4.5,-10);else{sn+=(F.y-sn)*Math.min(1,P*9),Tt.set(Math.sin(xt)*Math.cos(bt),-Math.sin(bt),Math.cos(xt)*Math.cos(bt));let Dt=1.5;if(we)l.position.set(F.p.x+jt*.12,F.y+la+1.64+Math.sin(dt.ph*4*Yi)*.018*dt.w,F.p.z+Ge*.12),l.lookAt(Ct.copy(l.position).add(Tt));else{let Li=.38*ye(Ot/3.6,.6,1.3);$.set(F.p.x-Ge*Li,sn+la+Dt,F.p.z+jt*Li),b.bld($.x,$.z)<.3&&$.set(F.p.x,sn+la+Dt,F.p.z);let Ii=Ot;for(let Nn=.3;Nn<=Ot;Nn+=.2){let Hi=$.x-Tt.x*Nn,mr=$.z-Tt.z*Nn;if(b.bld(Hi,mr)<.3){Ii=Math.max(.6,Nn-.3);break}}kt+=(Ii-kt)*Math.min(1,P*(Ii<kt?22:4)),l.position.copy($).addScaledVector(Tt,-kt),l.position.y=Math.max(l.position.y,Q(l.position.x,l.position.z)+Xe(l.position.x,l.position.z)+.22),l.lookAt(Ct.copy($).addScaledVector(Tt,6))}let zn=tt+7*Vi(2.4,4,pr);Math.abs(l.fov-zn)>.05&&(l.fov+=(zn-l.fov)*Math.min(1,P*4),l.updateProjectionMatrix())}u.position.copy(l.position);let _x=v.shadow.camera,ca=26/1024;if(Ct.copy(F.p),Ct.y=F.y+la,Ct.x=Math.round(Ct.x/ca/8)*ca*8,Ct.z=Math.round(Ct.z/ca/8)*ca*8,E(v,Ct),l.updateMatrixWorld(),it.setFromProjectionMatrix(st.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse)),rt.update(P),_.update(l.position,de?F.p:l.position,it,l),se-=P,Et>0&&(Et-=P)<=0&&en("#toast").classList.remove("on"),de&&se<0){se=.1,$t=null;let Dt=1e9;for(let zn of Y){let Li=Math.hypot(zn.x-F.p.x,zn.z-F.p.z);if(!zn.ok&&Li<zn.r){zn.ok=!0;try{localStorage.nsbmTour2=JSON.stringify(Y.map(Nn=>+Nn.ok))}catch{}ut();let Ii=Y.filter(Nn=>Nn.ok).length;pt(zn.n,Ii===Y.length?"That was the last one. You know the whole campus now!":"Found "+Ii+" of "+Y.length)}!zn.ok&&Li<Dt&&(Dt=Li,$t=zn)}en("#next").textContent=$t?$t.n+" \xB7 "+Math.round(Dt)+" m":"All places found",Se(),Vt&&ke()}ae-=P,ae<0&&(ae=at(2.5,8),D())}function Oe(P){if(requestAnimationFrame(Oe),_n&&P-Wt<14.5)return;let tt=(P-Wt)/1e3;Wt=P;let ft=Math.min(tt,.05);if(G(ft),fi(ft),c.render(),tt<.25&&(Zt+=tt,oe++),oe>=50){let ht=Zt/oe;if(Zt=oe=0,_n){if(_t)return;ht>1/27&&o>r?(o=Math.max(r,o-.15),f(),o<1.05&&_.setNear(.35)):ht<1/52&&o<s&&Je>0&&Re>12&&(Je--,o=Math.min(s,o+.15),f())}else ht>1/34&&!_t?(o<=.86&&c.level>1?c.level=1:o>.62?(o=Math.max(.6,o-.13),f()):c.level&&(c.level=0,f()),o<.9&&_.setNear(.65)):ht<1/56&&o<s&&Je>0&&Re>12&&(Je--,o=Math.min(s,o+.1),f())}}_n&&_.setNear(me(1,.5,.3)),addEventListener("visibilitychange",()=>{Wt=performance.now(),Zt=oe=0,Ce&&(document.hidden?Ce.suspend():Ce.resume())}),requestAnimationFrame(Oe)}function wx(){let{x0:i,z0:t,w:e,d:n}=He,s=2.5,r=Math.round(e/s),o=Math.round(n/s),a=12,l=new Float32Array(r*o),c=new Set(["PORCH","SAIL","SH1","SH2","SH3","CAN2"]);for(let g in ce){if(c.has(g))continue;let h=ce[g].p,u=h.map(b=>b[0]),d=h.map(b=>b[1]),x=Math.max(0,Math.floor((Math.min(...u)-i)/s)),v=Math.min(r-1,Math.ceil((Math.max(...u)-i)/s)),y=Math.max(0,Math.floor((Math.min(...d)-t)/s)),E=Math.min(o-1,Math.ceil((Math.max(...d)-t)/s));for(let b=y;b<=E;b++)for(let T=x;T<=v;T++){let C=i+(T+.5)*s,_=t+(b+.5)*s,M=!1;for(let H=0,N=h.length-1;H<h.length;N=H++)h[H][1]>_!=h[N][1]>_&&C<(h[N][0]-h[H][0])*(_-h[H][1])/(h[N][1]-h[H][1])+h[H][0]&&(M=!M);M&&(l[b*r+T]=Math.max(l[b*r+T],ce[g].h))}}let f=[],m=[1.2,2.2,3.6,5.2,7.5,10.5,14.5];for(let g=0;g<12;g++)f.push([Math.cos(g/12*2*Yi),Math.sin(g/12*2*Yi)]);let p=new Float32Array(r*o*a);for(let g=0;g<a;g++){let h=(g+.5)*3,u=g*r*o;for(let d=0;d<o;d++)for(let x=0;x<r;x++){if(l[d*r+x]>h){p[u+d*r+x]=-1;continue}let v=0;for(let[y,E]of f){let b=0;for(let T of m){let C=Math.round(x+y*T),_=Math.round(d+E*T);if(C<0||_<0||C>=r||_>=o)break;let M=l[_*r+C]-h;if(M>0){let H=M/(T*s);H>b&&(b=H)}}v+=1-b*b/(1+b*b)}p[u+d*r+x]=v/12}for(let d=0;d<3;d++){let x=p.slice(u,u+r*o);for(let v=1;v<o-1;v++)for(let y=1;y<r-1;y++){let E=v*r+y;if(x[E]>=0)continue;let b=0,T=0;for(let C of[-1,1,-r,r])x[E+C]>=0&&(b+=x[E+C],T++);T&&(p[u+E]=b/T)}}}let A=new Ys(Uint8Array.from(p,g=>g<0?90:g*255),r,o,a);return A.format=to,A.type=ni,A.minFilter=A.magFilter=De,A.unpackAlignment=1,A.needsUpdate=!0,A.onUpdate=()=>A.image=null,A}yx().catch(i=>window.fail(i));})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
