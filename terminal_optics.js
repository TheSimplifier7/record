/* terminal_optics.js · 20 Dec 2026 · Retina HTML5 Canvas Pure-Light Glass Engine (<20KB, zero deps) */
(function(){
"use strict";
function buildTape(){
var A=[[0,3746.4],[4,3738.8],[8,3741.2],[12,3726.5],[16,3711.8],[20,3702.4],[24,3705.6],[28,3697.8],[32,3704.2],[36,3699.4],[40,3706.8],[44,3711.2],[47,3714.9],[50,3709.6],[53,3715.1],[56,3713.4],[58,3712.4],[60,3707.2],[62,3701.4],[65,3705.8],[68,3696.2],[71,3687.4],[74,3692.1],[77,3681.6],[80,3672.4],[83,3676.8],[86,3665.2],[89,3659.4],[91,3655.8],[95,3658.6]];
var cl=new Array(96),ai=0,i,k;
for(i=0;i<96;i++){
while(ai<A.length-2&&i>=A[ai+1][0])ai++;
var x0=A[ai][0],y0=A[ai][1],x1=A[ai+1][0],y1=A[ai+1][1],t=x1===x0?0:(i-x0)/(x1-x0);
cl[i]=+(y0+(y1-y0)*t+Math.sin(i*1.93+0.4)*1.35+Math.cos(i*3.17)*0.85).toFixed(1);
}
cl[47]=3714.6;cl[53]=3714.9;cl[57]=3714.8;cl[58]=3711.8;cl[59]=3708.2;cl[61]=3703.4;cl[91]=3655.6;cl[95]=3658.4;
var bars=[];
for(k=0;k<96;k++){
var o=k===0?3748.2:cl[k-1],c=cl[k],rng=Math.abs(c-o);
var h=+(Math.max(o,c)+0.8+((k*37)%19)*0.14).toFixed(1);
var l=+(Math.min(o,c)-0.7-((k*29)%17)*0.13).toFixed(1);
var v=22+((k*41)%34)+rng*6.5;
if(k>=16&&k<=37)v*=0.58;
if(k===47){h=3715.8;v=76;}
if(k===53){h=3716.1;v=82;}
if(k===57){h=3715.9;v=74;}
if(k===58){o=3714.8;h=3722.8;l=3710.4;c=3711.8;v=138;}
if(k===61){o=3707.4;h=3708.6;l=3701.8;c=3703.4;v=114;}
if(k===65){h=3708.9;v=64;}
if(k===74){h=3693.8;v=68;}
if(k===83){h=3678.9;v=72;}
if(k===91){l=3655.2;c=3656.4;v=96;}
bars.push({i:k,o:o,h:h,l:l,c:c,v:Math.round(v)});
}
return bars;
}
function ema(a,n){var o=new Array(a.length),k=2/(n+1),p=a[0],i;for(i=0;i<a.length;i++){p=i?a[i]*k+p*(1-k):a[0];o[i]=p;}return o;}
function rsi(a,n){
var o=new Array(a.length),ag=0,al=0,i;
for(i=0;i<a.length;i++){
if(!i){o[0]=50;continue;}
var d=a[i]-a[i-1],g=d>0?d:0,l=d<0?-d:0;
if(i<=n){ag+=g/n;al+=l/n;}else{ag=(ag*(n-1)+g)/n;al=(al*(n-1)+l)/n;}
o[i]=al===0?100:100-100/(1+ag/al);
}
return o;
}
function buildGeom(bars){
var n=bars.length,cl=bars.map(function(b){return b.c;}),e9=ema(cl,9),e21=ema(cl,21);
var fan=new Array(n),gate=new Array(n),gs=new Array(n),rat=new Array(n),rv=3748,i;
for(i=0;i<n;i++){
fan[i]=i<14?3732:i<58?3716:i<71?3704:i<82?3688:3674;
gate[i]=0.55*e9[i]+0.45*e21[i];
gs[i]=i<15?-1:i<58?0:-1;
if(i<16)rv=Math.min(rv,bars[i].h+5.5);
else rv=i<58?3721.5:i===58?3723.5:i<63?3718.5:i<70?3710.2:i<79?3695.5:i<88?3680.8:3668.5;
rat[i]=rv;
}
return {fan:fan,gate:gate,gs:gs,rat:rat,hc:{s:51,e:58,hi:3722.8,lo:3706.5},mss:{s:58,p:3706.5,b:61},fn:{s:42,p:3716,top:3723.6,r:58},def:[65,74,83],e5:ema(cl,5),e13:ema(cl,13),e26:ema(cl,26),e50:ema(cl,44),rsi:rsi(cl,10),st:rsi(cl,6)};
}
var TAPE=buildTape(),GEOM=buildGeom(TAPE);
function fmt(v){return v.toLocaleString("en-US",{minimumFractionDigits:1,maximumFractionDigits:1});}
function sn(v){return Math.round(v)+0.5;}
var PAL={
navy:{bg:"#07111F",gr:"rgba(148,163,184,0.09)",sl:"rgba(148,163,184,0.16)",st:"#8294AC",al:"rgba(148,163,184,0.2)",at:"#94A3B8",bf:"#3B82F6",bs:"#7FB3FF",rf:"#C94A42",rs:"#E06C65",vb:"rgba(96,165,250,0.22)",vr:"rgba(201,74,66,0.24)",gd:"#E8B84F",gg:"rgba(232,184,79,0.28)",sp:"#8DB0F5",sps:"rgba(141,176,245,0.13)",co:"#E06C65",cos:"rgba(224,108,101,0.16)",slc:"#64748B",cu:"#D97724",cr:"rgba(243,237,226,0.34)"},
tv:{bg:"#131722",gr:"rgba(209,212,220,0.07)",sl:"rgba(209,212,220,0.14)",st:"#868993",al:"rgba(209,212,220,0.18)",at:"#9598A1",bf:"#26A69A",bs:"#26A69A",rf:"#EF5350",rs:"#EF5350",vb:"rgba(38,166,154,0.22)",vr:"rgba(239,83,80,0.22)",gd:"#E8B84F",gg:"rgba(232,184,79,0.26)",sp:"#8DB0F5",sps:"rgba(141,176,245,0.12)",co:"#F06A6A",cos:"rgba(240,106,106,0.15)",slc:"#787B86",cu:"#D97724",cr:"rgba(209,212,220,0.35)"}
};
function prep(cv){
var r=cv.getBoundingClientRect(),w=Math.max(260,Math.round(r.width||cv.clientWidth||640)),h=Math.max(180,Math.round(r.height||cv.clientHeight||320)),dpr=Math.max(2,Math.min(3,window.devicePixelRatio||2));
if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(h*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);}
var ctx=cv.getContext("2d");ctx.setTransform(dpr,0,0,dpr,0,0);return {ctx:ctx,w:w,h:h};
}
function stepPath(ctx,arr,s0,s1,xOf,yOf,dy,endX){
ctx.beginPath();
for(var i=s0;i<arr.length;i++){
var x=xOf(i-s1),y=yOf(arr[i])+(dy||0);
if(i===s0)ctx.moveTo(x,y);
else{var py=yOf(arr[i-1])+(dy||0);if(py!==y)ctx.lineTo(x,py);ctx.lineTo(x,y);}
}
if(endX!=null)ctx.lineTo(endX,yOf(arr[arr.length-1])+(dy||0));
}
function layoutPills(pills,pTop,pBot){
pills.sort(function(a,b){return a.y-b.y;});
var i;
for(i=1;i<pills.length;i++)if(pills[i].y-pills[i-1].y<18)pills[i].y=pills[i-1].y+18;
for(i=pills.length-1;i>=0;i--){
if(pills[i].y>pBot-9)pills[i].y=pBot-9;
if(i>0&&pills[i].y-pills[i-1].y<18)pills[i-1].y=pills[i].y-18;
}
return pills;
}
function drawPure(cv,opts){
var st=prep(cv),ctx=st.ctx,w=st.w,h=st.h,p=PAL[opts.theme==="tv"?"tv":"navy"];
var s0=opts.startIdx||0,bars=TAPE.slice(s0),n=bars.length;
var aw=66,pt=22,pl=10,pb=20,pw=w-pl-aw,ph=h-pt-pb,pr=pl+pw,pBot=pt+ph;
var minP=3648,maxP=s0===0?3754:3732,yOf=function(v){return pt+((maxP-v)/(maxP-minP))*ph;},step=pw/n,xOf=function(i){return pl+(i+0.5)*step;};
var ly=opts.layers||{},last=bars[n-1];
var pills=[{y:yOf(last.c),l:fmt(last.c),bg:p.rf,fg:"#FFFFFF"}];
if(ly.fan)pills.push({y:yOf(GEOM.fan[95]),l:fmt(GEOM.fan[95]),bg:p.gd,fg:"#07111F"});
else if(ly.hinge)pills.push({y:yOf(GEOM.mss.p),l:fmt(GEOM.mss.p),bg:p.sp,fg:"#07111F"});
else if(ly.ratchet)pills.push({y:yOf(GEOM.rat[95]),l:fmt(GEOM.rat[95]),bg:p.co,fg:"#07111F"});
if(ly.furnace)pills.push({y:yOf(3716),l:"3,716.0",bg:p.cu,fg:"#FFFFFF"});
if(typeof opts.hoverIdx==="number"&&opts.hoverIdx>=0&&opts.hoverIdx<n)pills.push({y:yOf(bars[opts.hoverIdx].c),l:fmt(bars[opts.hoverIdx].c),bg:"#F3EDE2",fg:"#07111F"});
layoutPills(pills,pt,pBot);

ctx.fillStyle=p.bg;ctx.fillRect(0,0,w,h);
var ts=s0===0?20:15,ft=Math.ceil(minP/ts)*ts,tp;
ctx.strokeStyle=p.gr;ctx.lineWidth=1;ctx.font='500 10px "IBM Plex Mono",monospace';ctx.fillStyle=p.at;ctx.textAlign="left";ctx.textBaseline="middle";
for(tp=ft;tp<=maxP-4;tp+=ts){
var ty=sn(yOf(tp)),coll=false;
ctx.beginPath();ctx.moveTo(pl,ty);ctx.lineTo(pr,ty);ctx.stroke();
for(var pi=0;pi<pills.length;pi++)if(Math.abs(pills[pi].y-ty)<13){coll=true;break;}
if(!coll)ctx.fillText(fmt(tp),pr+6,ty);
}
var ss=[[16,"ASIA"],[38,"LDN"],[58,"NY"]],si;
ctx.font='600 9.5px "IBM Plex Mono",monospace';ctx.textBaseline="top";
for(si=0;si<ss.length;si++){
var li=ss[si][0]-s0;if(li<=1||li>=n-2)continue;
var sx=sn(xOf(li));
ctx.save();ctx.setLineDash([2,3]);ctx.strokeStyle=p.sl;ctx.beginPath();ctx.moveTo(sx,pt);ctx.lineTo(sx,pBot);ctx.stroke();ctx.restore();
ctx.fillStyle=p.st;ctx.fillText(ss[si][1],sx+4,6);
}
var bw=Math.max(2,Math.floor(step*0.66)),vh=ph*0.11,vi;
if(bw%2===0&&bw>2)bw--;
for(vi=0;vi<n;vi++){
var vb=bars[vi],bh=Math.max(2,Math.round((vb.v/142)*vh));
ctx.fillStyle=vb.c>=vb.o?p.vb:p.vr;ctx.fillRect(Math.round(xOf(vi)-bw/2),pBot-bh,bw,bh);
}
if(ly.furnace){
var fs=Math.max(0,GEOM.fn.s-s0),fr=GEOM.fn.r-s0,xw=xOf(fs),yt=yOf(GEOM.fn.top),yw=yOf(GEOM.fn.p);
var g=ctx.createLinearGradient(0,yt,0,yw);g.addColorStop(0,"rgba(217,119,36,0.06)");g.addColorStop(0.55,"rgba(217,119,36,0.26)");g.addColorStop(1,"rgba(232,184,79,0.16)");
ctx.fillStyle=g;ctx.fillRect(xw,yt,pr-xw-6,yw-yt);
ctx.strokeStyle=p.cu;ctx.lineWidth=1.25;ctx.beginPath();ctx.moveTo(xw,sn(yw));ctx.lineTo(pr-6,sn(yw));ctx.stroke();
if(fr>=0&&fr<n){
var rx=sn(xOf(fr)),fg=ctx.createLinearGradient(0,yt-6,0,yOf(3706));
fg.addColorStop(0,"rgba(232,184,79,0.65)");fg.addColorStop(0.5,"rgba(217,119,36,0.32)");fg.addColorStop(1,"rgba(217,119,36,0)");
ctx.fillStyle=fg;ctx.fillRect(rx-3,yt-4,6,yOf(3705)-yt);
}
}
if(ly.hinge){
var h0=Math.max(0,GEOM.hc.s-s0),h1=Math.min(n-1,GEOM.hc.e-s0);
if(h1>h0){
var cx0=xOf(h0)-step*0.4,cx1=xOf(h1)+step*0.4,cy0=yOf(GEOM.hc.hi),cy1=yOf(GEOM.hc.lo);
ctx.fillStyle=p.sps;ctx.fillRect(cx0,cy0,cx1-cx0,cy1-cy0);
ctx.save();ctx.setLineDash([3,3]);ctx.strokeStyle="rgba(141,176,245,0.45)";ctx.lineWidth=1;ctx.strokeRect(sn(cx0),sn(cy0),Math.round(cx1-cx0),Math.round(cy1-cy0));ctx.restore();
}
var ms=Math.max(0,GEOM.mss.s-s0),my=sn(yOf(GEOM.mss.p)),bi=GEOM.mss.b-s0;
ctx.fillStyle="rgba(141,176,245,0.1)";ctx.fillRect(xOf(ms),my-5,pr-xOf(ms)-6,10);
ctx.save();ctx.setLineDash([5,4]);ctx.strokeStyle=p.sp;ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(xOf(ms),my);ctx.lineTo(pr-6,my);ctx.stroke();ctx.restore();
if(bi>=0&&bi<n){ctx.fillStyle="rgba(141,176,245,0.32)";ctx.beginPath();ctx.arc(xOf(bi),my,5.5,0,6.283);ctx.fill();ctx.fillStyle="#F3EDE2";ctx.beginPath();ctx.arc(xOf(bi),my,2.2,0,6.283);ctx.fill();}
}
if(ly.fan){
ctx.save();stepPath(ctx,GEOM.fan,s0,s0,xOf,yOf,0,pr-6);ctx.strokeStyle=p.gg;ctx.lineWidth=6;ctx.stroke();ctx.strokeStyle=p.gd;ctx.lineWidth=1.8;ctx.stroke();ctx.restore();
ctx.fillStyle=p.gd;ctx.fillRect(pr-6,Math.round(yOf(GEOM.fan[95])-12),4,24);
}
if(ly.gate){
for(var gi=1;gi<n;gi++){
var gst=GEOM.gs[s0+gi],x0=xOf(gi-1),y0=yOf(GEOM.gate[s0+gi-1]),x1=xOf(gi),y1=yOf(GEOM.gate[s0+gi]);
if(gst){ctx.strokeStyle=p.cos;ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();}
ctx.strokeStyle=gst?p.co:p.slc;ctx.lineWidth=gst?2.1:1.5;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();
}
[0,9,18,31,40].forEach(function(off){ctx.fillStyle=p.co;ctx.fillRect(pr-6,pt+14+off,4,6);});
}
if(ly.ratchet){
var rs=Math.max(s0,56);
ctx.save();
stepPath(ctx,GEOM.rat,rs,s0,xOf,yOf,0,pr-6);
ctx.lineTo(pr-6,pt);ctx.lineTo(xOf(rs-s0),pt);ctx.closePath();ctx.fillStyle="rgba(224,108,101,0.06)";ctx.fill();
stepPath(ctx,GEOM.rat,rs,s0,xOf,yOf,0,pr-6);ctx.strokeStyle=p.co;ctx.lineWidth=1.9;ctx.stroke();
ctx.setLineDash([4,4]);stepPath(ctx,GEOM.rat,rs,s0,xOf,yOf,6,pr-6);ctx.strokeStyle="rgba(243,237,226,0.42)";ctx.lineWidth=1;ctx.stroke();
ctx.restore();
GEOM.def.forEach(function(idx){var dl=idx-s0;if(dl<0||dl>=n)return;var gx=xOf(dl),gy=yOf(GEOM.rat[idx]);ctx.fillStyle="rgba(232,184,79,0.34)";ctx.beginPath();ctx.arc(gx,gy,5,0,6.283);ctx.fill();ctx.fillStyle="#F3EDE2";ctx.beginPath();ctx.arc(gx,gy,2,0,6.283);ctx.fill();});
}
for(var ci=0;ci<n;ci++){
var b=bars[ci],cx=sn(xOf(ci)),bull=b.c>=b.o,bt=Math.round(Math.min(yOf(b.o),yOf(b.c))),bh2=Math.max(1,Math.round(Math.abs(yOf(b.c)-yOf(b.o)))),bx=Math.round(xOf(ci)-bw/2);
ctx.strokeStyle=bull?p.bs:p.rs;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(cx,sn(yOf(b.h)));ctx.lineTo(cx,sn(yOf(b.l)));ctx.stroke();
if(bull){ctx.fillStyle=p.bg;ctx.fillRect(bx,bt,bw,bh2);ctx.strokeStyle=p.bs;ctx.strokeRect(bx+0.5,bt+0.5,Math.max(1,bw-1),Math.max(1,bh2-1));}
else{ctx.fillStyle=p.rf;ctx.fillRect(bx,bt,bw,bh2);}
}
ctx.strokeStyle=p.al;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(sn(pr),0);ctx.lineTo(sn(pr),h);ctx.stroke();
if(typeof opts.hoverIdx==="number"&&opts.hoverIdx>=0&&opts.hoverIdx<n){
var hx=sn(xOf(opts.hoverIdx)),hy=sn(yOf(bars[opts.hoverIdx].c));
ctx.save();ctx.setLineDash([3,3]);ctx.strokeStyle=p.cr;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(hx,pt);ctx.lineTo(hx,pBot);ctx.moveTo(pl,hy);ctx.lineTo(pr,hy);ctx.stroke();ctx.restore();
}
ctx.font='600 10px "IBM Plex Mono",monospace';ctx.textBaseline="middle";ctx.textAlign="left";
pills.forEach(function(q){if(q.y<pt+8||q.y>pBot-6)return;var py=Math.round(q.y-8);ctx.fillStyle=q.bg;ctx.fillRect(pr+1,py,aw-2,16);ctx.fillStyle=q.fg;ctx.fillText(q.l,pr+6,py+8.5);});
return {bars:bars,pl:pl,step:step,pr:pr};
}
function drawRetail(cv){
var st=prep(cv),ctx=st.ctx,w=st.w,h=st.h,s0=16,bars=TAPE.slice(s0),n=bars.length;
var aw=62,pt=18,pl=8,oh=Math.round(h*0.24),pw=w-pl-aw,ph=h-pt-oh-18,pr=pl+pw,pBot=pt+ph;
var yOf=function(v){return pt+((3732-v)/84)*ph;},step=pw/n,xOf=function(i){return pl+(i+0.5)*step;};
ctx.fillStyle="#131722";ctx.fillRect(0,0,w,h);
ctx.strokeStyle="rgba(255,255,255,0.06)";ctx.lineWidth=1;ctx.font='500 9.5px "IBM Plex Mono",monospace';ctx.textBaseline="middle";
for(var tp=3660;tp<=3720;tp+=15){var ty=sn(yOf(tp));ctx.beginPath();ctx.moveTo(pl,ty);ctx.lineTo(pr,ty);ctx.stroke();ctx.fillStyle="#787B86";ctx.fillText(fmt(tp),pr+5,ty);}
[[16,48,3716.5,3705,"rgba(0,230,118,0.17)","rgba(0,230,118,0.55)"],[26,70,3723,3711.5,"rgba(255,64,129,0.2)","rgba(255,64,129,0.6)"],[34,64,3704,3688,"rgba(171,71,188,0.18)","rgba(171,71,188,0.55)"],[48,78,3692,3675,"rgba(41,182,246,0.16)","rgba(41,182,246,0.5)"]].forEach(function(z){
ctx.fillStyle=z[4];ctx.fillRect(xOf(z[0]),yOf(z[2]),xOf(z[1])-xOf(z[0]),yOf(z[3])-yOf(z[2]));
ctx.strokeStyle=z[5];ctx.strokeRect(sn(xOf(z[0])),sn(yOf(z[2])),Math.round(xOf(z[1])-xOf(z[0])),Math.round(yOf(z[3])-yOf(z[2])));
});
[[GEOM.e5,"#00E676"],[GEOM.e13,"#FFEA00"],[GEOM.e26,"#FF4081"],[GEOM.e50,"#00B0FF"]].forEach(function(e){
ctx.strokeStyle=e[1];ctx.lineWidth=1.6;ctx.beginPath();
for(var k=0;k<n;k++){var ex=xOf(k),ey=yOf(e[0][s0+k]);if(!k)ctx.moveTo(ex,ey);else ctx.lineTo(ex,ey);}
ctx.stroke();
});
var bw=Math.max(2,Math.floor(step*0.64)),ci;
for(ci=0;ci<n;ci++){
var b=bars[ci],bull=b.c>=b.o,cx=sn(xOf(ci));
ctx.strokeStyle=bull?"#26A69A":"#EF5350";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(cx,sn(yOf(b.h)));ctx.lineTo(cx,sn(yOf(b.l)));ctx.stroke();
ctx.fillStyle=bull?"#26A69A":"#EF5350";ctx.fillRect(Math.round(xOf(ci)-bw/2),Math.round(Math.min(yOf(b.o),yOf(b.c))),bw,Math.max(1,Math.round(Math.abs(yOf(b.c)-yOf(b.o)))));
}
[[29,1],[37,-1],[41,1],[42,1],[44,-1],[49,1],[58,1]].forEach(function(f){
var fb=bars[f[0]],fx=xOf(f[0]),fy=f[1]>0?yOf(fb.l)+9:yOf(fb.h)-9;
ctx.fillStyle=f[1]>0?"#00E676":"#FF5252";ctx.beginPath();
if(f[1]>0){ctx.moveTo(fx,fy-6);ctx.lineTo(fx-4.5,fy+2);ctx.lineTo(fx+4.5,fy+2);}else{ctx.moveTo(fx,fy+6);ctx.lineTo(fx-4.5,fy-2);ctx.lineTo(fx+4.5,fy-2);}
ctx.closePath();ctx.fill();
});
var bx=pr-116,by=pt+8;ctx.fillStyle="rgba(18,22,33,0.88)";ctx.fillRect(bx,by,108,56);ctx.strokeStyle="rgba(255,255,255,0.22)";ctx.strokeRect(sn(bx),sn(by),108,56);
ctx.font='600 8.5px "IBM Plex Mono",monospace';
[["TREND","MIXED","#FFEA00"],["OSC 1","OB 78","#FF5252"],["OSC 2","BULL","#00E676"],["DASH","6/10","#00B0FF"]].forEach(function(r,idx){
ctx.fillStyle="#9598A1";ctx.fillText(r[0],bx+7,by+11+idx*12);ctx.fillStyle=r[2];ctx.fillText(r[1],bx+56,by+11+idx*12);
});
var ot=pBot+8,yO=function(v){return ot+(1-Math.max(0,Math.min(100,v))/100)*oh;};
ctx.strokeStyle="rgba(255,255,255,0.18)";ctx.beginPath();ctx.moveTo(0,sn(ot));ctx.lineTo(w,sn(ot));ctx.stroke();
ctx.fillStyle="rgba(171,71,188,0.1)";ctx.fillRect(pl,ot+oh*0.2,pw,oh*0.6);
[[GEOM.rsi,"#CE93D8",1.3],[GEOM.st,"#4FC3F7",1.1]].forEach(function(o){
ctx.strokeStyle=o[1];ctx.lineWidth=o[2];ctx.beginPath();
for(var i=0;i<n;i++){var ox=xOf(i),oy=yO(o[0][s0+i]);if(!i)ctx.moveTo(ox,oy);else ctx.lineTo(ox,oy);}
ctx.stroke();
});
ctx.strokeStyle="rgba(255,255,255,0.15)";ctx.beginPath();ctx.moveTo(sn(pr),0);ctx.lineTo(sn(pr),h);ctx.stroke();
}
function bind(cv,getOpts,hud){
var lm=null;
var upd=function(b){if(!hud||!b)return;var narrow=(cv.getBoundingClientRect().width||600)<420;hud.textContent=narrow?("GOLD · TVC · BAR-CLOSE · "+fmt(b.c)):("GOLD · TVC · BAR-CLOSE · O "+fmt(b.o)+" H "+fmt(b.h)+" L "+fmt(b.l)+" C "+fmt(b.c));};
var ren=function(hi){var o=getOpts();o.hoverIdx=hi;lm=drawPure(cv,o);upd(typeof hi==="number"?lm.bars[hi]:lm.bars[lm.bars.length-1]);};
var mv=function(cx){if(!lm)return;var r=cv.getBoundingClientRect(),x=cx-r.left;if(x<lm.pl||x>lm.pr){ren(null);return;}ren(Math.max(0,Math.min(lm.bars.length-1,Math.floor((x-lm.pl)/lm.step))));};
cv.addEventListener("mousemove",function(e){mv(e.clientX);});
cv.addEventListener("mouseleave",function(){ren(null);});
cv.addEventListener("touchmove",function(e){if(e.touches&&e.touches[0])mv(e.touches[0].clientX);},{passive:true});
ren(null);return ren;
}
function init(){
var hcv=document.getElementById("hm-hero-canvas");
if(hcv){
var tool="fan",fnOn=true,rH=bind(hcv,function(){var l={furnace:fnOn};l[tool]=true;return {startIdx:0,theme:"navy",layers:l};},document.getElementById("hm-hero-hud"));
var rt=document.querySelector("[data-hero-tabs]");
if(rt){
var tabs=[].slice.call(rt.querySelectorAll("[role=tab]"));
var go=function(b,f){tool=b.getAttribute("data-tool")||"fan";tabs.forEach(function(t){var on=t===b;t.setAttribute("aria-selected",on?"true":"false");t.tabIndex=on?0:-1;var pn=document.getElementById(t.getAttribute("aria-controls"));if(pn)pn.hidden=!on;});rH(null);if(f)b.focus();};
tabs.forEach(function(b,i){b.addEventListener("click",function(){go(b,false);});b.addEventListener("keydown",function(e){var k=e.key,n=k==="ArrowRight"?i+1:k==="ArrowLeft"?i-1:k==="Home"?0:k==="End"?tabs.length-1:-9;if(n===-9)return;e.preventDefault();go(tabs[(n+tabs.length)%tabs.length],true);});});
}
var fb=document.getElementById("hm-furnace-toggle");
if(fb)fb.addEventListener("click",function(){fnOn=!fnOn;fb.setAttribute("aria-pressed",fnOn?"true":"false");rH(null);});
window.addEventListener("resize",function(){rH(null);});
}
var sr=document.getElementById("hm-split-retail"),sp=document.getElementById("hm-split-pure");
if(sr&&sp){var dS=function(){drawRetail(sr);drawPure(sp,{startIdx:16,theme:"navy",layers:{fan:true,hinge:true,gate:true,ratchet:true,furnace:true}});};dS();window.addEventListener("resize",dS);}
var scv=document.getElementById("st-optics-canvas");
if(scv){
var th="navy",ly={fan:true,hinge:true,gate:true,ratchet:true,furnace:true},rS=bind(scv,function(){return {startIdx:0,theme:th,layers:ly};},document.getElementById("st-optics-hud"));
var tt=[].slice.call(document.querySelectorAll("[data-st-theme]"));
tt.forEach(function(b){b.addEventListener("click",function(){th=b.getAttribute("data-st-theme")||"navy";tt.forEach(function(x){var on=x===b;x.setAttribute("aria-selected",on?"true":"false");x.tabIndex=on?0:-1;});rS(null);});});
[].slice.call(document.querySelectorAll("[data-st-layer]")).forEach(function(b){b.addEventListener("click",function(){var k=b.getAttribute("data-st-layer");ly[k]=!ly[k];b.setAttribute("aria-pressed",ly[k]?"true":"false");rS(null);});});
window.addEventListener("resize",function(){rS(null);});
}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
