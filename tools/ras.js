// tiny software renderer: tris with per-vertex data, z-buffer, shade callback
const fs=require('fs'),cp=require('child_process');
exports.png=(f,w,h,b)=>cp.execFileSync('ffmpeg',['-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',w+'x'+h,'-i','-','-frames:v','1',f],{input:Buffer.from(b)});
exports.load=(f,w,h)=>cp.execFileSync('ffmpeg',['-v','error','-i',f,'-vf','scale='+w+':'+h,'-f','rawvideo','-pix_fmt','rgb24','-frames:v','1','-'],{maxBuffer:1<<28});
exports.draw=(w,h,Z,P,T,cb)=>{for(let k=0;k<T.length;k++){const t=T[k],a=P[t[0]],b=P[t[1]],c=P[t[2]],D=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1]);if(!D)continue;const x0=Math.max(0,Math.ceil(Math.min(a[0],b[0],c[0])-.5)),x1=Math.min(w-1,Math.floor(Math.max(a[0],b[0],c[0])-.5)),y0=Math.max(0,Math.ceil(Math.min(a[1],b[1],c[1])-.5)),y1=Math.min(h-1,Math.floor(Math.max(a[1],b[1],c[1])-.5));
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const px=x+.5,py=y+.5,v=((px-a[0])*(c[1]-a[1])-(c[0]-a[0])*(py-a[1]))/D,u=((b[0]-a[0])*(py-a[1])-(px-a[0])*(b[1]-a[1]))/D;if(u<0||v<0||u+v>1)continue;const q=1-u-v,z=a[2]*q+b[2]*v+c[2]*u,i=y*w+x;if(Z&&z<=Z[i])continue;if(cb(i,t,q,v,u,k)!==false&&Z)Z[i]=z}}};
