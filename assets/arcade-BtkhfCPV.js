import{r as Vs,d as Ka,s as ha,i as Pe,f as Ya,a as Ja,C as ei,b as Sn,c as ti,u as oi}from"./index-CtqkMxlq.js";import{M as ut,O as si,B as Io,F as Ft,S as Oe,U as ws,V as et,W as Bo,H as jo,N as ni,C as ai,a as ke,b as be,A as ln,c as Ht,R as ii,d as ri,e as ci,L as li,f as fi,g as di,h as ui,i as pi,j as ma,k as hi,l as mi,m as ga,n as gi,P as vi,o as bi,D as zn,p as yi,q as xs,r as va,G as wi,s as xi,t as ba,u as dt,v as yo,w as Wt,x as At,y as Mi,T as fn,I as Ot,z as ct,E as Uo,J as He,K as ya,Q as wa,X as xa,Y as dn,Z as Ma,_ as Fe,$ as qt,a0 as ki,a1 as Qs,a2 as ka,a3 as Sa,a4 as Vt,a5 as Si,a6 as za,a7 as Ca,a8 as zi,a9 as Ci,aa as Ti,ab as Ai,ac as Ri,ad as $i,ae as Cn,af as Ta,ag as _i,ah as Li,ai as Pi,aj as Fi,ak as Ei,al as Oi,am as Bi,an as Tn,ao as An,ap as ji}from"./discmodel-pqjouauS.js";const Aa=[0,420,1400,4400,14200,45e3,145e3,465e3,15e5],Ui=e=>Math.min(Aa.length-1,Math.max(0,Math.trunc(e)||0)),Ra=e=>Aa[Ui(e)],un=e=>e>=.32&&e<=.73,Zs=e=>2**e,Di=180,Ii=34,Rn=8,pn=e=>Rn-e%Rn;function Xs(e){return!!e.powers.warp&&!e.gate&&!e.warp&&!e.grounded&&!e.done&&e.time>.7&&e.vz>9&&e.z>=e.nextGate}function Gi(e){const t=Zs(e.jumps);if(!Xs(e)||e.cores<t)return!1;e.cores-=t,e.coresSpent+=t,e.gate={x:Math.max(-7,Math.min(7,e.x+e.vx*.3)),y:Math.max(6,Math.min(13,e.y+1)),z:e.z+Ii,from:e.z,time:e.time},e.diving=e.boosting=!1;for(const o of e.objects)Math.abs(o.z-e.gate.z)<11&&(o.hit=!0);return t}function Ni(e){const t=e.gate;e.vz=Math.max(e.vz,34);const o=Math.max(1/120,(t.z-e.z)/e.vz),s=Math.min(1,.05+((e.z-t.from)/(t.z-t.from))**2);e.vx+=((t.x-e.x)/o-e.vx)*s,e.vy+=((t.y-e.y)/o-e.vy)*s}function Hi(e){const t=e.powers.warp,o=pn(e.wormholes+e.jumps)===1?"supernova":"wormhole";return e.warp={progress:0,elapsed:0,duration:e.jumps===0?1.65:1.4,type:o,tier:t,meters:Ra(t)*(o==="supernova"?2:1),extra:0,boostAt:null},e.gate=null,e.jumps++,e.nextGate=e.z+Di,e.boosting=!1,o}const $n=e=>e*e*(3-2*e),_n=e=>6*e*(1-e);function Wi(e,t,o){const s=e.warp;s.elapsed+=t;const n=Math.min(1,s.elapsed/s.duration);s.progress<.5&&n>=.5&&(e.zoneOffset+=s.type==="supernova"?600:300),s.progress=n,o&&s.boostAt===null&&un(n)&&(s.boostAt=n,s.extra=Math.round(s.meters*.5),e.slingshots++);const a=1-(s.boostAt??0),i=s.boostAt===null?0:(n-s.boostAt)/a;e.distance=e.z+e.warpMeters+s.meters*$n(n)+s.extra*$n(i),e.warpSpeed=(s.meters*_n(n)+s.extra*_n(i)/a)/s.duration,e.peakSpeed=Math.max(e.peakSpeed,e.warpSpeed),!(n<1)&&(e.warpMeters+=s.meters+s.extra,e.distance=e.z+e.warpMeters,e.warp=null,e.warpSpeed=0,e.vz=Math.min(e.speedLimit,e.vz+2+s.tier*.32+(s.extra?3:0)),e.vx*=.3,e.vy=Math.min(4,6-e.y*.36),e.fuel=Math.min(100,e.fuel+(s.extra?10:4)))}const qi=[[[0,8],[4,11,-7,9],[7,12,-6,7],[3,8]],[[0,7],[4,6,-6,11],[3,5.5,-7,13],[-2,6]],[[0,7],[4,8,-5,15],[1,10,-6,17],[-3,9]],[[0,8],[2,12,-6,6],[3,16,-5,7],[1,12]],[[0,8],[-4,9,6,13],[0,8,8,15],[4,6]],[[0,8],[2,7,4,18],[5,7,6,21],[4,8]]],Vi=[["balloon","rocket","box","balloon","magnet"],["box","balloon","magnet","box","rocket"],["rocket","box","magnet","rocket","balloon"]],Qi=(e,t)=>t[Math.floor(e()*t.length)],Ks=e=>e()<.5?-1:1;function Ln(e,t){const o=Math.floor(t/4),s=t%4,n=Vs(e^Math.imul(o,2654435761)),a=Ks(n);if(!o)return[{x:0,y:8,r:4.3},{x:a*(1+n()),y:9,r:4.2},{x:a*(2.2+n()),y:10,r:4.2},{x:a*1.6,y:10,r:4.3}][s];const i=Math.floor(t*go/300)%3,l=Math.floor(Vs(e^Math.imul(Math.floor(o/3)+1,668265261))()*3),u=(o+l)%3+(n()<.5?0:3),[z,f,g,p]=qi[u][s],L=i===2?1.4:0,A=(n()+s/2)%1<.42;return{x:a*z||0,y:f+L,r:f<=6?3.6:3.9+n()*.5,wing:g===void 0||!A?null:[a*g,p+L]}}const go=36,As=17,Zi=4;function Xi(e,t,o){const s=Vs(t^Math.imul(o+1,2246822507)),n=o*go,a=Math.floor(n/300)%3,i=Ln(t,o),l=o?Ln(t,o-1):{x:0,y:3.6},u=[],z=(f,g,p,L,A)=>u.push({type:f,x:g,y:p,z:n+L,r:A,row:o,hit:!1});if(z("hoop",i.x,i.y,As,i.r),i.wing&&z("hoop",...i.wing,As,3.7),o===2||o===3)for(const f of o===2?[-1,13.5]:[-8,6.5])z("trampoline",Ks(s)*.6,1.2,f,3.2);else if(o){const f=Ks(s),g=-2+s()*4;if(o%Zi===0){const p=-Math.sign(i.x+l.x||f);z("core",p*(4.5+s()*3.5),6.5+s()*4.5,g,2)}else if(o===1||s()<.56){const p=o===1||s()<.5,L=f*(o===1?1.5:1.8+s()*6.5);z(p?"trampoline":"bomb",L,p?1.2:2.1,g,p?2.9:2.5)}else{const p=s()<.6,L=p?(i.x+l.x)*.5:f*(5+s()*4),A=p?Math.max(8,(i.y+l.y)*.5+1):8+s()*7;z(Qi(s,Vi[a]),L,A,g,2.3)}}if(o&&s()<.5){const[f,g]=i.wing&&s()<.5?i.wing:[i.x,i.y];for(const p of[4.5,7.5,10.5]){const L=(p+go-As)/go,A=l.x+(f-l.x)*L,C=l.y+(g-l.y)*L+Math.sin(Math.PI*L);u.some(b=>Math.hypot(A-b.x,C-b.y,p+n-b.z)<b.r+1.05)||z("coin",A,C,p,1)}}u.sort((f,g)=>f.z-g.z),u.forEach((f,g)=>{f.id=o*16+g+1,e.push(f)})}function $a(e){const t=e.objects??=[],o=e.z-24;let s=Math.max(e.nextRow??0,Math.floor(o/go));for(;s*go<=e.z+195;)Xi(t,e.seed,s++);e.nextRow=s;let n=0;for(;n<t.length&&t[n].z<o;)n++;return n&&t.splice(0,n),t}const Rt=[{id:"stock",name:"Your disc",rarity:"Common",price:0,coins:1,stats:{speed:5,glide:5,bounce:5,steer:5},description:"The golf disc from your bag.",color:"#45e8ff"},{id:"donut",name:"Glaze Craze",rarity:"Common",price:500,coins:1.1,stats:{speed:5,glide:5,bounce:8,steer:5},description:"Squishy dough with a big rebound.",color:"#ff73ab"},{id:"vinyl",name:"Drop Beat",rarity:"Uncommon",price:1500,coins:1.2,stats:{speed:5,glide:8,bounce:5,steer:6},description:"A record that floats on the beat.",color:"#c77dff"},{id:"pizza",name:"Hot Pie",rarity:"Uncommon",price:5e3,coins:1.35,stats:{speed:6,glide:6,bounce:6,steer:8},description:"Hand-tossed, so it turns on a dime.",color:"#ffb73a"},{id:"tire",name:"Burnout",rarity:"Rare",price:12e3,coins:1.5,stats:{speed:7,glide:4,bounce:10,steer:6},description:"Monster rubber. Made for bouncing.",color:"#ff5b4a"},{id:"saw",name:"Buzz Kill",rarity:"Rare",price:3e4,coins:1.75,stats:{speed:9,glide:5,bounce:6,steer:6},description:"A saw blade that leaves your hand fast.",color:"#9fe8ff"},{id:"ufo",name:"UFO",rarity:"Epic",price:75e3,coins:2,stats:{speed:7,glide:9,bounce:5,steer:8},description:"Hovers like it has somewhere to be.",color:"#72ffbc"},{id:"gold",name:"Jackpot",rarity:"Epic",price:25e4,coins:2.5,stats:{speed:7,glide:7,bounce:8,steer:7},description:"Solid gold, and it pays like it.",color:"#ffd23e"},{id:"shark",name:"Air Shark",rarity:"Legendary",price:15e5,coins:3,stats:{speed:8,glide:7,bounce:7,steer:10},description:"Hunts hoops. Best steering in the bag.",color:"#66aaff"},{id:"meteor",name:"Meteor",rarity:"Legendary",price:5e6,coins:3.5,stats:{speed:10,glide:5,bounce:10,steer:7},description:"Molten rock that hits like a bomb.",color:"#ff7a2e"},{id:"halo",name:"Halo",rarity:"Mythic",price:12e6,coins:4.25,stats:{speed:9,glide:10,bounce:7,steer:8},description:"An open ring of light. It barely falls.",color:"#fff3a0"},{id:"void",name:"Singularity",rarity:"Secret",price:25e6,coins:5,stats:{speed:10,glide:10,bounce:10,steer:10},reach:1.6,description:"A tame black hole. Loot falls into it.",color:"#a44dff"}],Ms={Common:"#c3cad9",Uncommon:"#56dd6b",Rare:"#3ea6ff",Epic:"#b25cff",Legendary:"#ffb51f",Mythic:"#ff4d6d",Limited:"#27e0d0",Secret:"#ff7af6",Signature:"#7df9ff"},_a=e=>Rt.find(t=>t.id===e)??Rt[0],Go=[{id:"warp",name:"Warp Drive",rarity:"Signature",active:!0,prices:[4,7,12,18,26,36,50,70],description:"Spend a core in flight to open a wormhole.",color:"#a04dff"},{id:"rockets",name:"Rocket Pods",rarity:"Rare",active:!0,prices:[8,16,30],description:"Two pods that burn hard for two seconds.",levels:["1 burn a run","2 burns a run","3 burns a run"],color:"#ff5a3c"},{id:"charge",name:"Boom Charge",rarity:"Uncommon",active:!0,prices:[5,11,24],description:"Sets off a blast that kicks you back into the sky.",levels:["1 blast a run","2 blasts a run","3 blasts a run"],color:"#ffb02e"},{id:"wings",name:"Glider Wings",rarity:"Common",prices:[3,8,18],description:"Fold out to fall slower and carry farther.",levels:["12% slower fall","24% slower fall","36% slower fall"],color:"#4de3ff"},{id:"spring",name:"Second Wind",rarity:"Epic",prices:[14,24,40],description:"Springs you back up when you would have stopped.",levels:["1 rescue a run","1 big rescue","2 big rescues"],color:"#5dffa6"},{id:"wingmen",name:"Wingmen",rarity:"Rare",prices:[8,16,30],description:"Two mini discs fly beside you and widen your reach.",levels:["Small reach","Medium reach","Huge reach"],color:"#ff86d3"},{id:"gyro",name:"Gyro Ring",rarity:"Uncommon",prices:[5,11,24],description:"Keeps your chain alive when you miss a hoop.",levels:["1 save a run","2 saves a run","3 saves a run"],color:"#7f9bff"},{id:"lucky",name:"Payday Star",rarity:"Legendary",prices:[22,34,55],description:"Every run pays extra coins.",levels:["+20% coins","+35% coins","+50% coins"],color:"#ffe14a"}],La=[8,35],io=e=>Go.find(t=>t.id===e),Be=1/120,Wo=Math.PI/180,Pa=.65,Pn=13,Qe=(e,t,o)=>Math.max(t,Math.min(e,o)),Je=e=>e*e,Ki=10,qo=e=>Qe(Math.trunc(e||0),0,Ki),ko=e=>e<=Be+1e-9?0:e-Be,Fa=e=>e.levels.bounce+(e.stats.bounce-5)*.8;function Ea({levels:e,stats:t,flick:o},s,n,a){a=Qe(a,0,1),s=Qe(s,8,46),n=Qe(n,-16,16);const i=(32.7+e.launch*1.3+(t.speed-5)*1.1)*(.65+.35*a)*(1+.06*Qe(o,0,1)),l=i*Math.cos(s*Wo);return{power:a,angle:s,aim:n,x:0,y:3.6,z:0,vx:l*Math.sin(n*Wo),vy:i*Math.sin(s*Wo),vz:l*Math.cos(n*Wo)}}function Rs({seed:e=1,levels:t={},powers:o={},ride:s="stock",disc:n={},angle:a=21,aim:i=0,power:l=1,flick:u=0,cores:z=0,wormholes:f=0}={}){t={launch:qo(t.launch),bounce:qo(t.bounce),boost:qo(t.boost),magnet:qo(t.magnet)};const{id:g,stats:p,reach:L=0}=_a(s);o=Object.fromEntries(Go.filter(C=>o[C.id]>0).map(C=>[C.id,Qe(Math.trunc(o[C.id]),1,C.prices.length)]));const A={seed:e>>>0,disc:n,ride:g,stats:p,reach:L,levels:t,powers:o,uses:{rockets:o.rockets??0,charge:o.charge??0,spring:o.spring?Math.max(1,o.spring-1):0,gyro:o.gyro??0},useHeld:null,flick:u,...Ea({levels:t,stats:p,flick:u},a,i,l),speedLimit:60+t.launch*1.6+(p.speed-5),warp:null,zoneOffset:0,jumps:0,slingshots:0,warpMeters:0,distance:0,peakSpeed:0,warpSpeed:0,cores:z,wormholes:f,coresFound:0,coresSpent:0,gate:null,nextGate:0,tick:0,time:0,done:!1,grounded:!1,score:0,bonus:0,hoops:0,combo:0,maxCombo:0,comboTime:0,coins:0,peak:3.6,bounces:0,hot:!0,fuel:100,boosting:!1,diving:!1,diveReady:!0,diveHeld:!1,diveCooldown:0,rocket:0,magnet:0,boostSound:0,objects:[],events:[]};return $a(A),A}function Oa(e,{angle:t=e.angle,aim:o=e.aim,power:s=e.power}={}){const n={...e,...Ea(e,t,o,s),time:0,tick:0,events:[],objects:[],nextRow:1/0,warp:null,gate:null,done:!1,grounded:!1,diving:!1,rocket:0},a=[];for(;n.z<26&&n.time<2&&(n.tick%5===0&&a.push({x:n.x,y:n.y,z:n.z}),Ba(n),!(n.bounces>e.bounces)););return a}function rt(e,t,o=0,s,n){e.bonus+=o,e.events.push({type:t,x:e.x,y:e.y,z:e.z,time:e.time,combo:e.combo,points:o,objectId:s?.id,extra:n})}const Fn=["rocket","rocket","magnet","magnet","bomb","bomb","jackpot","core"];function Yi(e,t){let o=Math.imul(e^t,2654435761);return o=Math.imul(o^o>>>16,2246822507),Fn[((o^o>>>13)>>>0)%Fn.length]}function Ji(e,t){const o=t.type==="box"?Yi(e.seed,t.id):t.type,s=t.type==="box"?250:125;rt(e,t.type,s,t,t.type==="box"?o:void 0);const n=(a,i)=>{e.hot=!1,e.diving=!1,e.grounded=!1,e.vy=Math.max(e.vy+2,a),e.vz=Math.max(e.vz,14)+i};switch(o){case"bomb":n(17.5,9);break;case"trampoline":n(21+.225*Fa(e),6);break;case"balloon":n(14,4),e.fuel=Math.min(100,e.fuel+14);break;case"rocket":e.rocket=1.1,e.fuel=Math.min(100,e.fuel+8),n(6,7);break;case"magnet":e.magnet=5+e.levels.magnet*.15;break;case"jackpot":e.coins+=12,e.fuel=100;break;case"core":e.cores++,e.coresFound++,e.fuel=Math.min(100,e.fuel+20);break}}const er=6;function tr(e,t){e.hoops++,e.combo++,e.maxCombo=Math.max(e.combo,e.maxCombo),e.comboTime=4,e.diveCooldown=0,e.fuel=Math.min(100,e.fuel+11),e.vz+=2.6,e.diving||(e.vy+=Math.min(4,Math.max(0,3-e.vy*.16))),e.grounded&&(e.grounded=!1,e.vy=9),rt(e,"hoop",200+100*Math.min(9,e.combo-1),t),e.combo%er===0&&(e.cores++,e.coresFound++,rt(e,"core",0,void 0,"chain"))}function or(e,t,o,s){const n=e.x-t,a=e.y-o,i=e.z-s,l=Je(n)+Je(a)+Je(i);for(const u of e.objects){if(u.hit||u.z<s-12||u.z>e.z+12)continue;if(u.type==="hoop"){if(u.z<=s||u.z>e.z)continue;const A=(u.z-s)/i,C=t+A*n,b=o+A*a,S=x=>Je(x.x-C)+Je(x.y-b)<=Je(x.r+.12+.5*(e.powers.wingmen??0));let r=S(u)?u:null;if(u.hit=!0,u.row!=null)for(const x of e.objects)x.hit||x.type!=="hoop"||x.row!==u.row||(x.hit=!0,!r&&S(x)&&(r=x));if(r)tr(e,r);else{if(e.gate)continue;e.combo>1&&e.uses.gyro>0?(e.uses.gyro--,e.comboTime=4,rt(e,"save",0,u)):(e.combo=e.comboTime=0,rt(e,"miss",0,u))}continue}const z=Qe(((u.x-t)*n+(u.y-o)*a+(u.z-s)*i)/(l||1),0,1),f=u.type==="coin",g=f||u.type==="core",L=.8+(e.levels.magnet*(f?.325:g?.2:0)+(e.powers.wingmen??0)*.45)+(g?e.reach+(e.magnet?6:0):0);Je(t+z*n-u.x)+Je(o+z*a-u.y)+Je(s+z*i-u.z)>Je(u.r+L)||(u.hit=!0,f?(e.coins++,rt(e,"coin",20,u)):Ji(e,u))}}function sr(e,t,o,s){const n=e.time<.8&&Math.abs(t)<.01,a=(16+(e.stats.steer-5)*.7+Qe((e.vz-30)*.2,0,6))*Qe(e.vz/13,0,1);e.vx+=(t*a-e.vx)*(n?.008:.058),s&&!e.diveHeld&&e.diveReady&&(e.diving=!0,e.diveReady=!1,e.diveCooldown=3.2,e.vy=-28,rt(e,"dive")),e.diveHeld=!!s,e.boosting=!!o&&e.fuel>(e.grounded?6:0)&&!e.diving,e.boosting&&(e.boostSound||rt(e,"boost"),e.boostSound=.32,e.fuel=Math.max(0,e.fuel-Be*42/(1+e.levels.boost*.04)),e.vz+=Be*(9+e.levels.boost*.2),e.grounded&&(e.grounded=!1,e.fuel-=5,e.vz=Math.max(8,e.vz),e.vy=4),e.vy+=Be*(25+.55*e.levels.boost)*Qe((16-e.vy)/9,0,1))}function nr(e,t){if(e.grounded||e.diving||Math.abs(t)>.12||!e.magnet&&!e.levels.magnet)return;const o=.04*e.levels.magnet+(e.magnet?.65:0);let s,n=1/0;for(const a of e.objects){const i=a.z-e.z;if(a.hit||a.type!=="hoop"||i<=0||i>16)continue;const l=Je(a.x-e.x)+Je(a.y-e.y);l>Je(a.r+1.5+o*4)||l+i*4>=n||(s=a,n=l+i*4)}s&&(e.vx+=Qe(s.x-e.x,-5,5)*o*Be*24,e.boosting||(e.vy+=Qe(s.y-e.y,-4,4)*o*Be*4.5))}function ar(e,t){if(t==="warp"){const o=Gi(e);o&&rt(e,"gate",0,void 0,o);return}!e.uses[t]||e.gate||t!=="rockets"&&t!=="charge"||(e.uses[t]--,e.diving=e.grounded=!1,t==="rockets"?(e.rocket=2,e.vy=Math.max(e.vy,5)):(e.vy=Math.max(e.vy+2,19),e.vz=Math.max(e.vz,16)+8),rt(e,t,100))}function ir(e){e.uses.spring--,e.grounded=!1,e.vy=12+2*e.powers.spring,e.vz=Math.max(e.vz,17+3*e.powers.spring),e.fuel=Math.min(100,e.fuel+25),rt(e,"spring",100)}function rr(e){const t=Fa(e);if(e.y=Pa,e.grounded||e.vy>0)return;const o=e.diving,s=-e.vy,n=e.hot&&e.vz>15;e.hot=e.diving=!1,o?(e.vy=14.5+t*.14,e.vz*=Math.min(1,.82+.016*t)):n?(e.vy=Math.max(s*.8,20+t*.25),e.vz+=3):(e.vy=s*(.53+.0125*t),e.vz*=Math.min(.96,.76+.0125*t)),e.vy<2.7||e.vz<7?(e.grounded=!0,e.vy=0):(e.bounces++,rt(e,"bounce",o?75:n?50:0,void 0,o?"slam":n?"skip":void 0))}function Ba(e,{steer:t=0,boost:o=!1,dive:s=!1,use:n=null}={}){if(e.done)return e;const{x:a,y:i,z:l}=e;if(e.time=++e.tick*Be,e.warp)return Wi(e,Be,o),e;if(e.diveCooldown=ko(e.diveCooldown),e.boostSound=ko(e.boostSound),e.rocket=ko(e.rocket),e.magnet=ko(e.magnet),e.comboTime=ko(e.comboTime),e.comboTime||(e.combo=0),t=Qe(t,-1,1),n&&n!==e.useHeld&&ar(e,n),e.useHeld=n,e.gate?Ni(e):(sr(e,t,o,s),nr(e,t)),!e.gate)if(e.grounded)e.vz=Math.max(0,e.vz-Be*16);else{const z=Qe(Je(e.vz/32),0,1.5)*(1.35+(e.stats.glide-5)*.3),f=e.vy<0&&!e.diving?1-.12*(e.powers.wings??0):1;e.vy-=(14-z)*f*Be,e.rocket&&(e.vz+=Be*16,e.diving||(e.vy+=Be*17)),e.y>23&&(e.vy-=Be*((e.y-23)*4.5+Math.max(e.vy,0)*1.9));const g=Math.max(0,e.z-80)/(140+9.5*e.levels.launch),p=.026*e.vz+.0011*Je(e.vz)+g;e.vz-=Be*p*Qe((e.vz-5)/8,0,1)}return e.vz=Qe(e.vz,0,e.speedLimit),e.vy=Qe(e.vy,-35,24),e.x+=e.vx*Be,Math.abs(e.x)>Pn&&(e.x=Math.sign(e.x)*Pn,e.vx*=-.25),e.y+=e.vy*Be,e.z+=e.vz*Be,or(e,a,i,l),e.vz=Math.min(e.speedLimit,e.vz),e.vy=Math.min(24,e.vy),e.y<=Pa&&rr(e),e.distance=e.z+e.warpMeters,e.peakSpeed=Math.max(e.peakSpeed,e.vz),e.gate&&e.z>=e.gate.z&&rt(e,"warp",500*e.powers.warp,void 0,Hi(e)),e.peak=Math.max(e.peak,e.y),e.score=Math.floor(e.z)+e.bonus,e.diveReady=!e.diveCooldown&&!e.diving&&!e.grounded&&e.y>1.1&&e.vz>11,e.grounded&&e.vz<3&&e.uses.spring>0&&ir(e),e.grounded&&e.vz<=0?(e.done=!0,e.vx=e.vy=e.vz=0,e.boosting=e.diveReady=!1,rt(e,"finish")):$a(e),e}const ja=[100,250,600,1500,3600,8500,2e4,5e4,12e4,3e5],ao=[{id:"launch",name:"Power Rim",description:"Fly out of your hand faster."},{id:"bounce",name:"Rubber Bumper",description:"Bounce higher and keep more speed."},{id:"boost",name:"Jet Nozzles",description:"Get more thrust and burn less fuel."},{id:"magnet",name:"Tractor Coils",description:"Reach more loot and pull toward hoops."}].map(e=>({...e,maxLevel:ja.length})),hn=La.length+1,Ve=e=>Number.isSafeInteger(e)&&e>=0,$o=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Ys=e=>Number.isFinite(e)&&e>=0&&e<=Number.MAX_SAFE_INTEGER;function cr(e){if($o(e.levels)){for(const{id:t}of ao)Ve(e.levels[t])&&e.levels[t]<=5&&(e.levels[t]*=2);Ve(e.levels.drive)&&e.levels.drive>0&&(e.powers={warp:e.levels.drive},e.attached=["warp"]),delete e.levels.drive}Ve(e.bank)&&Ve(e.bank*5)&&(e.bank*=5),Ve(e.spent)&&Ve(e.spent*5)&&(e.spent*=5),e.rev=2}function yt(e){$o(e.arcade)||(e.arcade={});const t=e.arcade;t.rev!==2&&cr(t);for(const a of["runs","bank","cores","spent","wormholes"])Ve(t[a])||(t[a]=0);Ve(t.bank+t.spent)||(t.spent=0),$o(t.best)||(t.best={});for(const a of["score","hoops","combo"])Ve(t.best[a])||(t.best[a]=0);Ys(t.best.distance)||(t.best.distance=0),$o(t.levels)||(t.levels={});for(const{id:a,maxLevel:i}of ao)(!Ve(t.levels[a])||t.levels[a]>i)&&(t.levels[a]=0);$o(t.powers)||(t.powers={});for(const{id:a,prices:i}of Go)(!Ve(t.powers[a])||t.powers[a]>i.length)&&(t.powers[a]=0);(!Ve(t.slots)||t.slots<1||t.slots>hn)&&(t.slots=1);const o=(a,i)=>[...new Set(Array.isArray(a)?a.filter(i):[])],s=o(t.attached,a=>t.powers[a]>0&&!!io(a)).slice(0,t.slots);(!Array.isArray(t.attached)||s.join()!==t.attached.join())&&(t.attached=s);const n=o(["stock",...Array.isArray(t.owned)?t.owned:[]],a=>Rt.some(i=>i.id===a));return(!Array.isArray(t.owned)||n.join()!==t.owned.join())&&(t.owned=n),t.owned.includes(t.skin)||(t.skin="stock"),t}function $s(e){const t=yt(e);return{ride:t.skin,levels:{...t.levels},powers:Object.fromEntries(t.attached.map(o=>[o,t.powers[o]])),cores:t.cores,wormholes:t.wormholes}}const Ua=(e,t)=>Ve(t)?e[t]??null:null,ks=(e,t)=>ao.some(o=>o.id===e)?Ua(ja,t):null,mn=(e,t)=>{const o=io(e);return o?Ua(o.prices,t):null},gn=e=>La[e-1]??null;function Da(e,t){return t===null||e.bank<t?!1:(e.bank-=t,e.spent+=t,!0)}function Ia(e,t){return t===null||e.cores<t?!1:(e.cores-=t,!0)}function lr(e,t){const o=yt(e);return Da(o,ks(t,o.levels[t]))?(o.levels[t]++,!0):!1}function fr(e,t){const o=Rt.find(n=>n.id===t);if(!o)return!1;const s=yt(e);if(!s.owned.includes(t)){if(!Da(s,o.price))return!1;s.owned.push(t)}return s.skin=t,!0}function dr(e,t){const o=yt(e);return!io(t)||!Ia(o,mn(t,o.powers[t]))?!1:(o.powers[t]++,o.powers[t]===1&&o.attached.length<o.slots&&o.attached.push(t),!0)}function ur(e,t){const o=yt(e);if(!io(t)||!o.powers[t])return!1;const s=o.attached.indexOf(t);return s>=0?o.attached.splice(s,1):(o.attached.length>=o.slots&&o.attached.shift(),o.attached.push(t)),!0}function pr(e){const t=yt(e);return Ia(t,gn(t.slots))?(t.slots++,!0):!1}function hr(e){const t=yt(e);for(const o of Object.keys(t))delete t[o];return t.rev=2,yt(e)}const mr=e=>(1+e/304.8)**.6,En=new WeakSet;function gr(e,t){const o={earned:0,cores:0,records:[]};if(t?.done!==!0||En.has(t)||!Ys(t.z)||t.z===0)return o;const{score:s,hoops:n,maxCombo:a,coins:i,jumps:l=0,coresFound:u=0,coresSpent:z=0}=t,f=t.distance??t.z,g=t.powers?.lucky??0;if(!Ys(f)||f<t.z||![s,n,a,i,l,u,z,g].every(Ve)||g>3)return o;const p=20+2*i+Math.floor(t.z/10)+6*n+2*a,L=(g?1.05+.15*g:1)*_a(t.ride).coins,A=Math.round(p*mr(f)*L),C=yt(e),b=C.cores+u-z;if(!Ve(C.bank+C.spent+A)||!Ve(b)||!Ve(C.runs+1))return o;En.add(t),C.runs++,C.bank+=A,C.cores=b,C.wormholes+=l;const S=[];for(const[r,x]of Object.entries({score:s,distance:f,hoops:n,combo:a}))x>C.best[r]&&(C.best[r]=x,S.push(r));return{earned:A,cores:u,records:S}}const vo=e=>Math.round(e).toLocaleString("en-US");function Nt(e){if(e<1e4)return vo(e);const t=Math.min(4,Math.floor(Math.log10(e)/3)),o=e/1e3**t,s=o<10?100:o<100?10:1;return Math.floor(o*s+1e-9)/s+"KMBT"[t-1]}const _o='<svg class="fr-bolt" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="21" r="17" fill="#ef7d06" stroke="#2b144a" stroke-width="3"/><circle cx="20" cy="19" r="16" fill="#ffcb21" stroke="#fff285" stroke-width="2"/><path fill="#ff9305" d="M8 25A13 13 0 0 0 32 14Z"/><path d="M18 6h11l-7 10h7L13 33l4-11H10Z" stroke-width="2" stroke-linejoin="round" stroke="#8d4307" fill="#fff599"/></svg>',Lo='<svg class="fr-core" viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="20" cy="20" rx="17" ry="7" transform="rotate(-24 20 20)" fill="none" stroke="#2b144a" stroke-width="6"/><ellipse cx="20" cy="20" rx="17" ry="7" transform="rotate(-24 20 20)" fill="none" stroke="#ffc247" stroke-width="3"/><path d="M20 2l8 11-2 13-6 12-6-12-2-13z" fill="#8a2bff" stroke="#2b144a" stroke-width="3" stroke-linejoin="round"/><path d="M20 4l6 9-6 4z" fill="#f0a8ff"/><path d="M20 4l-6 9 6 4z" fill="#c86bff"/><path d="M20 17l6-4-1.500 12L20 35z" fill="#a23bff"/><path d="M5 25a17 7 -24 0 0 31-12" fill="none" stroke="#ffe08a" stroke-width="2.500"/></svg>',Ss=e=>`${_o}${Nt(e)}<span class="sr-only"> coins</span>`,Js=e=>`${Lo}${Nt(e)}<span class="sr-only"> Warp Cores</span>`,vr="./",zs=e=>`<img src="${vr}arcade/${e}.webp" alt="" draggable="false" loading="lazy">`,Ga=(e,t)=>`<div class="fg-pips" aria-hidden="true">${Array.from({length:t},(o,s)=>`<i class="${s<e?"on":""}"></i>`).join("")}</div>`,Na=e=>`<span class="fg-rarity" data-rarity="${e}" style="--tier:${Ms[e]}">${e}</span>`,vn=(e,t,o,s="")=>`<button class="fg-buy ${o?"":"short"}" ${e} ${o?"":'aria-disabled="true"'} ${s}>${t}</button>`,br=[["speed","Speed"],["glide","Glide"],["bounce","Bounce"],["steer","Steering"]];function yr(e,t,o){const s=i=>i==="stock"?`<img src="${o}" alt="" draggable="false">`:zs("skins/"+i),n=e.owned.includes(t.id),a=e.skin===t.id?`<button class="fg-buy owned" disabled>${Pe("Check",18)} In your hand</button>`:n?'<button class="fg-buy" data-throw>Throw this</button>':vn("data-throw",Ss(t.price),e.bank>=t.price);return`<div class="fg-stage" style="--tier:${Ms[t.rarity]}">
    <div class="fg-stage-art">${s(t.id)}</div>
    <div class="fg-stage-info">
      ${Na(t.rarity)}
      <h3>${t.name}</h3>
      <p>${t.description}</p>
      <strong class="fg-multiplier">×${t.coins} coins</strong>
      <dl>${br.map(([i,l])=>`<div><dt>${l}</dt><dd aria-label="${t.stats[i]} out of 10"><i style="width:${t.stats[i]*10}%"></i></dd></div>`).join("")}</dl>
      ${a}
    </div>
  </div>
  <div class="fg-discs" role="group" aria-label="Discs">${Rt.map(i=>{const l=e.owned.includes(i.id);return`<button data-disc="${i.id}" aria-pressed="${i.id===t.id}" class="${l?"mine":""}" style="--tier:${Ms[i.rarity]}" aria-label="${i.name}, ${i.rarity}, ${e.skin===i.id?"in your hand":l?"owned":vo(i.price)+" coins"}">
      ${s(i.id)}<span>${e.skin===i.id?Pe("Check",15):l?"Owned":Ss(i.price)}</span>
    </button>`}).join("")}</div>`}function wr(e){return`<div class="fg-list">${ao.map(({id:t,name:o,description:s,maxLevel:n})=>{const a=e.levels[t],i=ks(t,a);return`<article class="fg-row">
      <div class="fg-icon">${zs("powers/"+t)}</div>
      <div class="fg-text"><h3>${o}</h3><p>${s}</p>${Ga(a,n)}</div>
      ${i===null?`<button class="fg-buy owned" disabled>${Pe("Check",16)} Max</button>`:vn(`data-upgrade="${t}"`,Ss(i),e.bank>=i,`aria-label="Upgrade ${o}, ${vo(i)} coins"`)}
    </article>`}).join("")}</div>`}function xr(e,t){const o=gn(e.slots),s=Array.from({length:hn},(a,i)=>{const l=io(e.attached[i]);return l?`<button class="fg-slot full" data-attach="${l.id}" aria-label="Remove ${l.name}">${zs("powers/"+l.id)}<span>${l.name}</span></button>`:i<e.slots?`<div class="fg-slot">${Pe("Plus",22)}<span>Empty slot</span></div>`:i===e.slots?`<button class="fg-slot locked ${e.cores>=o?"":"short"}" data-slot ${e.cores>=o?"":'aria-disabled="true"'}>${Pe("Lock",20)}<span>${Js(o)}</span></button>`:`<div class="fg-slot locked">${Pe("Lock",20)}<span>Locked</span></div>`}),n=(a,i)=>a.id==="warp"?t(Ra(i))+" wormholes":a.levels[i-1];return`<div class="fg-slots" role="group" aria-label="Attached power-ups">${s.join("")}</div>
  <div class="fg-list two">${Go.map(a=>{const{id:i,name:l,rarity:u,description:z,prices:f}=a,g=e.powers[i],p=mn(i,g),L=e.attached.includes(i);return`<article class="fg-row ${g?"":"new"}" style="--tier:${Ms[u]}">
      <div class="fg-icon">${zs("powers/"+i)}</div>
      <div class="fg-text">
        <h3>${l}</h3>${Na(u)}
        <p>${z}${i==="warp"&&g?` Supernova in ${pn(e.wormholes)}.`:""}</p>
        <p class="fg-effect">${g?n(a,g):""}${g&&p!==null?" → ":""}${p===null?"":n(a,g+1)}</p>
        ${Ga(g,f.length)}
      </div>
      <div class="fg-actions">
        ${g?`<button class="fg-clip" data-attach="${i}" aria-pressed="${L}">${L?"Remove":"Attach"}</button>`:""}
        ${p===null?`<button class="fg-buy owned" disabled>${Pe("Check",16)} Max</button>`:vn(`data-power="${i}"`,Js(p),e.cores>=p,`aria-label="${g?"Upgrade":"Unlock"} ${l}, ${p} Warp Cores"`)}
      </div>
    </article>`}).join("")}</div>`}const Mr=[["discs","Disc3","Discs"],["upgrades","Gauge","Upgrades"],["powers","Zap","Power-ups"]],kr={discs:"Rarer discs multiply every coin a run earns.",upgrades:"Upgrades bolt onto whichever disc you throw.",powers:"Grab Warp Cores on the track, or chain 6 hoops for one."};function Sr(e,t,o="discs"){const s=yt(e.save),n=e.modal("Garage",'<section class="fg-garage"></section>'),a=n.querySelector(".fg-garage"),i=n.ownerDocument.createElement("span");i.className="fg-balance",n.querySelector(".dialog-header h2").after(i);const l=p=>e.save.settings.units==="m"?Nt(Math.round(p))+" m":Nt(Math.round(p/.3048))+" ft",u=Ka(ha(e.save),384);let z=Rt.find(p=>p.id===s.skin);function f(p,L=""){i.innerHTML=`<span>${Ss(s.bank)}</span><span>${Js(s.cores)}</span>`;const A={discs:()=>yr(s,z,u),upgrades:()=>wr(s),powers:()=>xr(s,l)},{best:C}=s;if(a.innerHTML=`
      <div class="fg-tabs" role="group" aria-label="Garage sections">${Mr.map(([S,r,x])=>`<button data-garage-tab="${S}" aria-pressed="${o===S}">${Pe(r,20)} ${x}</button>`).join("")}</div>
      ${A[o]()}
      <p role="status" class="fg-caption ${L?"fg-success":""}">${L||kr[o]}</p>
      <p class="fg-totals">Best ${l(C.distance)} · ${vo(C.hoops)} hoops · ×${vo(C.combo)} chain · ${vo(s.runs)} ${s.runs===1?"run":"runs"}
        ${s.runs?"<button data-garage-reset>Start over</button>":""}</p>`,!p)return;const b=a.querySelector(p)??a.querySelector("[aria-pressed=true]");b.focus({preventScroll:!0}),b.scrollIntoView({block:"nearest"})}function g(p,L,A){p&&(e.sound("xp"),t(),f(L,A))}return a.onclick=p=>{const L=p.target.closest("button");if(!L||L.disabled)return;const{garageTab:A,disc:C,upgrade:b,power:S,attach:r}=L.dataset;if(A)o=A,f(`[data-garage-tab="${o}"]`);else if(C)z=Rt.find(x=>x.id===C),f(`[data-disc="${C}"]`);else if(L.getAttribute("aria-disabled"))f(null,"Not enough yet. Keep throwing!");else if("throw"in L.dataset)g(fr(e.save,z.id),`[data-disc="${z.id}"]`,`${z.name} is in your hand!`);else if(b){const{name:x}=ao.find(Z=>Z.id===b);g(lr(e.save,b),`[data-upgrade="${b}"]`,`${x} is now level ${s.levels[b]}!`)}else if(S){const{name:x}=io(S),Z=dr(e.save,S),H=s.attached.includes(S);g(Z,`[data-power="${S}"]`,s.powers[S]>1?`${x} is now level ${s.powers[S]}!`:`${x} unlocked${H?" and attached!":". Attach it to use it."}`)}else r?g(ur(e.save,r),`[data-attach="${r}"]`):"slot"in L.dataset?g(pr(e.save),".fg-slot","New slot open!"):"garageReset"in L.dataset&&e.confirm("Start Frenzy over?","<p>This clears your Frenzy coins, cores, discs, upgrades, power-ups and records. Your disc golf progress stays.</p>",()=>{hr(e.save),t(),e.toast("Fresh start. Good luck!")},"Start over")},f(),n}const _s={charge:[.025,.14],launch:[.22,.88],hoop:[1.16,.63],coin:[1.85,.245],bomb:[2.16,1.09],rocket:[3.3,.73],trampoline:[4.09,.52],portal:[4.67,.87],magnet:[5.6,.59],box:[6.25,.51],balloon:[6.82,.45],bounce:[7.33,.28],dive:[7.67,.51],finish:[8.23,.98],miss:[9.27,.29],air:[9.63,1.98],engine:[11.69,1.23]},Vo=new WeakMap,St=e=>Math.max(0,Math.min(1,e||0));function zr(e){if(!Vo.has(e)){const t={};Vo.set(e,t),fetch(new URL("arcade/sound/blast.mp3",document.baseURI)).then(o=>o.ok?o.arrayBuffer():Promise.reject()).then(o=>e.decodeAudioData(o)).then(o=>{t.buffer=o}).catch(()=>Vo.delete(e))}return Vo.get(e)}function Cr(e){let t,o,s,n,a,i,l,u,z,f=0,g=0,p=-1,L=0,A=-1,C=!1;const b=new Set,S=(v,M,T=.035)=>v.setTargetAtTime(M,o.currentTime,T);function r(){t||typeof document>"u"||(t=Ya(),t&&(o=t.context,s=zr(o)))}r();function x(v,M,T=1,m=0,O=0,j=!1){const[R,k]=_s[v],w=o.createBufferSource();w.buffer=s.buffer,w.playbackRate.value=T;const E=o.createStereoPanner();E.pan.value=m;const c=o.createGain();c.gain.value=M*(e.reduced?.58:1);const d={node:w,gain:c.gain,pan:E.pan};b.add(d),w.onended=()=>{c.disconnect(),b.delete(d)},E.connect(c).connect(t);const P=R+(s.buffer.duration>13.02?1105/48e3:0);if(j){const D=o.createBiquadFilter();D.frequency.value=900,D.Q.value=.55,d.cutoff=D.frequency,w.connect(D).connect(E),w.loop=!0,w.loopStart=P,w.loopEnd=P+k,w.start(0,P)}else w.connect(E),w.start(o.currentTime+O,P,k);return d}function Z(v){!v||!b.delete(v)||(S(v.gain,0,.005),v.node.stop(o.currentTime+.035))}function H(){for(const v of b)Z(v);i=l=u=null}function N(v){const M=e.reduced?0:.46,T=x("portal",.44,v==="wormhole"?.48:.67,M);S(T.node.playbackRate,1.88,.37),S(T.pan,-M,.23),v==="supernova"?x("bomb",.57,.81):v==="wormhole"?x("dive",.32,.7,-M,.1):x("launch",.38,1.32,0,.06)}function re(v,M){const T=St(v.progress),m=St((v.tier-1)/7),O=v.type==="wormhole",j=v.boostAt==null?0:.52,R=St(T*4)*St((1-T)*6),k=Math.sin(T*Math.PI*(O?4:2)),w=e.reduced?0:k*.54;l??=x("engine",0,.52,0,0,!0),S(i.gain,M*(.03+.39*R)),S(i.cutoff,420+9e3*T*T),S(i.node.playbackRate,.58+2.46*T),S(i.pan,w),S(l.gain,M*(.31+.09*m)*R),S(l.cutoff,550+4900*R),S(l.node.playbackRate,.43+j+(2.6+m)*T*T+(O?.19*k:0)),S(l.pan,-w)}function Y(v){if(v==="supernova")x("launch",.66,.82),x("finish",.5,1.27,0,.11);else if(v==="wormhole"){const M=x("portal",.54,2.26);S(M.node.playbackRate,.58,.25),x("magnet",.37,1.35,0,.09)}else x("rocket",.57,1.08),x("hoop",.39,1.36,0,.08)}function J(v){const M=Math.tanh(v.x*.083)*.49,T=1+Math.sin(v.time*32)*.05;if(v.type==="warp")N(v.extra);else if(v.type==="hoop"){const m=Math.max(1,v.combo);x("hoop",.57,.86+.064*Math.min(m,10),M),m%5===0&&x("finish",.32,1.44,-M,.075)}else if(v.type==="coin"){if(v.time-p<.052)return;L=v.time-p<.32?Math.min(L+1,6):0,p=v.time,x("coin",.44-.025*L,.96+.063*L,M)}else if(v.type==="miss")g>=2&&x("miss",.22,.81,M);else if(v.type==="boost")x("rocket",.34,1.58,M);else if(v.type==="dive")x("dive",.45,1.18,M);else if(v.type==="bounce")if(v.extra)x("bomb",.39,1.53,M),x("trampoline",.56,1.29,M,.035);else{const m=St(n.vy/13);x("bounce",.25+.43*m,1.32-.43*m,M)}else v.type==="finish"?x("finish",.65,1,0,.06):v.type==="rockets"?(x("rocket",.8,.82,M),x("launch",.34,1.3,-M,.04)):v.type==="charge"?x("bomb",.85,.9,M):v.type==="spring"?(x("trampoline",.8,.84,M),x("finish",.3,1.5,0,.1)):v.type==="save"?x("magnet",.5,1.3,M):v.type==="gate"?(x("portal",.52,.72,M),x("charge",.4,.7,-M,.1)):v.type==="core"?(x("coin",.5,.72,M),x("magnet",.42,1.5,-M,.06),x("finish",.3,1.7,0,.12)):v.type==="box"?(x("box",.6,T,M),v.extra==="jackpot"?x("finish",.72,1.22,-M,.19):Object.hasOwn(_s,v.extra)&&x(v.extra,.56,1.16,M,.16)):Object.hasOwn(_s,v.type)&&x(v.type,.68,T,M)}function _(v){const M=St(Math.hypot(n.vz,n.vy,n.vx)/58),T=Math.tanh(n.vx*.055),m=St(-n.vy/28),O=e.reduced?.58:1;if(i??=x("air",0,.84,0,0,!0),n.warp)return u=n.warp.type,re(n.warp,O);if(u&&(Y(u),u=null),S(i.gain,O*M*(.115+.08*M+.09*m)),S(i.node.playbackRate,.67+1.34*M+.48*m),S(i.pan,-T*.42,.09),S(i.cutoff,620+3100*M+1750*m),n.boosting||n.rocket>0||n.gate){l??=x("engine",0,1,0,0,!0);const j=!!n.gate,R=n.rocket>0;S(l.gain,O*(R?.34:j?.18:.26),.016),S(l.node.playbackRate,(v==="ufo"?1.2:.8)+M*.61+(j?.87:R?.28:0)),S(l.cutoff,j?1300:R?7500:4500),S(l.pan,T*.32)}else l&&(Z(l),l=null)}function h({run:v,phase:M,power:T,skin:m}){if(C)return;r();const O=s?.buffer&&!document.hidden&&!e.muted&&e.sfx!==0;n!==v&&((a==="over"||a==="flight")&&H(),n=v,g=f=L=0,p=-1,z=null);const j=M==="flight"&&a!=="flight";a=M;const R=n.warp,k=R?.boostAt!=null?"hit":R&&un(R.progress)?"open":null;if(O&&z!==k&&(k==="hit"?(x("trampoline",.43,1.42),x("coin",.38,1.18,0,.07)):k==="open"&&x("charge",.42,1.24)),z=k,!O){f=n.events.length,g=n.combo,H();return}if(M==="charging"){const w=Math.floor(St(T)*10);w!==A&&(x("charge",.2+.14*St(T),.71+.81*St(T)),w===10&&x("coin",.27,1.33),A=w)}else A=-1;for(j&&(x("dive",.5+.2*n.power,1.35-.2*n.power),x("bounce",.24,1.9)),M==="flight"&&!n.done?_(m):(i||l)&&(Z(i),Z(l),i=l=null);f<n.events.length;f++){const w=n.events[f];J(w),g=w.combo}}function y(){C=!0,H()}return{update:h,pause:H,dispose:y}}const ms={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class wo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Tr=new si(-1,1,1,-1,0,1);class Ar extends Io{constructor(){super(),this.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ft([0,2,0,0,2,0],2))}}const Rr=new Ar;class bn{constructor(t){this._mesh=new ut(Rr,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Tr)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class $r extends wo{constructor(t,o="tDiffuse"){super(),this.textureID=o,this.uniforms=null,this.material=null,t instanceof Oe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ws.clone(t.uniforms),this.material=new Oe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new bn(this.material)}render(t,o,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(o),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class On extends wo{constructor(t,o){super(),this.scene=t,this.camera=o,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,o,s){const n=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let i,l;this.inverse?(i=0,l=1):(i=1,l=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),a.buffers.stencil.setFunc(n.ALWAYS,i,4294967295),a.buffers.stencil.setClear(l),a.buffers.stencil.setLocked(!0),t.setRenderTarget(s),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(o),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(n.EQUAL,1,4294967295),a.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),a.buffers.stencil.setLocked(!0)}}class _r extends wo{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Lr{constructor(t,o){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),o===void 0){const s=t.getSize(new et);this._width=s.width,this._height=s.height,o=new Bo(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:jo}),o.texture.name="EffectComposer.rt1"}else this._width=o.width,this._height=o.height;this.renderTarget1=o,this.renderTarget2=o.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $r(ms),this.copyPass.material.blending=ni,this.clock=new ai}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,o){this.passes.splice(o,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const o=this.passes.indexOf(t);o!==-1&&this.passes.splice(o,1)}isLastEnabledPass(t){for(let o=t+1;o<this.passes.length;o++)if(this.passes[o].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const o=this.renderer.getRenderTarget();let s=!1;for(let n=0,a=this.passes.length;n<a;n++){const i=this.passes[n];if(i.enabled!==!1){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),i.render(this.renderer,this.writeBuffer,this.readBuffer,t,s),i.needsSwap){if(s){const l=this.renderer.getContext(),u=this.renderer.state.buffers.stencil;u.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),u.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}On!==void 0&&(i instanceof On?s=!0:i instanceof _r&&(s=!1))}}this.renderer.setRenderTarget(o)}reset(t){if(t===void 0){const o=this.renderer.getSize(new et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=o.width,this._height=o.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,o){this._width=t,this._height=o;const s=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(s,n),this.renderTarget2.setSize(s,n);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(s,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Pr extends wo{constructor(t,o,s=null,n=null,a=null){super(),this.scene=t,this.camera=o,this.overrideMaterial=s,this.clearColor=n,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ke}render(t,o,s){const n=t.autoClear;t.autoClear=!1;let a,i;this.overrideMaterial!==null&&(i=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=i),t.autoClear=n}}const Fr={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ke(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class bo extends wo{constructor(t,o=1,s,n){super(),this.strength=o,this.radius=s,this.threshold=n,this.resolution=t!==void 0?new et(t.x,t.y):new et(256,256),this.clearColor=new ke(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);this.renderTargetBright=new Bo(a,i,{type:jo}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const g=new Bo(a,i,{type:jo});g.texture.name="UnrealBloomPass.h"+f,g.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(g);const p=new Bo(a,i,{type:jo});p.texture.name="UnrealBloomPass.v"+f,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),a=Math.round(a/2),i=Math.round(i/2)}const l=Fr;this.highPassUniforms=ws.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Oe({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];const u=[3,5,7,9,11];a=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(u[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new et(1/a,1/i),a=Math.round(a/2),i=Math.round(i/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=o,this.compositeMaterial.uniforms.bloomRadius.value=.1;const z=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=z,this.bloomTintColors=[new be(1,1,1),new be(1,1,1),new be(1,1,1),new be(1,1,1),new be(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ws.clone(ms.uniforms),this.blendMaterial=new Oe({uniforms:this.copyUniforms,vertexShader:ms.vertexShader,fragmentShader:ms.fragmentShader,blending:ln,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ke,this._oldClearAlpha=1,this._basic=new Ht,this._fsQuad=new bn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,o){let s=Math.round(t/2),n=Math.round(o/2);this.renderTargetBright.setSize(s,n);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(s,n),this.renderTargetsVertical[a].setSize(s,n),this.separableBlurMaterials[a].uniforms.invSize.value=new et(1/s,1/n),s=Math.round(s/2),n=Math.round(n/2)}render(t,o,s,n,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const i=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let l=this.renderTargetBright;for(let u=0;u<this.nMips;u++)this._fsQuad.material=this.separableBlurMaterials[u],this.separableBlurMaterials[u].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[u].uniforms.direction.value=bo.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[u]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[u].uniforms.colorTexture.value=this.renderTargetsHorizontal[u].texture,this.separableBlurMaterials[u].uniforms.direction.value=bo.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[u]),t.clear(),this._fsQuad.render(t),l=this.renderTargetsVertical[u];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(s),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=i}_getSeparableBlurMaterial(t){const o=[];for(let s=0;s<t;s++)o.push(.39894*Math.exp(-.5*s*s/(t*t))/t);return new Oe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new et(.5,.5)},direction:{value:new et(.5,.5)},gaussianCoefficients:{value:o}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new Oe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}bo.BlurDirectionX=new et(1,0);bo.BlurDirectionY=new et(0,1);const Qo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Er extends wo{constructor(){super(),this.uniforms=ws.clone(Qo.uniforms),this.material=new ii({name:Qo.name,uniforms:this.uniforms,vertexShader:Qo.vertexShader,fragmentShader:Qo.fragmentShader}),this._fsQuad=new bn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,o,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ri.getTransfer(this._outputColorSpace)===ci&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===li?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===fi?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===di?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ui?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===pi?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ma?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===hi&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(o),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Bn={lacquer:{roughness:.34,metalness:0,clearcoat:1,clearcoatRoughness:.09},satin:{roughness:.56,metalness:0,clearcoat:.25,clearcoatRoughness:.4},matte:{roughness:.88,metalness:0},rubber:{roughness:.74,metalness:0,clearcoat:.12,clearcoatRoughness:.55},metal:{roughness:.27,metalness:1},brushed:{roughness:.46,metalness:.9},glass:{roughness:.04,metalness:0,clearcoat:1,transparent:!0,opacity:.34,depthWrite:!1},glow:{glow:2.1}};function Ke(e,t={}){const{glow:o,...s}=Bn[e]??Bn.satin;if(o){const i=new Ht({vertexColors:!0,...t});return i.color.setScalar(o),i.name=e,i}const n=s.clearcoat?xi:ba,a=new n({vertexColors:!0,...s,...t});return a.name=e,a}function Or(e){for(const t of["position","normal"]){const o=e.attributes[t],s=new Float32Array(o.count*3);for(let n=0;n<o.count;n++)s[n*3]=o.getX(n),s[n*3+1]=o.getY(n),s[n*3+2]=o.getZ(n);e.setAttribute(t,new Wt(s,3))}return e}async function Bt(e,t){const o=await fetch(new URL(e,document.baseURI),{signal:t});if(!o.ok)throw new Error(`${e} ${o.status}`);const{scene:s}=await new wi().parseAsync(await o.arrayBuffer(),"");s.updateMatrixWorld(!0);const n={};return s.traverse(a=>{if(!a.isMesh)return;const i=a.parent&&a.parent!==s&&a.parent.name?a.parent:a,l=Or(a.geometry).applyMatrix4(a.matrixWorld);(n[i.name]??=[]).push({finish:a.material.name,geometry:l}),a.material.dispose()}),n}function Br(){const e=new ga,t=new ut(new xs(50,32,20),new Oe({side:va,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;
        void main(){
          float h=normalize(d).y;
          vec3 sky=mix(vec3(.80,.93,1.),vec3(.16,.44,.92),smoothstep(0.,.85,h));
          vec3 ground=mix(vec3(.62,.52,.52),vec3(.20,.17,.28),smoothstep(0.,-.7,h));
          gl_FragColor=vec4(mix(ground,sky,smoothstep(-.05,.05,h))*.95,1.);
        }`}));e.add(t);const o=(s,n,a,i,l,u,z)=>{const f=new ut(new dt(s,n),new Ht({color:new ke(z).multiplyScalar(u),side:yo}));f.position.set(a,i,l),f.lookAt(0,0,0),e.add(f)};return o(22,15,-18,30,16,11,16774364),o(5,30,32,14,4,5,12576511),o(30,4,0,13,-36,4,16770036),e}function jr(e,t,o){const s=o.quality==="low",n=new mi({canvas:e,context:t});n.toneMapping=ma,n.toneMappingExposure=1.02,n.info.autoReset=!1;const a=new ga;a.background=new ke(8445695),a.fog=new gi(12380671,75,190);const i=new vi(n),l=Br(),u=i.fromScene(l,.02,.1,100);l.traverse(b=>{b.geometry?.dispose(),b.material?.dispose()}),i.dispose(),a.environment=u.texture,a.environmentIntensity=.72;const z=new bi(15333119,16765670,.95),f=new zn(16773324,2.5),g=new zn(10541823,.7);g.position.set(4,5,-10),f.castShadow=n.shadowMap.enabled=!s,n.shadowMap.type=yi,f.shadow.mapSize.setScalar(2048),Object.assign(f.shadow.camera,{left:-26,right:26,top:30,bottom:-26,near:.4,far:118}),f.shadow.camera.updateProjectionMatrix(),f.shadow.normalBias=.03,f.shadow.bias=-2e-4,f.shadow.intensity=.72,a.add(z,f,f.target,g);let p,L,A;s||(p=new Lr(n,new Bo(1,1,{type:jo,samples:4})),L=new Pr(a,null),A=new bo(new et(1,1),.42,.5,1),p.addPass(L),p.addPass(A),p.addPass(new Er));let C;return{gpu:n,scene:a,light(b){const S=Math.round((b+9)/2)*2;f.position.set(-20,40,16-S),f.target.position.set(0,0,-S)},resize(b,S,r){const x=[b,S,r].join();C!==x&&(C=x,n.setPixelRatio(r),n.setSize(b,S,!1),p?.setPixelRatio(r),p?.setSize(b,S))},warm(b){const S=[];a.traverse(r=>{S.push([r,r.visible,r.count,r.frustumCulled]),r.visible=!0,r.isInstancedMesh&&!r.count&&(r.count=1),r.isMesh&&(r.frustumCulled=!1)}),this.render(b);for(const[r,x,Z,H]of S)r.visible=x,r.isInstancedMesh&&(r.count=Z),r.frustumCulled=H},render(b){if(n.info.reset(),!p)return n.render(a,b);L.camera=b,p.render()},dispose(){u.dispose(),f.shadow.dispose(),A?.dispose(),p?.dispose(),n.dispose()}}}const Ts={mist:{value:new ke},candy:{value:0},night:{value:0}},No=`
  uniform vec3 mist;
  uniform float candy, night;
  vec3 airColor(float up) {
    float h=max(up,0.);
    vec3 zenith=mix(vec3(.018,.24,.81),vec3(.39,.19,.84),candy);
    vec3 middle=mix(vec3(.04,.697,1.),vec3(.985,.426,.733),candy);
    zenith=mix(zenith,vec3(.075,.018,.29),night);
    middle=mix(middle,vec3(.29,.12,.677),night);
    vec3 col=mix(mist,middle,smoothstep(-.075,.225,h));
    col=mix(col,zenith,smoothstep(.175,.78,h));
    return mix(mist,col,smoothstep(-.04,.072,up));
  }
`,Ur=`
  varying vec3 ray;
  void main() {
    ray=position;
    vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
    gl_Position=p.xyww;
  }
`,Dr=`
  varying vec3 ray;
  uniform sampler2D deck;
  uniform float painted, time, portrait;
  ${No}

  // Solar pinwheel, rainbow bridge, then a giant gas planet as the racer
  // climbs through the last district. Coordinates live on the celestial
  // sphere rather than in screen space so the camera can bank freely.
  vec3 skyLight(vec3 d) {
    float h=max(d.y,0.);
    vec3 col=airColor(d.y);
    float drift=time*.006;
    vec2 uv=.5+mat2(cos(drift),sin(drift),-sin(drift),cos(drift))*vec2(d.x,-d.z)*.465/(1.+h);
    vec3 cloud=texture2D(deck,uv).rgb;
    float cover=smoothstep(.34,.85,cloud.r)*painted*smoothstep(.055,.32,h);
    vec3 tint=mix(vec3(1.),vec3(1.28,.837,.933),candy);
    tint=mix(tint,vec3(.60,.28,.94),night);
    col=mix(col,cloud*tint,cover*(.8-.5*night));
    vec2 p=d.xy;
    vec2 sun=p-vec2(-.525+.353*portrait,.185+.096*portrait);
    float dist=length(sun);
    float spokes=cos(atan(sun.y,sun.x+.00001)*26.+time*.21);
    float light=1.-night;
    col+=vec3(.17,.12,.055)*smoothstep(.15,.95,spokes)*.7*light*(1.-smoothstep(.04,.53,dist));
    col=mix(col,vec3(1.,.924,.62),(.51*exp(-dist*8.)+.44*exp(-dist*26.))*light);
    col=mix(col,vec3(1.,1.,.94),(1.-smoothstep(.045,.049,dist))*light);
    if(candy>.001) {
      float arc=(length(p-vec2(.313,-.244))-.616)*14.;
      vec3 rainbow=.74+.26*cos(arc*6.2+vec3(0.,-1.95,-4.1));
      float band=smoothstep(.0,.07,arc)*(1.-smoothstep(.95,1.,arc));
      col=mix(col,rainbow,band*(.86-.4*cover)*candy);
    }
    if(night>.001) {
      vec2 cell=p*31.;
      vec2 idx=floor(cell);
      float star=fract(sin(dot(idx,vec2(68.153,71.895)))*1248.59);
      vec2 s=abs(fract(cell)-vec2(star*.73+.14,fract(star*5.17)*.72+.13));
      float shine=1.-smoothstep(.0,.23,max(s.x,s.y)+min(s.x,s.y)*4.);
      col+=vec3(.87,.98,1.)*shine*smoothstep(.73,.81,star)*(.82+.18*sin(time*2.+star*134.))*night;
      vec2 center=p-vec2(-.151+.047*portrait,.164+.072*portrait);
      vec2 q=mat2(.935,.354,-.354,.935)*center/(.096-.032*portrait);
      float rr=dot(q,q);
      float r=length(q*vec2(1.,3.79));
      float ring=smoothstep(1.18,1.23,r)*(1.-smoothstep(1.94,2.,r));
      ring*=.44+.56*step(.16,fract(r*5.));
      vec3 rings=mix(vec3(.48,1.,1.),vec3(1.,.757,.464),smoothstep(1.22,1.45,r));
      vec3 gas=col+vec3(.36,.115,.315)*exp(-rr*.5);
      float z=sqrt(max(0.,1.-rr));
      float strip=q.y+.088*z+.024*sin(6.*q.x+time*.51);
      vec3 body=mix(vec3(.922,.218,.473),vec3(1.,.908,.511),.47+.32*sin(strip*16.)+.21*sin(strip*29.));
      float facing=dot(vec3(q,z),vec3(-.71,.64,.27));
      body=mix(body,vec3(.365,.189,.738),1.-smoothstep(-.36,.02,facing));
      body+=vec3(.174,.147,.23)*pow(1.-z,3.);
      gas=mix(gas,rings,ring);
      gas=mix(gas,body,1.-smoothstep(.964,1.025,rr));
      if(q.y<0.)gas=mix(gas,rings,ring);
      col=mix(col,gas,night);
    }
    return mix(mist,col,smoothstep(-.04,.072,d.y));
  }
  void main() {
    gl_FragColor=sRGBTransferEOTF(vec4(skyLight(normalize(ray)),1.));
    #include <colorspace_fragment>
  }
`,Ir=`
  varying float height,light,crease,rim;
  varying vec3 airRay;
  void main() {
    vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);
    vec3 n=normalize(mat3(instanceMatrix)*normal);
    airRay=w.xyz-cameraPosition;
    height=clamp(position.y*2.4,0.,1.);
    light=dot(n,normalize(vec3(-.5,.83,.23)));
    crease=color.r;
    rim=clamp(-dot(n,normalize(airRay)),0.,1.);
    gl_Position=projectionMatrix*viewMatrix*w;
  }
`,Gr=`
  varying float height,light,crease,rim;
  varying vec3 airRay;
  ${No}
  void main() {
    float up=normalize(airRay).y;
    float c=clamp(.34+.40*light+.36*height,0.,1.)*mix(.42,1.,crease);
    vec3 shade=mix(vec3(.47,.73,.97),vec3(.80,.47,.87),candy);
    vec3 mid=mix(vec3(.84,.95,1.),vec3(1.,.78,.86),candy);
    vec3 tip=mix(vec3(1.,1.,.985),vec3(1.,.965,.86),candy);
    shade=mix(shade,vec3(.20,.12,.52),night);
    mid=mix(mid,vec3(.43,.24,.76),night);
    tip=mix(tip,vec3(.74,.55,.97),night);
    vec3 col=mix(shade,mid,smoothstep(.12,.58,c));
    col=mix(col,tip,smoothstep(.55,.92,c));
    // Thin edges let the sky through, and low banks sink into the haze.
    float thin=1.-smoothstep(.0,.30,rim);
    float sink=(1.-smoothstep(.02,.20,up))*.46+(1.-height)*.10;
    col=mix(col,airColor(up),clamp(max(thin*.5,sink),0.,1.));
    gl_FragColor=sRGBTransferEOTF(vec4(col,1.));
    #include <colorspace_fragment>
  }
`,jn=[[0,-66,4.5,62,.5],[2,-37,3.6,54,.55],[2,9,3.2,46,.5],[0,31,4.2,66,.6],[1,63,5,58,.5],[1,-48,17,42,1],[2,-12,21,34,1.15],[0,21,17.5,48,1],[1,54,19,46,1.1],[0,-72,29,50,1.5],[2,4,32,44,1.6],[0,42,31,56,1.5]],Ls=84,Un=[10284021,16762555,9270759].map(e=>new ke(e)),{smoothstep:Ps}=He;function Nr(e,t,o){const s=Ke(e,{fog:!1});return s.onBeforeCompile=n=>{Object.assign(n.uniforms,Ts,{time:o}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float time;varying float airUp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float tail=smoothstep(-1.5,-10.,position.x);
        float flag=smoothstep(3.6,4.4,position.y)*smoothstep(.8,-2.4,position.x)*(1.-tail);
        transformed.y+=tail*1.15*sin(time*1.9+position.x*.22);
        transformed.z+=flag*.30*sin(time*6.+position.x*3.);`).replace("#include <fog_vertex>","airUp=normalize(mvPosition.xyz*mat3(viewMatrix)).y;"),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float airUp;${No}`).replace("#include <fog_fragment>",`vec3 behind=airColor(airUp);
        ${t?"":"behind=sRGBTransferEOTF(vec4(behind,1.)).rgb;"}
        gl_FragColor.rgb=mix(gl_FragColor.rgb,behind,.15);`)},s}function Hr(e,t){const o=new At;o.name="Sky",e.add(o);const s=t.quality==="low";let n=!1;const a=new ke,i={...Ts,portrait:{value:0},time:{value:0},painted:{value:0},deck:{value:null}},l=new ut(new Mi(2,2,2),new Oe({side:va,vertexShader:Ur,fragmentShader:Dr,depthWrite:!1,uniforms:i}));l.frustumCulled=!1,l.renderOrder=100,o.add(l);const u="./",z=new fn().load(u+"skies/cirrus.webp",r=>{if(n)return r.dispose();i.deck.value=r,i.painted.value=1},void 0,()=>{}),f=new Oe({vertexShader:Ir,fragmentShader:Gr,uniforms:i,vertexColors:!0}),g=[],p=[],L=new AbortController,A=s?128:172,C=s?jn.filter((r,x)=>x%3!==1):jn;let b;Bt(u+"arcade/sky/sky.glb",L.signal).then(r=>{const x=H=>r[H+(s?"_far":"")],Z=new Set;if(!n){b=new At;for(const H of x("Whale")){const N=Nr(H.finish,s,i.time);g.push(N),Z.add(H.geometry);const re=new ut(H.geometry,N);re.frustumCulled=!1,b.add(re)}o.add(b),["CloudA","CloudB","CloudC"].forEach((H,N)=>{const[{geometry:re}]=x(H),Y=C.filter(_=>_[0]===N),J=new Ot(re,f,Y.length);Z.add(re),J.frustumCulled=!1,J.instanceMatrix.setUsage(ct),p.push({mesh:J,rows:Y}),o.add(J)})}for(const H of Object.values(r))for(const{geometry:N}of H)Z.has(N)||N.dispose()}).catch(()=>{});const S=new Uo;return{update({camera:r,clock:x,run:Z}){const H=Math.max(0,Z.z+(Z.zoneOffset||0)),N=t.reduced?0:x,re=Math.floor((H+26)/300)%3,Y=(re+1)%3,J=Ps((H+26)%300,238,300),_=Ps(1/r.aspect,1,2.1);i.portrait.value=_,i.time.value=N,i.candy.value=re===1?1-J:Y===1?J:0,i.night.value=re===2?1-J:Y===2?J:0,a.copy(Un[re]).lerp(Un[Y],J),e.fog&&e.fog.color.copy(a),i.mist.value.copy(a).convertLinearToSRGB(),o.position.copy(r.position);const h=r.position.x*.16;for(const{mesh:y,rows:v}of p)v.forEach(([,M,T,m,O],j)=>{const R=M+O*(H*.011+N*.11),k=He.degToRad(He.euclideanModulo(R+Ls,Ls*2)-Ls),w=m*A/172;S.position.set(Math.sin(k)*A-h,Math.tan(He.degToRad(T))*A,-Math.cos(k)*A),S.rotation.y=-k,S.scale.set(w,w*(T>10?1:.82),w*.7),S.updateMatrix(),y.setMatrixAt(j,S.matrix)}),y.instanceMatrix.needsUpdate=!0;if(b){const y=N*.3+H*.009,v=Ps(H,0,35),M=s?.84:1.28;b.scale.setScalar((1.02+v*.2-_*.3)*M),b.position.set((28+(2+4*v)*Math.sin(y)-_*16+v*(13-_*11)-h)*M,(22+1.8*Math.cos(2.3*y)-r.position.y*.2+_*13-v*3)*M,-96*M),b.rotation.set(.05*Math.cos(y),-2.98+.14*Math.sin(y),.05*Math.sin(2.5*y),"YXZ")}},dispose(){n=!0,o.removeFromParent(),L.abort();for(const{mesh:r}of p)r.dispose(),r.geometry.dispose();b?.children.forEach(r=>r.geometry.dispose());for(const r of g)r.dispose();f.dispose(),z.dispose(),l.geometry.dispose(),l.material.dispose()}}}const eo=30,Dt=300,en=8,Wr=3,qr=14.1,Dn="./",ho=[{name:"Beach",base:"#b98f68",grade:"#cda781",line:"#e3d6bd",edge:"#94694c",sky:.6},{name:"Candy",base:"#d56f96",grade:"#e287a8",line:"#f3dcd2",edge:"#c9557f",sky:.6},{name:"Neon",base:"#282164",grade:"#322a78",line:"#4ec9ea",edge:"#1a1546",sky:.2}],In=e=>e<0?0:Math.floor(e*eo/Dt)%3,Vr=`
  varying vec2 vDeck;
  varying float vRow;
  uniform sampler2D grain;
  uniform vec3 deckBase, deckGrade, deckLine, deckEdge;
  vec3 deckColor, deckGlow;
  vec2 deckSlope;
  float deckRough;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453);
  }
  // Coverage of a stripe of half width h, at distance d from its middle.
  float stripe(float d, float h, float w) {
    return min(1., 2. * h / w) * clamp((h - abs(d)) / w + .5, 0., 1.);
  }
  float past(float d, float w) {
    return clamp(d / w + .5, 0., 1.);
  }

  #if WORLD == 0
  // Long sun-bleached boards, laid along the lane with staggered ends.
  void surface(vec2 p, vec2 w) {
    float b = p.x / .7 + .5, id = floor(b), u = (fract(b) - .5) * .7;
    float run = (p.y + 5. * floor(6. * hash(vec2(id, 3.)))) / 15.;
    float v = (fract(run) - .5) * 15.;
    float tone = hash(vec2(id, mod(floor(run), 2.)));
    vec2 at = vec2(p.x / 2.8, p.y / 10.) + tone * vec2(3.7, 9.1);
    vec4 g = textureGrad(grain, at, dFdx(p) / vec2(2.8, 10.), dFdy(p) / vec2(2.8, 10.));
    float side = .35 - abs(u), end = 7.5 - abs(v);
    float gap = max(stripe(side, .012, w.x), stripe(end, .012, w.y));
    deckColor = mix(deckBase, deckGrade, tone * .7 + .15) * (.86 + .28 * g.r);
    deckColor *= 1. - .5 * gap;
    deckRough = .6 + .3 * (g.r - .5) + .2 * gap;
    float near = clamp(.05 / w.x, 0., 1.);
    deckSlope = -near * vec2(sign(u) * .3, sign(v) * .2) * (1. - smoothstep(vec2(.01), vec2(.05), vec2(side, end)));
  }
  #elif WORLD == 1
  // One poured sheet of glaze with a slow, shallow swell.
  void surface(vec2 p, vec2 w) {
    const float k = .2094395;
    float warp = sin(p.y * k * 2. + 1.3 * sin(p.x * .31)) * 1.4;
    float swirl = .5 + .5 * sin(p.x * .55 + warp + .8 * sin(p.y * k));
    float cloud = texture2D(grain, p / vec2(14., 15.)).g;
    deckColor = mix(deckBase, deckGrade, smoothstep(.1, .9, swirl * .6 + cloud * .4));
    deckRough = .36 + .2 * (cloud - .5);
    deckSlope = .012 * vec2(cos(p.x * .9 + warp), cos(p.y * k * 3. + p.x * .4));
  }
  #else
  // Polished dark slabs. The thin joints are the only pattern.
  void surface(vec2 p, vec2 w) {
    vec2 size = vec2(7., 7.5);
    vec2 q = p / size + vec2(.5, 0.), id = floor(q);
    vec2 d = (.5 - abs(fract(q) - .5)) * size;
    float seam = max(stripe(d.x, .025, w.x), stripe(d.y, .025, w.y));
    float glint = max(stripe(d.x - .05, .012, w.x), stripe(d.y - .05, .012, w.y));
    float cloud = texture2D(grain, p / vec2(14., 15.)).g;
    deckColor = mix(deckBase, deckGrade, .25 + .5 * hash(vec2(id.x, mod(id.y, 4.))) + .5 * (cloud - .5));
    deckColor = deckColor * (1. - .6 * seam) + deckLine * glint * .05;
    deckRough = .34 + .1 * (cloud - .5) + .3 * seam;
    deckSlope = vec2(0.);
  }
  #endif

  void paintDeck() {
    vec2 p = vDeck, w = max(fwidth(p), vec2(1e-4));
    float a = abs(p.x);
    surface(p, w);
    deckGlow = vec3(0.);

    // Centre line: one long soft stroke per section.
    float stroke = past(12.5 - abs(p.y - 15.), max(w.y, .8));
    float centre = stroke * (stripe(p.x, .1, w.x) * CORE + exp(-p.x * p.x * 1.6) * HALO);
    // Lane edges, with a plain darker strip up to the rail.
    float outside = past(a - 13.05, w.x);
    float rim = stripe(a - 13.02, .09, w.x);
    deckColor = mix(deckColor, deckEdge * (.7 + .6 * dot(deckColor, vec3(.33)) / dot(deckBase, vec3(.33))), outside * .85);
    deckColor = mix(deckColor, deckLine, max(centre, rim * RIM));
    deckRough = mix(deckRough, .42, rim);
    // Contact shade where the deck meets the rail.
    deckColor *= 1. - .4 * smoothstep(13.3, 14.1, a);

    #if WORLD == 0
    // Start line, and the soft shade under the launch pad.
    float row = vRow + 5.04;
    if (abs(row) < 1.) {
      float wy = max(fwidth(vRow), 1e-4);
      float band = stripe(row, .5, wy) * (1. - outside);
      float check = mod(floor(p.x / .5) + floor(row / .5), 2.);
      deckColor = mix(deckColor, mix(deckLine * .8, vec3(.03, .04, .15), check), band);
      deckColor = mix(deckColor, deckLine * .8, stripe(abs(row) - .62, .05, wy) * (1. - outside));
      deckSlope *= 1. - band;
    }
    float foot = length(vec2(p.x, vRow - 2.5));
    deckColor *= .58 + .42 * smoothstep(4.3, 5.1, foot);
    #elif WORLD == 2
    // The lit tubes mirrored in the polish, their spill, and the violet sky
    // picked up at a glancing angle.
    float side = p.x - cameraPosition.x;
    side += side < 0. ? -.001 : .001;
    float tube = ((14.15 * sign(side) - p.x) / side * cameraPosition.y - .45) * 2.6;
    float away = max(0., 14.1 - a);
    vec3 up = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);
    float graze = 1. - abs(dot(normalize(vViewPosition), up));
    deckGlow = deckLine * (.12 * exp(-away * 1.3) + .18 * exp(-tube * tube));
    deckGlow += vec3(.075, .03, .2) * pow(graze, 3.) + deckLine * centre * .3;
    #endif
  }
`;function Qr(e,t,o){const{base:s,grade:n,line:a,edge:i,sky:l}=ho[e],u=new ba({envMap:o,envMapIntensity:l});return u.name="Deck "+ho[e].name,u.defines={...u.defines,WORLD:e,CORE:[".5",".45",".45"][e],HALO:[".08",".09",".05"][e],RIM:[".85",".8",".35"][e]},u.customProgramCacheKey=()=>"frenzy-deck-"+e,u.onBeforeCompile=z=>{Object.assign(z.uniforms,{grain:t,deckBase:{value:new ke(s)},deckGrade:{value:new ke(n)},deckLine:{value:new ke(a)},deckEdge:{value:new ke(i)}}),z.vertexShader=z.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vDeck;
varying float vRow;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vDeck = vec2(position.x, ${eo/2}. - position.z);
        vRow = (instanceMatrix * vec4(position, 1.)).z;`);const f=(g,p)=>{z.fragmentShader=z.fragmentShader.replace(`#include <${g}>`,`#include <${g}>
${p}`)};f("common",Vr),f("color_fragment",`paintDeck();
diffuseColor.rgb = deckColor;`),f("roughnessmap_fragment","roughnessFactor = deckRough;"),f("normal_fragment_maps","normal = normalize((viewMatrix * vec4(-deckSlope.x, 1., deckSlope.y, 0.)).xyz);"),f("emissivemap_fragment","totalEmissiveRadiance += deckGlow;"),f("lights_fragment_end","reflectedLight.directSpecular *= .04;")},u}function Zr(e,t,o,s){const n=new Map;for(const[l,u]of Object.entries(t))for(const z of u)n.has(z.finish)||n.set(z.finish,[]),n.get(z.finish).push({name:l,geometry:z.geometry});const a=[...n].map(([l,u])=>{let z=0,f=0;for(const{geometry:C}of u)z+=C.attributes.position.count,f+=C.index.count;const g=Ke(l);s&&g.clearcoat&&(g.clearcoat=0);const p=new xa(o,z,f,g);p.name="Track "+l;const L={};for(const{name:C,geometry:b}of u)L[C]=p.addGeometry(b),b.dispose();const A=Object.values(L)[0];for(let C=0;C<o;C++)p.setVisibleAt(p.addInstance(A),!1);return p.castShadow=p.receiveShadow=!s&&l!=="glow",p.frustumCulled=!1,e.add(p),{mesh:p,ids:L}}),i=Array(o).fill(null);return{show(l,u){if(i[l]!==u){i[l]=u;for(const{mesh:z,ids:f}of a){const g=u?f[u]:void 0;z.setVisibleAt(l,g!==void 0),g!==void 0&&z.setGeometryIdAt(l,g)}}},move(l,u){for(const{mesh:z}of a)z.setMatrixAt(l,u)},dispose(){for(const{mesh:l}of a)l.material.dispose(),l.dispose()}}}const gt=3;function Xr(e,t){const o=t?256:512,s=t?90:180,n=document.createElement("canvas");n.width=o,n.height=s*gt;const a=new dn(n);a.colorSpace=Ma,a.anisotropy=8;const i=new Io,l=new Wt(new Float32Array(gt*12),3).setUsage(ct),u=[],z=[];for(let L=0;L<gt;L++){const A=1-L/gt,C=1-(L+1)/gt;u.push(0,A,1,A,0,C,1,C),z.push(...[0,2,1,1,2,3].map(b=>b+L*4))}i.setAttribute("position",l),i.setAttribute("uv",new Ft(u,2)),i.setIndex(z);const f=new Ht({map:a}),g=new ut(i,f);g.name="Track numbers",g.frustumCulled=!1,e.add(g);const p=new be;return{print(L,A,C){const b=n.getContext("2d");b.setTransform(o/512,0,0,s/180,0,L*s);const S=b.createLinearGradient(0,0,0,180);S.addColorStop(0,"#2c3680"),S.addColorStop(1,"#1a1f56"),b.fillStyle=S,b.fillRect(0,0,512,180);const r=A.toLocaleString("en-US");let x=142;const Z=_=>{b.font=`${x*_}px "Lilita One", "Arial Black", sans-serif`},H=()=>{Z(.66);const _=b.measureText(C).width;return Z(1),[b.measureText(r).width,x*.16,_]},N=_=>_.reduce((h,y)=>h+y);x*=Math.min(1,452/N(H()));const re=H(),Y=256-N(re)/2,J=90+x*.35;b.fillStyle="#fff6e2",b.fillText(r,Y,J),Z(.66),b.fillStyle="#ffc94d",b.fillText(C,Y+re[0]+re[1],J),a.needsUpdate=!0},place(L,A){for(let C=0;C<4;C++)p.set(C%2?1.93:-1.93,C<2?4.83:3.37,.17),A?p.applyMatrix4(A):p.setScalar(0),l.setXYZ(L*4+C,p.x,p.y,p.z);l.needsUpdate=!0},dispose(){i.dispose(),f.dispose(),a.dispose()}}}const gs=en*2,vs=gs+2,tn=vs+1,on=tn+1,Kr=on+gt,Yr=new be(0,1,0);function Jr(e,t){const o=t.quality==="low",s=new At;s.name="Frenzy · Track",e.add(s);const n=new AbortController,a=new ya(new Uint8Array([128,128,128,255]),1,1);a.needsUpdate=!0;const i={value:a};let l=new fn().load(Dn+"arcade/track/deck.webp",m=>{if(!l)return m.dispose();m.wrapS=m.wrapT=wa,m.anisotropy=o?2:8,m.needsUpdate=!0,i.value=m});const u=new dt(qr*2,eo).rotateX(-Math.PI/2),z=ho.map((m,O)=>{const j=new Ot(u,Qr(O,i,e.environment),en);return j.name="Deck "+ho[O].name,j.receiveShadow=!0,j.frustumCulled=!1,j.count=0,s.add(j),j}),f=new Fe,g=new qt,p=new be,L=new be(1,1,1),A=(m,O,j,R=0)=>f.compose(p.set(m,O,j),g.setFromAxisAngle(Yr,R),L);let C,b,S,r,x,Z,H=[];function N(m){const{PadLight:O,PadLightFar:j,...R}=m,k=o?j:O;for(const E of Object.keys(R))o&&R[E+"Far"]&&delete R[E];C=Zr(s,R,Kr,o),b=Xr(s,o),S=new ut(k[0].geometry,Ke("glow")),S.position.z=2.5,s.add(S),C.move(tn,A(0,0,2.5)),r=Z=void 0,H=Array.from({length:gt},()=>({index:null}));for(let E=0;E<gt;E++)b.place(E,null);const w=()=>H.forEach(E=>E.index=null);document.fonts?.load('64px "Lilita One"').then(w,w)}Bt(Dn+"arcade/track/track.glb",n.signal).then(m=>{if(!n.signal.aborted)return N(m);for(const O of Object.values(m).flat())O.geometry.dispose()}).catch(m=>{n.signal.aborted||console.warn("Track models unavailable",m.message)});const re=(m,O)=>o||O?m+"Far":m;function Y(m,O){const j=Math.floor((m-20)/eo);if(!(j===r&&O===x)){r=j,x=O,Z=void 0;for(const R of z)R.count=0;for(let R=0;R<en;R++){const k=-(j+R+.5)*eo,w=In(j+R+O/eo),E=z[w];if(E.setMatrixAt(E.count++,A(0,0,k)),!!C)for(const c of[0,1]){const d=R*2+c;C.show(d,re(ho[w].name+"Rail",R>=Wr)),C.move(d,A(0,0,k,c*Math.PI))}}for(const R of z)R.visible=R.count>0,R.instanceMatrix.needsUpdate=!0}}function J(m,O){const j=Math.floor((m-18)/Dt)+1,R=j*Dt-m,k=j>0&&R<190?j*2+(R>70):0;if(k===Z)return;if(Z=k,!k){for(let E=0;E<2;E++)C.show(gs+E,null);return C.show(vs,null)}const w=ho[In((j*Dt+O)/eo)];for(const E of[0,1])C.show(gs+E,re(w.name+"Gate",R>70)),C.move(gs+E,A(E?-15.75:15.75,.03,-j*Dt,E*Math.PI));C.show(vs,"Sill"),C.move(vs,A(0,0,-j*Dt))}const _=t.units==="m",h=_?100:300*.3048;function y({z:m,distance:O,warpMeters:j=0,warp:R}){if(R)return;const k=Math.floor((m-12)/h)+1;for(let w=0;w<gt;w++){const E=k+w,c=(E%gt+gt)%gt,d=H[c];let P=E*h;const D=Math.round(P/Dt)*Dt;Math.abs(P-D)<5&&(P=D-5);const G=E>0&&P-m<195;if(C.show(on+c,G?re("Sign",P-m>45):null),d.index===E&&d.warped===j&&d.visible===G)continue;if(Object.assign(d,{index:E,warped:j,visible:G}),!G){b.place(c,null);continue}A(16,.03,-P,-.24),C.move(on+c,f),b.place(c,f);const F=(O??m+j)+E*h-m;b.print(c,Math.round(_?F:F/.3048),_?"m":"ft")}}const v=new ke("#3fe0cf"),M=new ke("#ff9a2e");function T(m,O,j,R){const k=m.z<25;if(S.visible=k,C.show(tn,k?re("Pad"):null),!k)return;const w=j==="charging"?R:0,E=t.reduced?1:.94+.06*Math.sin(O*(2.4+w*6));S.material.color.lerpColors(v,M,w).multiplyScalar(E*(1.15+w*1.6))}return{update({run:m,clock:O,phase:j,power:R=0}){const k=m.zoneOffset||0;Y(m.z,k),C&&(J(m.z,k),y(m),T(m,O,j,R))},dispose(){n.abort(),s.removeFromParent(),u.dispose();for(const m of z)m.material.dispose(),m.dispose();C?.dispose(),b?.dispose(),S?.geometry.dispose(),S?.material.dispose(),a.dispose(),l.dispose(),l=null}}}const{PI:yn,sin:ro,cos:Fs,round:ec,hypot:Zo}=Math,tc=yn*2,Gn=900,sn=-.85,Nn=58,oc={Cove:{coast:[[0,0,10.5,0]],palms:[[-2.4,1.2,-3,1.12,10,0],[1.6,1.24,-4.4,.9,165,4],[-5.8,.98,.4,.74,30,6]]},Atoll:{coast:[[0,0,6.2,0]],palms:[[-.9,.94,-.9,.95,172,3],[1.3,1.02,-.4,.76,8,8]]},Cliffs:{coast:[[0,-2,10.4,1],[-12,3,7.4,1],[10,5,6.7,1]],palms:[[-2.4,25.4,-.6,.85,15,0],[2.8,25.4,-1.3,.66,160,5]]},Arch:{coast:[[-10.6,0,6,1],[11.6,0,6,1]],palms:[[-5.6,15.8,.6,.86,20,4]]},Light:{coast:[[0,0,11.5,0]],palms:[[6,.7,-2.6,.8,190,4]]},Pier:{coast:[[0,0,12,0]],palms:[]},Boat:{coast:[[0,0,1.5,1]],palms:[],drift:!0},Gateau:{coast:[[0,0,9.3,1]],palms:[]},Lollies:{coast:[[0,0,7,1]],palms:[]},Cones:{coast:[[0,0,7,1]],palms:[]},Donut:{coast:[[0,0,8.5,1]],palms:[]},Gumdrops:{coast:[[-3.6,-.6,5.2,1],[4.4,-1.6,4,1],[2,3.6,2.6,1]],palms:[]},Uptown:{coast:[[0,0,10.5,2]],palms:[]},Portal:{coast:[[0,0,10.5,2]],palms:[]},Arcade:{coast:[[0,0,7.5,2]],palms:[]},Donuts:{coast:[[0,0,7.5,2]],palms:[]},Needle:{coast:[[0,0,7,2]],palms:[]},Crystal:{coast:[[0,0,2.9,1]],palms:[]}},Hn=[{file:"beach",places:[["Atoll",-31,26,.3],["Cove",37,36,-.15],["Pier",-45,68,.3],["Light",46,98,-.25],["Cliffs",-104,84,.3,1.15],["Boat",-62,112,.9,1.5],["Cove",-39,134,.2,1.05],["Arch",72,158,-.35,1.1],["Atoll",32,168,2.6],["Cliffs",-64,196,.25],["Boat",56,206,-.7,1.4],["Cove",39,232,-.1],["Atoll",-32,250,1.1],["Cliffs",84,274,-.35,1.05],["Boat",-66,276,.6,1.5]]},{file:"candy",places:[["Lollies",-33,322,.35],["Gateau",39,340,-.2],["Gumdrops",-70,352,.2,1.7],["Cones",-35,388,.25,1.1],["Donut",36,404,-.3,1.05],["Gateau",92,418,.4,2],["Gateau",-41,448,.9],["Lollies",34,466,-.3,1.05],["Gateau",-98,470,.2,2.1],["Donut",-36,508,.5],["Cones",36,526,-.25,1.15],["Gumdrops",76,540,-.4,1.8],["Lollies",-34,566,.4,1.05],["Gateau",84,590,.1,1.5]]},{file:"city",places:[["Crystal",-27,612,.2],["Arcade",37,630,-.35],["Uptown",-44,652,.22],["Portal",92,668,-.3,1.45],["Needle",52,694,-.3],["Donuts",-36,712,.38],["Uptown",-100,728,.3,1.5],["Crystal",27,734,-.3],["Portal",44,768,-.25],["Arcade",-37,786,.35],["Uptown",104,812,-.3,1.45],["Needle",-66,830,.3,.95],["Donuts",37,838,-.38],["Crystal",-27,852,.1],["Portal",-96,884,.3,1.4]]}],jt={x:-45,z:68,turn:.3,hub:18,radius:14},sc=[16734830,16758830,3528356,8023039,16744261,4178687],Wn=[[30,66,1,0],[32.5,62,1,.07],[-31,168,-1,.5],[-33.5,172,-1,.57]],nc=`
  varying vec2 sea;
  varying vec3 airRay;
  void main(){
    vec4 w=modelMatrix*vec4(position,1.);
    sea=w.xz;
    airRay=w.xyz-cameraPosition;
    gl_Position=projectionMatrix*viewMatrix*w;
  }`,ac=`
  varying vec2 sea;
  varying vec3 airRay;
  uniform float seconds,district;
  uniform vec4 coasts[COASTS];
  uniform vec2 turns[COASTS];
  ${No}
  float wash(vec2 p){
    return sin(p.x+sin(p.y*.73+1.7))*sin(p.y*1.13+sin(p.x*.61));
  }
  // Metres to the nearest shoreline. Same outline as shore() in land.py.
  float coast(vec2 p){
    float best=60.;
    for(int i=0;i<COASTS;i++){
      vec4 c=coasts[i];
      if(c.z<=0.)break;
      vec2 o=p-c.xy, t=turns[i];
      vec2 q=vec2(o.x*t.x-o.y*t.y,-o.x*t.y-o.y*t.x);
      float l=max(length(q),.001);
      if(l-c.z*1.6>best)continue;
      float d;
      if(c.w>1.5){
        vec2 b=abs(q)-c.z+1.;
        d=length(max(b,0.))+min(max(b.x,b.y),0.)-1.;
      }else{
        float f=1.;
        if(c.w<.5){
          vec2 a=q/l;
          float c2=a.x*a.x-a.y*a.y,s2=2.*a.x*a.y;
          float c3=c2*a.x-s2*a.y,s3=s2*a.x+c2*a.y;
          float s5=s2*c3+c2*s3;
          f+=.07*(s2*.5403+c2*.8415)+.05*(s3*-.5885+c3*.8085)+.03*s5;
        }
        d=l-c.z*f;
      }
      best=min(best,d);
    }
    return best;
  }
  void main(){
    float lane=mod(district-sea.y,900.);
    float sweet=smoothstep(282.,318.,lane)*(1.-smoothstep(582.,618.,lane));
    float neon=smoothstep(582.,618.,lane)*(1.-smoothstep(870.,900.,lane));
    vec3 deep=mix(vec3(.004,.205,.60),vec3(.80,.13,.33),sweet);
    deep=mix(deep,vec3(.022,.010,.125),neon);
    vec3 body=mix(vec3(.010,.42,.83),vec3(.96,.27,.47),sweet);
    body=mix(body,vec3(.060,.026,.29),neon);
    vec3 shoal=mix(vec3(.10,.86,.80),vec3(1.,.62,.70),sweet);
    shoal=mix(shoal,vec3(.10,.30,.78),neon);

    float t=seconds;
    float range=length(airRay);
    vec3 eye=-airRay/range;
    float fine=1.-smoothstep(28.,95.,range);
    vec2 p=sea;
    // Slow rolling swell, then cross chop that fades before it can shimmer.
    vec2 a=vec2(.21,.37),b=vec2(-.33,.24),c=vec2(1.17,.62),d=vec2(-.71,1.43);
    float pa=dot(p,a)+t*.9,pb=dot(p,b)+t*.7;
    float pc=dot(p,c)+t*1.7+sin(pa),pd=dot(p,d)+t*2.1+sin(pb)*1.3;
    vec2 slope=.10*(a*cos(pa)+b*cos(pb))+fine*.055*(c*cos(pc)+d*cos(pd));
    vec3 n=normalize(vec3(-slope.x,1.,-slope.y));
    float swell=.5+.25*(sin(pa)+sin(pb));
    float patches=.5+.5*wash(p*.062+t*.02);
    vec3 col=mix(deep,body,.30+.42*swell*(.6+.4*patches)+.22*patches);

    // Lit wave backs drawn as soft broken strokes.
    float stroke=sin(pc*.9+wash(p*.35)*1.6)*.5+sin(pd*.55)*.5;
    col=mix(col,mix(body,shoal,.55),fine*.34*smoothstep(.50,1.,stroke)*(1.-.45*sweet));

    float edge=coast(p);
    float wobble=.30*wash(p*.9+vec2(t*.35,-t*.22))+.14*sin(pc);
    float near=max(edge,0.);
    col=mix(col,shoal,.92*exp(-near/3.1));
    // A solid lip of foam, then two lines that roll in and dissolve.
    float foam=1.-smoothstep(.16,.50,edge+wobble*.8);
    float roll=fract(near*.24+t*.13);
    float lace=smoothstep(-.35,.35,wash(p*1.7+t*.3));
    foam=max(foam,smoothstep(.74,.82,roll)*(1.-smoothstep(.86,.97,roll))*lace*(1.-smoothstep(1.2,5.4,near))*.85);
    float rail=abs(p.x)-17.;
    foam=max(foam,(1.-smoothstep(.10,.34,rail+wobble*.5))*step(-2.,rail)*.7);
    vec3 froth=mix(vec3(.90,1.,1.),vec3(1.,.93,.90),sweet);
    froth=mix(froth,vec3(.20,1.15,1.35),neon);
    col=mix(col,froth*.92,foam*(.94-.2*neon));

    // Grazing views pick up the sky. Sun and neon leave broken glitter.
    float facing=clamp(dot(n,eye),0.,1.);
    float fresnel=.02+.98*pow(1.-facing,5.);
    vec3 mirror=sRGBTransferEOTF(vec4(airColor(.16+.3*slope.x),1.)).rgb;
    col=mix(col,mirror,fresnel*(.62-.34*sweet)*(1.-foam));
    vec3 sun=normalize(vec3(-.52,.21,-.83));
    vec3 ripple=normalize(vec3(-slope.x*3.1,1.,-slope.y*3.1));
    float glint=max(dot(reflect(-eye,ripple),sun),0.);
    float sparkle=smoothstep(.55,1.,wash(p*vec2(2.3,3.7)+vec2(t*1.3,-t*.9))*wash(p*1.9-t*.7)+.25);
    col+=vec3(1.,.93,.74)*(pow(glint,22.)*.16+pow(glint,80.)*sparkle*1.9)*(1.-neon);
    if(neon>.001){
      float streak=smoothstep(.25,1.,wash(vec2(p.x*.42,p.y*.085+t*.05)))*(.55+.45*sin(pc));
      vec3 sign=mix(vec3(1.,.10,.62),vec3(.05,.80,1.),smoothstep(-.4,.4,sin(p.x*.13+p.y*.021)));
      col+=sign*streak*neon*.30*fine;
      col+=sign*.34*neon*exp(-near/2.4);
    }
    vec3 behind=airColor(airRay.y/range);
    #ifndef DIRECT
      col=mix(col,sRGBTransferEOTF(vec4(behind,1.)).rgb,smoothstep(38.,178.,range));
    #endif
    gl_FragColor=vec4(col,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #ifdef DIRECT
      // Low quality draws straight to the screen, where the sky skips tone mapping.
      gl_FragColor.rgb=mix(gl_FragColor.rgb,behind,smoothstep(34.,140.,range));
    #endif
  }`;function ic(e,t){const o={...Ts,district:{value:0},seconds:{value:0},coasts:{value:Array.from({length:e},()=>new ka)},turns:{value:Array.from({length:e},()=>new et(1,0))}},s=new ut(new dt(520,300).rotateX(-yn/2),new Oe({uniforms:o,defines:{COASTS:e,...t&&{DIRECT:1}},vertexShader:nc,fragmentShader:ac}));return s.position.y=sn,s.frustumCulled=!1,s}function rc(e,t){return e.onBeforeCompile=o=>{Object.assign(o.uniforms,Ts),o.vertexShader=o.vertexShader.replace("#include <fog_pars_vertex>","varying vec3 airRay;").replace("#include <fog_vertex>","airRay=mvPosition.xyz*mat3(viewMatrix);"),o.fragmentShader=o.fragmentShader.replace("#include <fog_pars_fragment>",`varying vec3 airRay;${No}`).replace("#include <fog_fragment>",`float range=length(airRay);
        vec3 behind=airColor(airRay.y/range);
        ${t?"":"behind=sRGBTransferEOTF(vec4(behind,1.)).rgb;"}
        gl_FragColor.rgb=mix(gl_FragColor.rgb,behind,smoothstep(${t?"30.,132.":"34.,182."},range));`)},e}const bs=new be,cc=new be,lc=new qt,fc=new Sa;function Xt(e,t,o,s,n=1,a=0,i=0,l=0){return e.compose(bs.set(t,o,s),lc.setFromEuler(fc.set(l,a,i,"YXZ")),cc.set(n,n,n))}function dc(e,t={}){const o=t.quality==="low",s=o?130:184,n=new At;n.name="Scenery",e.add(n);const a=ic(o?5:10,o);n.add(a);const i=new AbortController,l=new Map,u=new Map,z=[];let f=!1,g=!0,p;function L(R,k){const w=k&&R!=="glow"?"far":R;if(!l.has(w)){const E=w==="far"?Ke("matte",{roughness:.66}):Ke(R);l.set(w,rc(E,o))}return l.get(w)}function A(R,k,w,E){u.has(R)||u.set(R,{items:[],lods:[null,null],shown:[[],[]]}),u.get(R).items.push({matrix:k,z:w,drift:E,x:k.elements[12],far:!0})}for(const{places:R}of Hn)for(const[k,w,E,c=0,d=1]of R){const{coast:P,palms:D,drift:G}=oc[k],F=Xt(new Fe,w,sn,-E,d,c);A(k,F,E,G?E*1.7:0);for(const[B,Q,ne,ie,X,V]of D){const de=Xt(new Fe,B,Q,ne,ie,He.degToRad(X),He.degToRad(V)),ce=F.clone().multiply(de);A("Palm",ce,-ce.elements[14],0)}for(const[B,Q,ne,ie]of P)bs.set(B,0,Q).applyMatrix4(F),z.push({x:bs.x,z:-bs.z,r:ne*d,kind:ie,turn:c})}const C=[];function b(R,k,w){const E=new Vt(new Float32Array(w*16),16);return E.setUsage(ct),R.map(c=>{const d=new Ot(c.geometry,L(c.finish,k),1);return d.instanceMatrix=E,d.count=0,d.frustumCulled=!1,c.finish==="glass"&&(d.renderOrder=3),n.add(d),C.push(d),d})}function S(R){for(const[w,E]of u){if(!R[w])continue;const c=o?[null,R[w+"_far"]]:[R[w],R[w+"_far"]],d=new Qs;for(const{geometry:P}of c[1])P.computeBoundingBox(),d.union(P.boundingBox);for(const P of E.items)P.bounds=d.clone().applyMatrix4(P.matrix).expandByScalar(4),P.reach=Zo(d.max.x-d.min.x,d.max.z-d.min.z)*.5;E.lods=c.map((P,D)=>P&&b(P,D===1,E.items.length))}R.Rim&&(p=["","_far"].map((w,E)=>{if(o&&E===0)return null;const c=b(R["Rim"+w],E===1,1),d=b(R["Cabin"+w],E===1,16),P=new Vt(new Float32Array(48),3);for(let D=0;D<16;D++)new ke(sc[D%6]).toArray(P.array,D*3);for(const D of d)(D.material.name!=="satin"||E===1)&&(D.instanceColor=P);return{rim:c,cabins:d}})),R.Dolphin&&(r=b(o?R.Dolphin_far:R.Dolphin,o,Wn.length));const k=new Set(n.children.map(w=>w.geometry));for(const w of Object.values(R))for(const{geometry:E}of w)k.has(E)||E.dispose();g=!0}let r;(async()=>{for(const{file:R}of Hn){const k=`./arcade/land/${R}.glb`,w=await Bt(k,i.signal);if(f){for(const E of Object.values(w))for(const c of E)c.geometry.dispose();return}S(w)}})().catch(R=>{f||console.warn("Scenery unavailable",R.message)});const x=new ki,Z=new Fe,H=new Qs,N=new be,re=new qt,Y=new Fe,J=new Fe,_=new Fe;let h,y,v=-1/0;const M=(R,k)=>Gn*ec((k-R)/Gn);function T(R,k){for(const w of R)w.count=k,w.visible=k>0;k&&(R[0].instanceMatrix.needsUpdate=!0)}function m(R,k,w){const E=R+k;for(const D of u.values())if(D.shown[0].length=D.shown[1].length=0,!!D.lods[1]){for(const G of D.items){const F=M(G.z,E)-k,B=G.z+F-R;if(B<-12-G.reach||B>s+G.reach||w&&(H.copy(G.bounds),H.min.z-=F,H.max.z-=F,!x.intersectsBox(H)))continue;const Q=Zo(G.x-N.x,G.z+F+N.z)-G.reach*.7;G.far=o||Q>(G.far?Nn:Nn+5),G.offset=F,D.shown[G.far?1:0].push(G)}D.lods.forEach((G,F)=>{if(!G)return;const{array:B}=G[0].instanceMatrix;D.shown[F].forEach((Q,ne)=>{Q.matrix.toArray(B,ne*16),B[ne*16+14]-=Q.offset}),T(G,D.shown[F].length)})}const{coasts:c,turns:d}=a.material.uniforms,P=[];for(const D of z){const G=D.z+M(D.z,E)-k,F=G-R;F>-30&&F<130&&P.push({...D,world:G,rank:Zo(D.x-N.x,F)-D.r})}P.sort((D,G)=>D.rank-G.rank),c.value.forEach((D,G)=>{const F=P[G];if(!F)return D.set(0,0,0,0);D.set(F.x,-F.world,F.r,F.kind),d.value[G].set(Fs(F.turn),ro(F.turn))})}function O({run:R,clock:k,camera:w}){const E=R.z,c=t.reduced?0:k,d=R.zoneOffset||0,{district:P,seconds:D}=a.material.uniforms;P.value!==d&&(g=!0),P.value=d,D.value=c,a.position.z=-E-84;const G=w&&(h!==w.aspect||Math.abs(w.fov-y)>.5||N.distanceToSquared(w.position)>4||Math.abs(re.dot(w.quaternion))<.99998);(g||G||Math.abs(E-v)>2.4)&&(v=E,g=!1,w&&(h=w.aspect,y=w.fov,N.copy(w.position),re.copy(w.quaternion),x.setFromProjectionMatrix(Z.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse))),m(E,d,w));for(const F of u.values())!F.items[0].drift||!F.lods[1]||F.lods.forEach((B,Q)=>{!B||!F.shown[Q].length||(F.shown[Q].forEach((ne,ie)=>{const X=c*.9+ne.drift;Xt(J,0,.12*ro(X*1.3),0,1,.05*ro(X*.4),.05*ro(X),.03*Fs(X*.8)),Y.copy(ne.matrix).multiply(J),Y.elements[14]-=ne.offset,Y.toArray(B[0].instanceMatrix.array,ie*16)}),B[0].instanceMatrix.needsUpdate=!0)});if(p){const F=jt.z+M(jt.z,E+d)-d,B=F-E,Q=B>-26&&B<s,ne=o||Zo(jt.x-N.x,F+N.z)>62;p.forEach((ie,X)=>{if(!ie)return;const V=Q&&X===(ne?1:0);if(T(ie.rim,V?1:0),T(ie.cabins,V?16:0),!V)return;const de=c*.16;Xt(_,jt.x,sn+jt.hub,-F,1,jt.turn),Y.copy(_).multiply(Xt(J,0,0,0,1,0,de)).toArray(ie.rim[0].instanceMatrix.array);for(let ce=0;ce<16;ce++){const pe=ce*tc/16+de,he=.07*ro(c*1.1+ce*1.9);Xt(J,jt.radius*Fs(pe),jt.radius*ro(pe),0,1,0,he),Y.copy(_).multiply(J).toArray(ie.cabins[0].instanceMatrix.array,ce*16)}})}if(r){let F=0;const{array:B}=r[0].instanceMatrix;for(const[Q,ne,ie,X]of Wn){const V=ne+M(ne,E+d)-d;if(V-E<-14||V-E>s*.7)continue;const ce=(t.reduced?.46:(c*.2+X)%1)/.55;if(ce>1)continue;const pe=6.4*(1-4*(ce-.5)**2)-2.4;Xt(Y,Q+ie*ce*9,pe,-V-14*(ce-.5),.9,yn-ie*.57,0,-Math.atan(3.1*(.5-ce))),Y.toArray(B,F++*16)}T(r,F)}for(const F of C.splice(0))F.count||(F.instanceMatrix.array.fill(0,0,16),F.instanceMatrix.needsUpdate=!0,F.count=1,F.visible=!0,g=!0)}function j(){f=!0,i.abort(),n.removeFromParent(),n.traverse(R=>{R.geometry?.dispose(),R.isInstancedMesh&&R.dispose()});for(const R of l.values())R.dispose();a.material.dispose()}return{update:O,dispose:j}}const{lerp:uc,smoothstep:qn,degToRad:Vn}=He,{sin:Qn,PI:pc}=Math,hc=.76,Zn=new be(0,3.6,0);function mc(e,t){const o=Si(),s=o.group;e.add(s),s.scale.setScalar(hc);const n=Zn.clone(),a=new be;let i=0,l;return{held:n,hold(u,z){const{aim:f,angle:g,clock:p,dt:L,draw:A=0,snap:C=0}=u,b=t.reduced,S=A*(1-C);i=b?S*.3:uc(i,S,1-Math.exp(-16*L));const r=b?0:.018*Qn(p*2.1);return n.set(-.62*i,Zn.y+r-.12*i,.72*i-(b?0:.5*C*A)),z.position.copy(n),z.rotation.set(Vn(6+g*.32)-.1*i,-Vn(f)+.42*i,-.05-.2*i,"YXZ"),s.visible=!0,s.position.copy(n),s.quaternion.copy(z.quaternion),o.update({type:"backhand",draw:A,snap:C,open:0,time:p,reduced:b}),l=null,n},follow({run:u,clock:z}){l!==u&&(l=u,a.copy(n));const f=u.time/.34;if(s.visible=f<1&&!t.reduced,!s.visible)return;const g=qn(f,0,1);s.position.copy(a),s.position.x+=1.5*g,s.position.y-=.9*g*g,s.position.z-=1.15*Qn(pc*.62*g),s.rotation.set(.1-.3*g,-.95*g,-.1-.35*g,"YXZ"),o.update({type:"backhand",draw:1,snap:1,open:qn(u.time,0,.07),time:z,reduced:!1})},update(){},dispose(){o.dispose()}}}const{clamp:Lt,smoothstep:Xo,lerp:Xe,degToRad:co}=He,{PI:Po,sin:Ye,cos:So,exp:Ko,min:Kt,max:lo,round:Yo}=Math,gc=Po*2,vc=.93,bc=-.25,yc={Collar:1,Fin:4,Strip:4,Nozzle:4,Burner:4,Coil:4,Bumper:1,BumperGap:1,Band:1,BandGap:1,Lit:1,LitGap:1,Studs:1,StudsGap:1,Reactor:1,ReactorRing:1,Cell:8,Halo:1,Pod:6,PodArm:2,Bomb:3,Sling:3,Blade:8,WingHub:2,TipLight:8,Helix:2,Foot:1,Mini:2,Orbit:4,Gyro:2,Spark:6,Star:3,StarRing:1,Mast:1},Es=10,Xn=3,fo=13,Jo=2,es=e=>e>=10?4:e>=7?3:e>=4?2:e>0?1:0,wc=e=>1+2.4*(e-1)**3+1.4*(e-1)**2;function xc(){return new Oe({transparent:!0,depthWrite:!1,vertexShader:`
      varying float along, facing;
      varying vec3 tint;
      void main(){
        along=position.z;
        tint=instanceColor;
        mat4 m=modelViewMatrix*instanceMatrix;
        vec4 view=m*vec4(position,1.);
        vec3 n=normalize(mat3(m)*(normal/vec3(
          dot(instanceMatrix[0],instanceMatrix[0]),
          dot(instanceMatrix[1],instanceMatrix[1]),
          dot(instanceMatrix[2],instanceMatrix[2]))));
        facing=abs(dot(n,normalize(-view.xyz)));
        gl_Position=projectionMatrix*view;
      }`,fragmentShader:`
      varying float along, facing;
      varying vec3 tint;
      void main(){
        float heat=(1.-smoothstep(0.,.62,along))*(.35+.65*facing);
        vec3 color=mix(tint,vec3(1.5,.82,.1),smoothstep(.12,.55,heat));
        color=mix(color,vec3(1.9,1.65,.85),smoothstep(.55,.95,heat));
        float alpha=(1.-smoothstep(.4,1.,along))*smoothstep(0.,.62,facing);
        gl_FragColor=vec4(color,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function Mc(e,t={}){const o=new At;o.name="Disc parts",e.add(o);const s=t.quality==="low",n=new AbortController;let a=!1;const i={},l={};function u(I){const q={};for(const[W,ee]of Object.entries(yc)){l[W]={used:0,slots:[]};for(const oe of I[s?W+"Low":W])(q[oe.finish]??=[]).push({name:W,count:ee,geometry:oe.geometry})}for(const[W,ee]of Object.entries(q)){const oe=ae=>ee.reduce((le,se)=>le+ae(se),0),te=new xa(oe(ae=>ae.count),oe(ae=>ae.geometry.attributes.position.count),oe(ae=>ae.geometry.index.count),Ke(W,W==="metal"?{envMapIntensity:1.25}:{}));te.frustumCulled=te.perObjectFrustumCulled=te.sortObjects=!1,te.castShadow=te.receiveShadow=!s&&W!=="glow";for(const ae of ee){const le=te.addGeometry(ae.geometry);for(let se=0;se<ae.count;se++){const Te=te.addInstance(le);te.setVisibleAt(Te,!1),(l[ae.name].slots[se]??=[]).push({mesh:te,id:Te,glow:W==="glow"})}}i[W]=te,o.add(te)}for(const W of Object.values(I).flat())W.geometry.dispose()}Bt("./arcade/parts/parts.glb",n.signal).then(I=>{if(!a)u(I);else for(const q of Object.values(I).flat())q.geometry.dispose()}).catch(I=>{a||console.warn("Flying without parts.",I.message)});const z=[.7,.96,1,.94,.83,.7,.55,.4,.26,.12,0].map((I,q)=>new et(I,q/10)),f=new Ot(new za(z,s?8:18).rotateX(Po/2),xc(),Es);f.instanceMatrix.setUsage(ct),f.instanceColor=new Vt(new Float32Array(Es*3),3),f.frustumCulled=!1,f.count=0,f.renderOrder=2,o.add(f);const g=new ut(new Io,new Ht({color:new ke(.7,2.6,3.2),side:yo})),p=new Wt(new Float32Array(Xn*Jo*fo*6),3);p.setUsage(ct),g.geometry.setAttribute("position",p);const L=[];for(let I=0;I<Xn*Jo;I++)for(let q=0;q<fo-1;q++){const W=(I*fo+q)*2;L.push(W,W+1,W+2,W+2,W+1,W+3)}g.geometry.setIndex(L),g.geometry.setDrawRange(0,0),g.frustumCulled=!1,o.add(g);const A=new Fe,C=new Fe,b=new Fe().makeScale(-1,1,1),S=new Fe().makeScale(1,-1,1),r={at:new Fe,side:1,start(I=1){return r.side=I,r.at.copy(A),I<0&&r.at.multiply(b),r},move(I,q,W){return r.at.multiply(C.makeTranslation(I,q,W)),r},pitch(I){return r.at.multiply(C.makeRotationX(I)),r},yaw(I){return r.at.multiply(C.makeRotationY(I)),r},roll(I){return r.at.multiply(C.makeRotationZ(I)),r},size(I,q=I,W=I){return r.at.multiply(C.makeScale(I,q,W)),r},mount(I,q=0,W=0){return r.yaw(co(I)).move(0,bc+W,vc+q)}},x=new Fe,Z=new ke;function H(I){return x.copy(r.at),r.side<0?x.multiply(I==="y"?S:b):x}function N(I,q=1,W="x"){const ee=l[I],oe=ee?.slots[ee.used];if(!oe)return;ee.used++;const te=H(W);for(const{mesh:ae,id:le,glow:se}of oe)ae.setVisibleAt(le,!0),ae.setMatrixAt(le,te),se&&ae.setColorAt(le,Z.setScalar(q))}function re(I,q,W,ee,oe){f.count>=Es||(r.size(I,I,q),f.setMatrixAt(f.count,H("x")),f.setColorAt(f.count++,Z.setRGB(W,ee,oe)))}const Y=I=>{I(1),I(-1)};let J=0,_=!1,h=1,y=0,v=0,M=!1;function T(I){const q=es(I);if(!q)return;const W=.34+I*.06,ee=[0,.74,.88,.94,.98][q]+I*.006;Y(oe=>{const te=oe<0?1:y;te>0&&(r.start(oe).mount(40,(te-1)*.3).size(ee*te),N("Fin",W)),q>3&&y>0&&(r.start(oe).mount(54,(y-1)*.3).size(ee*.82*y),N("Fin",W)),q>2&&(r.start(oe).yaw(co(122)),N("Strip",W)),q>3&&(oe<0||y>0)&&(r.start(oe).yaw(co(80)).size(oe<0?1:Xe(.8,1,y),1,oe<0?1:Xe(.8,1,y)),N("Strip",W))})}function m(I,q){const W=es(I);if(!W)return;const ee=[0,.97,1,1.02,1.035][W],oe=([0,.72,1,1.12,1.25][W]+I*.01)*q,te=(ae,le)=>{if(r.start().move(0,-.175,0).size(ee,oe,ee).move(0,.175,0),N(ae,le),y<=0)return;const se=ee*Xe(.78,1,y);r.start().move(0,-.175,0).size(se,oe,se).move(0,.175,0),N(ae+"Gap",le)};te("Bumper"),(W===2||W===3)&&te("Band"),W>2&&!s&&te("Studs"),W>3&&te("Lit",.8)}function O(I,q){const W=es(I);if(!W)return;const ee=[0,.84,1.06,.84,.95][W]+I*.006,oe=q.boosting?1:0,te=W>2?q.powers?.warp?[17,30]:[12.5,27.5]:[22];Y(ae=>{for(const le of te){const se=()=>r.start(ae).mount(le).yaw(co(-le*.8)).size(ee);se(),N("Nozzle",.32+.9*oe),W>3&&N("Burner",.4+1.1*oe),oe&&(se().move(0,.06,.18),re(.088,(.5+.045*I)*h,1.3,.3,.01))}})}const j=Array.from({length:4},()=>new be);function R(I,q,W){const ee=es(I);if(!ee)return;const oe=q.magnet>0,te=[0,.8,1.02,1.04,1.16][ee]+I*.006,ae=oe?1.5:.3,le=ee>2?[30,57]:[30];Y(se=>{le.forEach((Te,Me)=>{const De=Me?te*.8:te;r.start(se).mount(180-Te).size(De),N("Coil",ae),r.move(0,.5,0),j[se<0?1-Me:2+Me].setFromMatrixPosition(r.at)})}),oe&&W&&D(ee>2?3:1,W)}const k=new be,w=new be,E=new be,c=new be,d=new be,P=I=>{const q=Ye(I*127.1)*43758.5453;return(q-Math.floor(q))*2-1};function D(I,q){const W=Math.floor(J*24);c.setFromMatrixColumn(A,1).normalize();let ee=0;for(let oe=0;oe<I;oe++){const te=j[I===1?1:oe],ae=j[I===1?2:oe+1];w.subVectors(ae,te);const le=w.length();for(let se=0;se<Jo;se++)for(let Te=0;Te<fo;Te++){const Me=Te/(fo-1),De=Ye(Me*Po),ot=W*31+oe*101+se*57+Te;d.copy(te).addScaledVector(w,Me).addScaledVector(c,De*(.1*le+.085*P(ot))),E.subVectors(q.position,d).cross(w).normalize(),d.addScaledVector(E,De*.05*P(ot+9));const wt=(se?.006:.012)*(.4+De);k.copy(d).addScaledVector(E,wt),p.setXYZ(ee++,k.x,k.y,k.z),k.copy(d).addScaledVector(E,-wt),p.setXYZ(ee++,k.x,k.y,k.z)}}p.needsUpdate=!0,g.geometry.setDrawRange(0,I*Jo*(fo-1)*6)}let G=0,F=0;function B(I,q,W){const ee=q.gate||q.warp?1:0;G=_?ee:He.damp(G,ee,ee?7:2.5,W),_||(F+=W*(1.1+G*17));const oe=.76+I*.03,te=()=>r.start().move(0,Xe(-.12,-.03,y),1.1).pitch(-.2).size(oe);te(),N("Reactor",.62+I*.03+G*1.1),te().roll(F).size(1+G*.06),N("ReactorRing",.5+G*1.4);for(let ae=0;ae<Kt(I,8);ae++){te().roll((ae-(I-1)/2)*.59);const le=G*lo(0,Ye(F*.7-ae*.8));N("Cell",.6+le*1.6)}I>5&&!s&&(te().size(1+.05*G),N("Halo",.45+G*1.3))}const Q=[[[0,-.12]],[[-.125,-.12],[.125,-.12]],[[-.125,-.12],[.125,-.12],[0,-.335]]];function ne(I,q){const W=q.rocket>0,ee=q.uses?.rockets??I,oe=-Xe(1.5,.3,v);Y(te=>{r.start(te).move(.5,-.27,.02).roll(oe),N("PodArm",1,"y");const ae=.5+So(oe)*.5,le=-.27+Ye(oe)*.5;Q[Lt(I,1,3)-1].forEach(([se,Te],Me)=>{r.start(te).move(ae+se,le+Te,.02),N("Pod",W?1.5:Me<ee?.5:.06),W&&(r.move(0,0,.235),re(.1,(1.05+.1*Me)*h*Kt(1,q.rocket*4),1.35,.13,.01))})})}const ie=[[[0,0]],[[0,-.2],[0,.2]],[[-.2,-.13],[.2,-.13],[0,.21]]];function X(I,q,W){const ee=M?I:q.uses?.charge??I;if(ee<1)return;const oe=W?-.9:-.66,te=_?.6:.25+1.1*lo(0,Ye(J*5))**6,ae=1+I*.04;for(const[le,se]of ie[Lt(ee,1,3)-1]){const Te=_?0:.05*Ye(J*2.6+se*4);r.start().move(le,-.25,se).pitch(Te).size(1,-.25-oe-.19*ae,1),N("Sling"),r.start().move(le,-.25,se).pitch(Te).move(0,oe+.25,0).size(ae),N("Bomb",te)}}const V=[[5,1.24],[25,1.08],[45,.88],[64,.66]];function de(I,q){const W=[0,.86,.96,1.06][Lt(I,1,3)],ee=_?0:.022*Ye(J*3.1)+Lt(-(q.vy||0)*.005,-.08,.1);Y(oe=>{const te=()=>r.start(oe).move(.48,-.3,.04);te(),N("WingHub",1,"y");for(let ae=0;ae<=Kt(I,3);ae++){const[le,se]=V[ae],Te=Xe(112+ae*4,le,v),Me=Xe(.42,se*W,v);te().roll(.2*v+ee*v).move(0,.03-ae*.02,0).yaw(-co(Te)).move(.07,0,0).size(Me,Xe(.6,1.1,v),Xe(.55,1.15*W,v)),N("Blade",1,"y"),!(I<3||v<.5)&&(r.move(.96,0,.13).size(1/Me,1,1),N("TipLight",_?.8:.5+.7*lo(0,Ye(J*4-ae*.7)),"y"))}})}function ce(I,q,W){const ee=M||(q.uses?.spring??1)>0,oe=[0,.9,1,1.1][Lt(I,1,3)],te=W<1.2&&!_?Xo(W,0,.05)*Ko(-4.5*W)*(.35+.65*So(W*17)):0,ae=lo(.6,1+3.6*te);r.start().move(0,-.285,0).size(oe,ae,oe),N("Helix"),I>1&&(r.yaw(Po).size(.68,1,.68),N("Helix")),r.start().move(0,-.285-.225*ae,0).size(oe,1,oe),N("Foot",ee?.45+I*.15+2*lo(0,te):.05)}const pe=[new be,new be],he=new be,ze=new be,Se=new be,ve=new qt,tt=new qt;let We=0,me=!0;function lt(I,q,W,ee){_||(We+=W*7);const oe=[0,.95,1.12,1.3][Lt(I,1,3)],te=A.decompose(ze,ve,Se)&&ve;pe.forEach((ae,le)=>{const se=le?-1:1,Te=co(le?-76:-102),Me=_?0:.06*Ye(J*2.7+le*2),De=Xe(Ye(Te)*1.06,se*((ee?2.05:1.5)+I*.1),v),ot=Xe(-.03,.2+Me,v),wt=Xe(So(Te)*1.06,.12,v);he.set(De,ot,wt).applyQuaternion(te),he.x-=(q.vx||0)*.018*v,he.y-=(q.vy||0)*.012*v,me||M||_?ae.copy(he):ae.lerp(he,1-Ko(-11*W));const _t=Xe(.84,oe,v);tt.copy(te);const xt=($e,st,Zt)=>{r.side=1,r.at.compose(k.copy(ze).add(ae),tt,Se),r.roll(st).yaw($e).size(_t*Zt)};xt(We*se,-se*.12*v,1),N("Mini",.8);for(let $e=1;$e<I&&$e<3&&v>.3;$e++)xt(-We*.5*se+$e,se*($e>1?.55:-.3),v),N("Orbit",.9)}),me=!1}let Ce=0;function Ze(I,q,W,ee){const oe=M?I:q.uses?.gyro??I,te=ee<1.5?Ko(-3.2*ee):0;_||(Ce+=W*(oe>0?1.5:.35)*(1+5*te));const ae=(oe>0?.42+oe*.1:.05)+2.4*te;for(let le=0;le<(I>1&&!s?2:1);le++){const se=Xe(.47-le*.05,(le?.915:1)*(1+.16*te),v),Te=(le?-.42:.26)*v,Me=Ce*(le?-.8:1);if(r.start().move(0,Xe(-.34-le*.035,-.06,v),0),r.yaw(Me).pitch(Te).yaw(-Me*.4).size(se,Xe(.7,1+I*.12,v),se),N("Gyro",ae),le||I<3||v<.3)continue;const De=r.at.clone();for(let ot=0;ot<6;ot++)r.at.copy(De),r.yaw(-Ce*2.2+ot*gc/6),N("Spark",ae*1.3)}}function vt(I){const q=[0,.95,1.1,1.24][Lt(I,1,3)],W=_?0:Ye(J*2.2);r.start().mount(180),N("Mast");const ee=()=>r.start().mount(180).move(0,.5+.13*q,0);ee().yaw(.4*W).roll(.08*W).size(q),N("Star"),I>1&&(ee().roll(_?0:J*.7).size(q),N("StarRing",.75+.25*W)),!(I<3)&&Y(oe=>{const te=(_?0:J*1.4)+(oe<0?Po:0);r.start().mount(180).move(0,.5+.13*q,0),r.move(.34*So(te),.09*Ye(te*1.5),.34*Ye(te)).yaw(-te).size(.42),N("Star")})}const Qt=new Qs,we=new Fe;function Ae(I){let q=0;return I.updateWorldMatrix(!0,!0),we.copy(I.matrixWorld).invert(),I.traverse(W=>{!W.isMesh||!W.geometry||(W.geometry.boundingBox||W.geometry.computeBoundingBox(),Qt.copy(W.geometry.boundingBox).applyMatrix4(C.multiplyMatrices(we,W.matrixWorld)),q=Kt(q,Qt.min.y))}),Lt(q+.17,0,.1)}let ft,Re,Ue=0;function $t(I){f.count=0,g.geometry.setDrawRange(0,0);for(const $e of Object.values(l)){for(let st=0;st<$e.used;st++)for(const{mesh:Zt,id:Mt}of $e.slots[st])Zt.setVisibleAt(Mt,!1);$e.used=0}const{run:q,phase:W,disc:ee,camera:oe,clock:te=0,dt:ae=1/60}=I;if(!q||!ee||!ee.visible)return;const le=q.levels??{},se=q.powers??{};if(!($e=>Object.values($e).some(st=>st>0))(se)&&!["launch","bounce","boost","magnet"].some($e=>le[$e]>0))return;_=!!t.reduced,J=_?0:te,h=_?1:.9+.1*Ye(te*71)+.06*Ye(te*47),M=W==="ready"||W==="charging",(ft!==q||M)&&(me=!0),ft!==q&&(G=0),ft=q;const Me=M?0:Lt(((q.time??1)-.07)/.42,0,1);y=Me<=0?0:_?Xo(Me,0,1):wc(Me);const De=q.warp?.progress;v=De==null?y:y*lo(1-Xo(De,0,.07),Xo(De,.88,1)),ee.updateWorldMatrix(!0,!1),A.copy(ee.matrixWorld),ee.children[0]!==Re&&(Re=ee.children[0],Ue=Ae(ee)),A.multiply(C.makeTranslation(0,Ue,0));let ot=1/0,wt=1/0,_t=1/0;for(let $e=(M?0:q.events?.length??0)-1;$e>=0;$e--){const{type:st,time:Zt}=q.events[$e],Mt=q.time-Zt;if(Mt>1.5)break;st==="spring"?ot=Kt(ot,Mt):st==="save"?wt=Kt(wt,Mt):(st==="bounce"||st==="trampoline")&&(_t=Kt(_t,Mt))}const xt=_||_t>.5?1:1+.45*Ko(-9*_t)*So(_t*30);r.start(),N("Collar"),T(Yo(le.launch||0)),m(Yo(le.bounce||0),xt),O(Yo(le.boost||0),q),R(Yo(le.magnet||0),q,oe),se.warp>0&&B(se.warp,q,ae),se.rockets>0&&ne(se.rockets,q),se.charge>0&&X(se.charge,q,se.spring>0),se.wings>0&&de(se.wings,q),se.spring>0&&ce(se.spring,q,ot),se.wingmen>0&&lt(se.wingmen,q,ae,se.wings>0),se.gyro>0&&Ze(se.gyro,q,ae,wt),se.lucky>0&&vt(se.lucky),f.count&&(f.instanceMatrix.needsUpdate=f.instanceColor.needsUpdate=!0)}function qe(){a=!0,n.abort(),o.removeFromParent();for(const I of Object.values(i))I.material.dispose(),I.dispose();f.geometry.dispose(),f.material.dispose(),f.dispose(),g.geometry.dispose(),g.material.dispose()}return{update:$t,dispose:qe}}const{sin:Yt,cos:kc,PI:Fo,max:Sc,min:zc,atan2:Kn,floor:Yn}=Math,{smoothstep:zo}=He,Jn=Fo*2,Os=["Beach","Candy","Neon"],ea=125,Cc=108;function Tc(e){const t=Ke("lacquer",{roughness:.07,clearcoatRoughness:.03,envMapIntensity:1.5});return t.onBeforeCompile=o=>{o.uniforms.time=e,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vStone, vEye, vFacet;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        mat4 stone=modelMatrix;
        #ifdef USE_INSTANCING
          stone=stone*instanceMatrix;
        #endif
        vStone=position;
        vFacet=normal;
        vEye=transpose(mat3(stone))*(cameraPosition-stone[3].xyz)/dot(stone[0].xyz,stone[0].xyz);`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vStone, vEye, vFacet;
uniform float time;`).replace("#include <emissivemap_fragment>",`vec3 bent=refract(normalize(vStone-vEye),normalize(vFacet),.6);
        float reach=max(0.,-dot(vStone,bent));
        vec3 closest=(vStone+bent*reach)*vec3(1.,.6,1.);
        float gap=dot(closest,closest);
        vec3 back=vStone+bent*reach*2.;
        float turn=atan(back.z,back.x)*.9549+step(0.,back.y)*.5;
        float cut=abs(fract(turn)-.5)*2.;
        float beat=1.+.14*sin(time*3.2);
        totalEmissiveRadiance+=diffuseColor.rgb*(.1+.62*cut*cut+.7*exp(-gap*12.)*beat);
        totalEmissiveRadiance+=vec3(1.,.62,.96)*exp(-gap*85.)*2.3*beat;
        diffuseColor.rgb*=.55;`)},t}function Ac(){return new Oe({transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 at;
      varying float strength;
      void main(){
        at=uv;
        strength=instanceColor.r;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 at;
      varying float strength;
      void main(){
        // Edge samples can land just outside the quad. Clamp before pow().
        float x=min(1.,abs(at.x-.5)*2.);
        float line=1.-smoothstep(.1,.24,x);
        float haze=pow(1.-x,2.4)*.42;
        float fade=(1.-smoothstep(.34,1.,at.y));
        gl_FragColor=vec4(mix(vec3(.52,.06,1.3),vec3(1.6,.62,1.9),line),(line*.8+haze)*fade*strength);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function Rc(e){return new Oe({transparent:!0,depthWrite:!1,uniforms:{time:e},vertexShader:`
      varying vec2 at;
      varying float strength;
      void main(){
        at=position.xz;
        strength=instanceColor.r;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 at;
      varying float strength;
      uniform float time;
      void main(){
        float r=length(at);
        float soft=fwidth(r)*1.2;
        float ring=smoothstep(.74-soft,.74,r)*(1.-smoothstep(.84,.84+soft,r));
        float gaps=smoothstep(-.72,-.6,cos(atan(at.y,at.x)*4.+time*1.4));
        float pool=pow(max(0.,1.-r),1.6)*.62;
        gl_FragColor=vec4(mix(vec3(.5,.05,1.1),vec3(1.5,.5,1.8),ring),max(ring*gaps*.9,pool)*strength);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function $c(){return new Oe({transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 at;
      void main(){
        at=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 at;
      void main(){
        vec2 q=sqrt(abs(at));
        float star=1.-smoothstep(.84,1.,q.x+q.y);
        gl_FragColor=vec4(vec3(2.,1.4,2.2),star);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function _c(){return new Oe({transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 at;
      void main(){
        at=position.xz;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 at;
      void main(){
        float d=length(at*vec2(1.,3.2));
        gl_FragColor=vec4(.05,.06,.2,.24*(1.-smoothstep(.4,1.,d)));
      }`})}function Bs(e,t,o="lacquer"){const s=new ke(t),n=new Float32Array(e.attributes.position.count*3);for(let a=0;a<n.length;a+=3)s.toArray(n,a);return e.setAttribute("color",new Wt(n,3)),[{finish:o,geometry:e}]}function Lc(e,t){const o=new At;o.name="Hoops, bolts and cores",e.add(o);const s=t.quality==="low",n=s?24:45,a={value:0},i=new AbortController,l={emissive:16747528,emissiveIntensity:.13,envMapIntensity:1.3},u={metal:Ke("metal",{...l,roughness:.2}),brushed:Ke("brushed",{...l,metalness:.62})},z=Tc(a),f={},g=m=>f[m]??=Ke(m),p=[],L={};function A(m,O,j,R){const k=new Ot(m,O,j);return k.instanceMatrix.setUsage(ct),k.frustumCulled=!1,k.count=0,R&&(k.instanceColor=new Vt(new Float32Array(j*3).fill(1),3),k.instanceColor.setUsage(ct)),p.push(k),o.add(k),k}function C(m){for(const O of L[m]??[])p.splice(p.indexOf(O),1),O.removeFromParent(),O.geometry.dispose(),O.dispose()}function b(m,O,j,R={}){C(m),L[m]=O.map(k=>{const w=k.finish==="glow",E=A(k.geometry,R[k.finish]??g(k.finish),j,w);return E.castShadow=!s&&!w&&!m.endsWith("Far"),E.receiveShadow=E.castShadow,E})}const S=[16734756,3138498,3527935];Os.forEach((m,O)=>{for(const j of[m,m+"Far"])b(j,Bs(new Ca(1.1,.1,8,40),S[O]),16)});for(const m of["Coin","CoinFar"])b(m,Bs(new zi(1,1,.3,20).rotateX(Fo/2),16758062),32);for(const m of["Core","CoreFar"])b(m,Bs(new Ci(.72).scale(.7,1,.7),10761983),4);const r=A(new dt(1,1).translate(0,.5,0),Ac(),4,!0),x=A(new dt(2,2).rotateX(-Fo/2),Rc(a),4,!0),Z=A(new dt(2,2),$c(),24),H=s&&A(new dt(2,2).rotateX(-Fo/2),_c(),24);let N=!1;function re(m,O){Bt(m,i.signal).then(j=>{if(!N)return O(j);for(const R of Object.values(j).flat())R.geometry.dispose()}).catch(j=>{N||console.warn("Using plain pickups.",j.message)})}re("./arcade/loot/hoops.glb",m=>{for(const O of Os){const[j,R]=s?[O+"Low",O]:[O,O+"Low"];b(O,m[j],16),b(O+"Far",m[O+"Far"],16);for(const k of m[R])k.geometry.dispose()}}),re("./arcade/loot/coin.glb",m=>{for(const O of["Coin","CoinFar"])b(O,m[O],32,u)}),re("./arcade/loot/core.glb",m=>{for(const O of["Core","Outer","Inner","CoreFar"])b(O,m[O],4,{...u,glass:z})});const Y=new Uo,J=new Fe,_=new ke;function h(m,O,j,R,k=0,w=0){return Y.rotation.set(0,k,w),Y.position.set(m,O,-j),Y.scale.setScalar(R),Y.updateMatrix(),Y.matrix}function y(m,O,j){m.count>=m.instanceMatrix.count||(m.instanceColor&&m.setColorAt(m.count,_.setScalar(j)),m.setMatrixAt(m.count++,O))}function v(m,O,j=1){for(const R of L[m]??[])y(R,O,j)}function M({run:m,objects:O=m.objects,clock:j,camera:R}){const k=a.value=t.reduced?0:j,w=t.reduced?0:t.particles??1;for(const c of p)c.count=0;let E;if(!t.reduced&&!m.done&&m.events)for(let c=m.events.length-1;c>=0;c--){const d=m.events[c];if(m.time-d.time>.18)break;if(d.type==="hoop"){E=d;break}}for(const c of O){const d=c.z-m.z,P=Os[Yn((c.z+(m.zoneOffset||0))/300)%3],D=(P==="Candy"?-.2:.16)*k+Yt(c.id*4)*.18;if(E&&c.hit&&c.type==="hoop"&&c.id===E.objectId&&d>-6){const B=Sc((m.time-E.time)/.18,-d/6),Q=zo(B,0,.72),ne=c.x+(m.x-c.x)*Q,ie=c.y+(m.y+1.6-c.y)*Q;v(P,h(ne,ie,c.z,c.r*(1+B*B*1.8),0,D),1.2-B*.8);continue}if(c.hit||d<-.7||d>ea)continue;const G=1-zo(d,Cc,ea),F=d>n;if(c.type==="hoop"){const Q=.4+.5*(1-zo(d,31,42))*(.25+.75*zo(d,3,22));v(F?P+"Far":P,h(c.x,c.y,c.z,c.r*G,0,D),Q),H&&d<60&&y(H,h(c.x,.04,c.z,1.25*c.r))}else if(c.type==="coin"){const B=Yt(c.id*1.65),Q=k*.52+B*.11,ne=Jn*(Q-Yt(Q*Jn*2)*.069)+B*.15,ie=c.y+(t.reduced?0:.075*Yt(c.z*.4+k*4)),X=R?Kn(R.position.x-c.x,R.position.z+c.z):0;v(F?"CoinFar":"Coin",h(c.x,ie,c.z,c.r*.78*G,ne+X,B*.14))}else if(c.type==="core"){const B=c.r*.9*G,Q=c.y+(t.reduced?0:.16*Yt(k*1.9+c.id)),ne=R?Kn(R.position.x-c.x,R.position.z+c.z):0;if(F)v("CoreFar",h(c.x,Q,c.z,B,k*.7));else{v("Core",h(c.x,Q,c.z,B,k*.6));const X=h(c.x,Q,c.z,B,.6-k*.9);v("Outer",X),v("Inner",J.makeRotationX(1.05+k*1.5).premultiply(X))}const ie=G*(.16+.84*zo(d,12,44));Y.rotation.set(0,ne,0),Y.position.set(c.x,0,-c.z),Y.scale.set(.9+zc(1.5,d*.014),34,1),Y.updateMatrix(),y(r,Y.matrix,ie),y(x,h(c.x,.07,c.z,2.5*G,0),G);for(let X=0;X<4&&w&&d<70;X++){const V=k*.9+X*.25+c.id,de=V%1,ce=Yn(V)*2.4+X*1.7,pe=c.r*(.55+.45*de),he=Yt(de*Fo)*.34*w;y(Z,h(c.x+kc(ce)*pe,Q+Yt(ce)*pe,c.z-1,he,ne,ce))}}}for(const c of p)c.count&&(c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0))}function T(){N=!0,i.abort(),o.removeFromParent();const m=new Set([...Object.values(f),...Object.values(u),z]);for(const O of p)m.add(O.material),O.geometry.dispose(),O.dispose();for(const O of m)O.dispose()}return{update:M,dispose:T}}const{clamp:nn,smoothstep:Ut,lerp:Pc}=He,{PI:Ha,min:Fc,max:Ec,exp:Oc,floor:Bc}=Math,js=Ha*2,jc=4.84;function Uc(e,t){return e.onBeforeCompile=o=>{Object.assign(o.uniforms,t),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSpot, vFace;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vSpot=position;
        vFace=normal;
        #ifdef USE_INSTANCING
          vSpot=(instanceMatrix*vec4(position,1.)).xyz;
          vFace=mat3(instanceMatrix)*normal;
        #endif`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSpot, vFace;
uniform vec3 middle;
uniform float open;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        vec3 arm=vSpot-middle;
        float span=length(arm.xy);
        float inward=max(0.,dot(normalize(vFace),vec3(-arm.xy/max(span,.01),0.)));
        float spill=open*(1.-smoothstep(4.7,6.4,span));
        totalEmissiveRadiance+=(diffuseColor.rgb*.14+.09)*vec3(.9,.2,1.6)*spill*(inward*1.3+.1);`)},e}function Dc(e){return new Oe({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
      varying vec3 spot, eye;
      void main(){
        vec4 world=modelMatrix*instanceMatrix*vec4(position,1.);
        spot=position;
        eye=cameraPosition-(modelMatrix*instanceMatrix[3]).xyz;
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,fragmentShader:`
      varying vec3 spot, eye;
      uniform float time, open, rush;
      const float mouth=${jc.toFixed(2)};
      float hash(vec3 p){
        p=fract(p*.3183099+.1);
        p*=17.;
        return fract(p.x*p.y*p.z*(p.x+p.y+p.z));
      }
      float noise(vec3 p){
        vec3 i=floor(p), f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(
          mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
          mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),
          f.z);
      }
      float funnel(float s){return mouth*open*(.13+.87/(1.+s*.2));}
      void main(){
        float r=length(spot.xy);
        float a=atan(spot.y,spot.x);
        // Space darkens around the ring, so the mouth reads on any sky.
        float shade=(1.-smoothstep(4.6,10.,r))*smoothstep(0.,.35,open);
        vec4 color=vec4(vec3(.05,.0,.16),shade*shade*.5);
        float flame=noise(vec3(cos(a)*3.,sin(a)*3.,time*2.4));
        float rim=mouth*open*(1.+(1.-open)*.22*(flame-.5));
        float soft=max(fwidth(r),.012);
        float inside=1.-smoothstep(rim-soft,rim+soft,r);
        if(inside>0.){
          vec3 ray=normalize(spot-eye);
          vec2 slope=ray.xy/max(.08,-ray.z);
          float s=0.;
          vec2 q=spot.xy;
          for(int i=0;i<12;i++){
            s+=max(0.,funnel(s)-length(q))*.72/(.3+length(slope));
            s=min(s,60.);
            q=spot.xy+slope*s;
          }
          float deep=log(1.+s);
          float turn=atan(q.y,q.x)+deep*1.9-time*1.5;
          vec2 dir=vec2(cos(turn),sin(turn));
          float flow=deep*3.1-time*(2.+rush*3.);
          float cloud=noise(vec3(dir*2.2,flow));
          cloud=cloud*.62+noise(vec3(dir*5.5,flow*2.1+4.))*.38;
          float arms=.5+.5*sin(turn*3.+cloud*3.2);
          float fine=.5+.5*sin(turn*11.+cloud*7.+deep*2.);
          vec3 wall=mix(vec3(.018,.002,.09),vec3(.24,.012,.72),smoothstep(.22,.9,cloud*.6+arms*.45));
          wall=mix(wall,vec3(1.25,.04,.8),smoothstep(.56,1.,arms*cloud*1.75));
          wall+=vec3(.02,1.05,1.35)*pow(fine,6.)*smoothstep(.38,.74,cloud)*(.5+.6*(1.-arms));
          // Bands of light run down the throat ahead of the rider.
          float band=fract(deep*1.15-time*(.55+rush*.6));
          wall+=vec3(.3,.2,1.2)*pow(band,7.)*(1.-smoothstep(.86,1.,band))*1.5;
          wall*=mix(1.,.42,smoothstep(.4,2.2,deep))*(.9+rush*.5);
          // A bright horizon and a small sun sit at the far end.
          float core=length(spot.xy+slope*15.)/(mouth*open);
          float far=smoothstep(1.6,3.1,deep);
          wall+=vec3(.9,.16,1.5)*far*(.5+.5*cloud);
          wall+=vec3(2.6,2.1,2.9)*exp(-core*core*(26.-15.*rush));
          wall+=vec3(.25,1.25,1.6)*exp(-pow((core-.36-.02*cloud)*17.,2.))*(.55+.45*arms);
          // The event horizon hugs the metal.
          float edge=(rim-r)/mouth;
          wall+=vec3(.35,1.5,1.9)*exp(-edge*52.)*(.8+.7*flame);
          wall+=vec3(.95,.05,1.05)*exp(-edge*15.)*(.25+.6*flame);
          wall+=vec3(1.6,1.1,1.9)*(1.-smoothstep(0.,.55,open));
          color=mix(color,vec4(wall,1.),inside);
        }
        gl_FragColor=color;
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function Ic(e){return new Oe({transparent:!0,side:yo,depthWrite:!1,blending:ln,uniforms:e,vertexShader:`
      uniform float time, open, rush;
      uniform vec3 middle;
      varying vec3 tint;
      varying vec2 at;
      const float tau=6.2831853;
      vec3 path(float u, vec2 seed){
        float a=seed.x*tau+u*2.6;
        float r=mix(6.2+seed.y*3.2,2.2,u*u);
        return vec3(cos(a)*r,sin(a)*r,mix(11.+seed.y*5.,.1,u));
      }
      void main(){
        float id=instanceMatrix[3].x;
        vec2 seed=fract(vec2(id*.618034,id*.754878));
        float u=fract(time*(.55+.3*seed.y)+seed.x*7.+seed.y*3.);
        vec3 head=middle+path(u,seed);
        vec3 tail=middle+path(max(0.,u-.05-.03*rush),seed);
        vec4 a=viewMatrix*vec4(head,1.), b=viewMatrix*vec4(tail,1.);
        vec2 run=normalize(a.xy/a.z-b.xy/b.z+vec2(1e-5,0.));
        vec4 view=mix(b,a,uv.x);
        view.xy+=vec2(-run.y,run.x)*position.y*.1;
        at=uv;
        float fade=smoothstep(0.,.25,u)*(1.-smoothstep(.86,1.,u))*open;
        tint=mix(vec3(.15,1.1,1.5),vec3(1.5,.25,1.4),step(.55,seed.y))*fade;
        gl_Position=projectionMatrix*view;
      }`,fragmentShader:`
      varying vec3 tint;
      varying vec2 at;
      void main(){
        float body=(1.-abs(at.y-.5)*2.)*at.x;
        gl_FragColor=vec4(tint*max(0.,body),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function Gc(e,t){return new Oe({transparent:!0,depthWrite:!1,blending:ln,uniforms:e,vertexShader:`
      varying vec2 at;
      void main(){
        at=position.xz;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 at;
      uniform float open;
      uniform vec3 middle;
      void main(){
        float d=max(0.,1.-length(at));
        gl_FragColor=vec4(vec3(.42,.07,.8)*${t.toFixed(2)}*d*d*open*max(.15,1.-middle.y*.055),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}const Us=e=>1-(1-e)**3*(1-1.1*e),ta=e=>e*e*(2.2-1.2*e),Co=(e,t,o)=>nn((e-t)/o,0,1);function Nc(e,t={}){const o=new At;o.name="Wormhole gate",e.add(o);const s=t.quality==="low",n={time:{value:0},open:{value:0},rush:{value:0},middle:{value:new be}},a=[],i={};function l(y,v,M){const T=new Ot(y,v,M);return T.instanceMatrix.setUsage(ct),T.frustumCulled=!1,T.count=0,a.push(T),o.add(T),T}const u=s?1:2,z=l(new Ti(10,32*u),Dc(n),1),f=l(new dt(2,2).rotateX(-Ha/2),Gc(n,s?.35:1),1),g=l(new dt(1,1),Ic(n),40),p=new Uo;p.rotation.order="ZYX";for(let y=0;y<40;y++)g.setMatrixAt(y,p.matrix.makeTranslation(y+1,0,0));const L={emissive:16747528,emissiveIntensity:.1,envMapIntensity:1.25},A={},C=y=>A[y]??=y==="glow"?Ke(y):Uc(Ke(y,y==="metal"?L:{}),n),b={Segment:8,Clamp:4,Bracket:4,Rotor:1};function S(y,v){i[y]=v.map(M=>{const T=l(M.geometry,C(M.finish),b[y]);return M.finish==="glow"?(T.instanceColor=new Vt(new Float32Array(b[y]*3),3),T.instanceColor.setUsage(ct)):T.castShadow=T.receiveShadow=!s,T})}const r=new AbortController;let x=!1;Bt("./arcade/gate/gate.glb",r.signal).then(y=>{if(x)for(const v of Object.values(y).flat())v.geometry.dispose();else for(const v of Object.keys(b))S(v,y[v])}).catch(y=>{x||console.warn("Using a plain gate.",y.message)});const Z=new ke;function H(y,v,M=0){for(const T of i[y]??[])T.instanceColor&&T.setColorAt(T.count,Z.setScalar(M)),T.setMatrixAt(T.count++,v)}const N=new Fe,re=new Fe,Y=5.5;function J(y,v,M,T){return N.makeRotationZ(y).setPosition(n.middle.value),p.position.set(Y+v,0,0),p.rotation.set(0,M,0),p.scale.setScalar(T),p.updateMatrix(),re.makeTranslation(-Y,0,0).premultiply(p.matrix).premultiply(N)}function _({run:y,clock:v}){for(const w of a)w.count=0;const M=y.gate;if(!M)return;const T=nn((y.z-M.from)/(M.z-M.from),0,1),m=t.reduced,O=m?0:v;n.time.value=O,n.middle.value.set(M.x,M.y,-M.z);const j=m?Ut(T,.1,.4):1-(1-Co(T,.2,.3))**3;n.open.value=j,n.rush.value=m?0:Ut(T,.45,1);const R=1+.8*Ut(T,.7,1);for(let w=0;w<8;w++){const E=(w+.5)*js/8,c=Co(T,.01+w%4*.028,.2);if(c<=0)continue;const d=m?1:Us(c),P=Ut(T,.24+w%4*.02,.34+w%4*.02),D=m?Ut(c,0,1):Ut(c,0,.4);H("Segment",J(E,(1-d)*4.4,(1-d)*1.9,D),.06+P*.6*R)}for(let w=0;w<4;w++){const E=w*js/4,c=Co(T,.17+w*.012,.1);if(c>0){const P=m?1:ta(c);H("Bracket",J(E,(1-P)*2.2,0,Ut(c,0,.5)),.1+.8*Bc(c)*R)}const d=Co(T,.2+w*.03,.13);if(d>0){const P=m?1:ta(d),D=Ec(0,T-.33-w*.03),G=d<1?.12:.62*R+1.6*Oc(-D*22);H("Clamp",J(E+js/8,(1-P)*3.4,0,Ut(d,0,.35)),G)}}const k=Co(T,.06,.2);if(k>0){const w=m?0:-O*1.6-T*T*7,E=m?0:(1-Us(k))*1.3;N.makeRotationZ(w),p.position.copy(n.middle.value),p.position.z-=E*3,p.rotation.set(E,E*.6,0),p.scale.setScalar(Pc(.3,1,Us(k))),p.updateMatrix(),H("Rotor",N.premultiply(p.matrix),.12+.75*j*R)}if(j>0){z.count=f.count=1,z.setMatrixAt(0,N.makeTranslation(M.x,M.y,-M.z)),p.position.set(M.x,.055,-M.z+1),p.rotation.set(0,0,0),p.scale.set(10,1,9),p.updateMatrix(),f.setMatrixAt(0,p.matrix);const w=m?0:nn(t.particles??1,0,1);g.count=Math.round(Fc(1,w)*(s?14:40))}for(const w of a)!w.count||w===g||(w.instanceMatrix.needsUpdate=!0,w.instanceColor&&(w.instanceColor.needsUpdate=!0))}function h(){x=!0,r.abort(),o.removeFromParent();for(const y of a)y.geometry.dispose(),y.material.dispose(),y.dispose()}return{update:_,dispose:h}}const to=Math.PI*2,ye="#201956",ue="#fffef2",mt="#56ffe4",no="#ff4a8e",it="#ffdb2f",zt=e=>Math.max(0,Math.min(1,e)),uo=[{sky:"meadow",skyTop:"#008cee",haze:"#acfffa",sea:"#13b6db",lane:["#52eff1","#44dbe8"],rail:"#f87524",edge:"#0061a8",plant:"#57da4f"},{sky:"canyon",skyTop:"#ad4edc",haze:"#ffc9e7",sea:"#fa8ed0",lane:["#ffe698","#ffcf87"],rail:"#ff488d",edge:"#ba3187",plant:"#ff88c7"},{sky:"tempest",skyTop:"#211355",haze:"#9d9aff",sea:"#34257f",lane:["#5853ba","#5246aa"],rail:"#00ffe8",edge:"#0e175c",plant:"#53fce2"}],Ds=e=>Math.floor(Math.max(e,0)/300)%3;function Wa(e,t,o,s=ye,n=6){o&&(e.fillStyle=o,e.fill(t)),s&&(e.strokeStyle=s,e.lineWidth=n,e.stroke(t))}function fe(e,t,...o){Wa(e,new Path2D(t),...o)}function Ge(e,t,o,s,n,...a){const i=new Path2D;i.ellipse(t,o,s,n,0,0,to),Wa(e,i,...a)}function ge(e,t,o,s,...n){Ge(e,t,o,s,s,...n)}function je(e,t,o,...s){const n=e.createLinearGradient(0,t,0,o);return s.forEach((a,i)=>n.addColorStop(i/(s.length-1),a)),n}function Do(e,t,o){e.save();for(let s=0;s<t;s++)o(s),e.rotate(to/t);e.restore()}function bt(e,t,o,s,n=ue){e.save(),e.translate(t,o),e.scale(s/20,s/20),fe(e,"M0 -24 Q3 -3 18 0 Q3 3 0 24 Q-3 3 -18 0 Q-3 -3 0 -24Z",n,null),e.restore()}function ts(e,t=256){const o=document.createElement("canvas");o.width=o.height=t;const s=o.getContext("2d");return s.lineJoin=s.lineCap="round",s.translate(t/2,t/2),s.scale(t/256,t/256),e(s),o}function Hc(e,t){const o=[it,no,mt][t],s=["#ff6e00","#bc227e","#00a2de"][t],n=je(e,-103,103,ue,o,s,o);for(const[a,i]of[[ye,29],[s,24],[n,18],[ue,3]])ge(e,0,0,104,null,a,i);ge(e,0,0,88,null,ue,2),Do(e,8,a=>{fe(e,"M-15 -112 L-10 -97 H-3 L-8 -112 Z M-4 -112 L1 -97 H8 L3 -112Z",ye,null),a%2===0&&(fe(e,"M0 -123 L15 -107 L0 -89 L-15 -107Z",o,ye,4),fe(e,"M0 -117 L8 -107 L0 -98 L-8 -107Z",ue,null))}),bt(e,-73,-75,22),bt(e,82,68,13)}function Wc(e){ge(e,0,6,91,"#df6b0d",ye,10),ge(e,0,-4,91,je(e,-95,95,"#fffeae","#ffb100","#fff492"),ye,7),ge(e,0,-4,70,je(e,-62,62,"#ff9c00","#ffce21"),"#d85b0b",6),fe(e,"M-5 -60 L39 -60 L12 -14 L46 -14 L-23 58 L-11 7 L-46 7Z",ue,"#cc540a",7),bt(e,-63,-62,26)}function qa(e,t){if(t==="bomb"){fe(e,"M31 -61 Q39 -114 77 -96",null,ye,14),fe(e,"M31 -61 Q39 -114 77 -96",null,"#ffb344",7),fe(e,"M4 -59 L13 -89 L58 -73 L45 -42 Z","#97a6ce"),fe(e,"M73 -100 L89 -123 L90 -106 L119 -116 L100 -96 L120 -85 L97 -84 L100 -62 L80 -81 L70 -60 L68 -84 L46 -90Z",it,"#ff5400",6),ge(e,84,-96,10,ue,null);const o=e.createRadialGradient(-39,-29,10,-11,9,92);o.addColorStop(0,"#8180bc"),o.addColorStop(.5,"#373678"),o.addColorStop(1,"#0e1033"),ge(e,-8,15,84,o,ye,7),fe(e,"M-65 -6 Q-86 46 -19 32 L-15 14Z M50 -5 Q67 46 6 32 L0 14Z",ue,ye,5);for(const s of[-28,12])Ge(e,s,23,6,10,ye,null);fe(e,"M-31 54 Q-2 41 20 48",null,"#ff7061",7),fe(e,"M-65 -32 Q-53 -49 -30 -51",null,"#ffffffaa",11)}else if(t==="coin")Wc(e);else if(t==="trampoline"){for(const o of[-62,0,62]){e.save(),e.translate(o,0);for(const s of[ye,ue])fe(e,"M0 3 L12 14 L-12 25 L12 36 L-12 47 L0 58",null,s,s===ye?15:7);e.restore()}Ge(e,0,59,96,25,je(e,34,84,no,"#bb2054")),Ge(e,0,0,107,38,"#573bb1",ye,10),Ge(e,0,-5,107,38,null,it,13),Ge(e,0,-5,78,22,null,ue,4);for(const o of[0,-37])e.save(),e.translate(0,o),fe(e,"M-45 -27 L0 -63 L45 -27 V-2 L0 -33 L-45 -2Z",it),e.restore()}else if(t==="rocket")e.rotate(.47),fe(e,"M-25 48 Q-41 82 0 116 Q41 82 25 48 Z","#ff791d"),fe(e,"M-15 48 L0 97 L15 48 Z",it,null),fe(e,"M-26 -17 Q-82 0 -69 72 L-24 37 H24 L69 72 Q82 0 26 -17Z","#ee3556"),fe(e,"M-33 53 Q-68 -43 0 -111 Q68 -43 33 53Z",je(e,-100,53,"#fffaf3",ue,"#a5daf5")),fe(e,"M-35 -55 Q-18 -96 0 -111 Q18 -96 35 -55Z","#ff334e"),ge(e,0,-8,26,"#0599e3"),ge(e,-6,-15,9,ue,null),fe(e,"M-34 36 H34 V55 H-34Z","#ff3455");else if(t==="magnet"){e.rotate(.32);for(const[o,s]of[[ye,55],["#ff2453",42],["#ff9eac",7]])fe(e,"M-60 -74 V20 A60 60 0 1 0 60 20 V-74",null,o,s);fe(e,"M-84 -82 H-36 V-43 H-84Z M36 -82 H84 V-43 H36Z",ue),fe(e,"M-11 -73 L24 -73 L4 -33 H30 L-14 26 L-4 -13 H-30Z",it,ye,5)}else if(t==="box"){e.rotate(-.16),fe(e,"M-98 -63 L-44 -99 H94 V57 L44 89 H-98Z","#7e31df"),fe(e,"M-98 -63 L-44 -99 H94 L44 -63Z","#ff9cdb"),fe(e,"M-98 -63 H44 V89 H-98Z",je(e,-63,89,"#ff72c0","#ed1e82"));for(const o of[-83,29])for(const s of[-47,74])ge(e,o,s,6,ue,null);fe(e,"M-62 -17 C-63 -57 10 -53 8 -20 C6 2 -16 3 -16 24 H-40 C-43 -3 -17 -7 -15 -17 C-12 -31 -39 -34 -39 -12 Z",it,ye,5),ge(e,-28,48,14,it,ye,5),bt(e,48,-64,31)}else if(t==="balloon"){fe(e,"M0 36 C-69 82 53 75 -12 116",null,ye,6),fe(e,"M0 24 L14 56 H-14Z","#ffb300");const o=e.createRadialGradient(-28,-58,8,-6,-33,87);o.addColorStop(0,"#fff6b8"),o.addColorStop(.52,"#ffd22e"),o.addColorStop(1,"#f08a00"),fe(e,"M0 42 C-98 1 -94 -112 0 -112 S98 1 0 42 Z",o),Ge(e,-29,-76,11,18,ue,null);for(const s of[-23,23])Ge(e,s,-32,6,11,ye,null);fe(e,"M-11 -16 Q0 0 11 -16",null,ye,5)}else t==="core"?(Ge(e,0,0,104,38,null,ye,20),Ge(e,0,0,104,38,null,"#ffc247",10),fe(e,"M0 -112 L46 -34 L34 42 L0 112 L-34 42 L-46 -34Z",je(e,-112,112,"#f2b0ff","#a63dff","#5b14d6")),fe(e,"M0 -104 L-36 -32 L0 -12Z","#ffe2ff",null),fe(e,"M-103 6 A104 38 0 0 0 103 6",null,"#ffe08a",9),bt(e,44,-70,26)):t==="gate"&&(ge(e,0,0,103,"#24146d",ye,10),ge(e,0,0,95,null,"#ff67ed",11),ge(e,0,0,86,null,mt,4),Do(e,5,o=>fe(e,"M0 -82 Q95 -22 0 0 Q59 -33 0 -82",o%2?mt:"#be87ff",null)),ge(e,0,0,16,ue,null),bt(e,-60,-67,32),bt(e,62,57,17))}function qc(e,t){if(t===2){for(let o=-2;o<=2;o++){const s=o===0?202:100+Math.cos(o*4)*66;e.save(),e.translate(o*34,110),e.fillStyle=je(e,-s,0,ye,"#8c58da"),e.strokeStyle=ye,e.lineWidth=4,e.fillRect(-18,-s,36,s),e.strokeRect(-18,-s,36,s),e.fillStyle=o%2?no:mt,e.fillRect(-18,-s,36,6);for(let n=16;n<s-10;n+=14)e.fillStyle=n%3===2?"#7e8aee":n%3===1?"#f9c1ff":mt,e.fillRect(-10,n-s,7,5),n%3&&e.fillRect(3,n-s,7,5);e.restore()}fe(e,"M0 -87 V-119",null,ye,5),ge(e,0,-117,6,no,ue,3)}else if(Ge(e,0,102,124,25,"#ffffff8c",null),Ge(e,0,96,119,24,je(e,77,120,ue,t===0?"#ffdc75":"#ffa9d4",t===0?"#ffc569":"#f065a4"),null),Ge(e,0,100,68,9,"#564c9929",null),t===0){fe(e,"M-48 100 Q-35 13 0 -41 Q-17 -1 -22 99Z","#cc6e35","#894225",4),fe(e,"M-45 95 Q-36 14 -8 -24",null,"#f8ac56",4);for(const o of[1,-1])e.save(),e.scale(o,1),fe(e,"M4 100 Q-6 68 34 67 L28 83 Q40 54 73 57 L53 82 Q71 75 91 85 Q64 91 61 95Z","#71cc40","#349347",2),e.restore();e.translate(0,-42);for(const o of[-2.5,-.5,-3.42,.19,-1.4,.82,-4.15])e.save(),e.rotate(o),e.scale(Math.sin(o)<-.7?.72:1,.88),fe(e,"M0 0 Q40 -91 113 5 L84 -9 L69 -25 L72 -11 L43 -18 L31 -30 L34 -13Z",je(e,-35,7,"#94eb55","#16b76b","#008450"),"#04785d",2),fe(e,"M0 0 Q49 -54 103 -5",null,"#dffe9b",3),e.restore();ge(e,-1,6,12,"#85472d",null),ge(e,15,12,11,"#9b592d",null)}else fe(e,"M-2 100 V-4",null,ye,21),fe(e,"M-2 100 V-4",null,ue,13),e.translate(-2,-45),ge(e,0,0,72,ue),Do(e,7,()=>fe(e,"M0 0 Q49 21 68 -16 L67 15 Q22 36 0 0",no,null)),fe(e,"M-55 -15 Q-47 -50 -10 -57",null,"#ffffffbf",10)}function Vc(e,t,o,s){e.save(),e.translate(t+s*.86,o+s*.16),e.scale(s/100,s/100),fe(e,"M28 24 L92 -6 L330 262 L232 330Z",je(e,0,300,"#1f63c4","#132745"),ye,9),fe(e,"M30 30 L92 -2 L126 36 L62 78Z","#16284b",ye,8),fe(e,"M42 52 L106 17",null,it,8),fe(e,"M-38 -10 Q-46 -44 -8 -50 Q48 -58 88 -18 Q98 8 60 36 Q26 52 4 28 Q-30 20 -38 -10Z",ue,ye,8),fe(e,"M-34 -14 Q-2 -10 20 -24 M-22 8 Q6 10 30 -4",null,"#9fb4d0",6),e.restore()}function Qc(e,t){const o=e.getContext("2d",{alpha:!1}),s=new Map,n=uo.map(({sky:c})=>{const d=new Image;return d.src="./skies/"+c+".webp",d}),a=new Image;a.src="./arcade/effects/stamps.webp";const i=new Image;i.onload=()=>{for(let c=0;c<2;c++)s.set("tree"+c,ts(d=>{const P=()=>d.drawImage(i,c*256,0,256,256,-128,-128,256,238);P(),d.globalCompositeOperation="multiply",d.fillStyle=je(d,-128,128,uo[c].plant,c?"#ff68d7":"#1ae3a4",ue),d.fillRect(-128,-128,256,256),d.globalCompositeOperation="destination-in",P(),d.globalCompositeOperation="destination-over",Ge(d,0,104,77,19,je(d,83,122,ue,c?"#ff92cc":"#ffe575"),null)}))},i.src="./nature/trees.webp";for(let c=0;c<3;c++)s.set("hoop"+c,ts(d=>Hc(d,c),t.quality==="low"?320:532)),s.set("island"+c,ts(d=>qc(d,c)));for(const c of["bomb","trampoline","coin","core","gate","box","balloon","rocket","magnet"])s.set(c,ts(d=>qa(d,c)));const l={},u=c=>(c==="stock"||l[c]||(l[c]=new Image,l[c].src="./arcade/skins/"+c+".webp"),l[c]);let z,f,g,p,L,A,C,b,S,r,x,Z,H,N=0,re,Y,J,_;const h=c=>C/(A+c),y=(c,d)=>p+(c-g)*d,v=(c,d)=>b+(L-c)*d,M=(c,d,P,D)=>{const G=D*1.28;o.drawImage(s.get(c),d-G,P-G,G*2,G*2)};function T(c){const d=uo[c];o.fillStyle=je(o,0,b,d.skyTop,d.haze),o.fillRect(0,0,z,b+1);const P=Math.max(z/3,b*1.42);function D(F){const B=n[F];if(!B.naturalWidth)return;const Q=(z-P*3)*(.5+.006*g);o.drawImage(B,Q,b-P*.72,P*3,P),o.fillStyle=je(o,0,b,"#ffffff00",uo[F].haze+"1a",uo[F].haze+"ab"),o.fillRect(0,0,z,b)}o.save(),o.beginPath(),o.rect(0,0,z,b+1),o.clip(),D(c);const G=x%300;if(G>260&&(o.globalAlpha=(G-260)/40,D((c+1)%3)),o.restore(),o.fillStyle=je(o,b-f*.064,b,"#ffffff00",d.haze),o.fillRect(0,b-f*.064,z,f*.064+1),o.fillStyle=je(o,b,f,d.haze,d.sea,d.edge),o.fillRect(0,b,z,f-b),c===2){const F=Math.min(z,f)*.095;o.save(),o.translate(.8*z-g*2,b*.68),o.rotate(-.32),ge(o,0,0,F,je(o,-F,F,"#ffd2fb",no,"#8c2bc5"),ue,1),Ge(o,0,0,F*1.65,F*.33,null,"#ffdf7e",4),o.restore()}for(let F=0;F<34;F++){const B=(F*.219+x%2e3*.002)%1;o.fillStyle="#ffffff5a",o.fillRect((.32+F*.618)%1*z,b+(f-b)*B*B,10+B*40,1+B*3)}}function m(){const d=Math.floor((x+180)/6);for(let P=d;P>=Math.floor((x-A)/6);P--){const D=P*6-x;if(D+6<=-A+.1)break;const G=Ds(P*6+N),F=uo[G],B=h(D+6),Q=h(Math.max(D,-A+.05)),ne=v(0,B)-.55,ie=v(0,Q);if(ne>f)break;const X=(V,de,ce)=>{o.fillStyle=ce,o.beginPath(),o.moveTo(y(V,B),ne),o.lineTo(y(de,B),ne),o.lineTo(y(de,Q),ie),o.lineTo(y(V,Q),ie),o.fill()};o.globalAlpha=.23+.77*zt((160-D)/95),X(-17,17,F.edge),X(-14.7,14.7,F.lane[P&1]),D<89&&(X(-16.45,16.45,"#24046518"),X(-12.7,12.7,F.lane[P&1]),X(-3.25,3.25,"#ffffff19"));for(const V of[-1,1]){if(X(14.7*V,16.5*V,P&1?ue:F.rail),X(12.7*V,13*V,ue),X(6.4*V,6.55*V,"#ffffff79"),D<90&&(X(13.1*V,14.7*V,F.edge),X(16.55*V,16.68*V,ue),X(12.32*V,12.58*V,"#ffffff69"),P%2===0&&D>-A+3))for(let ce=1;ce<=3;ce++){const pe=D+ce*1.35;o.beginPath();for(const[he,ze]of[[9,-.8],[10.4,.1],[11.8,-.8],[11.8,-.26],[10.4,.7],[9,-.26]]){const Se=h(pe+ze);o.lineTo(y(V*he,Se),v(0,Se))}o.closePath(),o.fillStyle="#ffffff87",o.fill()}const de=D+3;if(de>-A+1&&P%2===0){const ce=h(de),pe=y(V*(25+2*Math.cos(P*2+V)),ce),he=(G===2?8+2*Math.sin(P*V):6.4+Math.cos(P*2+V))*ce;if(pe+he*1.28<0||pe-he*1.28>z)continue;const ze="tree"+G;o.save(),o.translate(pe,v(0,ce)-he*1.08),o.scale(-V,1),M((P+V+1)%4===0&&s.has(ze)?ze:"island"+G,0,0,he),o.restore()}}o.globalAlpha=1,P&1&&D>0&&X(-.1,.1,"#ffffff9e")}}function O(c){const d=c.z-x;if(c.hit||d<0||d>105)return;const P=h(d),D=y(c.x,P),G=v(c.y,P),F=c.r*P;if(!(D<-1.3*F||D>z+1.3*F||G<-1.3*F||G>f+1.3*F)){if(o.save(),o.globalAlpha=zt((105-d)/70),c.type!=="coin"&&Ge(o,D,v(0,P),F*.92,F*.18,"#2b236233",null),c.type==="hoop"){if(M("hoop"+Ds(c.z+N),D,G,F),!t.reduced){const B=r*2+c.id;bt(o,D+F*Math.cos(B),G+F*Math.sin(B),F*.24)}}else o.translate(D,G),c.type==="coin"&&!t.reduced&&o.scale(.25+.75*Math.abs(Math.cos(r*4+c.id*.35)),1),c.type==="gate"&&o.rotate(r*3),M(c.type,0,0,F);o.restore()}}function j(c){const{run:d,angle:P,aim:D,power:G}=c,F=[d.seed,P,D,Math.round(G*50),d.levels.launch,d.ride].join("/");F!==_&&(_=F,J=Oa(d,{angle:P,aim:D,power:G}));const B=d.objects.find(ne=>ne.type==="hoop");let Q=0;for(let ne=1;ne<J.length;ne++){const ie=J[ne];if(B&&ie.z>=B.z){const V=J[ne-1],de=(B.z-V.z)/(ie.z-V.z),ce=h(B.z),pe=y(V.x+(ie.x-V.x)*de,ce),he=v(V.y+(ie.y-V.y)*de,ce),ze=Math.max(6,ce*.59);ge(o,pe,he,ze,"#16122c66",ye,5),ge(o,pe,he,ze,null,mt,3),ge(o,pe,he,ze*.29,ue,ye,1.5);break}if(ie.z-Q<.82+ie.z*.066)continue;Q=ie.z;const X=h(ie.z);ge(o,y(ie.x,X),v(ie.y,X),Math.max(2.1,X*.123),ue,ye,1.6)}}function R({type:c,progress:d,tier:P=1,boostAt:D=null},G){const F=c==="supernova",B=c==="wormhole",[Q,ne,ie]=F?[it,"#ff4222","#50eaff"]:B?["#ff52d8","#671be3",mt]:[mt,"#0970fe","#ff58ba"],X=zt(d),V=t.reduced,de=V?0:X,ce=zt(Math.min(X,1-X)*6);if(!ce)return;const pe=z*.5,he=f*(z>f?.512:.465),ze=Math.min(z,f),Se=Math.hypot(pe,Math.max(he,f-he))+8,ve=ze*(F?.092:.056),tt=X>.5,We=Se*(tt?1-ce:ce);o.save(),o.translate(pe,he),V?o.globalAlpha=ce:ce<1&&(o.beginPath(),tt&&o.rect(-pe,-he,z,f),o.moveTo(We,0),o.arc(0,0,We,0,to),o.clip("evenodd"));const me=o.createRadialGradient(0,0,0,0,0,ze*.82);me.addColorStop(0,ue),me.addColorStop(.105,Q),me.addColorStop(.23,ne),me.addColorStop(.65,"#24124e"),me.addColorStop(1,"#09072d"),o.fillStyle=me,o.fillRect(-pe,-he,z,f),o.save(),o.rotate(de*(B?-1.6:.6));const lt=B?.53:.26;Do(o,32,we=>{o.beginPath(),o.moveTo(0,0),o.quadraticCurveTo(Se*.24,Se*lt,Se*1.35,0),o.lineTo(Se*1.35,Se*(we%4?.052:.19)),o.quadraticCurveTo(Se*.24,Se*lt,0,0),o.fillStyle=we%4?Q+"60":ne+"a8",o.fill()}),o.restore();const Ce=we=>ve*(Se/ve)**(we%1),Ze=D===null||V?0:zt((X-D)/(1-D)),vt=de*(.72+P*.038)+Ze*Ze*.58;for(let we=0;we<7;we++){const Ae=Ce(we/7+vt),ft=de*1.3+Ae/ze;ge(o,0,0,Ae,null,Q+"62",Math.max(1,Ae*.009));for(let Re=0;Re<5;Re++){const Ue=ft+Re*to/5;o.beginPath(),o.arc(0,0,Ae,Ue,Ue+.44),o.strokeStyle=Re%3?Q+"a4":ie+"d9",o.lineWidth=Math.max(1,Ae*.024),o.stroke()}}const Qt=(t.quality==="low"?58:105)*(t.particles??1);for(let we=0;we<Qt;we++){const Ae=Ce(vt*1.18+we*.41421356),ft=we*2.4+de*.34,Re=Ae*Math.cos(ft),Ue=Ae*Math.sin(ft),$t=we%3?ue:we%2?Q:ie;if(we%7===0)bt(o,Re,Ue,Ae*.06,$t);else{o.beginPath(),o.moveTo(Re,Ue);const qe=we%4?1.2:1.58;o.lineTo(Re*qe,Ue*qe),o.strokeStyle=$t,o.lineWidth=Math.max(1,Ae*(we%5?.008:.022)),o.stroke()}}if(!V&&t.particles!==0){const we=X<.5,Ae=we?"donut":"shark",ft=u(G===Ae?"pizza":Ae);if(ft.naturalWidth){const Re=X*2%1,Ue=Ce(Re),$t=we?-.98+Re*1.14:2.38+Re*.81,qe=Ue*.24;o.save(),o.globalAlpha=zt(Math.min(Re,1-Re)*5),o.translate(Ue*Math.cos($t),Ue*Math.sin($t)),o.rotate(.5-Re),we?Ge(o,0,0,qe*1.55,qe*.29,null,ie,qe*.11):o.scale(-1,1),o.drawImage(ft,-qe,-qe*.85,qe*2,qe*1.7),we&&(o.beginPath(),o.ellipse(0,0,qe*1.55,qe*.29,0,0,Math.PI),o.strokeStyle=ue,o.lineWidth=qe*.07,o.stroke()),o.restore()}}if(a.naturalWidth&&(o.save(),o.globalCompositeOperation="lighter",o.drawImage(a,0,0,256,256,-ve*9,-ve*.75,ve*18,ve*1.5),o.rotate(de*to*.26),Do(o,5,()=>o.drawImage(a,256,0,256,256,-ve,-ve*3.1,ve*2,ve*2.7)),o.restore()),B||F?(ge(o,0,0,ve,B?"#100325":je(o,-ve,ve,ue,it,"#ff8113"),ue,ve*.07),B&&(o.save(),o.rotate(-.34),o.beginPath(),o.moveTo(-2.45*ve,0),o.bezierCurveTo(-ve,.32*ve,ve,.32*ve,ve*2.45,0),o.strokeStyle=Q,o.lineWidth=ve*.25,o.stroke(),o.strokeStyle=ue,o.lineWidth=ve*.074,o.stroke(),o.restore())):bt(o,0,0,ve*1.18),Ze>0&&Ze<.6){const we=Ze/.6,Ae=ve+we*(Se-ve);o.globalAlpha=1-we,ge(o,0,0,Ae,null,ie,ze*.046),ge(o,0,0,Ae,null,ue,ze*.018),ge(o,0,0,Ae*.85,null,Q,ze*.008)}o.restore(),!V&&ce<1&&(ge(o,pe,he,We,null,Q,ze*.032),ge(o,pe,he,We,null,ue,ze*.014))}function k(c,d){const{run:P,skin:D,aim:G}=c,F=P.warp&&!t.reduced?Math.sin(Math.PI*P.warp.progress):0,B=S*(d?1.5:1.08+F*.32),Q=P.boosting||P.rocket>0,ne=P.gate?"#cf4cff":P.diving?"#ff3f98":Q?"#ff8700":mt;let ie=Z,X=H+F*f*(z>f?.085:.042);if(d){const V=c.draw*(1-c.snap);ie-=B*.5*V,X+=B*.55*V}else if(!P.done){o.save(),o.translate(ie,X),o.rotate(P.vx*.038);for(const[V,de]of[[.84,ne],[.5,it],[.27,ue]])o.fillStyle=je(o,0,B*4,de,de+"00"),o.beginPath(),o.moveTo(-V*B,0),o.lineTo(V*B,0),o.lineTo(V*.3*B,B*5),o.lineTo(-V*.3*B,B*5),o.fill();P.magnet>0&&ge(o,0,0,B*1.3,null,mt,3),o.restore()}o.save(),o.translate(ie,X),o.rotate(d?G*.014:P.vx*.022),u(D)?.naturalWidth?(o.shadowColor="#1711429e",o.shadowBlur=3,o.shadowOffsetY=3,o.drawImage(l[D],-B*1.15,-B*.96,B*2.3,B*1.92)):(o.scale(1,d?.63:.42),ge(o,0,6,B,ye,ue,3),d||o.rotate(r*6),o.drawImage(s.get("stock"),-B,-B,B*2,B*2)),o.restore(),d&&Vc(o,ie,X,B)}function w(c){if(!(t.reduced||t.particles===0)){if(c.rocket||c.boosting||c.gate){const d=c.gate?"#fe7affaa":"#ffffff9e";o.fillStyle=d;for(let P=0;P<22*(t.particles??1);P++){const D=to*P/22,G=.65+.6*((r*2+P*.2763)%1),F=z*.61*Math.cos(D),B=f*.73*Math.sin(D),Q=Z+F*G,ne=f*.5+B*G;o.beginPath(),o.moveTo(Q,ne),o.lineTo(Q-F*.22,ne-B*.22),o.lineTo(Q-B*.007,ne+F*.007),o.fill()}}for(let d=c.events.length-1;d>=0;d--){const P=c.events[d],D=(c.time-P.time)*1.7;if(D>1)break;if(["miss","finish","boost"].includes(P.type))continue;const G=P.type==="box"?P.extra:P.type,F=Math.ceil((G==="coin"?5:16)*(t.particles??1));if(o.save(),o.globalAlpha=(1-D)*.94,G==="bomb"||G==="gate"){const B=G==="gate",Q=S*(1+8*Math.sqrt(D));ge(o,Z,H,Q,null,B?"#ad46ff":"#ff6741",S*.48),ge(o,Z,H,Q*.9,null,B?mt:it,S*.21),ge(o,Z,H,Q+.26*S,null,ue,2)}for(let B=0;B<F;B++){const Q=to*B/F,ne=S*(1+D*(B%3+2));bt(o,Z+Math.sin(Q)*ne,H+Math.cos(Q)*ne,S*.24,[it,no,mt,ue][B%4])}o.restore()}}}function E(c){const{run:d,phase:P,objects:D=d.objects}=c,G=P==="ready"||P==="charging";z=Math.max(1,e.clientWidth),f=Math.max(1,e.clientHeight);const F=Math.min(window.devicePixelRatio||1,t.quality==="low"?1:1.75),B=Math.round(z*F),Q=Math.round(f*F);(e.width!==B||e.height!==Q)&&(e.width=B,e.height=Q,o.lineCap=o.lineJoin="round"),o.setTransform(F,0,0,F,0,0),o.imageSmoothingQuality="medium",Y!==d&&(Y=d,re!==d.disc&&(re=d.disc,s.set("stock",Ja(d.disc.name?d.disc:ei[0],256)))),r=t.reduced?0:c.clock,x=d.z,N=d.zoneOffset||0;const ne=(1-zt(x/21))**2,ie=z<=680&&z<f,X=f>675?Math.max(.053*f,Math.min(101,277-f*.24)):Math.min(80,222-f*.24),V=ne*(ie?X:f*.045);b=f*(.355-.145*zt((d.y-3.6)/16))-(ie?V*.75:0),S=Math.min(f*.071,z*.045);const de=(5.2+5.3*zt((z/f-.74)/1.25))*ne;if(g=d.x*.88+de,p=z*.5+S*de*.57,C=Math.min(f*.76,z*.85),A=C/S,L=d.y+(f*.61-V-b)/S,Z=y(d.x,S),H=v(d.y,S),!d.warp||t.reduced||Math.min(d.warp.progress,1-d.warp.progress)<1/6){T(Ds(x+N)),m(),Ge(o,Z,v(0,S),S*1.1,S*.27,"#20275666",null);const{gate:ce}=d;for(let pe=D.length-1;pe>=0;pe--)O(D[pe]);ce&&O({...ce,type:"gate",id:0,r:4.8*zt((d.z-ce.from)/12)})}G?j(c):d.warp?R(d.warp,c.skin):w(d),k(c,G)}return{draw:E,dispose(){i.onload=null,n.length=0,s.clear(),J=Y=re=null}}}const{sin:pt,cos:Zc,exp:oa,floor:Xc,max:To,min:sa,PI:Is}=Math,{smoothstep:Ao,lerp:Kc}=He,os=12,Yc=45,Eo={bomb:.1,balloon:.1,box:.32,rocket:.42,magnet:.28,trampoline:1},na=Object.keys(Eo),aa=e=>e[0].toUpperCase()+e.slice(1),Jc=[-.706,1.245,0],el=[0,-.68,0],tl=.38;function ol(e){return e.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float dip;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        float reach=min(1.,length(position.xz)/.76);
        objectNormal.xz-=position.xz*dip*6.*(1.-reach)/.58;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        transformed.y-=dip*(1.-smoothstep(0.,.76,length(position.xz)));`)},e}function sl(){return new Oe({transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 p;
      varying float strength;
      void main(){
        p=position.xz;
        vec4 view=modelViewMatrix*instanceMatrix*vec4(position,1.);
        strength=instanceColor.r*(1.-smoothstep(70.,125.,-view.z));
        gl_Position=projectionMatrix*view;
      }`,fragmentShader:`
      varying vec2 p;
      varying float strength;
      void main(){
        gl_FragColor=vec4(.03,.02,.12,strength*(1.-smoothstep(.55,1.,length(p))));
      }`})}function nl(e,t){const o=t.quality==="low",s=new At;s.name="Arcade gadgets",e.add(s);const n=Object.create(null),a=Object.create(null),i=new Uo,l=new Uo,u=new Fe,z=new ke;let f=!1;function g(_,h,y){const v=new Ot(_,h,os);return v.count=0,v.visible=!1,v.frustumCulled=!1,v.instanceMatrix.setUsage(ct),y&&v.setColorAt(0,z.setScalar(1)),s.add(v),v}const p=g(new dt(2,2).rotateX(-Is/2),sl(),!0);p.renderOrder=1;const L=Object.create(null);for(const _ of na){const h=document.createElement("canvas");h.height=h.width=128;const y=h.getContext("2d");y.lineJoin=y.lineCap="round",y.translate(64,64),y.scale(.5,.5),y.save(),qa(y,_),y.restore();const v=new dn(h);v.colorSpace=Ma,L[_]=g(new dt(2.56,2.56),new Ht({map:v,alphaTest:.3}))}function A(){for(const _ of Object.keys(L)){const h=L[_];h.removeFromParent(),h.material.map.dispose(),h.material.dispose(),h.geometry.dispose(),h.dispose(),delete L[_]}}const C=new AbortController;Bt("./arcade/gadgets/stunts.glb",C.signal).then(_=>{for(const[h,y]of Object.entries(_)){const v=h.startsWith("Bed"),M=o&&na.some(T=>aa(T)===h);n[h]=[];for(const{finish:T,geometry:m}of y){if(f||M||o&&h==="Bed"){m.dispose();continue}const O=v?`bed ${T}`:T,j=a[O]??=v?ol(Ke(T)):Ke(T),R=g(m,j,T==="glow");if(v){const w=new Vt(new Float32Array(os),1);m.setAttribute("dip",w.setUsage(ct))}const k=T!=="glow"&&T!=="glass";R.receiveShadow=!o&&k,R.castShadow=R.receiveShadow&&!h.endsWith("Far"),n[h].push(R)}}A()}).catch(_=>{f||console.warn("Could not load arcade models",_)});function b(_,h,y=1,v=0){for(const M of n[_]??[]){if(M.count>=os)continue;const T=M.count++;M.setMatrixAt(T,h),M.instanceColor&&M.setColorAt(T,z.setScalar(y)),M.geometry.attributes.dip?.setX(T,v)}}function S(_,[h,y,v],M,T,m,O,j){l.position.set(h,y,v),l.rotation.set(0,m,O),l.scale.set(M,T,M),l.updateMatrix(),b(_,u.multiplyMatrices(i.matrix,l.matrix),j)}function r(_,h,y,v){p.count>=os||(l.position.set(_,.045,-h),l.rotation.set(0,0,0),l.scale.set(y,1,y),l.updateMatrix(),p.setColorAt(p.count,z.setScalar(v)),p.setMatrixAt(p.count++,l.matrix))}const x=new Map;let Z,H=0;function N(_){for((Z!==_||H>_.events.length)&&(Z=_,H=0,x.clear());H<_.events.length;H++){const h=_.events[H];h.type in Eo&&x.set(h.objectId,h.time)}}function re(_,h){const y=x.get(h.id);if(y===void 0||t.reduced&&h.type!=="trampoline")return-1;const v=To(0,_.time-y);return h.type==="trampoline"||v<Eo[h.type]?v:-1}function Y({run:_,objects:h=_.objects,clock:y=0,camera:v}){const M=!t.reduced;for(const T of s.children)T.count=0;N(_);for(const T of h){const{x:m,y:O,z:j,r:R,type:k,id:w}=T,E=j-_.z;if(!(k in Eo)||E>125||E<-12)continue;const c=k==="trampoline"||k==="bomb";let d=1-Ao(E,108,125);c||(d*=Ao(E,-5,-1));let P=-1;if(T.hit&&(P=re(_,T),P<0)){const V=_.gate&&M&&!x.has(w)?_.time-_.gate.time:1;d*=1-Ao(V,0,.25)}if(d<.01)continue;const D=M?y+(w??0)%29*.47:0,G=To(0,P),F=sa(1,G/Eo[k]),B=pt(D*2.7),Q=.14+.14*pt(D*2);if(i.position.set(m,O+(c?0:.073*R*pt(D*2.38)),-j),L[k]){if(T.hit)continue;i.position.y=To(i.position.y,R),i.scale.setScalar(R*d),v?i.quaternion.copy(v.quaternion):i.quaternion.identity(),i.updateMatrix(),L[k].setMatrixAt(L[k].count++,i.matrix);continue}let ne=1,ie=0;switch(k){case"bomb":i.rotation.set(.03,Q,.07*B),i.position.y+=.84*R*.45*F,d*=1+.45*F;break;case"balloon":i.rotation.set(.03,Q,.12*B),d*=1+.5*F;break;case"rocket":i.rotation.set(-.12-.6*F,Q,(-.33+.1*B)*(1-F)),i.position.y+=62*G*G,i.position.z-=40*G,d*=1-Ao(F,.45,1);break;case"magnet":i.rotation.set(.09,Q,.29+.14*B+F*3),i.position.lerp(l.position.set(_.x,_.y,-_.z),F*F),d*=1-F*F;break;case"box":{const V=D*.65+.19;i.rotation.set(.1,V-.2*pt(V*4)+F*7,.06*B),i.position.y+=R*pt(F*Is*.6),d*=(1+.5*F)*(1-Ao(F,.35,1));break}case"trampoline":i.rotation.set(0,0,0),P>=0&&M&&(ie=.36*oa(-5.5*P)*pt(24*P)),ne=1-.4*To(0,ie),i.position.y=tl*R*ne*d+.02}i.scale.set(R*d,R*d*ne,R*d),i.updateMatrix();const X=o||E>Yc?"Far":"";if(b(aa(k)+X,i.matrix),k==="trampoline"){const V=M?To(0,pt(y*5-j*.14))**3:.3,de=P<0?0:oa(-6*P);b("Bed"+X,i.matrix,.78+.3*V+de,ie)}else if(k==="bomb"){const V=1+.16*pt(D*31)+.1*pt(D*47);S("Spark",Jc,V,V,D*3,D*5,1+.15*pt(D*39))}else if(k==="rocket"){const V=.62+.07*pt(D*23)+.05*pt(D*37)+F;S("Flame",el,1,V,D*9,0,1)}else if(k==="magnet"&&!F){const V=Xc(D*11);S(V%2?"Arc":"ArcAlt",[0,0,0],1,1,V%4>1?Is:0,0,.9+.2*Zc(D*29))}P>=0&&k!=="trampoline"||(c?r(m,j,R*d*(k==="bomb"?.72:1.12),.5):o&&r(m,j,R*d*Kc(.8,1.3,sa(1,O/20)),.34/(1+.08*O)))}for(const T of s.children){if(T.visible=T.count>0,!T.visible)continue;T.instanceMatrix.needsUpdate=!0,T.instanceColor&&(T.instanceColor.needsUpdate=!0);const{dip:m}=T.geometry.attributes;m&&(m.needsUpdate=!0)}}function J(){f=!0,C.abort(),A(),s.removeFromParent();for(const _ of s.children)_.geometry.dispose(),_.dispose();p.material.dispose();for(const _ of Object.values(a))_.dispose()}return{update:Y,dispose:J}}const{PI:wn,sin:Tt,cos:Va}=Math,an=wn*2,al={glass:{opacity:.1,envMapIntensity:1.4}},rn={metal:{metalness:.68,roughness:.24},brushed:{metalness:.62,roughness:.4}};function Ne(e,t=0,o=0,s=0){const n=new At;return n.position.set(t,o,s),e.add(n),n}function Ee(e,t,o=al,s){return t.map(({finish:n,geometry:a})=>{const i=new ut(a,Ke(n,o[n]));return n==="glow"&&s&&i.material.color.setScalar(s),i.castShadow=i.receiveShadow=n!=="glow"&&n!=="glass",e.add(i),i})}function Qa([e],t,o){const{position:s,color:n}=e.geometry.attributes,a=new Float32Array(s.count*4);for(let i=0;i<s.count;i++){const l=t(Math.hypot(s.getX(i),s.getZ(i)));a.set([n.getX(i),n.getY(i),n.getZ(i),l],i*4)}return e.geometry.setAttribute("color",new Wt(a,4)),e.material.color.setScalar(o),Object.assign(e.material,{transparent:!0,depthWrite:!1,side:yo}),e}function ia(e,t,o){const s=o.quality==="low",{model:n,update:a,style:i}=Ai(t);n.scale.set(.72,1.08,.72),e.add(n);const l=new Ri({depthPacking:$i});n.traverse(C=>{C.isMesh&&(C.customDepthMaterial=l)});const u=(C,b,S=1)=>{const r=new ke(b).multiplyScalar(S),x=C.attributes.position.count,Z=new Float32Array(x*3);for(let H=0;H<x;H++)r.toArray(Z,H*3);return C.setAttribute("color",new Wt(Z,3)),C.deleteAttribute("uv"),C},z=Ne(e),f=[[.705,-.034],[.727,-.036],[.744,-.02],[.75,0],[.744,.02],[.727,.036],[.705,.034]].map(C=>new et(...C)),g=u(new za(f,s?48:96),16760389),p=[],L=[];for(let C=0;C<6;C++){const b=C*an/6,S=(r,x,Z,H)=>new Ca(.742,r,s?5:8,H,Z).rotateX(-wn/2).rotateY(x);p.push(u(S(.019,b,.56,s?8:16),i.glow));for(const r of[b-.03,b+.53])L.push(u(S(.027,r,.06,3),16773320))}Ee(z,[{finish:"metal",geometry:Cn([g,...L])},{finish:"glow",geometry:Cn(p)}]);for(const C of[g,...L,...p])C.dispose();const A={done:!1,spinRate:0};return(C,b,S,r)=>{A.spinRate=S,n.rotation.y=b,z.rotation.y=-b*.6,a(A,"backhand",o,r.dt)}}const ss=(e,t)=>(o,s)=>{const n=Ne(o);return Ee(n,s.Disc,t),(a,i)=>{n.rotation.y=i*e}};function il(e,t){const o=Ne(e);return Ee(o,t.Disc),(s,n,a)=>{o.rotation.y=n*.57,o.scale.y=a?1+.035*Tt(4*s):1}}function rl(e,t){const o=Ne(e);Ee(o,t.Disc);const s=Ne(o,0,.07);for(const n of Ee(s,t.Cheese))n.position.y=-.07;return(n,a)=>{o.rotation.y=a*.56,s.scale.y=1+.13*Tt(n*6)}}function cl(e,t){const o=Ne(e);Ee(o,t.Disc);const s=28,n=new Ot(t.Bar[0].geometry,Ke("glow"),s),a=new ke,i=new Fe,l=new Fe;for(let u=0;u<s;u++){const z=.5+.5*Va(u*an*2/s);n.setColorAt(u,a.set(2283775).lerp(new ke(16723880),z).multiplyScalar(.72))}return n.frustumCulled=!1,o.add(n),(u,z,f)=>{o.rotation.y=z*.62;for(let g=0;g<s;g++){const p=(1-u*2.1%1)**2,L=.3+.28*Tt(g*2.4+u*9)*Tt(g*1.7-u*6)+.42*p;l.makeRotationY(g*an/s),i.makeScale(He.clamp(L,.16,1),1,1).setPosition(.315,.056,0),n.setMatrixAt(g,i.premultiply(l))}n.instanceMatrix.needsUpdate=!0}}function ll(e,t){const o=Ne(e),s=Ne(e);Ee(o,t.Disc),Ee(e,t.Cabin),Ee(s,t.Pilot);const n=Ne(e,.205,.225,.2);Ee(n,t.Paw);for(const a of Ee(e,t.Dome))a.renderOrder=2;return(a,i)=>{o.rotation.y=i*.62,s.rotation.y=.23*Tt(2.6*a),s.position.y=.016*Tt(a*4),n.rotation.z=-.12-.36*Tt(a*9)}}function fl(e,t){const o=Ne(e);Ee(o,t.Disc);const s=Ee(o,t.Melt);return(n,a)=>{o.rotation.y=a*.48;for(const{material:i}of s)i.color.setScalar(2.3+.35*Tt(n*3.1)+.15*Tt(n*7.3))}}function dl(e,t){const o=Ne(e),s=Ne(e);return Ee(o,t.Disc,rn,3.6),Ee(s,t.Orbit,rn,2.8),Qa(Ee(e,t.Veil),n=>.2*He.smoothstep(n,.16,.64),1.2),(n,a)=>{o.rotation.y=a*.5,s.rotation.set(.13*Tt(n*1.3),-a*.35-n*.5,.13*Va(n*1.3))}}function ul(e,t){const o=Ne(e),s=Ne(e),n=Ne(e),a=Ne(e);Ee(o,t.Cage),Ee(e,t.Core),Ee(n,t.Photon,{},1.4),Ee(a,t.Shards),s.rotation.set(.2,0,-.12);const i=Ne(s),l=({smoothstep:z})=>f=>z(f,.28,.33)*(1-z(f,.5,.67));Qa(Ee(i,t.Gas),l(He),1.55);const u=new qt;return(z,f,g,{camera:p})=>{o.rotation.y=f*.3,i.rotation.y=z*1.6+f*.55,a.rotation.set(.1,z*.5+f*.3,.16),p&&n.quaternion.copy(e.getWorldQuaternion(u).invert()).multiply(p.quaternion)}}const ra={donut:il,vinyl:cl,pizza:rl,tire:ss(.6),saw:ss(.85),ufo:ll,gold:ss(.5,rn),shark:ss(.42),meteor:fl,halo:dl,void:ul};function ns(e){const t=new Set;e.traverse(o=>{o.isInstancedMesh&&t.add(o),o.geometry&&t.add(o.geometry),o.customDepthMaterial&&t.add(o.customDepthMaterial),o.material&&(t.add(o.material),o.material.map&&t.add(o.material.map))});for(const o of t)o.dispose();e.clear()}function pl(e,t){const o=Ne(e),s=t.quality==="low";let n,a,i,l=0,u,z;const f={id:"skip",name:"Skip",type:"midrange",speed:5,glide:4,turn:-1,fade:1,weight:172,color:"#fc693a"};async function g(L){z?.abort();const{signal:A}=z=new AbortController;try{const C=await Bt(`arcade/skins/${L}.glb`,A),b={};for(const[S,r]of Object.entries(C))if(S.endsWith("Low")===s)b[s?S.slice(0,-3):S]=r;else for(const{geometry:x}of r)x.dispose();if(A.aborted){for(const S of Object.values(b))for(const{geometry:r}of S)r.dispose();return}ns(o),a=ra[L](o,b),l=0}catch(C){if(A.aborted)return;console.warn("Disc",C),ns(o),a=ia(o,i??f,t)}}function p(L){const{run:A,phase:C,dt:b=1/60,clock:S=0}=L,r=Object.hasOwn(ra,L.skin)?L.skin:"stock",x=A.disc?.id?A.disc:f,Z=i!==x&&(i?.id!==x.id||i?.design!==x.design||i?.level!==x.level);i=x,r!=="stock"?n!==r&&g(r):(n!==r||Z)&&(z?.abort(),ns(o),a=ia(o,x,t),l=0),n=r,A!==u&&(l=0,u=A);const H=t.reduced,N=C==="flight"&&!H?6+Math.abs(A.vz)*.22+(A.boosting?4:0):0;l=(l+b*N)%(200*wn),a?.(H?0:S,l,N,L)}return{model:o,update:p,dispose(){z?.abort(),ns(o),o.removeFromParent()}}}const{sin:nt,cos:Jt,PI:It,exp:hl}=Math,{clamp:cn,smoothstep:Ro}=He,as=be,ca=It*2,Gt=e=>cn(e,0,1),Le=16776424,Ie=16766748,Et=16725871,Cs=10765055,mo=5177261,Ct=1953791,is=0,ml=1,gl=2,vl=3,Gs=4,rs=5,cs=6,Ns=7,ls=8,bl=9,Hs=[Ie,Et,mo,Ct,Le,Cs],la=Object.fromEntries(Rt.map(({id:e,color:t})=>{const o=new ke(t);return[e,[o.getHex(),16776168,o.clone().offsetHSL(.06,0,-.14).getHex()]]})),yl={launch:[Le,Ie,Et],coin:[Ie,Le],hoop:[mo,Ie,Le,Ct],boost:[Ie,Ct,Le],bounce:[Ie,Le],slam:[16738345,Ie,Le],dive:[Et,Le,16744756],finish:Hs,bomb:[16729363,16751115,Ie],trampoline:[mo,Ct,Le],rocket:[16733994,Ie,Le],balloon:Hs,box:Hs,jackpot:[Ie,Le,16750359],gate:[Cs,Et,Ct],core:[Cs,Le,Et],rockets:[16733994,Ie,Le],charge:[16729363,16751115,Ie],spring:[mo,Le,Ie],save:[Ct,Le],magnet:[Ct,Le,mo]};function Za(e,t,o,s){const n=new Oe({transparent:!0,depthWrite:!1,side:yo,forceSinglePass:!0,...o}),a=new ut(t,n);return a.name="Frenzy • "+e,a.frustumCulled=a.visible=!1,a.renderOrder=s,a}function wl(){const t=new Ta;t.setAttribute("position",new Ft([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);function o(g){const p=new Vt(new Float32Array(1536),4).setUsage(ct);return t.setAttribute(g,p),p}const s=o("anchor"),n=o("scaleSpin"),a=o("tint"),i=typeof document>"u"?null:new fn().load("./arcade/effects/stamps.webp"),l=new ka,u=Za("Fireworks",t,{uniforms:{stamps:{value:i},riderView:{value:l}},vertexShader:`
      attribute vec4 anchor,scaleSpin,tint;
      uniform vec4 riderView;
      varying vec2 p,fromRider;
      varying vec4 paint;
      varying float kind;
      void main(){
        paint=tint;
        kind=anchor.w;
        p=position.xy;
        float c=cos(scaleSpin.z), s=sin(scaleSpin.z);
        vec2 d=mat2(c,s,-s,c)*(p*scaleSpin.xy);
        if(scaleSpin.w>1.5) {
          gl_Position=vec4(anchor.xy+d,0.,1.);
          fromRider=vec2(2.);
          return;
        }
        vec4 center=viewMatrix*vec4(anchor.xyz,1.);
        if(center.z> -1.5){
          gl_Position=vec4(2.,2.,0.,1.);
          fromRider=vec2(2.);
          return;
        }
        vec4 v=center;
        if(scaleSpin.w>.5) v+=viewMatrix*vec4(d.x,0.,d.y,0.);
        else v.xy+=d;
        // Prevent a shockwave overtaking the camera from washing out the view.
        paint.a*=smoothstep(1.5,4.7,-center.z);
        gl_Position=projectionMatrix*v;
        fromRider=(gl_Position.xy/max(.1,gl_Position.w)-riderView.xy)*riderView.zw;
      }`,fragmentShader:`
      uniform sampler2D stamps;
      varying vec2 p,fromRider;
      varying vec4 paint;
      varying float kind;
      float fill(float dist){
        float px=max(fwidth(dist)*.7,.009);
        return 1.-smoothstep(-px,px,dist);
      }
      void main(){
        vec4 color=paint;
        vec2 a=abs(p);
        float r=length(p);
        if(kind<3.5){
          vec2 cell=vec2(mod(kind,2.),1.-step(1.5,kind));
          float texel=texture2D(stamps,(cell+.5+p*.485)*.5).r;
          if(kind>1.5 && kind<2.5){
            // Quantized smoke lobes give each puff a cel-shaded lit rim.
            color.rgb*=.54+.55*smoothstep(.15,.31,texel+p.y*.13);
            texel*=1.8;
          }
          color.a*=min(1.,texel*1.23);
        }else if(kind<4.5){
          float d=abs(r-.88);
          color.a*=fill(d-.065)*.9+.1*fill(d-.12);
          color.rgb=mix(color.rgb,vec3(1.),.68*fill(abs(r-.92)-.016));
        }else if(kind<5.5){
          float theta=mod(atan(p.x,p.y)+.62832,1.256637)-.62832;
          float edge=r*(cos(theta)+2.12*abs(sin(theta)));
          color.a*=fill(edge-.99);
          color.rgb=mix(color.rgb*.16,color.rgb,fill(edge-.84));
          color.rgb+=vec3(.68)*fill(edge-.63)*smoothstep(-.25,.38,p.y);
        }else if(kind<6.5){
          float d=sqrt(a.x)+sqrt(a.y);
          color.rgb=mix(color.rgb,vec3(1.),fill(d-.76));
          color.a*=fill(d-.96);
        }else if(kind<7.5){
          float d=max(a.x*.87+.16*a.y,a.y*.89+.12*a.x);
          color.rgb*=1.-.47*step(.2,p.x+p.y*.47);
          color.a*=fill(d-.91);
        }else if(kind<8.5){
          float edge=a.x+abs(p.y-.36)*.67;
          color.a*=fill(edge-.91)*smoothstep(-1.,-.34,p.y);
          color.rgb=mix(color.rgb,vec3(1.),.73*fill(edge-.53));
        }else{
          float theta=atan(p.x,p.y);
          float rim=.65+.3*pow(abs(cos(6.*theta)),7.)+.047*sin(19.*theta);
          float t=r/rim;
          color.a*=fill(t-.98);
          color.rgb=mix(color.rgb*.14,color.rgb,fill(t-.89));
          color.rgb=mix(color.rgb,vec3(1.,.61,.025),fill(t-.72));
          color.rgb=mix(color.rgb,vec3(1.,1.,.67),fill(t-.42));
        }
        // Keep the rider readable even when flying through a large detonation.
        color.a*=.08+.92*smoothstep(.37,1.1,length(fromRider));
        gl_FragColor=color;
        #include <colorspace_fragment>
      }`},8),z=new ke;function f(g,p,L,A,C,b,S,r,x,Z=0){if(t.instanceCount>=384||x<=.012||C<=0||b<=0)return;const H=t.instanceCount++;s.setXYZW(H,p,L,A,g),n.setXYZW(H,C,b,S,Z),z.set(r),a.setXYZW(H,z.r,z.g,z.b,Gt(x))}return{mesh:u,add:f,focus(g,p){l.set(p.x,p.y,p.z,1).applyMatrix4(g.matrixWorldInverse).applyMatrix4(g.projectionMatrix);const L=Math.max(.1,l.w),A=g.projectionMatrix.elements;l.set(l.x/L,l.y/L,L/A[0],L/A[5])},begin(){t.instanceCount=0},end(){u.visible=t.instanceCount>0,u.visible&&(s.needsUpdate=n.needsUpdate=a.needsUpdate=!0)},dispose(){i?.dispose()}}}function xl(){const e=new Io,t=(f,g)=>{const p=new Wt(new Float32Array(768*g),g).setUsage(ct);return e.setAttribute(f,p),p},o=t("position",3),s=t("tint",4),n=t("edge",1),a=new Wt(new Uint16Array(768*3),1).setUsage(ct);e.setIndex(a);const i=Za("Contrails",e,{vertexShader:`
      attribute vec4 tint;
      attribute float edge;
      varying vec4 paint;
      varying float offset;
      void main(){
        paint=tint;
        offset=edge;
        vec4 v=viewMatrix*vec4(position,1.);
        paint.a*=smoothstep(.8,3.,-v.z);
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`
      varying vec4 paint;
      varying float offset;
      void main(){
        float d=abs(offset);
        vec3 rgb=mix(paint.rgb,vec3(1.),.72*(1.-smoothstep(.12,.35,d)));
        float alpha=.79*(1.-smoothstep(.44,.61,d))+.21*(1.-smoothstep(.44,1.,d));
        gl_FragColor=vec4(rgb,alpha*paint.a);
        #include <colorspace_fragment>
      }`},7);let l,u;function z(f,g,p,L,A){if(!(l+2>o.count)){f||(a.setXYZ(u,l-2,l-1,l),a.setXYZ(u+3,l-1,l+1,l),u+=6);for(let C=-1;C<=1;C+=2)n.setX(l,C),o.setXYZ(l,g.x+C*p.x,g.y+C*p.y,g.z+C*p.z),s.setXYZW(l++,L.r,L.g,L.b,A)}}return{mesh:i,point:z,begin(){l=u=0},end(){i.visible=u>0,i.visible&&(e.setDrawRange(0,u),o.needsUpdate=s.needsUpdate=n.needsUpdate=a.needsUpdate=!0)}}}function Ml(e,t){const o=wl(),s=xl();e.add(o.mesh,s.mesh);const n=o.add;let a,i=0,l=!1,u=0,z=1,f=0,g;function p(){return g=Math.imul(g,1664525)+1013904223>>>0,g/4294967296}const L=h=>h[Math.floor(p()*h.length)],A=new as,C=new as,b=new ke,S=new as,r=Array.from({length:64},()=>new as);let x=0;function Z(h,y,v){if(!(v>=.22||!h.magnet&&!h.levels?.magnet))for(const M of h.objects){if(M.id!==y.objectId)continue;const T=Gt(v/.22);let m,O,j;for(let k=0;k<=10;k++){const w=T*(T*.2+.8*k/10),E=nt(w*It);m=M.x+(S.x-M.x)*w,O=M.y+(S.y-M.y)*w+E*1.7,j=-M.z+(S.z+M.z)*w,A.set(m,O,j),C.set(.026+.064*w,.08*w,0),b.setHex(k<7?mo:Ie),s.point(!k,A,C,b,(1-T)*.89)}const R=.26+.11*nt(T*It);n(rs,m,O,j,R,R,v*8,Ie,1-T*T),n(is,m,O,j,1,1,0,Ie,.67*(1-T));return}}function H(h,y,v){const M=u-y.time;if(M<0||M>.92)return;const T=y.type==="box"?y.extra||"box":y.extra==="slam"||y.extra==="skip"?"slam":y.type,m=yl[T];if(!m)return;const O=y.x,j=y.y,R=-y.z;g=h.seed^Math.imul(41596+v,2654435761);const k=T==="coin",w=T==="bomb"||T==="charge",E=T==="bounce"||T==="slam"||T==="trampoline",c=T==="boost"||T==="dive"||T==="launch",d=w||T==="slam",D=Gt(M/(k?.37:d?.71:.57)),G=1-(1-D)**3,F=1-Ro(D,.19,1),B=k?.89:d?4.6:E?3.3:2.85,Q=.22+B*G,ne=m[0];if(t.reduced){n(is,O,j,R,.9,.9,0,ne,F*.46);return}if(k&&Z(h,y,M),T==="finish")return;if(k||(n(Gs,O,E?.1:j,R,Q,Q,M,ne,F*.82,E?1:0),(d||T==="gate")&&n(Gs,O,j,R,Q*.72,Q*.72,M,Le,F*.67)),n(is,O,j,R,Q*1.4,Q*1.4,0,ne,F*(k?.52:.7)),d){if(M<.28){const X=Math.min(1,M*17+.19)*(T==="bomb"?2.14:1.55);n(bl,O,j,R,X,X,M*1.5,16725014,.9*(1-Ro(M,.09,.28)))}for(let X=0;X<Math.ceil(8*z);X++){const V=ca*X/8+p()*.5,de=.38+G*(.4+p()*.97),ce=G*(1.64+p()*1.61);n(gl,O+Jt(V)*ce,j+nt(V)*ce+M,R+.8,de,de,V,w?16764601:Le,.8*F)}}const ie=Math.round((k?5:c?8:d?30:T==="hoop"?14:16)*z);for(let X=0;X<ie;X++){const V=ca*(X+p())/ie,de=Jt(V),ce=nt(V),pe=Gt(D*(.81+p()*.64)),he=B*(1-(1-pe)**2)*(.49+.94*p()),Se=(k?.04:d?.12:.09)*(.65+1.3*p()),ve=k?.69:.36+p()*.54,tt=O+de*he+(h.x-O)*ve,We=j+(E?Math.abs(ce):ce)*he+.4*M+(h.y-j)*ve-5.5*M*M,me=R-(h.z+R)*ve,lt=X+M*(p()-.5)*14,Ce=1-Ro(pe,.28,1),Ze=k?X%2?rs:cs:X%5===0?rs:X%3===0?cs:d||c?ls:Ns,vt=L(m);Ze===ls?n(ls,tt,We,me,Se*.53,Se*3.8,V-It/2,vt,Ce):Ze===Ns?n(Ns,tt,We,me,Se*(.21+.53*Math.abs(Jt(lt))),Se,lt,vt,Ce):n(Ze,tt,We,me,Se,Se,Ze===rs?lt*.6:.21,vt,Ce)}}function N(h){if(t.reduced||h.done)return;const y=Gt((h.vz-25)*.022+f*.68);if(y<.04)return;const v=Math.round(40*z);for(let M=0;M<v;M++){const T=M*2.3999632,m=(u*(1.53+y+.4*nt(M))+M*.3561)%1,O=Jt(T),j=nt(T),R=(.57+.16*nt(M*7)+m*.88)/Math.max(Math.abs(O),Math.abs(j)),k=(.0026+.0069*y)*(.75+.38*Jt(M));n(ls,R*O,R*j,0,k,(.075+.19*y)*m,T-It/2,h.gate?M%2?Ct:Et:M%4?Le:Ie,y*nt(m*It)*.86,2)}}function re(h){const{run:y,skin:v}=h,M=la[v]??la.stock,T=y.combo>=3,m=!!y.gate,O=y.rocket>0||y.boosting,j=Gt(y.vz/12)*(1-Ro(i,0,.24));if(!x||r[0].distanceToSquared(S)>.018){const k=r[0],w=x?cn(Math.ceil(k.distanceTo(S)/.19),1,36):1;for(let E=1;E<=w;E++){const c=r.pop();c.lerpVectors(k,S,E/w),r.unshift(c),x=Math.min(x+1,r.length)}}if(x<2||!j)return;const R=t.reduced?2.7:4.65+1.65*f+.9*Number(T);for(let k=-1;k<=1;k++){if(t.reduced&&k)continue;const w=!k;let E=0;for(let c=0;c<x;c++){c&&(E+=r[c-1].distanceTo(r[c]));const d=Gt(E/R),P=t.reduced?0:.23*nt(E*1.37-u*10.8),G=(w?.3:.085)*(1-d*.8)*(1+f*.25),F=k*(.49+.48*d+P*d)+P*d*.51;if(A.copy(r[c]),A.x+=F,A.y+=.085*k-.085+d*P,C.set(G,G*(.3*k+P*d),0),(T||m)&&!t.reduced?b.setHSL((u*.6+d*.5+k*.22+1)%1,.97,.62):y.diving?b.setHex(w?Et:Ie):O?b.setHex(w?Ie:k===1?Et:16739082):b.setHex(M[k+1]),s.point(!c,A,C,b,j*(1-d*d)*(w?.42:.7)*(t.reduced?.51:1)),c%9===2&&!w&&!t.reduced&&z>.5){const B=.066+.074*f;n(cs,A.x+k*.11,A.y+.17*nt(c+u*11),A.z,B,B,d,Le,(1-d)*j)}if(d>=1)break}}if(!t.reduced){if(O)for(let k=-1;k<=1;k+=2){const w=.57+.12*nt(u*58+k);n(ml,y.x+k*.39,y.y-.39,-y.z+.77,w,w*1.12,It+k*.31,16754208,.86)}if(m)for(let k=0;k<4;k++){const w=(u*3.1+k*.25)%1,E=.98+w*3.8;n(Gs,y.x,y.y,-y.z+w*4,E,E,0,k%2?Cs:Ct,(1-w)*.49)}if(y.magnet>0){const k=Ro(y.magnet,0,.35);for(let w=0;w<2;w++){const E=w?Ct:Et;b.setHex(E);for(let c=0;c<=19;c++){const d=c/19,P=u*5+It*(w+d*.78);A.set(y.x+1.26*Jt(P),y.y-.13+.38*nt(P+.4),-y.z+1.17*nt(P)),C.set(.056*Jt(P),.07,.056*nt(P)),s.point(!c,A,C,b,d*k)}n(vl,A.x,A.y,A.z,.55,.48,-u*5,E,k),n(cs,A.x,A.y,A.z,.17,.23,.1,Le,k),n(is,A.x,A.y,A.z,.69,.69,0,E,.7*k)}}}}const Y={type:"launch",x:0,y:3.6,z:0,time:0};function J(h){const{run:y,phase:v,dt:M}=h,T=v==="flight"||v==="over";if(z=Gt(t.particles??1)*(t.quality==="low"?.54:1),(y!==a||!T)&&(a=y,l=!1,x=i=f=0),o.begin(),s.begin(),T&&z>0){y.done&&(i+=cn(M,0,.125)),u=y.time+i,l||(r[0].set(0,3.6,0),x=1,l=!0),h.disc?.position?S.copy(h.disc.position):S.set(y.x,y.y,-y.z),o.focus(h.camera,S);let m=y.boosting||y.diving||y.rocket>0||y.gate?1:0;u<.92&&H(y,Y,-1);for(let O=y.events.length-1;O>=0;O--){const j=y.events[O];if(u-j.time>.92)break;j.type!=="coin"&&j.type!=="miss"&&(m=Math.max(m,1-2.5*(u-j.time))),H(y,j,O)}f+=(m-f)*(1-hl(-M*17)),re(h),N(y)}o.end(),s.end()}function _(){o.dispose();for(const h of[o.mesh,s.mesh])e.remove(h),h.material.dispose(),h.geometry.dispose()}return{update:J,dispose:_}}const{smoothstep:fs,clamp:ds}=He,kl=Math.PI*2,xn=`
  uniform vec2 screen;
  uniform float travel, mode, jump, speed;
  const float tau=6.2831853;
  vec2 radial(float a) {return vec2(cos(a),sin(a));}
  vec2 axis(float r){
    float t=travel*3.8+jump;
    vec2 eye=vec2(.105*sin(t),.16+.075*cos(t*1.27));
    float bend=1.-exp(-2.6*r);
    return eye+bend*vec2(.23*sin(t*.77+2.1*r),.127*cos(t+r*2.5))/(1.+r*.75);
  }
  float curl(float r){
    return (1.12+.33*mode)*log(1.+r*2.35)+travel*2.;
  }
`,Mn=`
  uniform float opacity, mode, travel, speed, motion, boost;
  uniform vec3 rider, plasma, arc, shade;
  float clearance(vec2 p){ return length((p-rider.xy)*vec2(1.,1.33))/rider.z; }
`;function Sl(){const t=new Uint8Array(16384);let o=9281;for(let n=0;n<t.length;n++)o=Math.imul(1664525,o)+1013904223>>>0,t[n]=o>>>24;const s=new ya(t,128,128,_i);return s.wrapS=s.wrapT=wa,s.magFilter=Li,s.minFilter=Pi,s.generateMipmaps=s.needsUpdate=!0,s}const zl=xn+`
  varying vec2 position2;
  varying vec2 polar;
  void main() {
    float r=.065*(exp(uv.y*log(1.+(length(screen)+.9)/.065))-1.);
    float a=tau*uv.x;
    polar=vec2(a,r);
    position2=axis(r)+r*radial(a);
    gl_Position=vec4(position2/screen,0.,1.);
  }
`,Cl=Mn+`
  uniform sampler2D randomMap;
  uniform float riderDepth;
  varying vec2 position2;
  varying vec2 polar;
  const float tau=6.2831853;
  float noise(vec2 uv){return texture2D(randomMap,uv/128.).r-.5;}
  float stripe(float d,float w){return 1.-smoothstep(w,w+clamp(fwidth(d),.001,.045),abs(d));}
  float spark(float d,float gain){return 1./(1.+abs(d)*gain);}
  void main(){
    float a=polar.x;
    float r=polar.y;
    float z=log(1.+r*2.35);
    float phase=z*(1.12+.33*mode)+travel*2.;
    float spin=a-phase;
    vec2 dir=vec2(cos(spin),sin(spin));
    vec2 uv=vec2(z*4.8-travel*9.,travel*1.9)+dir*5.;
    float haze=noise(uv)+.48*noise(uv*2.43)+.23*noise(uv*5.99);
    float silk=noise(uv*vec2(2.,5.)+haze)+.42*noise(uv*7.+haze);
    float whorl=spin+.112*haze+.035*silk;
    float band=sin(whorl*3.+sin(whorl*4.+z)*.75);
    vec3 field=mix(shade*.23,shade,.4+.36*band+haze*.25);
    vec3 current=mix(plasma,arc,.5+.48*sin(whorl*4.+.5));
    float glow=.25+.42*band+.66*haze+.20*silk;
    field+=current*max(0.,glow)*.46;
    // Layer hairline currents over broader turbulent gas plumes.
    float filaments=sin(whorl*17.+sin(whorl*11.)*.72);
    field+=current*smoothstep(.47,1.15,filaments)*.18*(.66+silk);
    float silk2=sin(2.*whorl+.45+.085*sin(9.*spin));
    field+=current*(spark(silk2,32.)*.65+stripe(silk2,.018)*.22);
    float static1=noise(vec2(z*38.-travel*22.,travel*11.));
    float static2=noise(vec2(z*118.-travel*17.,travel*19.));
    float bolt=sin(1.5*(spin+.92)+.19*static1+.11*static2+.046*haze);
    float energy=smoothstep(-.45,.58,sin(z*6.-travel*6.+cos(spin*3.)));
    float lum=spark(bolt,54.)*(.26+.74*energy);
    field+=(arc*.73+plasma*.78)*lum+vec3(.86)*stripe(bolt,.007)*energy;
    // Passing gates are broken into lit, bevelled arcs and fine ticks.
    float gates=fract(z*2.16-travel*2.65)-.5;
    float pattern=sin(9.*spin+3.*z);
    float mask=smoothstep(-.86,.06,pattern)*smoothstep(.16,.36,r);
    float metal=stripe(gates,.036)*mask;
    field=mix(field,shade*.32,metal*.7);
    field+=current*mask*(spark(gates,49.)*.57+stripe(gates,.009)*.5);
    field+=arc*mask*(stripe(gates-.039,.004)*.71+stripe(gates+.071,.013)*.63*step(.84,sin(126.*spin)));
    // The bright exit, shadowed accretion disc or solar corona at infinity.
    float hole=step(.5,mode)*(1.-step(1.5,mode));
    float nova=step(1.5,mode);
    float edge=.074+.052*hole+.061*nova;
    float corona=r-edge*(1.+.15*nova*haze+.032*sin(3.*a+travel*6.));
    float flash=exp(-6.*r);
    field+=plasma*flash*1.43;
    field+=(arc+.6)*spark(corona,82.)*(.48+hole+nova*.84);
    field+=vec3(.8)*stripe(corona,.004)*hole;
    float spokes=.42+.21*cos(7.*a)+.24*sin(16.*a+travel*6.)+.12*sin(46.*a+silk);
    field+=plasma*flash*spokes*(.85+.48*nova);
    vec3 inside=mix(vec3(1.,.99,.83)+vec3(0.,haze*.18,0.),vec3(.029,.004,.12)+pow(r/edge,3.)*shade*.6,hole);
    field=mix(field,inside,1.-smoothstep(-.013,.005,corona));
    float flare=abs(r*sin(a-.16*sin(travel*2.)));
    field+=vec3(1.,.89,.66)*spark(flare,260.)*exp(-r*1.65)*(1.-hole);
    field+=plasma*exp(-abs(r-boost*2.6)*17.)*smoothstep(.0,.15,boost)*(1.-smoothstep(.72,1.,boost));
    float gap=clearance(position2);
    field+=arc*.27*exp(-abs(gap-1.)*2.);
    field=mix(field,shade*.36, .61*(1.-smoothstep(.55,1.4,gap)));
    // A pair of ion trails fans out toward the lens. Their leading edges
    // stay attached to the rider even though local track travel is paused.
    vec2 jet=(position2-rider.xy)/rider.z;
    float tail=max(0.,-jet.y);
    float sway=.08*sin(2.5*tail-travel*26.)*min(1.,tail);
    float line=abs(abs(jet.x-sway)-(.32+tail*(.13+.032*tail)));
    float fuel=motion*smoothstep(.03,.49,tail)*(1.-smoothstep(.84,3.8,tail));
    vec3 fire=mix(plasma,arc,smoothstep(.57,2.5,tail));
    fire=mix(fire,vec3(1.,.74,.08),smoothstep(.01,.25,boost));
    field+=fuel*(fire*spark(line,7.)*1.55+vec3(.8)*exp(-line*25.))*(.68+.49*speed);
    // Sample the existing opaque depth only in a tight region around the
    // actual projected rider. Its silhouette stays crisp through every bank.
    gl_FragDepth=gap<1.03?riderDepth:0.;
    gl_FragColor=sRGBTransferEOTF(clamp(vec4(field,opacity),0.,1.));
    #include <colorspace_fragment>
  }
`;function Tl(e){const t=new Ta;t.setAttribute("position",new Ft([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);let o=8941;const s=new Float32Array(e*4);for(let n=0;n<s.length;n++)o=Math.imul(1664525,o)+1013904223>>>0,s[n]=o/4294967296;return t.setAttribute("orbit",new Vt(s,4)),t.instanceCount=e,t}const Al=xn+`
  attribute vec4 orbit;
  varying vec2 p,point;
  varying vec3 paint;
  void main(){
    p=position.xy;
    float phase=fract(orbit.y+travel*(1.1+orbit.z*1.2));
    float r=.085+phase*(.49+phase*2.71);
    float a=orbit.x*tau+.28*curl(r)+jump;
    float rare=step(.904,orbit.w);
    float blink=.76+.24*sin(41.*travel+orbit.z*11.);
    float size=(.0019+.0098*pow(orbit.w,3.))*(.49+r);
    float streak=(.012+r*.246)*(.27+orbit.w)*speed*(1.-rare);
    vec2 tangent=radial(a+.22*r/(r+.6));
    vec2 normal=vec2(-tangent.y,tangent.x);
    vec2 mid=axis(r)+r*radial(a);
    point=mid+normal*p.x*size+tangent*(p.y*size+p.y*streak);
    gl_Position=vec4(point/screen,0.,1.);
    paint=vec3(orbit.z,rare,blink*smoothstep(.08,.31,r)*(1.-smoothstep(.91,1.,phase)));
  }
`,Rl=Mn+`
  varying vec2 p,point;
  varying vec3 paint;
  void main(){
    float mask=smoothstep(1.1,1.72,clearance(point));
    vec2 d=abs(p);
    float s=mix(d.x+d.y*d.y,max(d.x,d.y)+min(d.x,d.y)*3.8,paint.y);
    vec3 c=mix(plasma,arc,paint.x);
    c=mix(c,vec3(1.),1.-smoothstep(.08,.61,s));
    gl_FragColor=sRGBTransferEOTF(clamp(vec4(c,opacity*mask*paint.z*(1.-smoothstep(.16,.98,s))),0.,1.));
    #include <colorspace_fragment>
  }
`;function fa(e){const t=[],o=[],s=[],n=[],a=[],i=new ke,l=new be,u=new qt,z=new Sa,f=new xs(1,32,20),g=new xs(1,12,8),p=new Fi(1.22,1.78,72),L=new Ei(1);function A(b,S,r,x,Z,H=0,N=0,re=0,Y=0,J=0,_=0){if(!r)return;const h=t.length/3;r.attributes.normal||r.computeVertexNormals();const y=r.attributes;u.setFromEuler(z.set(Y,J,_,"ZYX")),x&&i.setHex(x).convertLinearToSRGB();for(let v=0;v<y.position.count;v++)l.fromBufferAttribute(y.position,v).applyQuaternion(u).multiplyScalar(Z),t.push(H+l.x,N+l.y,re+l.z),l.fromBufferAttribute(y.normal,v).applyQuaternion(u),o.push(l.x,l.y,l.z),x||i.fromBufferAttribute(y.color,v).convertLinearToSRGB(),s.push(i.r,i.g,i.b),n.push(b,S);for(let v=0;v<(r.index?.count??y.position.count);v++)a.push(h+(r.index?.getX(v)??v))}for(const b of[0,4])A(b,1,f,b?4784127:16755521,1),A(b,2,p,b?16746189:16773037,1,0,0,0,-1.26),A(b,0,g,15002879,.218,-1.34,.86,-.65),A(b,0,g,16770391,.109,1.28,-.92,.34);A(2,3,f,4386815,.84),A(2,0,g,16766835,.54,0,.45),A(2,0,e.Palm,null,.22,.03,.89,0,.1,.54,-.19),A(2,0,e.Palm,null,.18,-.17,.89,0,.02,-.28,.33),A(2,0,e.Star,null,.37,1.13,.35,0,0,.48,.27),A(2,0,e.Star,null,.23,1.45,.69,0,0,-.31,-.3),e.Dolphin&&(A(1,0,e.Dolphin,null,.287,0,0,0,0,1.25,.08),A(1,0,g,1118264,.058,.74,.168,.385),A(1,0,g,16777215,.021,.733,.187,.431),A(1,0,e.Star,null,.32,-1.63,.35,0,0,.19,-.37),A(1,0,e.Star,null,.22,-1.98,-.2,0,0,-.52,.45));for(const b of[3,5]){const S=b===3;A(b,S?4:0,S?e.Gem:e.Bolt,S?8323057:null,.84),A(b,0,e.Star,null,.52,-.76,.39,.3,0,.44,.35),A(b,0,L,9602257,.26,-1.37,-.22,.3,.4,0,-.34),A(b,0,L,16744879,.19,1.18,-.14,-.38,.31,.54,-.13)}for(const b of[f,g,p,L])b.dispose();const C=new Io;return C.setAttribute("position",new Ft(t,3)),C.setAttribute("normal",new Ft(o,3)),C.setAttribute("paint",new Ft(s,3)),C.setAttribute("orbit",new Ft(n,2)),C.setIndex(a),C}const $l=xn+`
  attribute vec3 paint;
  attribute vec2 orbit;
  varying vec3 color,face,surface;
  varying vec2 point;
  varying float kind,fade;
  mat2 tilt(float a){float s=sin(a),c=cos(a);return mat2(c,s,-s,c);}
  void main(){
    float id=orbit.x;
    kind=orbit.y;
    float u=fract(id/6.+travel*.96+jump*.418);
    float r=.12+u*(.48+u*1.55);
    float lane=.69*sin(1.44*id+jump*4.7+travel*1.5);
    float side=2.*mod(id+step(2.5,id)+step(3.1,jump),2.)-1.;
    if(screen.x<1.){lane*=1.65;r*=.74;}
    vec2 mid=axis(r)+r*vec2(side*cos(lane),sin(lane));
    float size=r*(.159+.02*sin(jump+id*4.));
    float angle=.58*sin(id*3.+travel*2.7+jump);
    float spin=.4*cos(travel*4.+id*3.34);
    if(id==1.)angle+=3.14159*step(0.,side);
    if(id>=3.&&id!=4.)angle+=travel*3.6;
    vec3 body=position;
    face=normal;
    surface=position;
    if(id==1.&&side>0.){body.y*=-1.;face.y*=-1.;}
    if(id>0.&&id!=4.){
      body.xz=tilt(spin)*body.xz;
      face.xz=tilt(spin)*face.xz;
    }
    body.xy=tilt(angle)*body.xy;
    face.xy=tilt(angle)*face.xy;
    point=mid+size*body.xy/(1.-body.z*.089);
    color=paint;
    fade=smoothstep(.22,.49,r)*(1.-smoothstep(.9,1.,u));
    gl_Position=vec4(point/screen,-.972-.012*u-.004*body.z,1.);
  }
`,_l=Mn+`
  varying vec3 color,face,surface;
  varying vec2 point;
  varying float kind,fade;
  void main(){
    float alpha=fade*opacity*smoothstep(1.12,1.94,clearance(point));
    if(alpha<.018)discard;
    vec3 n=normalize(face);
    vec3 c=color;
    float light=dot(n,normalize(vec3(-.63,.79,.34)));
    float d=smoothstep(-.18,.04,light);
    float rim=1.-abs(n.z);
    if(kind>.5&&kind<1.5){
      float belt=surface.y+.28*surface.z+.025*sin(8.*surface.x+6.*travel);
      float s=sin(16.*belt)+.66*sin(28.*belt)+.29*sin(63.*belt);
      vec3 dark=mix(vec3(.13,.25,.82),vec3(.92,.18,.29),step(.8,c.r));
      c=mix(dark,c,.5+.47*s);
      c=mix(c,vec3(1.,.97,.84),.84*smoothstep(.78,1.36,s));
      c*=1.-.34*smoothstep(.46,.55,surface.x)*step(.05,belt)*step(belt,.27);
    }else if(kind>3.5){
      vec3 facets=normalize(cross(dFdx(surface),dFdy(surface)));
      float k=dot(facets,vec3(.65,.72,.41));
      c=mix(vec3(.04,.33,.91),vec3(.31,1.,.94),.5+.59*k);
      c+=vec3(.73)*smoothstep(.73,.89,k);
      c+=.4*smoothstep(.93,.99,cos(14.*surface.y+6.*surface.x-travel*7.));
    }else if(kind>2.5){
      float y=surface.y+.079*cos(6.*surface.x+travel*4.)+.02*sin(31.*surface.x);
      c=mix(vec3(.07,.27,.96),c,smoothstep(-.65,.04,y));
      c=mix(c,vec3(1.,.99,.75),smoothstep(.16,.23,y));
      c+=vec3(.31)*smoothstep(.92,.99,sin(y*28.+.35*sin(surface.x*15.)));
    }
    c=c*(.39+.34*d+.36*max(light,0.))+vec3(.048,.01,.14)*(1.-d);
    c+=vec3(.24,.21,.37)*smoothstep(.34,.81,rim);
    c=mix(c,vec3(.05,.02,.24),smoothstep(.74,.94,rim)*.93);
    if(kind>1.5&&kind<2.5){
      float rr=length(surface);
      if((rr>1.45&&rr<1.52)||(rr>1.64&&rr<1.69))discard;
      c=mix(color,vec3(.38,.35,.87),smoothstep(1.26,1.84,rr));
      c+=(.16+.11*cos(82.*rr));
      c*=.64+.36*smoothstep(-1.4,-.8,surface.x);
    }
    gl_FragColor=sRGBTransferEOTF(clamp(vec4(c,alpha),0.,1.));
    #include <colorspace_fragment>
  }
`;function Ll(e,t){const o=t.quality==="low",s=Sl(),n={},a=new et,i=new be,l=new be;for(const[S,r]of Object.entries({randomMap:s,screen:a,rider:i,riderDepth:.992,travel:0,mode:0,jump:0,speed:1,motion:1,opacity:0,boost:0,plasma:new be,arc:new be,shade:new be}))n[S]={value:r};const u=new At;u.name="Frenzy • Hyperspace",u.visible=!1,e.add(u);function z(S,r,x,Z,H=!0,N=!1){const re=new Oe({uniforms:n,vertexShader:r,fragmentShader:x,transparent:!0,depthTest:H,depthWrite:N,side:yo,forceSinglePass:!0}),Y=new ut(S,re);return Y.frustumCulled=!1,Y.renderOrder=Z,u.add(Y),Y}z(new dt(1,1,o?80:144,o?34:66),zl,Cl,30);const f=o?270:680,g=z(Tl(f),Al,Rl,31,!1),p=new AbortController;let L;function A(){L=z(fa({}),$l,_l,32,!0,!0),!(typeof document>"u")&&Bt("./arcade/warp/toys.glb",p.signal).then(S=>{const r={};for(const[x,[Z]]of Object.entries(S))r[x]=Z.geometry;if(!p.signal.aborted){const x=fa(r);L.geometry.dispose(),L.geometry=x}for(const x of Object.values(r))x.dispose()}).catch(S=>{p.signal.aborted||console.warn("Using basic orbital scenery",S.message)})}function C({run:S,camera:r,disc:x}){const Z=S.warp;if(!L&&(S.powers?.warp||Z)&&A(),u.visible=!!(Z&&Z.progress>0&&Z.progress<1),!u.visible)return;const H=ds(Z.progress,0,1),N=t.reduced,re=ds((Z.tier??1)/8,0,1),Y=Z.boostAt==null?0:ds((H-Z.boostAt)/(1-Z.boostAt),0,1),J=fs(Y,0,1),_=fs(H,0,1),h=Z.type==="supernova"?2:1,y=r.aspect,v=Math.min(1,y*1.34);a.set(y/v,1/v),x?l.copy(x.position):l.set(S.x,S.y,-S.z),l.applyMatrix4(r.matrixWorldInverse);const M=Math.max(.1,-l.z);l.applyMatrix4(r.projectionMatrix),i.set(l.x*a.x,l.y*a.y,a.y*r.projectionMatrix.elements[5]*1.21/M),l.set(0,0,-M-1.31).applyMatrix4(r.projectionMatrix),n.riderDepth.value=.5+.5*l.z,n.opacity.value=fs(H,0,N?.28:.035)*(1-fs(H,N?.72:.838,1)),n.motion.value=N?0:1,n.travel.value=N?.2:_*(.98+.24*re)+J*.45,n.jump.value=(Math.imul((S.seed??0)^(S.jumps??0),2654435761)>>>0)/4294967296*kl,n.mode.value=h,n.speed.value=N?0:Math.min(1.55,4*H*(1-H)+2.4*Y*(1-Y)),n.boost.value=N?0:J;const{plasma:T,arc:m,shade:O}=n;h===1?(T.value.set(.95,.18,.96),m.value.set(.13,1,.95),O.value.set(.323,.032,.58)):(T.value.set(1,.54,.04),m.value.set(.21,.7,1),O.value.set(.57,.036,.22)),g.geometry.instanceCount=Math.round(f*ds(t.particles??1,0,1)*(N?.32:1)),g.visible=g.geometry.instanceCount>0}function b(){p.abort(),u.removeFromParent(),s.dispose();for(const S of u.children)S.geometry.dispose(),S.material.dispose()}return{update:C,dispose:b}}const{clamp:so,lerp:po,smoothstep:ys,degToRad:Pl,damp:oo}=He,{sin:Ws,cos:Fl,atan2:da}=Math,Oo=be,El={bomb:1,box:.55,trampoline:.6,bounce:.28,hoop:.15,rocket:.65,rockets:.6,charge:1,spring:.6,gate:.5,core:.4,dive:.22};function Ol(e){const t=new Oi(60,1,.1,800),o=new Oo,s=new Oo,n=new qt,a=new Oo,i=new Oo;let l,u=0,z=0,f=0,g=0,p=0,L=0,A=0,C=0;function b(S){const{run:r,dt:x,angle:Z,aim:H,phase:N,clock:re}=S,Y=t.aspect,J=ys(1/Y,1,2.1),_=e.reduced,h=po(1,1.22,J),y=po(50,64,J);l!==r&&(l=r,u=0,f=g=p=L=A=C=0,z=N==="flight"?.3:0);const v=N==="ready"||N==="charging",M=_?0:(S.draw||0)*(1-(S.snap||0)),T=!_&&v?.07*Ws(re*.63):0;if(o.set(.45+T,4.62+.06*M,3.75+J*.75+M*.42),s.set(.12+H*.1,2.55-.15*J+(Z-21)*.045,-8),t.position.copy(o),t.lookAt(s),t.fov=y-M*2.5,!v){n.copy(t.quaternion);const m=ys(r.time,0,_?.33:.61),O=r.done?0:r.warp?1.25:r.gate?1:r.boosting||r.rocket?.8:0,j=so((r.vz-20)/38,0,1),R=so(e.camera||1,.7,1.35);r.done&&(C+=x);const k=ys(C,0,1.15),w=_?0:1;A=oo(A,O,6,x),f=oo(f,r.vx*(.036+.018*J),7,x),L=oo(L,r.vx*.026,4.5,x),g=oo(g,so(-r.vy*.048+r.y*.085,-.43,2.45),8,x),p=oo(p,so(-r.vx*.004,-.085,.085),6,x);const E=R*(7.85+h*.7+j*.83+A*.72-k*1.7),c=R*(2.87+g+J*.57);for(t.position.set(r.x-L,r.y+c,-r.z+E),t.position.x=po(o.x,t.position.x,m),t.position.y=po(o.y,t.position.y,m),t.position.z=po(o.z-r.z,t.position.z,m),i.set(r.x+f*.62,r.y+E*(.14-.052*k),-r.z),t.lookAt(i),t.quaternion.slerp(n,1-m),t.rotateZ(p*m*w),t.fov=po(y,58+J*12+(j*7+A*7)*w-k*6,m);u<r.events.length;)z=Math.max(z,El[r.events[u++].type]||0);!_&&z>.015&&(a.set(.092*Ws(re*98),.088*Ws(re*131),.06*Fl(re*105)),t.position.addScaledVector(a,z),z*=Math.exp(-10*x))}if(S.shot){const{from:m,at:O,fov:j}=S.shot;t.position.set(r.x+m[0],r.y+m[1],-r.z+m[2]),t.fov=j,t.lookAt(r.x+O[0],r.y+O[1],-r.z+O[2])}t.updateProjectionMatrix(),t.updateMatrixWorld()}return{camera:t,update:b}}function Bl(e){const t=new Ot(new xs(1,10,6),new Ht({color:16776144}),32);t.frustumCulled=!1;const o=document.createElement("canvas");o.width=o.height=128;const s=o.getContext("2d"),n=s.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"#131735c4"),n.addColorStop(.68,"#1511378c"),n.addColorStop(1,"#25104400"),s.fillStyle=n,s.fillRect(0,0,128,128);const a=new ut(new dt(2,2),new Ht({map:new dn(o),transparent:!0,depthWrite:!1}));a.rotation.x=-Math.PI/2;const i=new Fe;e.add(a,t);let l,u;return{update({run:z,angle:f,aim:g,power:p,phase:L,clock:A}){if(a.visible=L==="flight"||L==="over",a.visible&&(a.position.set(z.x,.065,-z.z),a.scale.setScalar(.95+Math.min(1.15,z.y*.075)),a.material.opacity=so(.95-z.y*.026,.25,.95)),t.visible=!a.visible,!t.visible)return;const C=[f,g,p,z.levels.launch,z.ride].join(",");l!==C&&(l=C,u=Oa(z,{angle:f,aim:g,power:p}).filter(r=>r.z>1.2&&r.z<19.5));let b=0,S=0;for(const r of u){if(r.z-S<1.04||b>=32)continue;S=r.z;const x=.081+r.z*.0028;i.makeScale(x,x,x).setPosition(r.x,r.y,-r.z),t.setMatrixAt(b++,i)}t.count=b,t.instanceMatrix.needsUpdate=!0},dispose(){a.geometry.dispose(),a.material.map.dispose(),a.material.dispose(),t.geometry.dispose(),t.material.dispose(),t.dispose()}}}function jl(e,t){const o=t.quality==="low",s=e.getContext("webgl2",{antialias:o,alpha:!1,powerPreference:"high-performance"});if(!s)return Qc(e,t);const n=jr(e,s,t),{scene:a}=n,i=Ol(t),l=i.camera,u=Hr(a,t),z=Jr(a,t),f=dc(a,t),g=mc(a,t),p=pl(a,t),L=[u,z,f,g,p,Mc(a,t),Bl(a),nl(a,t),Lc(a,t),Nc(a,t),Ml(a,t),Ll(a,t)],A=p.model,C=new Oo;let b,S,r=0,x=0,Z,H=0,N=0;function re(){if(N++%20)return;let M=0;a.traverse(()=>M++),M!==H&&(H=M,n.warm(l))}const Y=Math.min(window.devicePixelRatio||1,o?1:1.65);let J=0,_=Y,h=0,y=0;function v(M){const{run:T,dt:m,phase:O,angle:j,aim:R}=M,k=O==="ready"||O==="charging",w=Math.max(1,e.clientWidth),E=Math.max(1,e.clientHeight);m>.035?(h++,y=0,h>=6&&(_=Math.max(Math.min(.64,Y),_*(m>.078?.68:.87)),h=0)):m<.021&&(h=Math.max(0,h-1),++y>=120&&(_=Math.min(Y,_*1.12),y=0));const c=O==="flight"?_:Y;if((J!==c||w!==b||E!==S)&&(b=w,S=E,J=c,n.resize(w,E,c),l.aspect=w/E),i.update(M),M.camera=l,M.disc=A,Z!==T&&(Z=T,r=0,x=Pl(j)),k)C.copy(g.hold(M,A));else{g.follow(M);const d=ys(T.time,0,.16);A.position.set(T.x,T.y,-T.z).lerp(C,1-d),r=oo(r,so(-T.vx*.032,-.62,.62),10,m),x=oo(x,so(da(T.vy,Math.max(7,T.vz))*.56,-.76,.63),12,m),A.rotation.set(x,-da(T.vx,Math.max(14,T.vz))*.42,r,"YXZ")}n.light(T.z);for(const d of L)d.update(M);k&&re(),n.render(l)}return{draw:v,info(){const{calls:M,triangles:T}=n.gpu.info.render;return{calls:M,triangles:T}},dispose(){for(const M of L.reverse())M.dispose();n.dispose()}}}const Pt=(e,t,o)=>Math.min(o,Math.max(t,e)),ht=e=>Math.round(e).toLocaleString("en-US"),Ul=()=>Math.floor(Math.random()*4294967296),ua=(e,t)=>ht(e)+" "+t+(e===1?"":"s"),qs='<svg viewBox="0 0 46 42" class="fr-ring" aria-hidden="true"><g fill="none" transform="rotate(25 22 21)" stroke-width="9"><ellipse cx="22" cy="21" rx="12" ry="16" stroke="#361655"/><ellipse cx="22" cy="21" rx="12" ry="16" stroke="#ff6739" stroke-width="6"/><ellipse cx="21" cy="20" rx="12" ry="16" stroke="#ffef67" stroke-width="3"/></g><path fill="white" d="M36 0l2 7 7 2-7 2-2 6-2-6-7-2 7-2z"/></svg>',at=(e,t,o="",s="")=>`<button type="button" data-fr="${e}" class="fr-btn ${o}" ${s}>${t}</button>`,us=(e,t,o)=>at(e,Pe(t,22),"fr-round",`aria-label="${o}" title="${o}"`),Dl=["Splash Coast","Sugar Rush","Neon Orbit"],pa={bomb:"KABOOM!",trampoline:"BOING!",rocket:"BLAST OFF!",balloon:"POP!",magnet:"MAGNET!",jackpot:"JACKPOT!",core:"WARP CORE!",rockets:"FULL BURN!",charge:"KABOOM!",spring:"SECOND WIND!",save:"CHAIN SAVED!",dive:"SLAM!"},ps=e=>`<kbd>${e}</kbd>`,hs=(e,t,o)=>`<div class="fr-stat"><small>${e}</small><strong data-stat="${o}">${t}</strong></div>`;function Nl(e,{back:t="hub"}={}){const{root:o,save:s,commit:n,go:a}=e,i=s.settings,l=i.units==="m",u=$=>l?ht($)+" m":ht($/.3048)+" ft",z=$=>l?ht($*3.6)+" km/h":ht($/.44704)+" mph",f=$=>{const U=l?$:$/.3048,K=[1e9,1e8,1e7,1e6,1e5,1e4,1e3].find(_e=>U>=_e);return K?(K>=1e9?"1B":K>=1e6?K/1e6+"M":K/1e3+"K")+(l?" M":" FT")+" CLUB!":""},g=yt(s),p=ha(s),L=document.querySelector("#dialog"),A=new AbortController,C=($,U,K)=>$.addEventListener(U,K,{signal:A.signal});o.innerHTML=`<section class="fr" aria-label="Frenzy Arcade">
 <canvas class="fr-field" aria-label="Pull the disc back, then flick forward to throw. Or hold Throw and release."></canvas>
 <canvas class="fr-trace" aria-hidden="true"></canvas>
 <div class="fr-interface"></div><div class="fr-shouts" aria-live="polite"></div></section>`;const b=o.firstElementChild,S=$=>b.querySelector($),r=S(".fr-field"),x=S(".fr-trace"),Z=S(".fr-interface"),H=S(".fr-shouts"),N=jl(r,i),re=Cr(i),Y=new Set,J=new Map;let _,h,y,v,M,T,m,O,j=0,R=0,k=0,w=!1,E=!1,c=0,d=21,P=.8,D=!1,G=null,F=0,B=null,Q=null,ne=0,ie=0,X=!1,V=0,de=-1,ce,pe,he=0,ze="",Se=0,ve=0,tt=!1,We=performance.now(),me={};const lt={};function Ce($,U){const K=me[$];K&&lt[$]!==U&&(lt[$]=U,K.textContent=U)}function Ze(){return`<div class="fr-tools">${us("audio",i.muted?"VolumeX":"Volume2",i.muted?"Unmute":"Mute")}${_==="flight"?us("pause","Pause","Pause"):us("help","CircleHelp","How to play")}${_==="flight"?"":us("leave",t==="home"?"House":"ArrowLeft",t==="home"?"Home":"Clubhouse")}</div>`}function vt(){const $=(K,xe)=>K!==null&&xe>=K,U=ao.some(({id:K})=>$(ks(K,g.levels[K]),g.bank))||Rt.some(({id:K,price:xe})=>!g.owned.includes(K)&&$(xe,g.bank))||Go.some(({id:K})=>$(mn(K,g.powers[K]),g.cores))||g.slots<hn&&$(gn(g.slots),g.cores);return at("garage",Pe("Wrench",22)+" Garage"+(U?"<i>!</i>":""),"fr-aqua fr-shop")}const Qt=()=>`<div class="fr-bank" title="Coins">${_o}<strong>${Nt(g.bank)}</strong></div>
     <div class="fr-bank" title="Warp Cores">${Lo}<strong>${Nt(g.cores)}</strong></div>`;function we(){const[$]=[...ao.map(({id:K,name:xe})=>({name:xe,cost:ks(K,g.levels[K])})),...Rt.filter(({id:K})=>!g.owned.includes(K)).map(({name:K,price:xe})=>({name:K,cost:xe}))].filter(({cost:K})=>K!==null).sort((K,xe)=>K.cost-xe.cost);if(!$)return"";const U=Math.min(1,g.bank/$.cost);return`<div class="fr-goal"><span>${U<1?`${Nt($.cost-g.bank)} coins to ${$.name}`:`You can afford ${$.name}!`}</span><div><i style="width:${U*100}%"></i></div></div>`}function Ae(){return'<div class="fr-title" aria-label="Frenzy Arcade"><strong>FRENZY<span>!</span></strong><b>ARCADE</b></div>'}function ft(){return`<div class="fr-top">
     ${Ae()}
     <div class="fr-side">${Qt()}${Ze()}</div>
   </div>
   <div class="fr-prepare">
    ${vt()}
    <div class="fr-launch-box">
     <div class="fr-guide" data-stat="message">Pull back and flick</div>
     ${at("launch",'<span data-stat="fire">THROW!</span>'+ps("Space"),"fr-gold fr-launch",'aria-label="Hold and release to throw"')}
     <div class="fr-charge"><span></span><i></i></div>
    </div>
    <div class="fr-best">${hs("Best",u(g.best.distance),"best")}
      <div class="fr-loft">${at("lower",Pe("Minus",18),"fr-round",'aria-label="Throw lower"')}<small data-stat="sight"></small>${at("higher",Pe("Plus",18),"fr-round",'aria-label="Throw higher"')}</div>
    </div>
   </div>`}const Re=["KeyE","KeyQ","KeyR"],Ue=()=>Object.keys(h.powers).map(io).filter($=>$.active);function $t(){return`<div class="fr-top fr-air">
     <div class="fr-count">${qs}<strong data-stat="rings">0</strong><div class="fr-chain" hidden><b data-stat="combo"></b><i></i></div></div>
     <div class="fr-run-range"><strong data-stat="distance"></strong><small data-stat="speed"></small></div>
     <div class="fr-side"><div class="fr-bank">${_o}<strong data-stat="coins"></strong></div>${h.powers.warp?`<div class="fr-bank" title="Warp Cores">${Lo}<strong data-stat="cores"></strong></div>`:""}${Ze()}</div>
   </div>
   <div class="fr-warp" hidden><strong data-stat="jump"></strong><b data-stat="range"></b><span data-stat="trick"></span></div>
   <div class="fr-drive">
     <div class="fr-steer">
       ${at("left",Pe("ChevronLeft",36),"",'aria-label="Steer left"')}
       ${at("right",Pe("ChevronRight",36),"",'aria-label="Steer right"')}
     </div>
     <div class="fr-thrust">
       ${Ue().map(({id:$,name:U},K)=>at("use-"+$,`<img src="./arcade/powers/${$}.webp" alt="" draggable="false"><span data-stat="use-${$}"></span>${ps(Re[K].slice(3))}`,"fr-purple fr-use",`aria-label="Use ${U}"`)).join("")}
       ${at("slam",Pe("ArrowDown",28)+'<span data-stat="slam">Slam</span>'+ps("S"),"fr-pink fr-slam")}
       ${at("boost",Pe("Zap",25)+"<span>Boost</span>"+ps("Space")+'<div class="fr-fuel"><i></i></div>',"fr-aqua fr-boost")}
     </div>
   </div>`}function qe(){const $=f(h.distance),U=K=>y.records.includes(K)?"<i>NEW BEST</i>":"";return`<div class="fr-top">${Ae()}<div class="fr-side">${Qt()}${Ze()}</div></div>
     <div class="fr-results"><section class="fr-bill">
       <div class="fr-finish">${$&&$!==f(ce)?$:y.records.length?"NEW RECORD!":"RUN COMPLETE!"}</div>
       <h2 data-stat="reach">${u(h.distance)} ${U("distance")}</h2>
       <div class="fr-totals">
          <div>${Pe("Trophy",23)}${hs("Score",ht(h.score),"score")}${U("score")}</div>
          <div>${qs}${hs("Hoops",ht(h.hoops),"hoops")}${U("hoops")}</div>
          <div>${Pe("Zap",25)}${hs("Best chain","×"+h.maxCombo,"chain")}${U("combo")}</div>
       </div>
       <div class="fr-details">${h.time.toFixed(1)} s · ${h.jumps?ua(h.jumps,"wormhole")+" · "+z(h.peakSpeed)+" top speed":ua(h.bounces,"bounce")+" · "+u(h.peak)+" peak"}</div>
       <div class="fr-earned"><span>${_o} +${Nt(y.earned)}</span>${y.cores?`<span class="core">${Lo} +${ht(y.cores)}</span>`:""}</div>
       ${we()}
       <div class="fr-again">${at("again",Pe("RotateCcw")+" Same track","fr-light",'title="Same track"')}${at("new",Pe("Disc3",24)+" Throw again","fr-gold")}</div>
       ${vt()}
     </section></div>`}function I(){b.dataset.phase=_,Z.innerHTML=_==="over"?qe():_==="flight"?$t():ft(),me=Object.fromEntries([...Z.querySelectorAll("[data-stat]")].map($=>[$.dataset.stat,$]));for(const $ of Object.keys(lt))delete lt[$];if(_==="flight"){me.chain=S(".fr-chain"),me.chainTime=S(".fr-chain i"),me.fuel=S(".fr-fuel i"),me.warp=S(".fr-warp"),me.slamBtn=S(".fr-slam"),me.boostBtn=S(".fr-boost");for(const{id:$}of Ue())me["btn-"+$]=S(`[data-fr=use-${$}]`)}else _!=="over"&&(me.chargeFill=S(".fr-charge span"),q(c,d));W()}function q($,U){c=Pt($,-16,16),d=Pt(U,8,46),Ce("sight",`Loft ${Math.round(d)}° · Aim ${Math.round(c)}°`)}function W(){if(_==="charging"||_==="ready"){const U=Math.round(P*100);me.chargeFill.style.width=U+"%",Ce("fire",_==="charging"?U>=98?"PERFECT!":U+"%":"THROW!");return}if(_!=="flight")return;Ce("rings",ht(h.hoops)),Ce("coins",ht(h.coins)),Ce("distance",u(h.distance));const $=h.warp;me.distance.classList.toggle("long",h.distance>(l?99999:30479.9)),Ce("speed",z($?h.warpSpeed:h.vz)),me.warp.hidden=!$,$&&(Ce("jump",$.type==="supernova"?"Supernova! ×2":"Wormhole!"),Ce("range","+"+u($.meters+$.extra)),Ce("trick",$.extra?"Slingshot! +50%":$.progress>.73?"Back to the track!":un($.progress)?"Boost now! +50%":"Hold boost for +50%"),me.warp.classList.toggle("hit",!!$.extra)),me.chain.hidden=h.combo<2,Ce("combo","×"+h.combo),me.chainTime.style.transform="scaleX("+Pt(h.comboTime/4,0,1)+")",Ce("cores",ht(h.cores));for(const{id:U}of Ue()){const K=me["btn-"+U],xe=U==="warp"&&(h.gate||$),_e=Zs(h.jumps),kt=U==="warp"?Xs(h)&&h.cores>=_e:h.uses[U]>0&&!h.gate&&!$;Ce("use-"+U,U!=="warp"?"×"+h.uses[U]:xe?"···":_e+(pn(h.wormholes+h.jumps)===1?" ×2":"")),K.classList.toggle("empty",!kt),K.classList.toggle("on",!!xe||U==="rockets"&&h.rocket>0)}me.slamBtn.classList.toggle("empty",!!$||!h.diveReady),me.boostBtn.classList.toggle("empty",!$&&h.fuel<=0),me.boostBtn.classList.toggle("on",h.boosting||!!$?.extra),me.slamBtn.classList.toggle("on",h.diving),Ce("slam",h.diveReady||h.diving?"Slam":h.diveCooldown?h.diveCooldown.toFixed(1)+"s":"Slam"),me.fuel.style.transform="scaleX("+h.fuel/100+")"}function ee($,U="",K="hoop"){const xe=document.createElement("div");xe.className="fr-pop "+K,xe.style.setProperty("--at",ve++%2===0?"28%":"72%");const _e=document.createElement("b");if(_e.textContent=$,xe.append(_e),U){const kt=document.createElement("span");kt.textContent=U,xe.append(kt)}for(xe.dataset.until=j+.87,H.append(xe);H.children.length>1;)H.firstChild.remove()}function oe(){for(;k<h.events.length;){const U=h.events[k++],K=U.type==="box"?U.extra:U.type,xe=U.points?"+"+ht(U.points):"";K==="hoop"?U.combo>=3&&U.combo%3===0&&ee(U.combo+" IN A ROW!",xe,K):K==="core"?ee("WARP CORE!",U.extra==="chain"?"CHAIN BONUS":"+1",K):K==="bounce"&&U.extra?ee(U.extra==="skip"?"SKIP SHOT!":"REBOUND!",xe,"slam"):pa[K]&&K!=="dive"&&ee(pa[K],xe,K),["hoop","bomb","rocket","gate","core","box","trampoline","rockets","charge","spring"].includes(U.type)&&(Se=j+.17)}const $=Math.floor((h.z+h.zoneOffset)/300);if(!h.warp&&$!==pe&&(pe=$,ee(Dl[$%3],u(h.distance),"zone")),!h.warp&&h.distance>ce){const U=f(h.distance);U&&U!==ze?(ze=U,tt=!0,ee(U,"NEW MILESTONE","zone")):!tt&&ce>0&&(tt=!0,ee("NEW BEST!",u(h.distance),"zone"))}b.classList.toggle("fr-warping",!!h.warp),b.classList.toggle("fr-hot",j<Se||h.boosting||!!h.gate)}function te($){if(!(!h.powers[$]||h.gate||h.warp)){if($==="warp"){const U=Zs(h.jumps);if(h.cores<U)return ee("NOT ENOUGH CORES",`${h.cores} of ${U}`,"core");if(!Xs(h))return ee("NOT YET","Fly a little farther","core")}else if(!h.uses[$])return ee("ALL USED UP","","core");G=$}}function ae(){J.clear(),Y.clear(),X=D=!1,G=B=null,x.hidden=!0,he=0,ne=ie=0,m=null,Q=null}function le($=!0){ae(),_="ready",$&&(v=Ul(),c=0,d=21),P=.8,ce=g.best.distance,ze=f(ce),h=Rs({seed:v,disc:p,...$s(s),angle:d,aim:c,power:P,flick:F}),y=null,pe=k=R=ve=Se=0,tt=!1,b.classList.remove("fr-hot","fr-warping"),H.replaceChildren(),I()}function se($){_!=="ready"||w||L.open||(_="charging",b.dataset.phase=_,O=performance.now(),m=$,W())}function Te(){const $=(performance.now()-O)/1e3;return $<.56?.8+.2*$/.56:$<.8?1:.74+.26*Math.cos(($-.8)*Math.PI*1.28)}function Me(){_==="charging"&&(_="ready",b.dataset.phase=_,P=.8,m=B=null,x.hidden=!0,W())}function De($){if(!(_!=="charging"||$!==m||w||L.open)){if(F=0,$!=="swing")P=Te();else{const U=ji(B);if(!U)return Me();P=Math.max(.35,U.power),F=U.releaseKind==="Flick"?Pt((U.spinFactor-.8)/.4,0,1):0,c=Pt(c+U.timing*9,-16,16)}h=Rs({seed:v,disc:p,...$s(s),angle:d,aim:c,power:P,flick:F}),ae(),_="flight",F>.85&&ee("CLEAN FLICK!","","zone"),R=0,We=performance.now(),I()}}function ot(){_="over",y=gr(s,h),n(),ae(),b.classList.remove("fr-hot","fr-warping"),H.replaceChildren(),I()}function wt(){n(),_==="ready"&&(h=Rs({seed:v,disc:p,...$s(s),angle:d,aim:c,power:P,flick:F})),I()}function _t(){const $=_==="flight",U=e.modal($?"Run paused":"How to play Frenzy",`
     <div class="fr-info">
       <p><b>One throw. Go as far as you can.</b> Grab the disc, pull back for power and flick forward. A straight, fast flick adds speed. You can also hold Throw or Space and release at full charge. Arrow keys set loft and aim.</p>
       <p>${qs}<span><b>Chain the hoops.</b> Steer with the arrows, A/D or a drag. Hoops add points and refill fuel. Miss one and the chain resets.</span></p>
       <p>${ti("rocket")}<span><b>Hold Boost</b> or Space to climb. Press <b>Slam</b> or S to dive for a rebound. Aim for bombs, trampolines and mystery boxes.</span></p>
       <p>${Lo}<span><b>Collect Warp Cores.</b> They float off the main line, and every sixth hoop in a chain earns one. Spend them in the garage on power-ups you clip onto your disc. Some get a button in flight (E, Q or R). Warp Drive spends cores to open a wormhole, and each one in the same run costs double. Every eighth wormhole is a supernova with double the range.</span></p>
       <p>${_o}<span>Spend coins in the garage on discs and upgrades. Rarer discs multiply every coin you earn. Your golf wallet and round are separate.</span></p>
       <small>Gamepad · Left stick aims and steers. A throws and boosts. B slams. Y, X and RB use power-ups. Start pauses.</small>
     </div>
     <div class="dialog-footer">${$?at("exit","Leave run","fr-light"):""}${at("resume",$?"Resume":"Got it","fr-gold")}</div>`);U.querySelector("[data-fr=resume]").onclick=e.close;const K=U.querySelector("[data-fr=exit]");K&&(K.onclick=()=>a(t))}function xt($="help"){w||L.open||(Me(),ae(),w=!0,re.pause(),Sn("pause"),$==="garage"?Sr(e,wt):_t())}C(L,"close",()=>{!w||L.open||E||(w=!1,ae(),We=performance.now(),Sn("arcade"))});function $e(){i.muted=!i.muted,oi(i),n();const $=S("[data-fr=audio]");$.innerHTML=Pe(i.muted?"VolumeX":"Volume2",22),$.title=i.muted?"Unmute":"Mute",$.setAttribute("aria-label",$.title)}function st($){switch($){case"leave":a(t);break;case"help":case"pause":case"garage":xt($);break;case"audio":$e();break;case"again":le(!1);break;case"new":le();break}}C(b,"click",$=>{const U=$.target.closest("[data-fr]")?.dataset.fr;!U||w||L.open||(U==="launch"&&$.detail===0?(se("assist"),De("assist")):U==="slam"&&$.detail===0?D=!0:U.startsWith("use-")?te(U.slice(4)):U==="lower"||U==="higher"?q(c,d+(U==="higher"?3:-3)):U==="boost"&&$.detail===0?he=h.time+.1:st(U))}),C(b,"pointerdown",$=>{if($.button!==0||w||L.open)return;const U=$.target.closest("[data-fr]")?.dataset.fr,K=$.pointerId;$.target===r&&_==="ready"&&!B?(B=Bi($.clientX,$.clientY,$.timeStamp,r.clientHeight,.8),B.id=K,r.setPointerCapture(K),se("swing"),x.hidden=!1,Tn(x,B)):$.target===r&&!Q&&_==="flight"?(Q={id:K,x:$.clientX,steer:0},r.setPointerCapture(K)):["launch","left","right","boost","slam"].includes(U)&&($.target.closest("button").setPointerCapture(K),J.set(K,U),U==="launch"&&se(K),U==="slam"&&(D=!0),U==="boost"&&(he=h.time+.1))}),C(b,"pointermove",$=>{if(B?.id===$.pointerId){for(const U of $.getCoalescedEvents?.()??[$])An(B,U.clientX,U.clientY,U.timeStamp);P=Math.max(.35,B.power),Tn(x,B)}Q?.id===$.pointerId&&(Q.steer=Pt(($.clientX-Q.x)/Math.min(92,r.clientWidth*.16),-1,1))});for(const $ of["pointerup","pointercancel","lostpointercapture"])C(b,$,U=>{const K=U.pointerId;K===Q?.id&&(Q=null),K===B?.id&&($==="pointerup"?(An(B,U.clientX,U.clientY,U.timeStamp),De("swing")):Me(),x.hidden=!0,B=null),J.delete(K),m===K&&($==="pointerup"?De(K):Me())});const Zt=new Set(["Space","Enter","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","KeyA","KeyD","KeyS","KeyW","KeyR","KeyG","KeyE","KeyQ","Escape","ShiftLeft","ShiftRight"]);C(window,"keydown",$=>{if($.altKey||$.ctrlKey||$.metaKey||L.open||w||!Zt.has($.code)||$.target.matches("button:focus-visible")&&$.code==="Enter"||$.target.matches("input")&&$.code.startsWith("Arrow")||($.preventDefault(),$.repeat))return;const U=$.code;if(Y.add(U),_==="flight"&&["Space","KeyW","ArrowUp"].includes(U)&&(he=h.time+.1),U==="Escape")_==="charging"?Me():_==="flight"?xt():a(t);else if(_==="over"&&["Space","Enter","KeyR"].includes(U))le(U!=="KeyR");else if(_!=="flight"&&U==="KeyG")xt("garage");else if(U==="Enter"||U==="Space")se(U);else if(_==="flight"&&["KeyS","ShiftLeft","ShiftRight","ArrowDown"].includes(U))D=!0;else if(_==="flight"&&Re.includes(U)){const K=Ue()[Re.indexOf(U)];K&&te(K.id)}}),C(window,"keyup",$=>{Y.delete($.code),De($.code)});function Mt(){Me(),ae(),_==="flight"&&!w&&xt()}C(window,"blur",Mt),C(document,"visibilitychange",()=>{document.hidden&&Mt()}),C(r,"webglcontextlost",$=>{$.preventDefault(),Mt(),e.toast("Graphics interrupted. Reload to restart Frenzy.")});function Xa(){try{T=Array.from(navigator.getGamepads?.()||[]).find(_e=>_e?.mapping==="standard")}catch{T=null}if(!T){m==="pad"&&Me(),de=-1,ne=ie=0,X=!1;return}let $=0;for(let _e=0;_e<16;_e++)T.buttons[_e]?.pressed&&($|=1<<_e);const U=T.index===de?$&~V:0,K=V&~$;if(V=$,de=T.index,L.open||w){U&514?e.close():U&1&&L.querySelector("[data-fr=resume]")?.click();return}const xe=_e=>Math.abs(_e)>.19?_e:0;if(ne=xe(T.axes[0])||+!!($&32768)-+!!($&16384),ie=-xe(T.axes[1]),U&512)return xt();if(_==="over"&&U&3){le(!!(U&1));return}U&1&&se("pad"),K&1&&De("pad"),X=!!($&1),_==="flight"&&U&2&&(D=!0),_==="flight"&&[8,4,32].forEach((_e,kt)=>{const Mo=U&_e&&Ue()[kt];Mo&&te(Mo.id)})}const xo=(...$)=>$.some(U=>Y.has(U));function kn($){if(E)return;const U=Pt(($-We)/1e3,0,.12);if(We=$,Xa(),!w&&!L.open){j+=U;const K=Array.from(J.values()),xe=xo("KeyA","ArrowLeft")||K.includes("left"),_e=xo("KeyD","ArrowRight")||K.includes("right"),kt=Pt(Number(_e)-Number(xe)+ne+(Q?.steer||0),-1,1);if(_==="flight"){const Ho=xo("Space","KeyW","ArrowUp")||K.includes("boost")||X;for(R+=U;R>=Be&&!h.done;)Ba(h,{steer:kt,boost:Ho||h.time<he,dive:D,use:G}),D=!1,G=null,R-=Be;oe(),h.done&&ot()}else if(_!=="over"){const Ho=Number(xo("KeyW","ArrowUp"))-Number(xo("KeyS","ArrowDown"))+ie;(kt||Ho)&&q(c+kt*U*22,d+Ho*U*28),_==="charging"&&!B&&(P=Te())}for(;H.firstChild&&+H.firstChild.dataset.until<=j;)H.firstChild.remove();W();const Mo={run:h,dt:U,clock:j,phase:_,angle:d,aim:c,power:P,skin:h.ride,draw:B?B.draw:_==="charging"?Pt((P-.35)/.65,0,1):0,snap:B?.snap??0,objects:h.objects};re.update(Mo),N.draw(Mo)}M=requestAnimationFrame(kn)}return le(),M=requestAnimationFrame(kn),()=>{E=!0,A.abort(),cancelAnimationFrame(M),re.dispose(),N.dispose()}}export{Nl as playArcade};
