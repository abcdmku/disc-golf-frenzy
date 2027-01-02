import{i as ft,f as $p,s as cu,u as Kp}from"./index-CYW9pR1y.js";const an=[{id:"course",name:"Home Course",feet:0},{id:"forest",name:"Deep Forest",feet:2e3},{id:"canyon",name:"Red Canyon",feet:1e4},{id:"glacier",name:"The Glacier",feet:5e4},{id:"volcano",name:"Fire Mountain",feet:25e4},{id:"storm",name:"Storm Coast",feet:1e6},{id:"clouds",name:"Above the Clouds",feet:5e6},{id:"orbit",name:"Leaving Earth",feet:25e6},{id:"belt",name:"Asteroid Run",feet:15e7},{id:"nebula",name:"The Nebula",feet:1e9},{id:"fourth",name:"The 4th Dimension",feet:1e10},{id:"singularity",name:"The Singularity",feet:2e11}],mn=an.length-1,ta=850,Sd=.3048,Ht=i=>Math.min(mn,Math.max(0,Math.floor(i)));function Yp(i){const e=Ht(i),t=an[e].feet,n=i-e;if(!e)return an[1].feet*n;const s=e===mn?8:an[e+1].feet/t;return t*s**n}const Jp=i=>Yp(i)*Sd;function qr(i){const e=Math.max(0,i/Sd);let t=mn;for(;t&&an[t].feet>e;)t--;if(!t)return e/an[1].feet;const n=t===mn?8:an[t+1].feet/an[t].feet;return t+Math.log(e/an[t].feet)/Math.log(n)}const Ed=[0,.3,.4,.5,.6,.7,.8,.9,1],Zp=i=>Math.min(Ed.length-1,Math.max(0,Math.trunc(i)||0)),Td=(i,e=0)=>Ed[Zp(i)]*.6**e,_f=i=>i>=.32&&i<=.73,fl=i=>2**i,Qp=180,em=34,lu=8,yf=i=>lu-i%lu;function ul(i){return!!i.powers.warp&&!i.gate&&!i.warp&&!i.grounded&&!i.done&&i.time>.7&&i.vz>9&&i.z>=i.nextGate}function tm(i){const e=fl(i.jumps);if(!ul(i)||i.gems<e)return!1;i.gems-=e,i.gemsSpent+=e,i.gate={x:Math.max(-7,Math.min(7,i.x+i.vx*.3)),y:Math.max(6,Math.min(13,i.y+1)),z:i.z+em,from:i.z,time:i.time},i.diving=i.boosting=!1;for(const t of i.objects)Math.abs(t.z-i.gate.z)<11&&(t.hit=!0);return e}function nm(i){const e=i.gate;i.vz=Math.max(i.vz,41);const t=Math.max(1/120,(e.z-i.z)/i.vz),n=Math.min(1,.05+((i.z-e.from)/(e.z-e.from))**2);i.vx+=((e.x-i.x)/t-i.vx)*n,i.vy+=((e.y-i.y)/t-i.vy)*n}function im(i){const e=i.powers.warp,t=yf(i.wormholes+i.jumps)===1?"supernova":"wormhole";return i.warp={progress:0,elapsed:0,duration:i.jumps===0?1.65:1.4,type:t,tier:e,skip:Td(e,i.jumps)*(t==="supernova"?1.5:1),extra:0,boostAt:null},i.gate=null,i.jumps++,i.nextGate=i.z+Qp,i.boosting=!1,t}const fu=i=>i*i*(3-2*i);function sm(i,e,t){const n=i.warp;n.elapsed+=e;const s=Math.min(1,n.elapsed/n.duration);n.progress=s,t&&n.boostAt===null&&_f(s)&&(n.boostAt=s,n.extra=n.skip*.5,i.slingshots++);const r=n.boostAt===null?0:(s-n.boostAt)/(1-n.boostAt),a=i.z*i.rate/ta+i.warpDepth+n.skip*fu(s)+n.extra*fu(r);return s<1||(i.warpDepth+=n.skip+n.extra,i.warp=null,i.vz=Math.min(i.speedLimit,i.vz+2+n.tier*.32+(n.extra?3:0)),i.vx*=.3,i.vy=Math.max(4,15-i.y*.7),i.hot=!0,i.fuel=Math.min(100,i.fuel+(n.extra?10:4))),a}function ko(i){const e=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296;for(let t=0;t<4;t++)e();return e}const rm=[[[0,8],[4,11,-7,9],[7,12,-6,7],[3,8]],[[0,7],[4,6,-6,11],[3,5.5,-7,13],[-2,6]],[[0,7],[4,8,-5,15],[1,10,-6,17],[-3,9]],[[0,8],[2,12,-6,6],[3,16,-5,7],[1,12]],[[0,8],[-4,9,6,13],[0,8,8,15],[4,6]],[[0,8],[2,7,4,18],[5,7,6,21],[4,8]]],Fr=i=>i()<.5?-1:1;function uu(i,e){const t=Math.floor(e/4),n=e%4,s=ko(i^Math.imul(t,2654435761)),r=Fr(s);if(!t)return[{x:0,y:9,r:4.3},{x:r*(1+s()),y:13,r:4.3},{x:r*(2.2+s()),y:11,r:4.2},{x:r*1.6,y:10,r:4.3}][n];const a=Math.floor(e*Xs/300)%3,o=Math.floor(ko(i^Math.imul(Math.floor(t/3)+1,668265261))()*3),c=(t+o)%3+(s()<.5?0:3),[l,u,f,h]=rm[c][n],d=a===2?1.4:0,m=(s()+n/2)%1<.42;return{x:r*l||0,y:u+d,r:u<=6?3.6:3.9+s()*.5,wing:f===void 0||!m?null:[r*f,h+d]}}const Xs=36,oc=17,am=5e-4,om=8e-4,cm=.06,hu=["rockets","charge","wings","wingmen"],du={2:[13.5],3:[-8,6.5],4:[-15,-3.5,8]};function lm(i,e,t,n){const s=ko(e^Math.imul(t+1,2246822507)),r=t*Xs,a=uu(e,t),o=t?uu(e,t-1):{x:0,y:3.6},c=[],l=(f,h,d,m,v)=>c.push({type:f,x:h,y:d,z:r+m,r:v,row:t,hit:!1});if(l("hoop",a.x,a.y,oc,a.r),a.wing&&l("hoop",...a.wing,oc,3.7),du[t])for(const f of du[t])l("trampoline",Fr(s)*.6,1.2,f,3.2);else if(t){const f=Fr(s),h=-2+s()*4;if(t>5&&s()<am){const d=-Math.sign(a.x+o.x||f);l("gem",d*(4.5+s()*3.5),6.5+s()*4.5,h,2)}else if(t===1||s()<.56){const d=t===1||s()<.5,m=f*(t===1?1.5:1.8+s()*6.5);l(d?"trampoline":"bomb",m,d?1.2:2.1,h,d?2.9:2.5)}else{const d=s()<.6,m=d?(a.x+o.x)*.5:f*(5+s()*4),v=d?Math.max(8,(a.y+o.y)*.5+1):8+s()*7;l("rocket",m,v,h,2.3)}}if(t&&s()<.5){const[f,h]=a.wing&&s()<.5?a.wing:[a.x,a.y];for(const d of[4.5,7.5,10.5]){const m=(d+Xs-oc)/Xs,v=o.x+(f-o.x)*m,g=o.y+(h-o.y)*m+Math.sin(Math.PI*m);c.some(p=>Math.hypot(v-p.x,g-p.y,d+r-p.z)<p.r+1.05)||l("coin",v,g,d,1)}}const u=ko(e^Math.imul(t+1,461845907));t>5&&u()<om?l("wild",Fr(u)*(3+u()*4),7+u()*4,-9,2.2):n&&t>3&&u()<cm&&(l("power",Fr(u)*(3+u()*4),7+u()*4,-9,2.2),c.at(-1).gives=hu[Math.floor(u()*hu.length)]),c.sort((f,h)=>f.z-h.z),c.forEach((f,h)=>{f.id=t*16+h+1,i.push(f)})}function Ad(i){const e=i.objects??=[],t=i.z-24;let n=Math.max(i.nextRow??0,Math.floor(t/Xs));for(;n*Xs<=i.z+195;)lm(e,i.seed,n++,i.finds);i.nextRow=n;let s=0;for(;s<e.length&&e[s].z<t;)s++;return s&&e.splice(0,s),e}const Jn=[{id:"basic",name:"Basic",rarity:"Common",price:0,coins:1,stats:{speed:5,glide:5,bounce:5,steer:5},description:"Plain white plastic. Everyone starts here.",color:"#dfe8f5"},{id:"swirl",name:"Swirl",rarity:"Common",price:500,coins:1.1,stats:{speed:5,glide:5,bounce:8,steer:5},description:"Two plastics poured together. Lively off the deck.",color:"#ff6a2e"},{id:"dye",name:"Tie-Dye",rarity:"Uncommon",price:1500,coins:1.2,stats:{speed:5,glide:8,bounce:5,steer:6},description:"Hand-dyed and light, so it floats.",color:"#ff5fb0"},{id:"glow",name:"Glow",rarity:"Uncommon",price:5e3,coins:1.35,stats:{speed:6,glide:6,bounce:6,steer:8},description:"Soft glow plastic that answers quickly.",color:"#4dffa0"},{id:"carbon",name:"Carbon",rarity:"Rare",price:12e3,coins:1.5,stats:{speed:7,glide:4,bounce:10,steer:6},description:"Woven carbon. Stiff, quick and bouncy.",color:"#ff7a33"},{id:"ice",name:"Ice",rarity:"Rare",price:3e4,coins:1.75,stats:{speed:9,glide:5,bounce:6,steer:6},description:"Clear, cold and very fast.",color:"#8fe4ff"},{id:"chrome",name:"Chrome",rarity:"Epic",price:75e3,coins:2,stats:{speed:7,glide:9,bounce:5,steer:8},description:"A flying mirror with a long glide.",color:"#d5e6ff"},{id:"holo",name:"Hologram",rarity:"Epic",price:2e5,coins:2.5,stats:{speed:7,glide:7,bounce:8,steer:7},description:"Shifts colour as it turns.",color:"#b58cff"},{id:"gold",name:"Gold",rarity:"Legendary",price:5e5,coins:3,stats:{speed:8,glide:7,bounce:7,steer:10},description:"Solid gold, perfectly balanced.",color:"#ffc83d"},{id:"magma",name:"Magma",rarity:"Legendary",price:125e4,coins:3.5,stats:{speed:10,glide:5,bounce:10,steer:7},description:"A crust of rock over something molten.",color:"#ff5a1f"},{id:"galaxy",name:"Galaxy",rarity:"Mythic",price:3e6,coins:4.25,stats:{speed:9,glide:10,bounce:7,steer:8},description:"Stars turning deep inside the plate.",color:"#8a6bff"},{id:"eclipse",name:"Eclipse",rarity:"Secret",price:1e7,coins:5,stats:{speed:10,glide:10,bounce:10,steer:10},description:"A black sun with its edge on fire.",color:"#ff9a3d"}],fm={stock:"basic",donut:"swirl",vinyl:"dye",pizza:"glow",tire:"carbon",saw:"ice",ufo:"chrome",gold:"holo",shark:"gold",meteor:"magma",halo:"galaxy",void:"eclipse"},Qs={Common:"#c3cad9",Uncommon:"#56dd6b",Rare:"#3ea6ff",Epic:"#b25cff",Legendary:"#ffb51f",Mythic:"#ff4d6d",Limited:"#27e0d0",Secret:"#ff7af6",Signature:"#7df9ff"},Rd=i=>Jn.find(e=>e.id===i)??Jn[0],pr=[{id:"warp",icon:"Orbit",name:"Warp Drive",rarity:"Signature",active:!0,prices:[5,15,30,60,100,160,240,350],description:"Spend a gem in flight to open a wormhole.",color:"#a04dff"},{id:"rockets",icon:"Flame",name:"Afterburn",rarity:"Rare",active:!0,prices:[25,50,100],description:"Burn hard for two seconds.",levels:["1 burn a run","2 burns a run","3 burns a run"],color:"#ff5a3c"},{id:"charge",icon:"Waves",name:"Shockwave",rarity:"Uncommon",active:!0,prices:[15,35,70],description:"A blast that kicks you back into the sky.",levels:["1 blast a run","2 blasts a run","3 blasts a run"],color:"#ffb02e"},{id:"wings",icon:"Feather",name:"Featherweight",rarity:"Common",prices:[10,25,50],description:"Fall slower and carry farther.",levels:["12% slower fall","24% slower fall","36% slower fall"],color:"#4de3ff"},{id:"spring",icon:"ChevronsUp",name:"Second Wind",rarity:"Epic",prices:[40,80,140],description:"Springs you back up when you would have stopped.",levels:["1 rescue a run","1 big rescue","2 big rescues"],color:"#5dffa6"},{id:"wingmen",icon:"CircleDot",name:"Wingmen",rarity:"Rare",prices:[25,50,100],description:"Two small discs fly beside you and widen your reach.",levels:["Small reach","Medium reach","Huge reach"],color:"#ff86d3"},{id:"gyro",icon:"RefreshCw",name:"Steady Spin",rarity:"Uncommon",prices:[15,35,70],description:"Keeps your chain alive when you miss a hoop.",levels:["1 save a run","2 saves a run","3 saves a run"],color:"#7f9bff"},{id:"lucky",icon:"Coins",name:"Payday",rarity:"Legendary",prices:[60,120,200],description:"Every run pays extra coins.",levels:["+20% coins","+35% coins","+50% coins"],color:"#ffe14a"}],Cd=[{count:1,gems:40},{count:3,gems:100}],Pd=[30,90],Vi=i=>pr.find(e=>e.id===i),um=[{gems:50,robux:49},{gems:160,robux:129},{gems:450,robux:299},{gems:1200,robux:699}],St=1/120,Pa=Math.PI/180,Ld=.65,pu=13,wf={time:6,hoop:.1,pace:8},zt=(i,e,t)=>Math.max(e,Math.min(i,t)),Jt=i=>i*i,Or={launch:40,bounce:10,boost:10,magnet:10},hm=i=>1+.11*i,dm=(i,e)=>zt(Math.trunc(i||0),0,e),wr=i=>i<=St+1e-9?0:i-St,hl=i=>i.levels.bounce+(i.stats.bounce-5)*.8;function Dd({levels:i,stats:e,flick:t},n,s,r){r=zt(r,0,1),n=zt(n,8,46),s=zt(s,-16,16);const a=(44+i.launch*.14+(e.speed-5)*1.1)*(.65+.35*r)*(1+.06*zt(t,0,1)),o=a*Math.cos(n*Pa);return{power:r,angle:n,aim:s,x:0,y:3.6,z:0,vx:o*Math.sin(s*Pa),vy:a*Math.sin(n*Pa),vz:o*Math.cos(s*Pa)}}function cc({seed:i=1,levels:e={},powers:t={},ride:n="basic",angle:s=21,aim:r=0,power:a=1,flick:o=0,gems:c=0,fevers:l=0,wormholes:u=0,finds:f=!1}={}){e=Object.fromEntries(Object.entries(Or).map(([v,g])=>[v,dm(e[v],g)]));const{id:h,stats:d}=Rd(n);t=Object.fromEntries(pr.filter(v=>t[v.id]>0).map(v=>[v.id,zt(Math.trunc(t[v.id]),1,v.prices.length)]));const m={seed:i>>>0,ride:h,stats:d,levels:e,finds:f,powers:t,uses:{rockets:t.rockets??0,charge:t.charge??0,spring:t.spring?Math.max(1,t.spring-1):0,gyro:t.gyro??0},fevers:l,feversFound:0,feversSpent:0,fever:0,useHeld:null,flick:o,...Dd({levels:e,stats:d,flick:o},s,r,a),rate:hm(e.launch),depth:0,warpDepth:0,speed:0,speedLimit:60+e.launch*.4+(d.speed-5),warp:null,jumps:0,slingshots:0,distance:0,peakSpeed:0,warpSpeed:0,gems:c,wormholes:u,gemsFound:0,gemsSpent:0,gate:null,nextGate:0,tick:0,time:0,done:!1,grounded:!1,score:0,bonus:0,hoops:0,combo:0,maxCombo:0,comboTime:0,coins:0,peak:3.6,bounces:0,hot:!0,fuel:100,boosting:!1,diving:!1,diveReady:!0,diveHeld:!1,diveCooldown:0,rocket:0,boostSound:0,objects:[],events:[]};return Ad(m),m}function pm(i,{angle:e=i.angle,aim:t=i.aim,power:n=i.power}={}){const s={...i,...Dd(i,e,t,n),time:0,tick:0,events:[],objects:[],nextRow:1/0,warp:null,gate:null,done:!1,grounded:!1,diving:!1,rocket:0,fever:0},r=[];for(;s.z<26&&s.time<2&&(s.tick%5===0&&r.push({x:s.x,y:s.y,z:s.z}),Id(s),!(s.bounces>i.bounces)););return r}function Xt(i,e,t=0,n,s){i.bonus+=t,i.events.push({type:e,x:i.x,y:i.y,z:i.z,time:i.time,combo:i.combo,points:t,objectId:n?.id,extra:s})}function mm(i,e){const{type:t}=e;Xt(i,t,125,e,e.gives);const n=(s,r)=>{i.hot=!1,i.diving=!1,i.grounded=!1,i.vy=Math.max(i.vy+2,s),i.vz=Math.max(i.vz,14)+r};switch(t){case"bomb":n(14+.6*hl(i),6);break;case"trampoline":n(15+.7*hl(i),4);break;case"rocket":i.rocket=.9,i.fuel=Math.min(100,i.fuel+8),n(6,5);break;case"gem":i.gems++,i.gemsFound++,i.fuel=Math.min(100,i.fuel+20);break;case"wild":i.fevers++,i.feversFound++;break;case"power":i.powers[e.gives]=Math.min(3,(i.powers[e.gives]??0)+1),e.gives in i.uses&&i.uses[e.gives]++,i.fuel=Math.min(100,i.fuel+20);break}}function gm(i,e){i.hoops++,i.combo++,i.maxCombo=Math.max(i.combo,i.maxCombo),i.comboTime=4,i.fever&&(i.fever+=wf.hoop),i.diveCooldown=0,i.fuel=Math.min(100,i.fuel+11),i.vz+=2.3,!i.diving&&!i.fever&&(i.vy+=Math.min(4,Math.max(0,3-i.vy*.16))),i.grounded&&(i.grounded=!1,i.vy=9),Xt(i,"hoop",200+100*Math.min(9,i.combo-1),e)}function vm(i,e,t,n){const s=i.x-e,r=i.y-t,a=i.z-n,o=Jt(s)+Jt(r)+Jt(a);for(const c of i.objects){if(c.hit||c.z<n-12||c.z>i.z+12)continue;if(c.type==="hoop"){if(c.z<=n||c.z>i.z)continue;const m=(c.z-n)/a,v=e+m*s,g=t+m*r,p=x=>Jt(x.x-v)+Jt(x.y-g)<=Jt(x.r+.12+.5*(i.powers.wingmen??0));let _=p(c)?c:null;if(c.hit=!0,c.row!=null)for(const x of i.objects)x.hit||x.type!=="hoop"||x.row!==c.row||(x.hit=!0,!_&&p(x)&&(_=x));if(_)gm(i,_);else{if(i.gate||i.fever)continue;i.combo>1&&i.uses.gyro>0?(i.uses.gyro--,i.comboTime=4,Xt(i,"save",0,c)):(i.combo=i.comboTime=0,Xt(i,"miss",0,c))}continue}const l=zt(((c.x-e)*s+(c.y-t)*r+(c.z-n)*a)/(o||1),0,1),u=c.type==="coin",f=u||c.type==="gem",d=.8+(i.levels.magnet*(u?.325:f?.2:0)+(i.powers.wingmen??0)*.45)+(i.fever&&u?5:0);Jt(e+l*s-c.x)+Jt(t+l*r-c.y)+Jt(n+l*a-c.z)>Jt(c.r+d)||(c.hit=!0,u?(i.coins+=i.fever?3:1,Xt(i,"coin",20,c)):mm(i,c))}}function bm(i,e,t,n){const s=i.time<.8&&Math.abs(e)<.01,r=(16+(i.stats.steer-5)*.7+zt((i.vz-30)*.2,0,6))*zt(i.vz/13,0,1);i.vx+=(e*r-i.vx)*(s?.008:.058),n&&!i.diveHeld&&i.diveReady&&(i.diving=!0,i.diveReady=!1,i.diveCooldown=3.2,i.vy=-28,Xt(i,"dive")),i.diveHeld=!!n,i.boosting=!!t&&i.fuel>(i.grounded?6:0)&&!i.diving,i.boosting&&(i.boostSound||Xt(i,"boost"),i.boostSound=.32,i.fuel=Math.max(0,i.fuel-St*42/(1+i.levels.boost*.04)),i.vz+=St*(9+i.levels.boost*.2),i.grounded&&(i.grounded=!1,i.fuel-=5,i.vz=Math.max(8,i.vz),i.vy=4),i.vy+=St*(25+.55*i.levels.boost)*zt((16-i.vy)/9,0,1))}function xm(i,e){if(i.grounded||i.diving||Math.abs(e)>.12||!i.levels.magnet)return;const t=.04*i.levels.magnet;let n,s=1/0;for(const r of i.objects){const a=r.z-i.z;if(r.hit||r.type!=="hoop"||a<=0||a>16)continue;const o=Jt(r.x-i.x)+Jt(r.y-i.y);o>Jt(r.r+1.5+t*4)||o+a*4>=s||(n=r,s=o+a*4)}n&&(i.vx+=zt(n.x-i.x,-5,5)*t*St*24,i.boosting||(i.vy+=zt(n.y-i.y,-4,4)*t*St*4.5))}function _m(i){let e,t;for(const r of i.objects)if(!(r.hit||r.type!=="hoop"||r.z<=i.z)){if(!e||r.row===e.row&&Math.abs(r.x-i.x)<Math.abs(e.x-i.x))e=r;else if(r.row!==e.row){t=r;break}}if(!e)return;const n=Math.max(.05,(e.z-i.z)/Math.max(i.vz,15)),s=(r,a,o,c)=>{const l=t?.5*(c-o)*i.vz/(t.z-e.z):0;return a+zt(6*(o-r)/(n*n)-(4*a+2*(l+(o-r)/(2*n)))/n,-420,420)*St};i.vx=s(i.x,i.vx,e.x,t?.x),i.vy=s(i.y,i.vy,e.y,t?.y)}function ym(i,e){if(e==="warp"){const t=tm(i);t&&Xt(i,"gate",0,void 0,t);return}if(!i.gate){if(e==="fever"){if(!i.fevers||i.fever)return;i.fevers--,i.feversSpent++,i.fever=wf.time,i.fuel=100,i.diving=i.grounded=i.boosting=!1,i.vy=Math.max(i.vy,8),i.vz=Math.max(i.vz,20)+10,Xt(i,"fever",1e3);return}!i.uses[e]||e!=="rockets"&&e!=="charge"||(i.uses[e]--,i.diving=i.grounded=!1,e==="rockets"?(i.rocket=2,i.vy=Math.max(i.vy,5)):(i.vy=Math.max(i.vy+2,19),i.vz=Math.max(i.vz,16)+8),Xt(i,e,100))}}function wm(i){i.uses.spring--,i.grounded=!1,i.vy=12+2*i.powers.spring,i.vz=Math.max(i.vz,17+3*i.powers.spring),i.fuel=Math.min(100,i.fuel+25),Xt(i,"spring",100)}function Mm(i){const e=hl(i);if(i.y=Ld,i.grounded||i.vy>0)return;if(i.fever)return i.diving=!1,i.vy=15,i.bounces++,Xt(i,"bounce",0,void 0,"fever");const t=i.diving,n=-i.vy,s=i.hot&&i.vz>15;i.hot=i.diving=!1,t?(i.vy=14.5+e*.14,i.vz*=Math.min(1,.82+.016*e)):s?(i.vy=Math.max(n*.7,14+e*.7),i.vz+=2):(i.vy=n*(.53+.0125*e),i.vz*=Math.min(.96,.76+.0125*e)),i.vy<2.7||i.vz<7?(i.grounded=!0,i.vy=0):(i.bounces++,Xt(i,"bounce",t?75:s?50:0,void 0,t?"slam":s?"skip":void 0))}function mu(i,e){const t=Jp(e);i.speed=Math.max(0,(t-i.distance)/St),i.peakSpeed=Math.max(i.peakSpeed,i.speed),i.depth=e,i.distance=t}function Id(i,{steer:e=0,boost:t=!1,dive:n=!1,use:s=null}={}){if(i.done)return i;const{x:r,y:a,z:o}=i;if(i.time=++i.tick*St,i.warp)return mu(i,sm(i,St,t)),i;if(i.diveCooldown=wr(i.diveCooldown),i.boostSound=wr(i.boostSound),i.rocket=wr(i.rocket),i.fever?(i.fever=wr(i.fever),i.fever||Xt(i,"cool")):i.comboTime=wr(i.comboTime),i.comboTime||(i.combo=0),e=zt(e,-1,1),s&&s!==i.useHeld&&ym(i,s),i.useHeld=s,i.gate?nm(i):i.fever?(i.diveHeld=!!n,_m(i)):(bm(i,e,t,n),xm(i,e)),i.fever&&!i.gate)i.vz+=St*40;else if(!i.gate)if(i.grounded)i.vz=Math.max(0,i.vz-St*16);else{const u=zt(Jt(i.vz/32),0,1.5)*(1.35+(i.stats.glide-5)*.3),f=i.vy<0&&!i.diving?1-.12*(i.powers.wings??0):1;i.vy-=(14-u)*f*St,i.rocket&&(i.vz+=St*16,i.diving||(i.vy+=St*17)),i.y>23&&(i.vy-=St*((i.y-23)*4.5+Math.max(i.vy,0)*1.9));const h=Math.max(0,i.z-80)/(170+3.4*i.levels.launch),d=Math.max(0,i.z-1300)/150,m=.026*i.vz+.0011*Jt(i.vz)+h+d;i.vz-=St*m*zt((i.vz-5)/8,0,1)}const c=i.speedLimit+wf.pace*Math.min(1,i.fever);return i.vz=zt(i.vz,0,c),i.vy=zt(i.vy,-35,24),i.x+=i.vx*St,Math.abs(i.x)>pu&&(i.x=Math.sign(i.x)*pu,i.vx*=-.25),i.y+=i.vy*St,i.z+=i.vz*St,vm(i,r,a,o),i.vz=Math.min(c,i.vz),i.vy=Math.min(24,i.vy),i.y<=Ld&&Mm(i),mu(i,i.z*i.rate/ta+i.warpDepth),i.gate&&i.z>=i.gate.z&&Xt(i,"warp",500*i.powers.warp,void 0,im(i)),i.peak=Math.max(i.peak,i.y),i.score=Math.floor(i.z)+i.bonus,i.diveReady=!i.diveCooldown&&!i.diving&&!i.grounded&&i.y>1.1&&i.vz>11,i.grounded&&i.vz<3&&i.uses.spring>0&&wm(i),i.grounded&&i.vz<=0?(i.done=!0,i.vx=i.vy=i.vz=0,i.boosting=i.diveReady=!1,Xt(i,"finish")):Ad(i),i}const er={disc:[{id:"neon",name:"Neon Grid",rarity:"Rare",gems:40,color:"#2ff3ff",text:"Live wires under clear plastic."},{id:"lava",name:"Lava Lamp",rarity:"Rare",gems:60,color:"#ff7a3c",text:"Slow blobs that never stop rising."},{id:"clock",name:"Clockwork",rarity:"Epic",gems:110,color:"#f2c14e",text:"Brass gears turning under glass."},{id:"glass",name:"Cathedral",rarity:"Epic",gems:140,color:"#ff5fae",text:"Lit stained glass."},{id:"glitch",name:"Glitch",rarity:"Legendary",gems:220,color:"#7dff5a",text:"Not fully loaded. Never will be."},{id:"eye",name:"The Watcher",rarity:"Mythic",gems:400,color:"#c04bff",text:"It looks where you look."}],trail:[{id:"none",name:"No trail",rarity:"Common",gems:0,color:"#8a93ad",text:"Just air behind you."},{id:"pixel",name:"Pixel Dust",rarity:"Uncommon",gems:20,color:"#5dffa6",text:"Chunky blocks that pop."},{id:"bubble",name:"Bubbles",rarity:"Uncommon",gems:25,color:"#8fe4ff",text:"They wobble, then burst."},{id:"rainbow",name:"Rainbow",rarity:"Rare",gems:40,color:"#ff5fc8",text:"Every colour, all at once."},{id:"fire",name:"Burnout",rarity:"Rare",gems:50,color:"#ff7a1c",text:"Real heat behind you."},{id:"bolt",name:"Live Wire",rarity:"Epic",gems:90,color:"#7fb8ff",text:"Lightning that keeps missing."},{id:"ink",name:"Ink",rarity:"Epic",gems:120,color:"#5a3cff",text:"Colour bleeding through water."},{id:"prism",name:"Prism",rarity:"Legendary",gems:200,color:"#ff6ff0",text:"Splits light into every colour."},{id:"echo",name:"Time Echo",rarity:"Mythic",gems:350,color:"#ffffff",text:"The disc you were a moment ago."}],aura:[{id:"none",name:"No aura",rarity:"Common",gems:0,color:"#8a93ad",text:"Just the disc."},{id:"halo",name:"Halo Rings",rarity:"Uncommon",gems:25,color:"#ffe27a",text:"Three rings that never agree."},{id:"moons",name:"Pocket Moons",rarity:"Rare",gems:55,color:"#cfd8ea",text:"Your own tiny orbit."},{id:"static",name:"Static",rarity:"Epic",gems:100,color:"#6fc3ff",text:"Arcs that jump around the rim."},{id:"petals",name:"Blade Bloom",rarity:"Legendary",gems:190,color:"#ff5f8f",text:"Opens wider the faster you go."},{id:"gravity",name:"Event Horizon",rarity:"Mythic",gems:380,color:"#a44dff",text:"Light falls in and forgets to leave."}],impact:[{id:"none",name:"No impact",rarity:"Common",gems:0,color:"#8a93ad",text:"Clean hits."},{id:"confetti",name:"Confetti",rarity:"Uncommon",gems:15,color:"#ffe27a",text:"Stars, sparks and streamers."},{id:"paint",name:"Paint Bomb",rarity:"Uncommon",gems:25,color:"#ff4fa3",text:"Every hoop gets splattered."},{id:"blocks",name:"Brick Break",rarity:"Rare",gems:50,color:"#4dd3ff",text:"Shatters into cubes."},{id:"works",name:"Fireworks",rarity:"Epic",gems:100,color:"#ffb02e",text:"A finale at every hoop."},{id:"implode",name:"Collapse",rarity:"Legendary",gems:210,color:"#8a5cff",text:"Everything rushes in first."}]},kd=Object.keys(er),Ud={disc:null,trail:"none",aura:"none",impact:"none"},Mf=(i,e)=>er[i]?.find(t=>t.id===e),La=(i,e,t)=>Array.from({length:t},(n,s)=>{const r=i*e**s,a=10**Math.max(1,Math.floor(Math.log10(r))-1);return Math.round(r/a)*a}),Nd={launch:La(150,1.45,Or.launch),bounce:La(200,2.9,Or.bounce),boost:La(200,2.9,Or.boost),magnet:La(150,2.9,Or.magnet)},hs=[{id:"launch",icon:"Gauge",name:"Throw Power",description:"Leave your hand faster and cover more ground."},{id:"bounce",icon:"MoveVertical",name:"Bounce",description:"Rebound higher and keep more speed."},{id:"boost",icon:"Zap",name:"Boost",description:"More thrust for less fuel."},{id:"magnet",icon:"Magnet",name:"Magnet",description:"Pull in loot and drift toward hoops."}].map(i=>({...i,maxLevel:Nd[i.id].length})),Sf=Pd.length+1,Et=i=>Number.isSafeInteger(i)&&i>=0,Vs=i=>!!i&&typeof i=="object"&&!Array.isArray(i),dl=i=>Number.isFinite(i)&&i>=0&&i<=Number.MAX_SAFE_INTEGER;function Sm(i){if(Vs(i.levels)){for(const{id:e}of hs)Et(i.levels[e])&&i.levels[e]<=5&&(i.levels[e]*=2);Et(i.levels.drive)&&i.levels.drive>0&&(i.powers={warp:i.levels.drive},i.attached=["warp"]),delete i.levels.drive}Et(i.bank)&&Et(i.bank*5)&&(i.bank*=5),Et(i.spent)&&Et(i.spent*5)&&(i.spent*=5),i.rev=2}function Em(i){const e=t=>fm[t]??t;Array.isArray(i.owned)&&(i.owned=i.owned.map(e)),i.skin=e(i.skin),Et(i.cores)&&(i.gems=i.cores),delete i.cores,i.club=zd(i.best?.distance),Vs(i.levels)&&Et(i.levels.launch)&&(i.levels.launch*=2),i.rev=3}function en(i){Vs(i.arcade)||(i.arcade={});const e=i.arcade;e.rev||Sm(e),e.rev===2&&Em(e);for(const o of["runs","bank","gems","spent","wormholes","club","fevers"])Et(e[o])||(e[o]=0);Et(e.bank+e.spent)||(e.spent=0),Vs(e.best)||(e.best={});for(const o of["score","hoops","combo"])Et(e.best[o])||(e.best[o]=0);dl(e.best.distance)||(e.best.distance=0),Vs(e.levels)||(e.levels={});for(const{id:o,maxLevel:c}of hs)(!Et(e.levels[o])||e.levels[o]>c)&&(e.levels[o]=0);Vs(e.powers)||(e.powers={});for(const{id:o,prices:c}of pr)(!Et(e.powers[o])||e.powers[o]>c.length)&&(e.powers[o]=0);(!Et(e.slots)||e.slots<1||e.slots>Sf)&&(e.slots=1);const t=(o,c)=>[...new Set(Array.isArray(o)?o.filter(c):[])],n=t(e.attached,o=>e.powers[o]>0&&!!Vi(o)).slice(0,e.slots);(!Array.isArray(e.attached)||n.join()!==e.attached.join())&&(e.attached=n);const s=t(["basic",...Array.isArray(e.owned)?e.owned:[]],o=>Jn.some(c=>c.id===o));(!Array.isArray(e.owned)||s.join()!==e.owned.join())&&(e.owned=s),e.owned.includes(e.skin)||(e.skin="basic");const{styles:r,worn:a}=e;e.styles={},e.worn={};for(const o of kd){const c=Array.isArray(r?.[o])?r[o]:[],l=er[o].filter(u=>!u.gems).map(u=>u.id);e.styles[o]=t([...l,...c],u=>!!Mf(o,u)),e.worn[o]=e.styles[o].includes(a?.[o])?a[o]:Ud[o]}return e}function lc(i){const e=en(i);return{ride:e.skin,levels:{...e.levels},powers:Object.fromEntries(e.attached.map(t=>[t,e.powers[t]])),gems:e.gems,fevers:e.fevers,wormholes:e.wormholes}}const Fd=(i,e)=>Et(e)?i[e]??null:null,Uo=(i,e)=>hs.some(t=>t.id===i)?Fd(Nd[i],e):null,Ef=(i,e)=>{const t=Vi(i);return t?Fd(t.prices,e):null},Tf=i=>Pd[i-1]??null;function Od(i,e){return e===null||i.bank<e?!1:(i.bank-=e,i.spent+=e,!0)}function Zo(i,e){return e===null||i.gems<e?!1:(i.gems-=e,!0)}function Tm(i,e){const t=en(i);return Od(t,Uo(e,t.levels[e]))?(t.levels[e]++,!0):!1}function Am(i,e){const t=Jn.find(s=>s.id===e);if(!t)return!1;const n=en(i);if(!n.owned.includes(e)){if(!Od(n,t.price))return!1;n.owned.push(e)}return n.skin=e,!0}function Rm(i,e,t){if(!kd.includes(e))return!1;const n=en(i);if(t!==Ud[e]&&!n.styles[e].includes(t)){const s=Mf(e,t);if(!s||!Zo(n,s.gems))return!1;n.styles[e].push(t)}return n.worn[e]=t,!0}function Cm(i){const{skin:e,worn:t}=en(i),{disc:n,...s}=t;return{skin:n??e,flair:s}}function Pm(i,e){const t=en(i);return!Vi(e)||!Zo(t,Ef(e,t.powers[e]))?!1:(t.powers[e]++,t.powers[e]===1&&t.attached.length<t.slots&&t.attached.push(e),!0)}function Lm(i,e){const t=en(i),n=Cd.find(s=>s.count===e);return!n||!Et(t.fevers+e)||!Zo(t,n.gems)?!1:(t.fevers+=e,!0)}function Dm(i,e){const t=en(i);if(!Vi(e)||!t.powers[e])return!1;const n=t.attached.indexOf(e);return n>=0?t.attached.splice(n,1):(t.attached.length>=t.slots&&t.attached.shift(),t.attached.push(e)),!0}function Im(i){const e=en(i);return Zo(e,Tf(e.slots))?(e.slots++,!0):!1}function km(i){const e=en(i);for(const t of Object.keys(e))delete e[t];return e.rev=3,en(i)}const Um=[0,1,3,4,5,6,8,10,12,15,20,50],zd=i=>Ht(qr(i||0));function Nm(i,e){const t=en(i);return!Et(e)||!Et(t.gems+e)?!1:(t.gems+=e,!0)}const Fm=i=>1.7**qr(i),gu=new WeakSet;function Om(i,e){const t={earned:0,gems:0,fevers:0,records:[]};if(e?.done!==!0||gu.has(e)||!dl(e.z)||e.z===0)return t;const{score:n,hoops:s,maxCombo:r,coins:a,jumps:o=0,gemsFound:c=0,gemsSpent:l=0}=e,{feversFound:u=0,feversSpent:f=0}=e,h=e.distance??e.z,d=e.powers?.lucky??0;if(!dl(h)||![n,s,r,a,o,c,l,d,u,f].every(Et)||d>3)return t;const m=20+2*a+Math.floor(e.z/10)+6*s+2*r,v=(d?1.05+.15*d:1)*Rd(e.ride).coins,g=Math.round(m*Fm(h)*v),p=en(i),_=Math.max(p.club,zd(h)),x=Um.slice(p.club+1,_+1).reduce((A,E)=>A+E,0),b=p.gems+c-l+x,S=p.fevers+u-f;if(!Et(S)||!Et(p.bank+p.spent+g)||!Et(b)||!Et(p.runs+1))return t;gu.add(e),p.runs++,p.bank+=g,p.gems=b,p.fevers=S,p.club=_,p.wormholes+=o;const T=[];for(const[A,E]of Object.entries({score:n,distance:h,hoops:s,combo:r}))E>p.best[A]&&(p.best[A]=E,T.push(A));return{earned:g,gems:c+x,fevers:u,records:T}}const Xn=i=>Math.round(i).toLocaleString("en-US");function _i(i){if(i<1e4)return Xn(i);const e=Math.min(4,Math.floor(Math.log10(i)/3)),t=i/1e3**e,n=t<10?100:t<100?10:1;return Math.floor(t*n+1e-9)/n+"KMBT"[e-1]}const zr='<svg class="fr-bolt" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="21" r="17" fill="#ef7d06" stroke="#2b144a" stroke-width="3"/><circle cx="20" cy="19" r="16" fill="#ffcb21" stroke="#fff285" stroke-width="2"/><path fill="#ff9305" d="M8 25A13 13 0 0 0 32 14Z"/><path d="M18 6h11l-7 10h7L13 33l4-11H10Z" stroke-width="2" stroke-linejoin="round" stroke="#8d4307" fill="#fff599"/></svg>',Ws='<svg class="fr-gem" viewBox="0 0 40 40" aria-hidden="true" stroke="#2b144a" stroke-width="2.600" stroke-linejoin="round"><path d="M10 7h20l8 11-18 17L2 18z" fill="#b83bff"/><path d="M10 7h20l-5 11H15z" fill="#f0b3ff" stroke="none"/><path d="M10 7L2 18h13z" fill="#d97bff" stroke="none"/><path d="M15 18h10l-5 17z" fill="#9320ea" stroke="none"/><path d="M10 7h20l8 11-18 17L2 18zM2 18h36" fill="none"/></svg>',No=i=>`${zr}${_i(i)}<span class="sr-only"> coins</span>`,$s=i=>`${Ws}${_i(i)}<span class="sr-only"> Gems</span>`,zm="./",pl=i=>`<img src="${zm}arcade/${i}.webp" alt="" draggable="false" loading="lazy">`,Bd=(i,e)=>`<div class="fg-pips" aria-hidden="true">${Array.from({length:e},(t,n)=>`<i class="${n<i?"on":""}"></i>`).join("")}</div>`,Fo=i=>`<span class="fg-rarity" data-rarity="${i}" style="--tier:${Qs[i]}">${i}</span>`,na=(i,e,t,n="")=>`<button class="fg-buy ${t?"":"short"}" ${i} ${t?"":'aria-disabled="true"'} ${n}>${e}</button>`,Bm=[["speed","Speed"],["glide","Glide"],["bounce","Bounce"],["steer","Steering"]];function Hm(i,e){const t=r=>pl("discs/"+r),n=i.owned.includes(e.id),s=i.skin===e.id?`<button class="fg-buy owned" disabled>${ft("Check",18)} In your hand</button>`:n?'<button class="fg-buy" data-throw>Throw this</button>':na("data-throw",No(e.price),i.bank>=e.price);return`<div class="fg-stage" style="--tier:${Qs[e.rarity]}">
    <div class="fg-stage-art">${t(e.id)}</div>
    <div class="fg-stage-info">
      ${Fo(e.rarity)}
      <h3>${e.name}</h3>
      <p>${e.description}</p>
      <strong class="fg-multiplier">×${e.coins} coins</strong>
      <dl>${Bm.map(([r,a])=>`<div><dt>${a}</dt><dd aria-label="${e.stats[r]} out of 10"><i style="width:${e.stats[r]*10}%"></i></dd></div>`).join("")}</dl>
      ${s}
    </div>
  </div>
  <div class="fg-discs" role="group" aria-label="Discs">${Jn.map(r=>{const a=i.owned.includes(r.id);return`<button data-disc="${r.id}" aria-pressed="${r.id===e.id}" class="${a?"mine":""}" style="--tier:${Qs[r.rarity]}" aria-label="${r.name}, ${r.rarity}, ${i.skin===r.id?"in your hand":a?"owned":Xn(r.price)+" coins"}">
      ${t(r.id)}<span>${i.skin===r.id?ft("Check",15):a?"Owned":No(r.price)}</span>
    </button>`}).join("")}</div>`}function Gm(i){return`<div class="fg-list">${hs.map(({id:e,name:t,description:n,maxLevel:s,icon:r})=>{const a=i.levels[e],o=Uo(e,a);return`<article class="fg-row">
      <div class="fg-icon">${ft(r,34)}</div>
      <div class="fg-text"><h3>${t}</h3><p>${n}</p>${Bd(a,s)}</div>
      ${o===null?`<button class="fg-buy owned" disabled>${ft("Check",16)} Max</button>`:na(`data-upgrade="${e}"`,No(o),i.bank>=o,`aria-label="Upgrade ${t}, ${Xn(o)} coins"`)}
    </article>`}).join("")}</div>`}function Vm(i){const e=Tf(i.slots),t=Array.from({length:Sf},(r,a)=>{const o=Vi(i.attached[a]);return o?`<button class="fg-slot full" data-attach="${o.id}" aria-label="Remove ${o.name}">${ft(o.icon,26)}<span>${o.name}</span></button>`:a<i.slots?`<div class="fg-slot">${ft("Plus",22)}<span>Empty slot</span></div>`:a===i.slots?`<button class="fg-slot locked ${i.gems>=e?"":"short"}" data-slot ${i.gems>=e?"":'aria-disabled="true"'}>${ft("Lock",20)}<span>${$s(e)}</span></button>`:`<div class="fg-slot locked">${ft("Lock",20)}<span>Locked</span></div>`}),n=(r,a)=>r.id==="warp"?`Skips ${Math.round(Td(a)*100)}% of a land`:r.levels[a-1];return`<article class="fg-row fg-fever" style="--tier:${Qs.Secret}">
    <div class="fg-icon">${ft("Rainbow",38)}</div>
    <div class="fg-text">
      <h3>Rainbow Fever <span class="fg-owned">×${Xn(i.fevers)}</span></h3>${Fo("Secret")}
      <p>Six seconds of madness. Your disc flies itself through every hoop, each one adds time, and coins count triple. One charge, one use. You might find one on the track.</p>
    </div>
    <div class="fg-actions">${Cd.map(({count:r,gems:a})=>na(`data-fever="${r}"`,`×${r} ${$s(a)}`,i.gems>=a,`aria-label="Buy ${r} Rainbow Fever, ${a} Gems"`)).join("")}</div>
  </article>`+`<div class="fg-slots" role="group" aria-label="Equipped powers">${t.join("")}</div>
  <div class="fg-list two">${pr.map(r=>{const{id:a,name:o,rarity:c,description:l,prices:u,icon:f}=r,h=i.powers[a],d=Ef(a,h),m=i.attached.includes(a);return`<article class="fg-row ${h?"":"new"}" style="--tier:${Qs[c]}">
      <div class="fg-icon">${ft(f,34)}</div>
      <div class="fg-text">
        <h3>${o}</h3>${Fo(c)}
        <p>${l}${a==="warp"&&h?` Supernova in ${yf(i.wormholes)}.`:""}</p>
        <p class="fg-effect">${h?n(r,h):""}${h&&d!==null?" → ":""}${d===null?"":n(r,h+1)}</p>
        ${Bd(h,u.length)}
      </div>
      <div class="fg-actions">
        ${h?`<button class="fg-clip" data-attach="${a}" aria-pressed="${m}">${m?"Remove":"Equip"}</button>`:""}
        ${d===null?`<button class="fg-buy owned" disabled>${ft("Check",16)} Max</button>`:na(`data-power="${a}"`,$s(d),i.gems>=d,`aria-label="${h?"Upgrade":"Unlock"} ${o}, ${d} Gems"`)}
      </div>
    </article>`}).join("")}</div>`}const vu=[["disc","Discs"],["trail","Trails"],["aura","Auras"],["impact","Impacts"]],Wm={id:null,name:"Your own disc",gems:0,color:"#c3cad9",text:"No look on top."},ml={...er,disc:[Wm,...er.disc]},fc=(i,e)=>ml[i].find(t=>t.id===e);function qm(i,e,t){const n=({id:o})=>e==="disc"?pl("discs/"+(o??i.skin)):pl(`styles/${e}-${o}`).replace("<img",'<img class="scene"'),s=({id:o})=>o===null||i.styles[e].includes(o),r=({rarity:o,color:c})=>`style="--tier:${Qs[o]??c}"`,a=i.worn[e]===t.id?`<button class="fg-buy owned" disabled>${ft("Check",18)} Equipped</button>`:s(t)?`<button class="fg-buy" data-wear aria-label="Equip ${t.name}">Equip</button>`:na("data-wear",$s(t.gems),i.gems>=t.gems,`aria-label="Buy ${t.name}, ${t.gems} gems"`);return`<div class="fg-kinds" role="group" aria-label="Kinds of style">${vu.map(([o,c])=>`<button data-kind="${o}" aria-pressed="${o===e}">${c}</button>`).join("")}</div>
  <div class="fg-stage" ${r(t)}>
    <div class="fg-stage-art">${n(t)}</div>
    <div class="fg-stage-info">
      ${t.rarity?Fo(t.rarity):""}
      <h3>${t.name}</h3>
      <p>${t.text}</p>
      ${a}
    </div>
  </div>
  <div class="fg-discs fg-styles" style="--count:${ml[e].length}" role="group" aria-label="${vu.find(([o])=>o===e)[1]}">${ml[e].map(o=>{const c=i.worn[e]===o.id,l=c?"equipped":s(o)?"owned":Xn(o.gems)+" gems";return`<button data-style="${o.id??""}" aria-pressed="${o===t}" ${r(o)} aria-label="${[o.name,o.rarity,l].filter(Boolean).join(", ")}">
      ${n(o)}<span>${c?ft("Check",15):s(o)?"Owned":$s(o.gems)}</span>
    </button>`}).join("")}</div>`}function jm(){return`<p class="fg-test"><b>Test shop.</b> No real money. In the Roblox game these cost Robux. Here they're free, so you can try powers and styles.</p>
  <div class="fg-packs">${um.map(({gems:i,robux:e})=>`<button data-pack="${i}" aria-label="Add ${i} gems for testing">
      <span class="fg-pile">${Ws}</span><strong>${Xn(i)}</strong><span class="fg-price">R$ ${e}</span>
    </button>`).join("")}</div>`}const Xm=[["discs","Disc3","Discs"],["upgrades","Gauge","Upgrades"],["powers","Orbit","Powers"],["styles","Sparkles","Style"],["gems","Gem","Gems"]],$m={discs:"Rarer discs multiply every coin a run earns.",upgrades:"Upgrades work with every disc.",powers:"Gems are very rare on the track. Each new land you reach pays some too.",styles:"Styles only change how things look, never how far you throw.",gems:""};function Km(i,e,t="discs"){const n=en(i.save),s=i.modal("Garage",'<section class="fg-garage"></section>'),r=s.querySelector(".fg-garage"),a=s.ownerDocument.createElement("span");a.className="fg-balance",s.querySelector(".dialog-header h2").after(a);const o=d=>i.save.settings.units==="m"?_i(Math.round(d))+" m":_i(Math.round(d/.3048))+" ft";let c=Jn.find(d=>d.id===n.skin),l="disc",u=fc(l,n.worn[l]);function f(d,m=""){a.innerHTML=`<span>${No(n.bank)}</span><span>${$s(n.gems)}</span>`;const v={discs:()=>Hm(n,c),upgrades:()=>Gm(n),powers:()=>Vm(n),styles:()=>qm(n,l,u),gems:jm},{best:g}=n;if(r.innerHTML=`
      <div class="fg-tabs" role="group" aria-label="Garage sections">${Xm.map(([_,x,b])=>`<button data-garage-tab="${_}" aria-pressed="${t===_}">${ft(x,20)} ${b}</button>`).join("")}</div>
      ${v[t]()}
      <p role="status" class="fg-caption ${m?"fg-success":""}">${m||$m[t]}</p>
      <p class="fg-totals">Best ${o(g.distance)} · ${Xn(g.hoops)} hoops · ×${Xn(g.combo)} chain · ${Xn(n.runs)} ${n.runs===1?"run":"runs"}
        ${n.runs?"<button data-garage-reset>Start over</button>":""}</p>`,!d)return;const p=r.querySelector(d)??r.querySelector("[aria-pressed=true]");p.focus({preventScroll:!0}),p.scrollIntoView({block:"nearest"})}function h(d,m,v){d&&(i.sound("xp"),e(),f(m,v))}return r.onclick=d=>{const m=d.target.closest("button");if(!m||m.disabled)return;const{garageTab:v,disc:g,upgrade:p,power:_,attach:x,pack:b,fever:S}=m.dataset,T=Mf("disc",n.worn.disc);if(v)t=v,f(`[data-garage-tab="${t}"]`);else if(g)c=Jn.find(A=>A.id===g),f(`[data-disc="${g}"]`);else if(m.dataset.kind)l=m.dataset.kind,u=fc(l,n.worn[l]),f(`[data-kind="${l}"]`);else if("style"in m.dataset)u=fc(l,m.dataset.style||null),f(`[data-style="${u.id??""}"]`);else if(m.getAttribute("aria-disabled"))f(null,t==="discs"||t==="upgrades"?"Not enough coins yet. Keep throwing!":"Not enough gems yet.");else if("wear"in m.dataset)h(Rm(i.save,l,u.id),`[data-style="${u.id??""}"]`,`${u.name} equipped!`);else if("throw"in m.dataset)h(Am(i.save,c.id),`[data-disc="${c.id}"]`,`${c.name} is in your hand${T?`, with the ${T.name} look`:""}!`);else if(p){const{name:A}=hs.find(E=>E.id===p);h(Tm(i.save,p),`[data-upgrade="${p}"]`,`${A} is now level ${n.levels[p]}!`)}else if(_){const{name:A}=Vi(_),E=Pm(i.save,_),M=n.attached.includes(_);h(E,`[data-power="${_}"]`,n.powers[_]>1?`${A} is now level ${n.powers[_]}!`:`${A} unlocked${M?" and equipped!":". Equip it to use it."}`)}else S?h(Lm(i.save,+S),`[data-fever="${S}"]`,`${S==="1"?"One charge":S+" charges"} ready. Press F or the rainbow button in flight!`):b?h(Nm(i.save,+b),`[data-pack="${b}"]`,`Added ${Xn(+b)} gems.`):x?h(Dm(i.save,x),`[data-attach="${x}"]`):"slot"in m.dataset?h(Im(i.save),".fg-slot","New slot open!"):"garageReset"in m.dataset&&i.confirm("Start over?","<p>This clears your coins, gems, discs, upgrades, power-ups, styles and records.</p>",()=>{km(i.save),e(),i.toast("Fresh start. Good luck!")},"Start over")},f(),s}const tr=(i,e,t)=>Math.max(e,Math.min(t,i)),jr=i=>tr(i,0,1);function Ym(i,e,t,n,s){const r=tr(Math.min(n*.235,n-e-19),48,225);return{x:i,y:e,time:t,target:s,length:r,draw:0,snap:0,power:s,peak:{x:i,y:e,time:t},drift:0,samples:[{x:i,y:e,time:t}]}}function bu(i,e,t,n){if(n<i.samples.at(-1).time)return;const s={x:e,y:t,time:n},r=i.samples.at(-1);(r.x!==e||r.y!==t)&&i.samples.push(s),t>i.peak.y&&(i.peak=s);const a=i.peak.y-i.y,o=i.peak.y-t,c=a>Math.max(9,i.length*.085);i.draw=jr(a/i.length),i.snap=jr(o/(i.length*.82)),i.pulling=c,i.power=c?tr(i.draw,.05,1):i.target,i.drift=(e-i.peak.x)/Math.max(35,o),i.forward=o,i.current=s}function Jm(i){const{samples:e,length:t,peak:n,forward:s=0,pulling:r,power:a}=i,o=s>Math.max(16,t*.18);if(!o&&!r)return null;let c=0,l=0,u=0,f=n,h=Math.max(e.indexOf(n),0);for(let _=h+1;_<e.length;_++){const x=e[_];for(;h<_-1&&e[h+1].time<=x.time-55;)h++;const b=e[h],S=(b.y-x.y)/Math.max(34,x.time-b.time);c=Math.max(c,S);const T=Math.hypot(x.x-f.x,x.y-f.y);l+=T,T>0&&(u+=Math.abs(x.x-f.x-i.drift*(f.y-x.y))),f=x}const d=jr(c*135/t),m=jr(u/Math.max(25,l)*1.6),v=o?i.drift:(i.x-n.x)/Math.max(30,n.y-i.y),g=tr(Math.sign(v)*Math.max(0,Math.abs(v)-.022)*2.45,-1,1),p=1-m*.41-Math.abs(g)*.16;return{power:a,timing:g,spinFactor:tr((.81+.4*d)*p,.68,1.24),launchWobble:jr(.06+m*.72+Math.abs(g)*.4),releaseKind:o?"Flick":"Pull"}}function xu(i,e){const t=i.clientWidth,n=i.clientHeight,s=Math.min(devicePixelRatio||1,2);(i.width!==Math.round(t*s)||i.height!==Math.round(n*s))&&(i.width=Math.round(t*s),i.height=Math.round(n*s));const r=i.getContext("2d");r.setTransform(s,0,0,s,0,0),r.clearRect(0,0,t,n);const{x:a,y:o,length:c,peak:l}=e,u=a>t*.55?-1:1,f=tr(a+u*Math.min(t*.26,165),46,t-46),h="#ffd546",d="#76ffdc";r.lineCap="round",r.lineJoin="round";function m(x,b,S){r.beginPath();for(const[T,A]of x)r.lineTo(T,A);r.strokeStyle=b,r.lineWidth=S,r.stroke()}const v="#fffff4";r.shadowColor="#061a35aa",r.shadowBlur=5,m([[f,o],[f,o+c]],"#061c35dd",19);for(let x=0;x<=10;x++){const b=o+x*c/10;m([[f+8,b],[f+(x%5?12:17),b]],v,1.5)}e.draw>0&&m([[f,o],[f,o+c*e.draw]],h,10);const g=o+e.target*c;m([[f-14,g],[f+14,g]],d,3),r.fillStyle="#0a1e39ed",r.beginPath(),r.roundRect(f-39,o-49,78,37,13),r.fill(),r.font='23px "Lilita One", sans-serif',r.textAlign="center",r.fillStyle=h,r.fillText(Math.round(e.power*100)+"%",f,o-22);const p=l.y,_=Math.max(44,p-c*.85);r.setLineDash([4,9]),m([[l.x,p],[l.x,_]],v,2.4),r.setLineDash([]),m([[l.x-12,_+12],[l.x,_],[l.x+12,_+12]],v,4),m(e.samples.slice(-80).map(x=>[x.x,x.y]),e.snap>.15?d:h,4),r.beginPath(),r.arc(e.current?.x??a,e.current?.y??o,10,0,Math.PI*2),r.strokeStyle=v,r.lineWidth=3,r.stroke()}const _u={charge:[.025,.14],launch:[.22,.88],hoop:[1.16,.63],coin:[1.85,.245],bomb:[2.16,1.09],rocket:[3.3,.73],trampoline:[4.09,.52],portal:[4.67,.87],magnet:[5.6,.59],box:[6.25,.51],balloon:[6.82,.45],bounce:[7.33,.28],dive:[7.67,.51],finish:[8.23,.98],miss:[9.27,.29],air:[9.63,1.98],engine:[11.69,1.23]},Da=new WeakMap,Hn=i=>Math.max(0,Math.min(1,i||0));function Zm(i){if(!Da.has(i)){const e={};Da.set(i,e),fetch(new URL("arcade/sound/blast.mp3",document.baseURI)).then(t=>t.ok?t.arrayBuffer():Promise.reject()).then(t=>i.decodeAudioData(t)).then(t=>{e.buffer=t}).catch(()=>Da.delete(i))}return Da.get(i)}function Qm(i){let e,t,n,s,r,a,o,c,l,u=0,f=0,h=-1,d=0,m=-1,v=-1,g=!1;const p=new Set,_=(C,N,O=.035)=>C.setTargetAtTime(N,t.currentTime,O);function x(){e||typeof document>"u"||(e=$p(),e&&(t=e.context,n=Zm(t)))}x();function b(C,N,O=1,F=0,B=0,J=!1){const[Q,H]=_u[C],X=t.createBufferSource();X.buffer=n.buffer,X.playbackRate.value=O;const me=t.createStereoPanner();me.pan.value=F;const q=t.createGain();q.gain.value=N*(i.reduced?.58:1);const $={node:X,gain:q.gain,pan:me.pan};p.add($),X.onended=()=>{q.disconnect(),p.delete($)},me.connect(q).connect(e);const ue=Q+(n.buffer.duration>13.02?1105/48e3:0);if(J){const Ae=t.createBiquadFilter();Ae.frequency.value=900,Ae.Q.value=.55,$.cutoff=Ae.frequency,X.connect(Ae).connect(me),X.loop=!0,X.loopStart=ue,X.loopEnd=ue+H,X.start(0,ue)}else X.connect(me),X.start(t.currentTime+B,ue,H);return $}function S(C){!C||!p.delete(C)||(_(C.gain,0,.005),C.node.stop(t.currentTime+.035))}function T(){for(const C of p)S(C);a=o=c=null}function A(C){const N=i.reduced?0:.46,O=b("portal",.44,C==="wormhole"?.48:.67,N);_(O.node.playbackRate,1.88,.37),_(O.pan,-N,.23),C==="supernova"?b("bomb",.57,.81):C==="wormhole"?b("dive",.32,.7,-N,.1):b("launch",.38,1.32,0,.06)}function E(C,N){const O=Hn(C.progress),F=Hn((C.tier-1)/7),B=C.type==="wormhole",J=C.boostAt==null?0:.52,Q=Hn(O*4)*Hn((1-O)*6),H=Math.sin(O*Math.PI*(B?4:2)),X=i.reduced?0:H*.54;o??=b("engine",0,.52,0,0,!0),_(a.gain,N*(.03+.39*Q)),_(a.cutoff,420+9e3*O*O),_(a.node.playbackRate,.58+2.46*O),_(a.pan,X),_(o.gain,N*(.31+.09*F)*Q),_(o.cutoff,550+4900*Q),_(o.node.playbackRate,.43+J+(2.6+F)*O*O+(B?.19*H:0)),_(o.pan,-X)}function M(C){if(C==="supernova")b("launch",.66,.82),b("finish",.5,1.27,0,.11);else if(C==="wormhole"){const N=b("portal",.54,2.26);_(N.node.playbackRate,.58,.25),b("magnet",.37,1.35,0,.09)}else b("rocket",.57,1.08),b("hoop",.39,1.36,0,.08)}function w(C){const N=Math.tanh(C.x*.083)*.49,O=1+Math.sin(C.time*32)*.05;if(C.type==="warp")A(C.extra);else if(C.type==="hoop"){const F=Math.max(1,C.combo);b("hoop",.57,.86+.064*Math.min(F,10),N),F%5===0&&b("finish",.32,1.44,-N,.075)}else if(C.type==="coin"){if(C.time-h<.052)return;d=C.time-h<.32?Math.min(d+1,6):0,h=C.time,b("coin",.44-.025*d,.96+.063*d,N)}else if(C.type==="miss")f>=2&&b("miss",.22,.81,N);else if(C.type==="boost")b("rocket",.34,1.58,N);else if(C.type==="dive")b("dive",.45,1.18,N);else if(C.type==="bounce")if(C.extra)b("bomb",.39,1.53,N),b("trampoline",.56,1.29,N,.035);else{const F=Hn(s.vy/13);b("bounce",.25+.43*F,1.32-.43*F,N)}else C.type==="finish"?b("finish",.65,1,0,.06):C.type==="rockets"?(b("rocket",.8,.82,N),b("launch",.34,1.3,-N,.04)):C.type==="fever"?(b("bomb",.6,1.2),b("portal",.5,1.5,0,.05),b("finish",.7,1.15,0,.1),[1,1.26,1.5,2].forEach((F,B)=>b("hoop",.42,F,B%2?.4:-.4,.07*B))):C.type==="wild"?(b("magnet",.5,1.5,N),[1,1.5,2].forEach((F,B)=>b("hoop",.4,F,-N,.08*B))):C.type==="cool"?b("dive",.35,.7,N):C.type==="charge"?b("bomb",.85,.9,N):C.type==="spring"?(b("trampoline",.8,.84,N),b("finish",.3,1.5,0,.1)):C.type==="save"?b("magnet",.5,1.3,N):C.type==="gate"?(b("portal",.52,.72,N),b("charge",.4,.7,-N,.1)):C.type==="gem"?(b("coin",.5,.72,N),b("magnet",.42,1.5,-N,.06),b("finish",.3,1.7,0,.12)):Object.hasOwn(_u,C.type)&&b(C.type,.68,O,N)}const L=[1,1.26,1.5,1.89,2,1.89,1.5,1.26];function D(){const C=s.fever>0&&!s.warp?Math.floor(s.time*7):-1;C>=0&&C!==v&&b("coin",C%4?.17:.27,L[C%8],C%2?.35:-.35),v=C}function z(){const C=Hn(Math.hypot(s.vz,s.vy,s.vx)/58),N=Math.tanh(s.vx*.055),O=Hn(-s.vy/28),F=i.reduced?.58:1;if(a??=b("air",0,.84,0,0,!0),s.warp)return c=s.warp.type,E(s.warp,F);if(c&&(M(c),c=null),_(a.gain,F*C*(.115+.08*C+.09*O)),_(a.node.playbackRate,.67+1.34*C+.48*O),_(a.pan,-N*.42,.09),_(a.cutoff,620+3100*C+1750*O),s.boosting||s.rocket>0||s.gate){o??=b("engine",0,1,0,0,!0);const B=!!s.gate,J=s.rocket>0;_(o.gain,F*(J?.34:B?.18:.26),.016),_(o.node.playbackRate,.8+C*.61+(B?.87:J?.28:0)),_(o.cutoff,B?1300:J?7500:4500),_(o.pan,N*.32)}else o&&(S(o),o=null)}function W({run:C,phase:N,power:O}){if(g)return;x();const F=n?.buffer&&!document.hidden&&!i.muted&&i.sfx!==0;s!==C&&((r==="over"||r==="flight")&&T(),s=C,f=u=d=0,h=-1,l=null);const B=N==="flight"&&r!=="flight";r=N;const J=s.warp,Q=J?.boostAt!=null?"hit":J&&_f(J.progress)?"open":null;if(F&&l!==Q&&(Q==="hit"?(b("trampoline",.43,1.42),b("coin",.38,1.18,0,.07)):Q==="open"&&b("charge",.42,1.24)),l=Q,!F){u=s.events.length,f=s.combo,T();return}if(N==="charging"){const H=Math.floor(Hn(O)*10);H!==m&&(b("charge",.2+.14*Hn(O),.71+.81*Hn(O)),H===10&&b("coin",.27,1.33),m=H)}else m=-1;for(B&&(b("dive",.5+.2*s.power,1.35-.2*s.power),b("bounce",.24,1.9)),N==="flight"&&!s.done?(z(),D()):(a||o)&&(S(a),S(o),a=o=null);u<s.events.length;u++){const H=s.events[u];w(H),f=H.combo}}function I(){g=!0,T()}return{update:W,pause:T,dispose:I}}const Af="180",e0=0,yu=1,t0=2,Hd=1,Gd=2,mi=3,Zn=0,Gt=1,Tt=2,Mi=0,Ks=1,Oo=2,wu=3,Mu=4,n0=5,ls=100,i0=101,s0=102,r0=103,a0=104,o0=200,c0=201,l0=202,f0=203,gl=204,vl=205,u0=206,h0=207,d0=208,p0=209,m0=210,g0=211,v0=212,b0=213,x0=214,bl=0,xl=1,_l=2,nr=3,yl=4,wl=5,Ml=6,Sl=7,Vd=0,_0=1,y0=2,Hi=0,w0=1,M0=2,S0=3,E0=4,Wd=5,T0=6,A0=7,Su="attached",R0="detached",qd=300,ir=301,sr=302,El=303,Tl=304,Qo=306,Wi=1e3,zi=1001,zo=1002,Qt=1003,jd=1004,Br=1005,jt=1006,Mo=1007,$n=1008,C0=1008,On=1009,Xd=1010,$d=1011,ia=1012,Rf=1013,qi=1014,Un=1015,Nn=1016,Cf=1017,Pf=1018,sa=1020,Kd=35902,Yd=35899,Jd=1021,Zd=1022,gn=1023,ra=1026,aa=1027,ec=1028,Lf=1029,Qd=1030,Df=1031,If=1033,So=33776,Eo=33777,To=33778,Ao=33779,Al=35840,Rl=35841,Cl=35842,Pl=35843,Ll=36196,Dl=37492,Il=37496,kl=37808,Ul=37809,Nl=37810,Fl=37811,Ol=37812,zl=37813,Bl=37814,Hl=37815,Gl=37816,Vl=37817,Wl=37818,ql=37819,jl=37820,Xl=37821,$l=36492,Kl=36494,Yl=36495,Jl=36283,Zl=36284,Ql=36285,ef=36286,oa=2300,ca=2301,uc=2302,Eu=2400,Tu=2401,Au=2402,P0=2500,L0=0,ep=1,tf=2,D0=3200,I0=3201,tp=0,k0=1,yi="",Dt="srgb",tn="srgb-linear",Bo="linear",mt="srgb",xs=7680,Ru=519,U0=512,N0=513,F0=514,np=515,O0=516,z0=517,B0=518,H0=519,nf=35044,la=35048,Cu="300 es",Kn=2e3,Ho=2001;class mr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Pu=1234567;const Xr=Math.PI/180,rr=180/Math.PI;function An(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function kf(i,e){return(i%e+e)%e}function G0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function V0(i,e,t){return i!==e?(t-i)/(e-i):0}function $r(i,e,t){return(1-t)*i+t*e}function W0(i,e,t,n){return $r(i,e,1-Math.exp(-t*n))}function q0(i,e=1){return e-Math.abs(kf(i,e*2)-e)}function j0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function X0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function $0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function K0(i,e){return i+Math.random()*(e-i)}function Y0(i){return i*(.5-Math.random())}function J0(i){i!==void 0&&(Pu=i);let e=Pu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Z0(i){return i*Xr}function Q0(i){return i*rr}function eg(i){return(i&i-1)===0&&i!==0}function tg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ng(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ig(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),f=r((e-n)/2),h=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*f,c*h,o*l);break;case"YZY":i.set(c*h,o*u,c*f,o*l);break;case"ZXZ":i.set(c*f,c*h,o*u,o*l);break;case"XZX":i.set(o*u,c*m,c*d,o*l);break;case"YXY":i.set(c*d,o*u,c*m,o*l);break;case"ZYZ":i.set(c*m,c*d,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function In(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ei={DEG2RAD:Xr,RAD2DEG:rr,generateUUID:An,clamp:tt,euclideanModulo:kf,mapLinear:G0,inverseLerp:V0,lerp:$r,damp:W0,pingpong:q0,smoothstep:j0,smootherstep:X0,randInt:$0,randFloat:K0,randFloatSpread:Y0,seededRandom:J0,degToRad:Z0,radToDeg:Q0,isPowerOfTwo:eg,ceilPowerOfTwo:tg,floorPowerOfTwo:ng,setQuaternionFromProperEuler:ig,normalize:ht,denormalize:In};class pe{constructor(e=0,t=0){pe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3];const h=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(o===1){e[t+0]=h,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(f!==v||c!==h||l!==d||u!==m){let g=1-o;const p=c*h+l*d+u*m+f*v,_=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const S=Math.sqrt(x),T=Math.atan2(S,p*_);g=Math.sin(g*T)/S,o=Math.sin(o*T)/S}const b=o*_;if(c=c*g+h*b,l=l*g+d*b,u=u*g+m*b,f=f*g+v*b,g===1-o){const S=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=S,l*=S,u*=S,f*=S}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[a],h=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+u*f+c*d-l*h,e[t+1]=c*m+u*h+l*f-o*d,e[t+2]=l*m+u*d+o*h-c*f,e[t+3]=u*m-o*f-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),f=o(r/2),h=c(n/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=h*u*f+l*d*m,this._y=l*d*f-h*u*m,this._z=l*u*m+h*d*f,this._w=l*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+l*d*m,this._y=l*d*f-h*u*m,this._z=l*u*m-h*d*f,this._w=l*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-l*d*m,this._y=l*d*f+h*u*m,this._z=l*u*m+h*d*f,this._w=l*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-l*d*m,this._y=l*d*f+h*u*m,this._z=l*u*m-h*d*f,this._w=l*u*f+h*d*m;break;case"YZX":this._x=h*u*f+l*d*m,this._y=l*d*f+h*u*m,this._z=l*u*m-h*d*f,this._w=l*u*f-h*d*m;break;case"XZY":this._x=h*u*f-l*d*m,this._y=l*d*f-h*u*m,this._z=l*u*m+h*d*f,this._w=l*u*f+h*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,o),f=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=a*f+this._w*h,this._x=n*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,t=0,n=0){k.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*u,this.y=n+c*u+o*l-r*f,this.z=s+c*f+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hc.copy(this).projectOnVector(e),this.sub(hc)}reflect(e){return this.sub(hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const hc=new k,Lu=new zn;class et{constructor(e,t,n,s,r,a,o,c,l){et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],m=n[8],v=s[0],g=s[3],p=s[6],_=s[1],x=s[4],b=s[7],S=s[2],T=s[5],A=s[8];return r[0]=a*v+o*_+c*S,r[3]=a*g+o*x+c*T,r[6]=a*p+o*b+c*A,r[1]=l*v+u*_+f*S,r[4]=l*g+u*x+f*T,r[7]=l*p+u*b+f*A,r[2]=h*v+d*_+m*S,r[5]=h*g+d*x+m*T,r[8]=h*p+d*b+m*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=u*a-o*l,h=o*c-u*r,d=l*r-a*c,m=t*f+n*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=f*v,e[1]=(s*l-u*n)*v,e[2]=(o*n-s*a)*v,e[3]=h*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(dc.makeScale(e,t)),this}rotate(e){return this.premultiply(dc.makeRotation(-e)),this}translate(e,t){return this.premultiply(dc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const dc=new et;function ip(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sg(){const i=fa("canvas");return i.style.display="block",i}const Du={};function ua(i){i in Du||(Du[i]=!0,console.warn(i))}function rg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Iu=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ku=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ag(){const i={enabled:!0,workingColorSpace:tn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?Bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ua("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ua("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[tn]:{primaries:e,whitePoint:n,transfer:Bo,toXYZ:Iu,fromXYZ:ku,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:Iu,fromXYZ:ku,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),i}const ot=ag();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let _s;class og{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_s===void 0&&(_s=fa("canvas")),_s.width=e.width,_s.height=e.height;const s=_s.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=_s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=fa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Si(t[n]/255)*255):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let cg=0;class Uf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=An(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(pc(s[a].image)):r.push(pc(s[a]))}else r=pc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?og.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lg=0;const mc=new k;class It extends mr{constructor(e=It.DEFAULT_IMAGE,t=It.DEFAULT_MAPPING,n=zi,s=zi,r=jt,a=$n,o=gn,c=On,l=It.DEFAULT_ANISOTROPY,u=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=An(),this.name="",this.source=new Uf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(mc).x}get height(){return this.source.getSize(mc).y}get depth(){return this.source.getSize(mc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wi:e.x=e.x-Math.floor(e.x);break;case zi:e.x=e.x<0?0:1;break;case zo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wi:e.y=e.y-Math.floor(e.y);break;case zi:e.y=e.y<0?0:1;break;case zo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=qd;It.DEFAULT_ANISOTROPY=1;class rt{constructor(e=0,t=0,n=0,s=1){rt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,b=(d+1)/2,S=(p+1)/2,T=(u+h)/4,A=(f+v)/4,E=(m+g)/4;return x>b&&x>S?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=T/n,r=A/n):b>S?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=E/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=A/r,s=E/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(f-v)/_,this.z=(h-u)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fg extends mr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new It(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Uf(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vn extends fg{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Nf extends It{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ug extends It{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ri{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Cn):Cn.fromBufferAttribute(r,a),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ia.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ia.copy(n.boundingBox)),Ia.applyMatrix4(e.matrixWorld),this.union(Ia)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mr),ka.subVectors(this.max,Mr),ys.subVectors(e.a,Mr),ws.subVectors(e.b,Mr),Ms.subVectors(e.c,Mr),Pi.subVectors(ws,ys),Li.subVectors(Ms,ws),Xi.subVectors(ys,Ms);let t=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-Xi.z,Xi.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,Xi.z,0,-Xi.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-Xi.y,Xi.x,0];return!gc(t,ys,ws,Ms,ka)||(t=[1,0,0,0,1,0,0,0,1],!gc(t,ys,ws,Ms,ka))?!1:(Ua.crossVectors(Pi,Li),t=[Ua.x,Ua.y,Ua.z],gc(t,ys,ws,Ms,ka))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ri=[new k,new k,new k,new k,new k,new k,new k,new k],Cn=new k,Ia=new Ri,ys=new k,ws=new k,Ms=new k,Pi=new k,Li=new k,Xi=new k,Mr=new k,ka=new k,Ua=new k,$i=new k;function gc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){$i.fromArray(i,r);const o=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),c=e.dot($i),l=t.dot($i),u=n.dot($i);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const hg=new Ri,Sr=new k,vc=new k;class ti{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):hg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sr.subVectors(e,this.center);const t=Sr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Sr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sr.copy(e.center).add(vc)),this.expandByPoint(Sr.copy(e.center).sub(vc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ai=new k,bc=new k,Na=new k,Di=new k,xc=new k,Fa=new k,_c=new k;class tc{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){bc.copy(e).add(t).multiplyScalar(.5),Na.copy(t).sub(e).normalize(),Di.copy(this.origin).sub(bc);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Na),o=Di.dot(this.direction),c=-Di.dot(Na),l=Di.lengthSq(),u=Math.abs(1-a*a);let f,h,d,m;if(u>0)if(f=a*c-o,h=a*o-c,m=r*u,f>=0)if(h>=-m)if(h<=m){const v=1/u;f*=v,h*=v,d=f*(f+a*h+2*o)+h*(a*f+h+2*c)+l}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;else h<=-m?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l):h<=m?(f=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(bc).addScaledVector(Na,h),d}intersectSphere(e,t){ai.subVectors(e.center,this.origin);const n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,s,r){xc.subVectors(t,e),Fa.subVectors(n,e),_c.crossVectors(xc,Fa);let a=this.direction.dot(_c),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Di.subVectors(this.origin,e);const c=o*this.direction.dot(Fa.crossVectors(Di,Fa));if(c<0)return null;const l=o*this.direction.dot(xc.cross(Di));if(l<0||c+l>a)return null;const u=-o*Di.dot(_c);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qe{constructor(e,t,n,s,r,a,o,c,l,u,f,h,d,m,v,g){Qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,f,h,d,m,v,g)}set(e,t,n,s,r,a,o,c,l,u,f,h,d,m,v,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ss.setFromMatrixColumn(e,0).length(),r=1/Ss.setFromMatrixColumn(e,1).length(),a=1/Ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const h=a*u,d=a*f,m=o*u,v=o*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=d+m*l,t[5]=h-v*l,t[9]=-o*c,t[2]=v-h*l,t[6]=m+d*l,t[10]=a*c}else if(e.order==="YXZ"){const h=c*u,d=c*f,m=l*u,v=l*f;t[0]=h+v*o,t[4]=m*o-d,t[8]=a*l,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-m,t[6]=v+h*o,t[10]=a*c}else if(e.order==="ZXY"){const h=c*u,d=c*f,m=l*u,v=l*f;t[0]=h-v*o,t[4]=-a*f,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*u,t[9]=v-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const h=a*u,d=a*f,m=o*u,v=o*f;t[0]=c*u,t[4]=m*l-d,t[8]=h*l+v,t[1]=c*f,t[5]=v*l+h,t[9]=d*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const h=a*c,d=a*l,m=o*c,v=o*l;t[0]=c*u,t[4]=v-h*f,t[8]=m*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=d*f+m,t[10]=h-v*f}else if(e.order==="XZY"){const h=a*c,d=a*l,m=o*c,v=o*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+v,t[5]=a*u,t[9]=d*f-m,t[2]=m*f-d,t[6]=o*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dg,e,pg)}lookAt(e,t,n){const s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Ii.crossVectors(n,fn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Ii.crossVectors(n,fn)),Ii.normalize(),Oa.crossVectors(fn,Ii),s[0]=Ii.x,s[4]=Oa.x,s[8]=fn.x,s[1]=Ii.y,s[5]=Oa.y,s[9]=fn.y,s[2]=Ii.z,s[6]=Oa.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],_=n[3],x=n[7],b=n[11],S=n[15],T=s[0],A=s[4],E=s[8],M=s[12],w=s[1],L=s[5],D=s[9],z=s[13],W=s[2],I=s[6],C=s[10],N=s[14],O=s[3],F=s[7],B=s[11],J=s[15];return r[0]=a*T+o*w+c*W+l*O,r[4]=a*A+o*L+c*I+l*F,r[8]=a*E+o*D+c*C+l*B,r[12]=a*M+o*z+c*N+l*J,r[1]=u*T+f*w+h*W+d*O,r[5]=u*A+f*L+h*I+d*F,r[9]=u*E+f*D+h*C+d*B,r[13]=u*M+f*z+h*N+d*J,r[2]=m*T+v*w+g*W+p*O,r[6]=m*A+v*L+g*I+p*F,r[10]=m*E+v*D+g*C+p*B,r[14]=m*M+v*z+g*N+p*J,r[3]=_*T+x*w+b*W+S*O,r[7]=_*A+x*L+b*I+S*F,r[11]=_*E+x*D+b*C+S*B,r[15]=_*M+x*z+b*N+S*J,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+r*c*f-s*l*f-r*o*h+n*l*h+s*o*d-n*c*d)+v*(+t*c*d-t*l*h+r*a*h-s*a*d+s*l*u-r*c*u)+g*(+t*l*f-t*o*d-r*a*f+n*a*d+r*o*u-n*l*u)+p*(-s*o*u-t*c*f+t*o*h+s*a*f-n*a*h+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],_=f*g*l-v*h*l+v*c*d-o*g*d-f*c*p+o*h*p,x=m*h*l-u*g*l-m*c*d+a*g*d+u*c*p-a*h*p,b=u*v*l-m*f*l+m*o*d-a*v*d-u*o*p+a*f*p,S=m*f*c-u*v*c-m*o*h+a*v*h+u*o*g-a*f*g,T=t*_+n*x+s*b+r*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=_*A,e[1]=(v*h*r-f*g*r-v*s*d+n*g*d+f*s*p-n*h*p)*A,e[2]=(o*g*r-v*c*r+v*s*l-n*g*l-o*s*p+n*c*p)*A,e[3]=(f*c*r-o*h*r-f*s*l+n*h*l+o*s*d-n*c*d)*A,e[4]=x*A,e[5]=(u*g*r-m*h*r+m*s*d-t*g*d-u*s*p+t*h*p)*A,e[6]=(m*c*r-a*g*r-m*s*l+t*g*l+a*s*p-t*c*p)*A,e[7]=(a*h*r-u*c*r+u*s*l-t*h*l-a*s*d+t*c*d)*A,e[8]=b*A,e[9]=(m*f*r-u*v*r-m*n*d+t*v*d+u*n*p-t*f*p)*A,e[10]=(a*v*r-m*o*r+m*n*l-t*v*l-a*n*p+t*o*p)*A,e[11]=(u*o*r-a*f*r-u*n*l+t*f*l+a*n*d-t*o*d)*A,e[12]=S*A,e[13]=(u*v*s-m*f*s+m*n*h-t*v*h-u*n*g+t*f*g)*A,e[14]=(m*o*s-a*v*s-m*n*c+t*v*c+a*n*g-t*o*g)*A,e[15]=(a*f*s-u*o*s+u*n*c-t*f*c-a*n*h+t*o*h)*A,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,f=o+o,h=r*l,d=r*u,m=r*f,v=a*u,g=a*f,p=o*f,_=c*l,x=c*u,b=c*f,S=n.x,T=n.y,A=n.z;return s[0]=(1-(v+p))*S,s[1]=(d+b)*S,s[2]=(m-x)*S,s[3]=0,s[4]=(d-b)*T,s[5]=(1-(h+p))*T,s[6]=(g+_)*T,s[7]=0,s[8]=(m+x)*A,s[9]=(g-_)*A,s[10]=(1-(h+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ss.set(s[0],s[1],s[2]).length();const a=Ss.set(s[4],s[5],s[6]).length(),o=Ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Pn.copy(this);const l=1/r,u=1/a,f=1/o;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=u,Pn.elements[5]*=u,Pn.elements[6]*=u,Pn.elements[8]*=f,Pn.elements[9]*=f,Pn.elements[10]*=f,t.setFromRotationMatrix(Pn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Kn,c=!1){const l=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s);let m,v;if(c)m=r/(a-r),v=a*r/(a-r);else if(o===Kn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ho)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Kn,c=!1){const l=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s);let m,v;if(c)m=1/(a-r),v=a/(a-r);else if(o===Kn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ho)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ss=new k,Pn=new Qe,dg=new k(0,0,0),pg=new k(1,1,1),Ii=new k,Oa=new k,fn=new k,Uu=new Qe,Nu=new zn;class Qn{constructor(e=0,t=0,n=0,s=Qn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-tt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Uu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nu.setFromEuler(this),this.setFromQuaternion(Nu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qn.DEFAULT_ORDER="XYZ";class sp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mg=0;const Fu=new k,Es=new zn,oi=new Qe,za=new k,Er=new k,gg=new k,vg=new zn,Ou=new k(1,0,0),zu=new k(0,1,0),Bu=new k(0,0,1),Hu={type:"added"},bg={type:"removed"},Ts={type:"childadded",child:null},yc={type:"childremoved",child:null};class xt extends mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=An(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xt.DEFAULT_UP.clone();const e=new k,t=new Qn,n=new zn,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new et}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(Ou,e)}rotateY(e){return this.rotateOnAxis(zu,e)}rotateZ(e){return this.rotateOnAxis(Bu,e)}translateOnAxis(e,t){return Fu.copy(e).applyQuaternion(this.quaternion),this.position.add(Fu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ou,e)}translateY(e){return this.translateOnAxis(zu,e)}translateZ(e){return this.translateOnAxis(Bu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?za.copy(e):za.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(Er,za,this.up):oi.lookAt(za,Er,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(oi),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hu),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bg),yc.child=e,this.dispatchEvent(yc),yc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hu),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,gg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,vg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}xt.DEFAULT_UP=new k(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ln=new k,ci=new k,wc=new k,li=new k,As=new k,Rs=new k,Gu=new k,Mc=new k,Sc=new k,Ec=new k,Tc=new rt,Ac=new rt,Rc=new rt;class kn{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ln.subVectors(e,t),s.cross(Ln);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ln.subVectors(s,t),ci.subVectors(n,t),wc.subVectors(e,t);const a=Ln.dot(Ln),o=Ln.dot(ci),c=Ln.dot(wc),l=ci.dot(ci),u=ci.dot(wc),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;const h=1/f,d=(l*c-o*u)*h,m=(a*u-o*c)*h;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,li.x),c.addScaledVector(a,li.y),c.addScaledVector(o,li.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Tc.setScalar(0),Ac.setScalar(0),Rc.setScalar(0),Tc.fromBufferAttribute(e,t),Ac.fromBufferAttribute(e,n),Rc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Tc,r.x),a.addScaledVector(Ac,r.y),a.addScaledVector(Rc,r.z),a}static isFrontFacing(e,t,n,s){return Ln.subVectors(n,t),ci.subVectors(e,t),Ln.cross(ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Ln.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return kn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return kn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return kn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return kn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return kn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;As.subVectors(s,n),Rs.subVectors(r,n),Mc.subVectors(e,n);const c=As.dot(Mc),l=Rs.dot(Mc);if(c<=0&&l<=0)return t.copy(n);Sc.subVectors(e,s);const u=As.dot(Sc),f=Rs.dot(Sc);if(u>=0&&f<=u)return t.copy(s);const h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(As,a);Ec.subVectors(e,r);const d=As.dot(Ec),m=Rs.dot(Ec);if(m>=0&&d<=m)return t.copy(r);const v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Rs,o);const g=u*m-d*f;if(g<=0&&f-u>=0&&d-m>=0)return Gu.subVectors(r,s),o=(f-u)/(f-u+(d-m)),t.copy(s).addScaledVector(Gu,o);const p=1/(g+v+h);return a=v*p,o=h*p,t.copy(n).addScaledVector(As,a).addScaledVector(Rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const rp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function Cc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class _e{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=kf(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Cc(a,r,e+1/3),this.g=Cc(a,r,e),this.b=Cc(a,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=Dt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){const n=rp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return ot.workingToColorSpace(Wt.copy(this),e),Math.round(tt(Wt.r*255,0,255))*65536+Math.round(tt(Wt.g*255,0,255))*256+Math.round(tt(Wt.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Wt.copy(this),t);const n=Wt.r,s=Wt.g,r=Wt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const f=a-o;switch(l=u<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=Dt){ot.workingToColorSpace(Wt.copy(this),e);const t=Wt.r,n=Wt.g,s=Wt.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(Ba);const n=$r(ki.h,Ba.h,t),s=$r(ki.s,Ba.s,t),r=$r(ki.l,Ba.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wt=new _e;_e.NAMES=rp;let xg=0;class Yn extends mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=An(),this.name="",this.type="Material",this.blending=Ks,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gl,this.blendDst=vl,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ks&&(n.blending=this.blending),this.side!==Zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==gl&&(n.blendSrc=this.blendSrc),this.blendDst!==vl&&(n.blendDst=this.blendDst),this.blendEquation!==ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==nr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ru&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class kt extends Yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Vd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pt=new k,Ha=new pe;let _g=0;class _t{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_g++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nf,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ha.fromBufferAttribute(this,t),Ha.applyMatrix3(e),this.setXY(t,Ha.x,Ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=In(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=In(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=In(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=In(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=In(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nf&&(e.usage=this.usage),e}}class ap extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class op extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ge extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}}let yg=0;const wn=new Qe,Pc=new xt,Cs=new k,un=new Ri,Tr=new Ri,Ft=new k;class ut extends mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=An(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ip(e)?op:ap)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return Pc.lookAt(e),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ge(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Tr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ft.addVectors(un.min,Tr.min),un.expandByPoint(Ft),Ft.addVectors(un.max,Tr.max),un.expandByPoint(Ft)):(un.expandByPoint(Tr.min),un.expandByPoint(Tr.max))}un.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ft.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ft));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Ft.fromBufferAttribute(o,l),c&&(Cs.fromBufferAttribute(e,l),Ft.add(Cs)),s=Math.max(s,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _t(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let E=0;E<n.count;E++)o[E]=new k,c[E]=new k;const l=new k,u=new k,f=new k,h=new pe,d=new pe,m=new pe,v=new k,g=new k;function p(E,M,w){l.fromBufferAttribute(n,E),u.fromBufferAttribute(n,M),f.fromBufferAttribute(n,w),h.fromBufferAttribute(r,E),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,w),u.sub(l),f.sub(l),d.sub(h),m.sub(h);const L=1/(d.x*m.y-m.x*d.y);isFinite(L)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(L),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(L),o[E].add(v),o[M].add(v),o[w].add(v),c[E].add(g),c[M].add(g),c[w].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let E=0,M=_.length;E<M;++E){const w=_[E],L=w.start,D=w.count;for(let z=L,W=L+D;z<W;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const x=new k,b=new k,S=new k,T=new k;function A(E){S.fromBufferAttribute(s,E),T.copy(S);const M=o[E];x.copy(M),x.sub(S.multiplyScalar(S.dot(M))).normalize(),b.crossVectors(T,M);const L=b.dot(c[E])<0?-1:1;a.setXYZW(E,x.x,x.y,x.z,L)}for(let E=0,M=_.length;E<M;++E){const w=_[E],L=w.start,D=w.count;for(let z=L,W=L+D;z<W;z+=3)A(e.getX(z+0)),A(e.getX(z+1)),A(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);const s=new k,r=new k,a=new k,o=new k,c=new k,l=new k,u=new k,f=new k;if(e)for(let h=0,d=e.count;h<d;h+=3){const m=e.getX(h+0),v=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),o.add(u),c.add(u),l.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,f=o.normalized,h=new l.constructor(c.length*u);let d=0,m=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*u;for(let p=0;p<u;p++)h[m++]=l[d++]}return new _t(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ut,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,f=l.length;u<f;u++){const h=l[u],d=e(h,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){const d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],f=r[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vu=new Qe,Ki=new tc,Ga=new ti,Wu=new k,Va=new k,Wa=new k,qa=new k,Lc=new k,ja=new k,qu=new k,Xa=new k;class Ze extends xt{constructor(e=new ut,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){ja.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],f=r[c];u!==0&&(Lc.fromBufferAttribute(f,e),a?ja.addScaledVector(Lc,u):ja.addScaledVector(Lc.sub(t),u))}t.add(ja)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(r),Ki.copy(e.ray).recast(e.near),!(Ga.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(Ga,Wu)===null||Ki.origin.distanceToSquared(Wu)>(e.far-e.near)**2))&&(Vu.copy(r).invert(),Ki.copy(e.ray).applyMatrix4(Vu),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ki)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=h.length;m<v;m++){const g=h[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let b=_,S=x;b<S;b+=3){const T=o.getX(b),A=o.getX(b+1),E=o.getX(b+2);s=$a(this,p,e,n,l,u,f,T,A,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const _=o.getX(g),x=o.getX(g+1),b=o.getX(g+2);s=$a(this,a,e,n,l,u,f,_,x,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=h.length;m<v;m++){const g=h[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let b=_,S=x;b<S;b+=3){const T=b,A=b+1,E=b+2;s=$a(this,p,e,n,l,u,f,T,A,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const _=g,x=g+1,b=g+2;s=$a(this,a,e,n,l,u,f,_,x,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function wg(i,e,t,n,s,r,a,o){let c;if(e.side===Gt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Zn,o),c===null)return null;Xa.copy(o),Xa.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Xa);return l<t.near||l>t.far?null:{distance:l,point:Xa.clone(),object:i}}function $a(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Va),i.getVertexPosition(c,Wa),i.getVertexPosition(l,qa);const u=wg(i,e,t,n,Va,Wa,qa,qu);if(u){const f=new k;kn.getBarycoord(qu,Va,Wa,qa,f),s&&(u.uv=kn.getInterpolatedAttribute(s,o,c,l,f,new pe)),r&&(u.uv1=kn.getInterpolatedAttribute(r,o,c,l,f,new pe)),a&&(u.normal=kn.getInterpolatedAttribute(a,o,c,l,f,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new k,materialIndex:0};kn.getNormal(Va,Wa,qa,h.normal),u.face=h,u.barycoord=f}return u}class xa extends ut{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],f=[];let h=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ge(l,3)),this.setAttribute("normal",new Ge(u,3)),this.setAttribute("uv",new Ge(f,2));function m(v,g,p,_,x,b,S,T,A,E,M){const w=b/A,L=S/E,D=b/2,z=S/2,W=T/2,I=A+1,C=E+1;let N=0,O=0;const F=new k;for(let B=0;B<C;B++){const J=B*L-z;for(let Q=0;Q<I;Q++){const H=Q*w-D;F[v]=H*_,F[g]=J*x,F[p]=W,l.push(F.x,F.y,F.z),F[v]=0,F[g]=0,F[p]=T>0?1:-1,u.push(F.x,F.y,F.z),f.push(Q/A),f.push(1-B/E),N+=1}}for(let B=0;B<E;B++)for(let J=0;J<A;J++){const Q=h+J+I*B,H=h+J+I*(B+1),X=h+(J+1)+I*(B+1),me=h+(J+1)+I*B;c.push(Q,H,me),c.push(H,X,me),O+=6}o.addGroup(d,O,M),d+=O,h+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xa(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ar(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Yt(i){const e={};for(let t=0;t<i.length;t++){const n=ar(i[t]);for(const s in n)e[s]=n[s]}return e}function Mg(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function cp(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const Go={clone:ar,merge:Yt};var Sg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gt extends Yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sg,this.fragmentShader=Eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ar(e.uniforms),this.uniformsGroups=Mg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class lp extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ui=new k,ju=new pe,Xu=new pe;class Zt extends lp{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=rr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,ju,Xu),t.subVectors(Xu,ju)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Xr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ps=-90,Ls=1;class Tg extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Zt(Ps,Ls,e,t);s.layers=this.layers,this.add(s);const r=new Zt(Ps,Ls,e,t);r.layers=this.layers,this.add(r);const a=new Zt(Ps,Ls,e,t);a.layers=this.layers,this.add(a);const o=new Zt(Ps,Ls,e,t);o.layers=this.layers,this.add(o);const c=new Zt(Ps,Ls,e,t);c.layers=this.layers,this.add(c);const l=new Zt(Ps,Ls,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class fp extends It{constructor(e=[],t=ir,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ag extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new fp(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xa(5,5,5),r=new gt({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Mi});r.uniforms.tEquirect.value=t;const a=new Ze(s,r),o=t.minFilter;return t.minFilter===$n&&(t.minFilter=jt),new Tg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class Bt extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Rg={type:"move"};class Dc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,m=.005;l.inputState.pinching&&h>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Ff{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new _e(e),this.near=t,this.far=n}clone(){return new Ff(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class up extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Cg{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nf,this.updateRanges=[],this.version=0,this.uuid=An()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Kt=new k;class Of{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=In(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=In(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=In(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=In(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=In(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new _t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Of(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const $u=new k,Ku=new rt,Yu=new rt,Pg=new k,Ju=new Qe,Ka=new k,Ic=new ti,Zu=new Qe,kc=new tc;class Lg extends Ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Su,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ri),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ka),this.boundingBox.expandByPoint(Ka)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ti),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ka),this.boundingSphere.expandByPoint(Ka)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ic.copy(this.boundingSphere),Ic.applyMatrix4(s),e.ray.intersectsSphere(Ic)!==!1&&(Zu.copy(s).invert(),kc.copy(e.ray).applyMatrix4(Zu),!(this.boundingBox!==null&&kc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,kc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new rt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Su?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===R0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Ku.fromBufferAttribute(s.attributes.skinIndex,e),Yu.fromBufferAttribute(s.attributes.skinWeight,e),$u.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=Yu.getComponent(r);if(a!==0){const o=Ku.getComponent(r);Ju.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Pg.copy($u).applyMatrix4(Ju),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class hp extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class zf extends It{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Qt,u=Qt,f,h){super(null,a,o,c,l,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Qu=new Qe,Dg=new Qe;class Bf{constructor(e=[],t=[]){this.uuid=An(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:Dg;Qu.multiplyMatrices(o,t[r]),Qu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Bf(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new zf(t,e,e,gn,Un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new hp),this.bones.push(a),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Ai extends _t{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ds=new Qe,eh=new Qe,Ya=[],th=new Ri,Ig=new Qe,Ar=new Ze,Rr=new ti;class ha extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ig)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ds),th.copy(e.boundingBox).applyMatrix4(Ds),this.boundingBox.union(th)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ds),Rr.copy(e.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(Rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),e.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ds),eh.multiplyMatrices(n,Ds),Ar.matrixWorld=eh,Ar.raycast(e,Ya);for(let a=0,o=Ya.length;a<o;a++){const c=Ya[a];c.instanceId=r,c.object=this,t.push(c)}Ya.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zf(new Float32Array(s*this.count),s,this.count,ec,Un));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Uc=new k,kg=new k,Ug=new et;class as{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Uc.subVectors(n,t).cross(kg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Uc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Ug.getNormalMatrix(e),s=this.coplanarPoint(Uc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Yi=new ti,Ng=new pe(.5,.5),Ja=new k;class Hf{constructor(e=new as,t=new as,n=new as,s=new as,r=new as,a=new as){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],f=r[5],h=r[6],d=r[7],m=r[8],v=r[9],g=r[10],p=r[11],_=r[12],x=r[13],b=r[14],S=r[15];if(s[0].setComponents(l-a,d-u,p-m,S-_).normalize(),s[1].setComponents(l+a,d+u,p+m,S+_).normalize(),s[2].setComponents(l+o,d+f,p+v,S+x).normalize(),s[3].setComponents(l-o,d-f,p-v,S-x).normalize(),n)s[4].setComponents(c,h,g,b).normalize(),s[5].setComponents(l-c,d-h,p-g,S-b).normalize();else if(s[4].setComponents(l-c,d-h,p-g,S-b).normalize(),t===Kn)s[5].setComponents(l+c,d+h,p+g,S+b).normalize();else if(t===Ho)s[5].setComponents(c,h,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){Yi.center.set(0,0,0);const t=Ng.distanceTo(e.center);return Yi.radius=.7071067811865476+t,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ja.x=s.normal.x>0?e.max.x:e.min.x,Ja.y=s.normal.y>0?e.max.y:e.min.y,Ja.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class dp extends Yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Vo=new k,Wo=new k,nh=new Qe,Cr=new tc,Za=new ti,Nc=new k,ih=new k;class Gf extends xt{constructor(e=new ut,t=new dp){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Vo.fromBufferAttribute(t,s-1),Wo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Vo.distanceTo(Wo);e.setAttribute("lineDistance",new Ge(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(s),Za.radius+=r,e.ray.intersectsSphere(Za)===!1)return;nh.copy(s).invert(),Cr.copy(e.ray).applyMatrix4(nh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=l){const p=u.getX(v),_=u.getX(v+1),x=Qa(this,e,Cr,c,p,_,v);x&&t.push(x)}if(this.isLineLoop){const v=u.getX(m-1),g=u.getX(d),p=Qa(this,e,Cr,c,v,g,m-1);p&&t.push(p)}}else{const d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=l){const p=Qa(this,e,Cr,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=Qa(this,e,Cr,c,m-1,d,m-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Qa(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(Vo.fromBufferAttribute(o,s),Wo.fromBufferAttribute(o,r),t.distanceSqToSegment(Vo,Wo,Nc,ih)>n)return;Nc.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Nc);if(!(l<e.near||l>e.far))return{distance:l,point:ih.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const sh=new k,rh=new k;class pp extends Gf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)sh.fromBufferAttribute(t,s),rh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+sh.distanceTo(rh);e.setAttribute("lineDistance",new Ge(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Fg extends Gf{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class mp extends Yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ah=new Qe,sf=new tc,eo=new ti,to=new k;class Og extends xt{constructor(e=new ut,t=new mp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(s),eo.radius+=r,e.ray.intersectsSphere(eo)===!1)return;ah.copy(s).invert(),sf.copy(e.ray).applyMatrix4(ah);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){const h=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=h,v=d;m<v;m++){const g=l.getX(m);to.fromBufferAttribute(f,g),oh(to,g,c,s,e,t,this)}}else{const h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=h,v=d;m<v;m++)to.fromBufferAttribute(f,m),oh(to,m,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function oh(i,e,t,n,s,r,a){const o=sf.distanceSqToPoint(i);if(o<t){const c=new k;sf.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class gp extends It{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vf extends It{constructor(e,t,n=qi,s,r,a,o=Qt,c=Qt,l,u=ra,f=1){if(u!==ra&&u!==aa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Uf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class vp extends It{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Wf extends ut{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new k,u=new pe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const d=n+f/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ge(a,3)),this.setAttribute("normal",new Ge(o,3)),this.setAttribute("uv",new Ge(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wf(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class da extends ut{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],h=[],d=[];let m=0;const v=[],g=n/2;let p=0;_(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new Ge(f,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(d,2));function _(){const b=new k,S=new k;let T=0;const A=(t-e)/n;for(let E=0;E<=r;E++){const M=[],w=E/r,L=w*(t-e)+e;for(let D=0;D<=s;D++){const z=D/s,W=z*c+o,I=Math.sin(W),C=Math.cos(W);S.x=L*I,S.y=-w*n+g,S.z=L*C,f.push(S.x,S.y,S.z),b.set(I,A,C).normalize(),h.push(b.x,b.y,b.z),d.push(z,1-w),M.push(m++)}v.push(M)}for(let E=0;E<s;E++)for(let M=0;M<r;M++){const w=v[M][E],L=v[M+1][E],D=v[M+1][E+1],z=v[M][E+1];(e>0||M!==0)&&(u.push(w,L,z),T+=3),(t>0||M!==r-1)&&(u.push(L,D,z),T+=3)}l.addGroup(p,T,0),p+=T}function x(b){const S=m,T=new pe,A=new k;let E=0;const M=b===!0?e:t,w=b===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,g*w,0),h.push(0,w,0),d.push(.5,.5),m++;const L=m;for(let D=0;D<=s;D++){const W=D/s*c+o,I=Math.cos(W),C=Math.sin(W);A.x=M*C,A.y=g*w,A.z=M*I,f.push(A.x,A.y,A.z),h.push(0,w,0),T.x=I*.5+.5,T.y=C*.5*w+.5,d.push(T.x,T.y),m++}for(let D=0;D<s;D++){const z=S+D,W=L+D;b===!0?u.push(W,W+1,z):u.push(W+1,W,z),E+=3}l.addGroup(p,E,b===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new da(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qf extends ut{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new Ge(r,3)),this.setAttribute("normal",new Ge(r.slice(),3)),this.setAttribute("uv",new Ge(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const x=new k,b=new k,S=new k;for(let T=0;T<t.length;T+=3)d(t[T+0],x),d(t[T+1],b),d(t[T+2],S),c(x,b,S,_)}function c(_,x,b,S){const T=S+1,A=[];for(let E=0;E<=T;E++){A[E]=[];const M=_.clone().lerp(b,E/T),w=x.clone().lerp(b,E/T),L=T-E;for(let D=0;D<=L;D++)D===0&&E===T?A[E][D]=M:A[E][D]=M.clone().lerp(w,D/L)}for(let E=0;E<T;E++)for(let M=0;M<2*(T-E)-1;M++){const w=Math.floor(M/2);M%2===0?(h(A[E][w+1]),h(A[E+1][w]),h(A[E][w])):(h(A[E][w+1]),h(A[E+1][w+1]),h(A[E+1][w]))}}function l(_){const x=new k;for(let b=0;b<r.length;b+=3)x.x=r[b+0],x.y=r[b+1],x.z=r[b+2],x.normalize().multiplyScalar(_),r[b+0]=x.x,r[b+1]=x.y,r[b+2]=x.z}function u(){const _=new k;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];const b=g(_)/2/Math.PI+.5,S=p(_)/Math.PI+.5;a.push(b,1-S)}m(),f()}function f(){for(let _=0;_<a.length;_+=6){const x=a[_+0],b=a[_+2],S=a[_+4],T=Math.max(x,b,S),A=Math.min(x,b,S);T>.9&&A<.1&&(x<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),S<.2&&(a[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function d(_,x){const b=_*3;x.x=e[b+0],x.y=e[b+1],x.z=e[b+2]}function m(){const _=new k,x=new k,b=new k,S=new k,T=new pe,A=new pe,E=new pe;for(let M=0,w=0;M<r.length;M+=9,w+=6){_.set(r[M+0],r[M+1],r[M+2]),x.set(r[M+3],r[M+4],r[M+5]),b.set(r[M+6],r[M+7],r[M+8]),T.set(a[w+0],a[w+1]),A.set(a[w+2],a[w+3]),E.set(a[w+4],a[w+5]),S.copy(_).add(x).add(b).divideScalar(3);const L=g(S);v(T,w+0,_,L),v(A,w+2,x,L),v(E,w+4,b,L)}}function v(_,x,b,S){S<0&&_.x===1&&(a[x]=_.x-1),b.x===0&&b.z===0&&(a[x]=S/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qf(e.vertices,e.indices,e.radius,e.details)}}class ni{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const u=n[s],h=n[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new pe:new k);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new k,s=[],r=[],a=[],o=new k,c=new Qe;for(let d=0;d<=e;d++){const m=d/e;s[d]=this.getTangentAt(m,new k)}r[0]=new k,a[0]=new k;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(tt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(tt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class jf extends ni{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new pe){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class zg extends jf{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Xf(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,f){let h=(a-r)/l-(o-r)/(l+u)+(o-a)/u,d=(o-a)/u-(c-a)/(u+f)+(c-o)/f;h*=u,d*=u,s(a,o,h,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const no=new k,Fc=new Xf,Oc=new Xf,zc=new Xf;class $f extends ni{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(no.subVectors(s[0],s[1]).add(s[0]),l=no);const f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(no.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=no),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Fc.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,m,v,g),Oc.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,m,v,g),zc.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(Fc.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Oc.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),zc.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(Fc.calc(c),Oc.calc(c),zc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ch(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Bg(i,e){const t=1-i;return t*t*e}function Hg(i,e){return 2*(1-i)*i*e}function Gg(i,e){return i*i*e}function Kr(i,e,t,n){return Bg(i,e)+Hg(i,t)+Gg(i,n)}function Vg(i,e){const t=1-i;return t*t*t*e}function Wg(i,e){const t=1-i;return 3*t*t*i*e}function qg(i,e){return 3*(1-i)*i*i*e}function jg(i,e){return i*i*i*e}function Yr(i,e,t,n,s){return Vg(i,e)+Wg(i,t)+qg(i,n)+jg(i,s)}class bp extends ni{constructor(e=new pe,t=new pe,n=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new pe){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Yr(e,s.x,r.x,a.x,o.x),Yr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Xg extends ni{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Yr(e,s.x,r.x,a.x,o.x),Yr(e,s.y,r.y,a.y,o.y),Yr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class xp extends ni{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $g extends ni{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _p extends ni{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Kr(e,s.x,r.x,a.x),Kr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yp extends ni{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Kr(e,s.x,r.x,a.x),Kr(e,s.y,r.y,a.y),Kr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Kf extends ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(ch(o,c.x,l.x,u.x,f.x),ch(o,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new pe().fromArray(s))}return this}}var qo=Object.freeze({__proto__:null,ArcCurve:zg,CatmullRomCurve3:$f,CubicBezierCurve:bp,CubicBezierCurve3:Xg,EllipseCurve:jf,LineCurve:xp,LineCurve3:$g,QuadraticBezierCurve:_p,QuadraticBezierCurve3:yp,SplineCurve:Kf});class Kg extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new qo[s.type]().fromJSON(s))}return this}}class lh extends Kg{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new xp(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new _p(this.currentPoint.clone(),new pe(e,t),new pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new bp(this.currentPoint.clone(),new pe(e,t),new pe(n,s),new pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Kf(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){const l=new jf(e,t,n,s,r,a,o,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Yf extends lh{constructor(e){super(e),this.uuid=An(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new lh().fromJSON(s))}return this}}function Yg(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=wp(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=tv(i,e,r,t)),i.length>80*t){o=1/0,c=1/0;let u=-1/0,f=-1/0;for(let h=t;h<s;h+=t){const d=i[h],m=i[h+1];d<o&&(o=d),m<c&&(c=m),d>u&&(u=d),m>f&&(f=m)}l=Math.max(u-o,f-c),l=l!==0?32767/l:0}return pa(r,a,t,o,c,l,0),a}function wp(i,e,t,n,s){let r;if(s===hv(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=fh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=fh(a/n|0,i[a],i[a+1],r);return r&&or(r,r.next)&&(ga(r),r=r.next),r}function ds(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(or(t,t.next)||At(t.prev,t,t.next)===0)){if(ga(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function pa(i,e,t,n,s,r,a){if(!i)return;!a&&r&&av(i,n,s,r);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Zg(i,n,s,r):Jg(i)){e.push(c.i,i.i,l.i),ga(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Qg(ds(i),e),pa(i,e,t,n,s,r,2)):a===2&&ev(i,e,t,n,s,r):pa(ds(i),e,t,n,s,r,1);break}}}function Jg(i){const e=i.prev,t=i,n=i.next;if(At(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(s,r,a),f=Math.min(o,c,l),h=Math.max(s,r,a),d=Math.max(o,c,l);let m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=h&&m.y>=f&&m.y<=d&&Hr(s,o,r,c,a,l,m.x,m.y)&&At(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Zg(i,e,t,n){const s=i.prev,r=i,a=i.next;if(At(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,u=s.y,f=r.y,h=a.y,d=Math.min(o,c,l),m=Math.min(u,f,h),v=Math.max(o,c,l),g=Math.max(u,f,h),p=rf(d,m,e,t,n),_=rf(v,g,e,t,n);let x=i.prevZ,b=i.nextZ;for(;x&&x.z>=p&&b&&b.z<=_;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&Hr(o,u,c,f,l,h,x.x,x.y)&&At(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=d&&b.x<=v&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&Hr(o,u,c,f,l,h,b.x,b.y)&&At(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&Hr(o,u,c,f,l,h,x.x,x.y)&&At(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=_;){if(b.x>=d&&b.x<=v&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&Hr(o,u,c,f,l,h,b.x,b.y)&&At(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Qg(i,e){let t=i;do{const n=t.prev,s=t.next.next;!or(n,s)&&Sp(n,t,t.next,s)&&ma(n,s)&&ma(s,n)&&(e.push(n.i,t.i,s.i),ga(t),ga(t.next),t=i=s),t=t.next}while(t!==i);return ds(t)}function ev(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&lv(a,o)){let c=Ep(a,o);a=ds(a,a.next),c=ds(c,c.next),pa(a,e,t,n,s,r,0),pa(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function tv(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=wp(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(cv(l))}s.sort(nv);for(let r=0;r<s.length;r++)t=iv(s[r],t);return t}function nv(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function iv(i,e){const t=sv(i,e);if(!t)return e;const n=Ep(t,i);return ds(n,n.next),ds(t,t.next)}function sv(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(or(i,t))return t;do{if(or(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Mp(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){const f=Math.abs(s-t.y)/(n-t.x);ma(t,i)&&(f<u||f===u&&(t.x>a.x||t.x===a.x&&rv(a,t)))&&(a=t,u=f)}t=t.next}while(t!==o);return a}function rv(i,e){return At(i.prev,i,e.prev)<0&&At(e.next,i,i.next)<0}function av(i,e,t,n){let s=i;do s.z===0&&(s.z=rf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ov(s)}function ov(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function rf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function cv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Mp(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Hr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Mp(i,e,t,n,s,r,a,o)}function lv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!fv(i,e)&&(ma(i,e)&&ma(e,i)&&uv(i,e)&&(At(i.prev,i,e.prev)||At(i,e.prev,e))||or(i,e)&&At(i.prev,i,i.next)>0&&At(e.prev,e,e.next)>0)}function At(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function or(i,e){return i.x===e.x&&i.y===e.y}function Sp(i,e,t,n){const s=so(At(i,e,t)),r=so(At(i,e,n)),a=so(At(t,n,i)),o=so(At(t,n,e));return!!(s!==r&&a!==o||s===0&&io(i,t,e)||r===0&&io(i,n,e)||a===0&&io(t,i,n)||o===0&&io(t,e,n))}function io(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function so(i){return i>0?1:i<0?-1:0}function fv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Sp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ma(i,e){return At(i.prev,i,i.next)<0?At(i,e,i.next)>=0&&At(i,i.prev,e)>=0:At(i,e,i.prev)<0||At(i,i.next,e)<0}function uv(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ep(i,e){const t=af(i.i,i.x,i.y),n=af(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function fh(i,e,t,n){const s=af(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ga(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function af(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class dv{static triangulate(e,t,n=2){return Yg(e,t,n)}}class qs{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return qs.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];uh(e),hh(n,e);let a=e.length;t.forEach(uh);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,hh(n,t[c]);const o=dv.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function uh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function hh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class nc extends ut{constructor(e=new Yf([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new Ge(s,3)),this.setAttribute("uv",new Ge(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:pv;let x,b=!1,S,T,A,E;p&&(x=p.getSpacedPoints(u),b=!0,h=!1,S=p.computeFrenetFrames(u,!1),T=new k,A=new k,E=new k),h||(g=0,d=0,m=0,v=0);const M=o.extractPoints(l);let w=M.shape;const L=M.holes;if(!qs.isClockWise(w)){w=w.reverse();for(let ae=0,te=L.length;ae<te;ae++){const Z=L[ae];qs.isClockWise(Z)&&(L[ae]=Z.reverse())}}function z(ae){const Z=10000000000000001e-36;let se=ae[0];for(let ve=1;ve<=ae.length;ve++){const le=ve%ae.length,xe=ae[le],he=xe.x-se.x,ge=xe.y-se.y,P=he*he+ge*ge,y=Math.max(Math.abs(xe.x),Math.abs(xe.y),Math.abs(se.x),Math.abs(se.y)),V=Z*y*y;if(P<=V){ae.splice(le,1),ve--;continue}se=xe}}z(w),L.forEach(z);const W=L.length,I=w;for(let ae=0;ae<W;ae++){const te=L[ae];w=w.concat(te)}function C(ae,te,Z){return te||console.error("THREE.ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(te,Z)}const N=w.length;function O(ae,te,Z){let se,ve,le;const xe=ae.x-te.x,he=ae.y-te.y,ge=Z.x-ae.x,P=Z.y-ae.y,y=xe*xe+he*he,V=xe*P-he*ge;if(Math.abs(V)>Number.EPSILON){const ee=Math.sqrt(y),ce=Math.sqrt(ge*ge+P*P),ne=te.x-he/ee,Ie=te.y+xe/ee,we=Z.x-P/ce,Ne=Z.y+ge/ce,ke=((we-ne)*P-(Ne-Ie)*ge)/(xe*P-he*ge);se=ne+xe*ke-ae.x,ve=Ie+he*ke-ae.y;const ye=se*se+ve*ve;if(ye<=2)return new pe(se,ve);le=Math.sqrt(ye/2)}else{let ee=!1;xe>Number.EPSILON?ge>Number.EPSILON&&(ee=!0):xe<-Number.EPSILON?ge<-Number.EPSILON&&(ee=!0):Math.sign(he)===Math.sign(P)&&(ee=!0),ee?(se=-he,ve=xe,le=Math.sqrt(y)):(se=xe,ve=he,le=Math.sqrt(y/2))}return new pe(se/le,ve/le)}const F=[];for(let ae=0,te=I.length,Z=te-1,se=ae+1;ae<te;ae++,Z++,se++)Z===te&&(Z=0),se===te&&(se=0),F[ae]=O(I[ae],I[Z],I[se]);const B=[];let J,Q=F.concat();for(let ae=0,te=W;ae<te;ae++){const Z=L[ae];J=[];for(let se=0,ve=Z.length,le=ve-1,xe=se+1;se<ve;se++,le++,xe++)le===ve&&(le=0),xe===ve&&(xe=0),J[se]=O(Z[se],Z[le],Z[xe]);B.push(J),Q=Q.concat(J)}let H;if(g===0)H=qs.triangulateShape(I,L);else{const ae=[],te=[];for(let Z=0;Z<g;Z++){const se=Z/g,ve=d*Math.cos(se*Math.PI/2),le=m*Math.sin(se*Math.PI/2)+v;for(let xe=0,he=I.length;xe<he;xe++){const ge=C(I[xe],F[xe],le);Ae(ge.x,ge.y,-ve),se===0&&ae.push(ge)}for(let xe=0,he=W;xe<he;xe++){const ge=L[xe];J=B[xe];const P=[];for(let y=0,V=ge.length;y<V;y++){const ee=C(ge[y],J[y],le);Ae(ee.x,ee.y,-ve),se===0&&P.push(ee)}se===0&&te.push(P)}}H=qs.triangulateShape(ae,te)}const X=H.length,me=m+v;for(let ae=0;ae<N;ae++){const te=h?C(w[ae],Q[ae],me):w[ae];b?(A.copy(S.normals[0]).multiplyScalar(te.x),T.copy(S.binormals[0]).multiplyScalar(te.y),E.copy(x[0]).add(A).add(T),Ae(E.x,E.y,E.z)):Ae(te.x,te.y,0)}for(let ae=1;ae<=u;ae++)for(let te=0;te<N;te++){const Z=h?C(w[te],Q[te],me):w[te];b?(A.copy(S.normals[ae]).multiplyScalar(Z.x),T.copy(S.binormals[ae]).multiplyScalar(Z.y),E.copy(x[ae]).add(A).add(T),Ae(E.x,E.y,E.z)):Ae(Z.x,Z.y,f/u*ae)}for(let ae=g-1;ae>=0;ae--){const te=ae/g,Z=d*Math.cos(te*Math.PI/2),se=m*Math.sin(te*Math.PI/2)+v;for(let ve=0,le=I.length;ve<le;ve++){const xe=C(I[ve],F[ve],se);Ae(xe.x,xe.y,f+Z)}for(let ve=0,le=L.length;ve<le;ve++){const xe=L[ve];J=B[ve];for(let he=0,ge=xe.length;he<ge;he++){const P=C(xe[he],J[he],se);b?Ae(P.x,P.y+x[u-1].y,x[u-1].x+Z):Ae(P.x,P.y,f+Z)}}}q(),$();function q(){const ae=s.length/3;if(h){let te=0,Z=N*te;for(let se=0;se<X;se++){const ve=H[se];fe(ve[2]+Z,ve[1]+Z,ve[0]+Z)}te=u+g*2,Z=N*te;for(let se=0;se<X;se++){const ve=H[se];fe(ve[0]+Z,ve[1]+Z,ve[2]+Z)}}else{for(let te=0;te<X;te++){const Z=H[te];fe(Z[2],Z[1],Z[0])}for(let te=0;te<X;te++){const Z=H[te];fe(Z[0]+N*u,Z[1]+N*u,Z[2]+N*u)}}n.addGroup(ae,s.length/3-ae,0)}function $(){const ae=s.length/3;let te=0;ue(I,te),te+=I.length;for(let Z=0,se=L.length;Z<se;Z++){const ve=L[Z];ue(ve,te),te+=ve.length}n.addGroup(ae,s.length/3-ae,1)}function ue(ae,te){let Z=ae.length;for(;--Z>=0;){const se=Z;let ve=Z-1;ve<0&&(ve=ae.length-1);for(let le=0,xe=u+g*2;le<xe;le++){const he=N*le,ge=N*(le+1),P=te+se+he,y=te+ve+he,V=te+ve+ge,ee=te+se+ge;Me(P,y,V,ee)}}}function Ae(ae,te,Z){c.push(ae),c.push(te),c.push(Z)}function fe(ae,te,Z){He(ae),He(te),He(Z);const se=s.length/3,ve=_.generateTopUV(n,s,se-3,se-2,se-1);U(ve[0]),U(ve[1]),U(ve[2])}function Me(ae,te,Z,se){He(ae),He(te),He(se),He(te),He(Z),He(se);const ve=s.length/3,le=_.generateSideWallUV(n,s,ve-6,ve-3,ve-2,ve-1);U(le[0]),U(le[1]),U(le[3]),U(le[1]),U(le[2]),U(le[3])}function He(ae){s.push(c[ae*3+0]),s.push(c[ae*3+1]),s.push(c[ae*3+2])}function U(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return mv(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new qo[s.type]().fromJSON(s)),new nc(n,e.options)}}const pv={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new pe(r,a),new pe(o,c),new pe(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],d=e[s*3+1],m=e[s*3+2],v=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new pe(a,1-c),new pe(l,1-f),new pe(h,1-m),new pe(v,1-p)]:[new pe(o,1-c),new pe(u,1-f),new pe(d,1-m),new pe(g,1-p)]}};function mv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class _a extends qf{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new _a(e.radius,e.detail)}}class ya extends ut{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=tt(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],u=1/t,f=new k,h=new pe,d=new k,m=new k,v=new k;let g=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(m)}for(let _=0;_<=t;_++){const x=n+_*u*s,b=Math.sin(x),S=Math.cos(x);for(let T=0;T<=e.length-1;T++){f.x=e[T].x*b,f.y=e[T].y,f.z=e[T].x*S,a.push(f.x,f.y,f.z),h.x=_/t,h.y=T/(e.length-1),o.push(h.x,h.y);const A=c[3*T+0]*b,E=c[3*T+1],M=c[3*T+0]*S;l.push(A,E,M)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){const b=x+_*e.length,S=b,T=b+e.length,A=b+e.length+1,E=b+1;r.push(S,T,E),r.push(A,E,T)}this.setIndex(r),this.setAttribute("position",new Ge(a,3)),this.setAttribute("uv",new Ge(o,2)),this.setAttribute("normal",new Ge(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ya(e.points,e.segments,e.phiStart,e.phiLength)}}class Fn extends ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,f=e/o,h=t/c,d=[],m=[],v=[],g=[];for(let p=0;p<u;p++){const _=p*h-a;for(let x=0;x<l;x++){const b=x*f-r;m.push(b,-_,0),v.push(0,0,1),g.push(x/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){const x=_+l*p,b=_+l*(p+1),S=_+1+l*(p+1),T=_+1+l*p;d.push(x,b,T),d.push(b,S,T)}this.setIndex(d),this.setAttribute("position",new Ge(m,3)),this.setAttribute("normal",new Ge(v,3)),this.setAttribute("uv",new Ge(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Jf extends ut{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],u=[];let f=e;const h=(t-e)/s,d=new k,m=new pe;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){const p=r+g/n*a;d.x=f*Math.cos(p),d.y=f*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,u.push(m.x,m.y)}f+=h}for(let v=0;v<s;v++){const g=v*(n+1);for(let p=0;p<n;p++){const _=p+g,x=_,b=_+n+1,S=_+n+2,T=_+1;o.push(x,b,T),o.push(b,S,T)}}this.setIndex(o),this.setAttribute("position",new Ge(c,3)),this.setAttribute("normal",new Ge(l,3)),this.setAttribute("uv",new Ge(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jf(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class us extends ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const u=[],f=new k,h=new k,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const _=[],x=p/n;let b=0;p===0&&a===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let S=0;S<=t;S++){const T=S/t;f.x=-e*Math.cos(s+T*r)*Math.sin(a+x*o),f.y=e*Math.cos(a+x*o),f.z=e*Math.sin(s+T*r)*Math.sin(a+x*o),m.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),g.push(T+b,1-x),_.push(l++)}u.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){const x=u[p][_+1],b=u[p][_],S=u[p+1][_],T=u[p+1][_+1];(p!==0||a>0)&&d.push(x,b,T),(p!==n-1||c<Math.PI)&&d.push(b,S,T)}this.setIndex(d),this.setAttribute("position",new Ge(m,3)),this.setAttribute("normal",new Ge(v,3)),this.setAttribute("uv",new Ge(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new us(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class wa extends ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],l=[],u=new k,f=new k,h=new k;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){const v=m/s*r,g=d/n*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(v),f.y=(e+t*Math.cos(g))*Math.sin(v),f.z=t*Math.sin(g),o.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),h.subVectors(f,u).normalize(),c.push(h.x,h.y,h.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){const v=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,_=(s+1)*d+m;a.push(v,g,_),a.push(g,p,_)}this.setIndex(a),this.setAttribute("position",new Ge(o,3)),this.setAttribute("normal",new Ge(c,3)),this.setAttribute("uv",new Ge(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wa(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Zf extends ut{constructor(e=1,t=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);const o=[],c=[],l=[],u=[],f=new k,h=new k,d=new k,m=new k,v=new k,g=new k,p=new k;for(let x=0;x<=n;++x){const b=x/n*r*Math.PI*2;_(b,r,a,e,d),_(b+.01,r,a,e,m),g.subVectors(m,d),p.addVectors(m,d),v.crossVectors(g,p),p.crossVectors(v,g),v.normalize(),p.normalize();for(let S=0;S<=s;++S){const T=S/s*Math.PI*2,A=-t*Math.cos(T),E=t*Math.sin(T);f.x=d.x+(A*p.x+E*v.x),f.y=d.y+(A*p.y+E*v.y),f.z=d.z+(A*p.z+E*v.z),c.push(f.x,f.y,f.z),h.subVectors(f,d).normalize(),l.push(h.x,h.y,h.z),u.push(x/n),u.push(S/s)}}for(let x=1;x<=n;x++)for(let b=1;b<=s;b++){const S=(s+1)*(x-1)+(b-1),T=(s+1)*x+(b-1),A=(s+1)*x+b,E=(s+1)*(x-1)+b;o.push(S,T,E),o.push(T,A,E)}this.setIndex(o),this.setAttribute("position",new Ge(c,3)),this.setAttribute("normal",new Ge(l,3)),this.setAttribute("uv",new Ge(u,2));function _(x,b,S,T,A){const E=Math.cos(x),M=Math.sin(x),w=S/b*x,L=Math.cos(w);A.x=T*(2+L)*.5*E,A.y=T*(2+L)*M*.5,A.z=T*Math.sin(w)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zf(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class Qf extends ut{constructor(e=new yp(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new k,c=new k,l=new pe;let u=new k;const f=[],h=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Ge(f,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(d,2));function v(){for(let x=0;x<t;x++)g(x);g(r===!1?t:0),_(),p()}function g(x){u=e.getPointAt(x/t,u);const b=a.normals[x],S=a.binormals[x];for(let T=0;T<=s;T++){const A=T/s*Math.PI*2,E=Math.sin(A),M=-Math.cos(A);c.x=M*b.x+E*S.x,c.y=M*b.y+E*S.y,c.z=M*b.z+E*S.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,f.push(o.x,o.y,o.z)}}function p(){for(let x=1;x<=t;x++)for(let b=1;b<=s;b++){const S=(s+1)*(x-1)+(b-1),T=(s+1)*x+(b-1),A=(s+1)*x+b,E=(s+1)*(x-1)+b;m.push(S,T,E),m.push(T,A,E)}}function _(){for(let x=0;x<=t;x++)for(let b=0;b<=s;b++)l.x=x/t,l.y=b/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Qf(new qo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class bn extends Yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tp,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class on extends bn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class gv extends Yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=D0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class vv extends Yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ro(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function bv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xv(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function dh(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Tp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Ma{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class _v extends Ma{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eu,endingEnd:Eu}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tu:r=e,o=2*t-n;break;case Au:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Tu:a=e,c=2*n-t;break;case Au:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),v=m*m,g=v*m,p=-h*g+2*h*v-h*m,_=(1+h)*g+(-1.5-2*h)*v+(-.5+h)*m+1,x=(-1-d)*g+(1.5+d)*v+.5*m,b=d*g-d*v;for(let S=0;S!==o;++S)r[S]=p*a[u+S]+_*a[l+S]+x*a[c+S]+b*a[f+S];return r}}class yv extends Ma{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*f+a[c+h]*u;return r}}class wv extends Ma{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Bn{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ro(t,this.TimeBufferType),this.values=ro(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ro(e.times,Array),values:ro(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _v(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case oa:t=this.InterpolantFactoryMethodDiscrete;break;case ca:t=this.InterpolantFactoryMethodLinear;break;case uc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return ca;case this.InterpolantFactoryMethodSmooth:return uc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&bv(s))for(let o=0,c=s.length;o!==c;++o){const l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===uc,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{const f=o*n,h=f-n,d=f+n;for(let m=0;m!==n;++m){const v=t[f+m];if(v!==t[h+m]||v!==t[d+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const f=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=ca;class gr extends Bn{constructor(e,t,n){super(e,t,n)}}gr.prototype.ValueTypeName="bool";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=oa;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;class Ap extends Bn{constructor(e,t,n,s){super(e,t,n,s)}}Ap.prototype.ValueTypeName="color";class cr extends Bn{constructor(e,t,n,s){super(e,t,n,s)}}cr.prototype.ValueTypeName="number";class Mv extends Ma{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t);let l=e*o;for(let u=l+o;l!==u;l+=4)zn.slerpFlat(r,0,a,l-o,a,l,c);return r}}class lr extends Bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Mv(this.times,this.values,this.getValueSize(),e)}}lr.prototype.ValueTypeName="quaternion";lr.prototype.InterpolantFactoryMethodSmooth=void 0;class vr extends Bn{constructor(e,t,n){super(e,t,n)}}vr.prototype.ValueTypeName="string";vr.prototype.ValueBufferType=Array;vr.prototype.DefaultInterpolation=oa;vr.prototype.InterpolantFactoryMethodLinear=void 0;vr.prototype.InterpolantFactoryMethodSmooth=void 0;class fr extends Bn{constructor(e,t,n,s){super(e,t,n,s)}}fr.prototype.ValueTypeName="vector";class Sv{constructor(e="",t=-1,n=[],s=P0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=An(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Tv(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Bn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const u=xv(c);c=dh(c,1,u),l=dh(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new cr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],u=l.name.match(r);if(u&&u.length>1){const f=u[1];let h=s[f];h||(s[f]=h=[]),h.push(l)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(f,h,d,m,v){if(d.length!==0){const g=[],p=[];Tp(d,g,p,m),g.length!==0&&v.push(new f(h,g,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let f=0;f<l.length;f++){const h=l[f].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const d={};let m;for(m=0;m<h.length;m++)if(h[m].morphTargets)for(let v=0;v<h[m].morphTargets.length;v++)d[h[m].morphTargets[v]]=-1;for(const v in d){const g=[],p=[];for(let _=0;_!==h[m].morphTargets.length;++_){const x=h[m];g.push(x.time),p.push(x.morphTarget===v?1:0)}s.push(new cr(".morphTargetInfluence["+v+"]",g,p))}c=d.length*a}else{const d=".bones["+t[f].name+"]";n(fr,d+".position",h,"pos",s),n(lr,d+".quaternion",h,"rot",s),n(fr,d+".scale",h,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Ev(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return cr;case"vector":case"vector2":case"vector3":case"vector4":return fr;case"color":return Ap;case"quaternion":return lr;case"bool":case"boolean":return gr;case"string":return vr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Tv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Ev(i.type);if(i.times===void 0){const t=[],n=[];Tp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const wi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Av{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){const f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){const d=l[f],m=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Rv=new Av;class br{constructor(e){this.manager=e!==void 0?e:Rv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}br.DEFAULT_MATERIAL_NAME="__DEFAULT";const fi={};class Cv extends Error{constructor(e,t){super(e),this.response=t}}class Rp extends br{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=wi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(fi[e]!==void 0){fi[e].push({onLoad:t,onProgress:n,onError:s});return}fi[e]=[],fi[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=fi[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=h?parseInt(h):0,m=d!==0;let v=0;const g=new ReadableStream({start(p){_();function _(){f.read().then(({done:x,value:b})=>{if(x)p.close();else{v+=b.byteLength;const S=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let T=0,A=u.length;T<A;T++){const E=u[T];E.onProgress&&E.onProgress(S)}p.enqueue(b),_()}},x=>{p.error(x)})}}});return new Response(g)}else throw new Cv(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(o),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{wi.add(`file:${e}`,l);const u=fi[e];delete fi[e];for(let f=0,h=u.length;f<h;f++){const d=u[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{const u=fi[e];if(u===void 0)throw this.manager.itemError(e),l;delete fi[e];for(let f=0,h=u.length;f<h;f++){const d=u[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Is=new WeakMap;class Pv extends br{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=wi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Is.get(a);f===void 0&&(f=[],Is.set(a,f)),f.push({onLoad:t,onError:s})}return a}const o=fa("img");function c(){u(),t&&t(this);const f=Is.get(this)||[];for(let h=0;h<f.length;h++){const d=f[h];d.onLoad&&d.onLoad(this)}Is.delete(this),r.manager.itemEnd(e)}function l(f){u(),s&&s(f),wi.remove(`image:${e}`);const h=Is.get(this)||[];for(let d=0;d<h.length;d++){const m=h[d];m.onError&&m.onError(f)}Is.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),wi.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class eu extends br{constructor(e){super(e)}load(e,t,n,s){const r=new It,a=new Pv(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class tu extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const Bc=new Qe,ph=new k,mh=new k;class nu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hf,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ph.setFromMatrixPosition(e.matrixWorld),t.position.copy(ph),mh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mh),t.updateMatrixWorld(),Bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Bc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Lv extends nu{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=rr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Dv extends tu{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Lv}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const gh=new Qe,Pr=new k,Hc=new k;class Iv extends nu{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Pr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Pr),Hc.copy(n.position),Hc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Hc),n.updateMatrixWorld(),s.makeTranslation(-Pr.x,-Pr.y,-Pr.z),gh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gh,n.coordinateSystem,n.reversedDepth)}}class kv extends tu{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Iv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ic extends lp{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Uv extends nu{constructor(){super(new ic(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Cp extends tu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new Uv}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Jr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Sa extends ut{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Gc=new WeakMap;class Nv extends br{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=wi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{if(Gc.has(a)===!0)s&&s(Gc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return wi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Gc.set(c,l),wi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});wi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Fv extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Ov{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const iu="\\[\\]\\.:\\/",zv=new RegExp("["+iu+"]","g"),su="[^"+iu+"]",Bv="[^"+iu.replace("\\.","")+"]",Hv=/((?:WC+[\/:])*)/.source.replace("WC",su),Gv=/(WCOD+)?/.source.replace("WCOD",Bv),Vv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",su),Wv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",su),qv=new RegExp("^"+Hv+Gv+Vv+Wv+"$"),jv=["material","materials","bones","map"];class Xv{constructor(e,t,n){const s=n||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class dt{constructor(e,t,n){this.path=t,this.parsedPath=n||dt.parseTrackName(t),this.node=dt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new dt.Composite(e,t,n):new dt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zv,"")}static parseTrackName(e){const t=qv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);jv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=dt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[s];if(a===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}dt.Composite=Xv;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function vh(i,e,t,n){const s=$v(n);switch(t){case Jd:return i*e;case ec:return i*e/s.components*s.byteLength;case Lf:return i*e/s.components*s.byteLength;case Qd:return i*e*2/s.components*s.byteLength;case Df:return i*e*2/s.components*s.byteLength;case Zd:return i*e*3/s.components*s.byteLength;case gn:return i*e*4/s.components*s.byteLength;case If:return i*e*4/s.components*s.byteLength;case So:case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case To:case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rl:case Pl:return Math.max(i,16)*Math.max(e,8)/4;case Al:case Cl:return Math.max(i,8)*Math.max(e,8)/2;case Ll:case Dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case zl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case jl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $l:case Kl:case Yl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jl:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ql:case ef:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $v(i){switch(i){case On:case Xd:return{byteLength:1,components:1};case ia:case $d:case Nn:return{byteLength:2,components:1};case Cf:case Pf:return{byteLength:2,components:4};case qi:case Rf:case Un:return{byteLength:4,components:1};case Kd:case Yd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Af}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Af);function Pp(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Kv(i){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){const u=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,u);else{f.sort((d,m)=>d.start-m.start);let h=0;for(let d=1;d<f.length;d++){const m=f[h],v=f[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++h,f[h]=v)}f.length=h+1;for(let d=0,m=f.length;d<m;d++){const v=f[d];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Yv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jv=`#ifdef USE_ALPHAHASH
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
#endif`,Zv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nb=`#ifdef USE_AOMAP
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
#endif`,ib=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sb=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,rb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ab=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ob=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lb=`#ifdef USE_IRIDESCENCE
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
#endif`,fb=`#ifdef USE_BUMPMAP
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
#endif`,ub=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,hb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,db=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bb=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,xb=`#define PI 3.141592653589793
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
} // validated`,_b=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yb=`vec3 transformedNormal = objectNormal;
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
#endif`,wb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ab=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rb=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Cb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pb=`#ifdef USE_ENVMAP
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
#endif`,Lb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Db=`#ifdef USE_ENVMAP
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
#endif`,Ib=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ub=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fb=`#ifdef USE_GRADIENTMAP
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
}`,Ob=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hb=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,Gb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,Vb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xb=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,$b=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,Kb=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Yb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rx=`#if defined( USE_POINTS_UV )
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
#endif`,ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ox=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ux=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,hx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,px=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bx=`#ifdef USE_NORMALMAP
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
#endif`,xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_x=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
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
}`,Ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ax=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
			float shadowIntensity;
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ix=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ux=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nx=`#ifdef USE_SKINNING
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
#endif`,Fx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ox=`#ifdef USE_SKINNING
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
#endif`,zx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gx=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vx=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wx=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yx=`uniform sampler2D t2D;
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
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t1=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,n1=`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,i1=`#define DISTANCE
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
	#include <morphinstance_vertex>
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
}`,s1=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,c1=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,l1=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,f1=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,u1=`#define LAMBERT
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
	#include <morphinstance_vertex>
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
}`,h1=`#define LAMBERT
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,d1=`#define MATCAP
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
	#include <morphinstance_vertex>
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
}`,p1=`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,m1=`#define NORMAL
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
	#include <morphinstance_vertex>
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
}`,g1=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,v1=`#define PHONG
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
	#include <morphinstance_vertex>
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
}`,b1=`#define PHONG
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,x1=`#define STANDARD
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
	#include <morphinstance_vertex>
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
}`,_1=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,y1=`#define TOON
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
	#include <morphinstance_vertex>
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
}`,w1=`#define TOON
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,M1=`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,S1=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,E1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,T1=`uniform vec3 color;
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
}`,A1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,R1=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,Je={alphahash_fragment:Yv,alphahash_pars_fragment:Jv,alphamap_fragment:Zv,alphamap_pars_fragment:Qv,alphatest_fragment:eb,alphatest_pars_fragment:tb,aomap_fragment:nb,aomap_pars_fragment:ib,batching_pars_vertex:sb,batching_vertex:rb,begin_vertex:ab,beginnormal_vertex:ob,bsdfs:cb,iridescence_fragment:lb,bumpmap_pars_fragment:fb,clipping_planes_fragment:ub,clipping_planes_pars_fragment:hb,clipping_planes_pars_vertex:db,clipping_planes_vertex:pb,color_fragment:mb,color_pars_fragment:gb,color_pars_vertex:vb,color_vertex:bb,common:xb,cube_uv_reflection_fragment:_b,defaultnormal_vertex:yb,displacementmap_pars_vertex:wb,displacementmap_vertex:Mb,emissivemap_fragment:Sb,emissivemap_pars_fragment:Eb,colorspace_fragment:Tb,colorspace_pars_fragment:Ab,envmap_fragment:Rb,envmap_common_pars_fragment:Cb,envmap_pars_fragment:Pb,envmap_pars_vertex:Lb,envmap_physical_pars_fragment:Gb,envmap_vertex:Db,fog_vertex:Ib,fog_pars_vertex:kb,fog_fragment:Ub,fog_pars_fragment:Nb,gradientmap_pars_fragment:Fb,lightmap_pars_fragment:Ob,lights_lambert_fragment:zb,lights_lambert_pars_fragment:Bb,lights_pars_begin:Hb,lights_toon_fragment:Vb,lights_toon_pars_fragment:Wb,lights_phong_fragment:qb,lights_phong_pars_fragment:jb,lights_physical_fragment:Xb,lights_physical_pars_fragment:$b,lights_fragment_begin:Kb,lights_fragment_maps:Yb,lights_fragment_end:Jb,logdepthbuf_fragment:Zb,logdepthbuf_pars_fragment:Qb,logdepthbuf_pars_vertex:ex,logdepthbuf_vertex:tx,map_fragment:nx,map_pars_fragment:ix,map_particle_fragment:sx,map_particle_pars_fragment:rx,metalnessmap_fragment:ax,metalnessmap_pars_fragment:ox,morphinstance_vertex:cx,morphcolor_vertex:lx,morphnormal_vertex:fx,morphtarget_pars_vertex:ux,morphtarget_vertex:hx,normal_fragment_begin:dx,normal_fragment_maps:px,normal_pars_fragment:mx,normal_pars_vertex:gx,normal_vertex:vx,normalmap_pars_fragment:bx,clearcoat_normal_fragment_begin:xx,clearcoat_normal_fragment_maps:_x,clearcoat_pars_fragment:yx,iridescence_pars_fragment:wx,opaque_fragment:Mx,packing:Sx,premultiplied_alpha_fragment:Ex,project_vertex:Tx,dithering_fragment:Ax,dithering_pars_fragment:Rx,roughnessmap_fragment:Cx,roughnessmap_pars_fragment:Px,shadowmap_pars_fragment:Lx,shadowmap_pars_vertex:Dx,shadowmap_vertex:Ix,shadowmask_pars_fragment:kx,skinbase_vertex:Ux,skinning_pars_vertex:Nx,skinning_vertex:Fx,skinnormal_vertex:Ox,specularmap_fragment:zx,specularmap_pars_fragment:Bx,tonemapping_fragment:Hx,tonemapping_pars_fragment:Gx,transmission_fragment:Vx,transmission_pars_fragment:Wx,uv_pars_fragment:qx,uv_pars_vertex:jx,uv_vertex:Xx,worldpos_vertex:$x,background_vert:Kx,background_frag:Yx,backgroundCube_vert:Jx,backgroundCube_frag:Zx,cube_vert:Qx,cube_frag:e1,depth_vert:t1,depth_frag:n1,distanceRGBA_vert:i1,distanceRGBA_frag:s1,equirect_vert:r1,equirect_frag:a1,linedashed_vert:o1,linedashed_frag:c1,meshbasic_vert:l1,meshbasic_frag:f1,meshlambert_vert:u1,meshlambert_frag:h1,meshmatcap_vert:d1,meshmatcap_frag:p1,meshnormal_vert:m1,meshnormal_frag:g1,meshphong_vert:v1,meshphong_frag:b1,meshphysical_vert:x1,meshphysical_frag:_1,meshtoon_vert:y1,meshtoon_frag:w1,points_vert:M1,points_frag:S1,shadow_vert:E1,shadow_frag:T1,sprite_vert:A1,sprite_frag:R1},Pe={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},qn={basic:{uniforms:Yt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Yt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new _e(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Yt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Yt([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Yt([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new _e(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Yt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Yt([Pe.points,Pe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Yt([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Yt([Pe.common,Pe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Yt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Yt([Pe.sprite,Pe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:Yt([Pe.common,Pe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:Yt([Pe.lights,Pe.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};qn.physical={uniforms:Yt([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const ao={r:0,b:0,g:0},Ji=new Qn,C1=new Qe;function P1(i,e,t,n,s,r,a){const o=new _e(0);let c=r===!0?0:1,l,u,f=null,h=0,d=null;function m(x){let b=x.isScene===!0?x.background:null;return b&&b.isTexture&&(b=(x.backgroundBlurriness>0?t:e).get(b)),b}function v(x){let b=!1;const S=m(x);S===null?p(o,c):S&&S.isColor&&(p(S,1),b=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(x,b){const S=m(b);S&&(S.isCubeTexture||S.mapping===Qo)?(u===void 0&&(u=new Ze(new xa(1,1,1),new gt({name:"BackgroundCubeMaterial",uniforms:ar(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ji.copy(b.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(C1.makeRotationFromEuler(Ji)),u.material.toneMapped=ot.getTransfer(S.colorSpace)!==mt,(f!==S||h!==S.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=S,h=S.version,d=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ze(new Fn(2,2),new gt({name:"BackgroundMaterial",uniforms:ar(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ot.getTransfer(S.colorSpace)!==mt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||h!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=S,h=S.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,b){x.getRGB(ao,cp(i)),n.buffers.color.setClear(ao.r,ao.g,ao.b,b,a)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,b=1){o.set(x),c=b,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(o,c)},render:v,addToRenderList:g,dispose:_}}function L1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(w,L,D,z,W){let I=!1;const C=f(z,D,L);r!==C&&(r=C,l(r.object)),I=d(w,z,D,W),I&&m(w,z,D,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,b(w,L,D,z),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function f(w,L,D){const z=D.wireframe===!0;let W=n[w.id];W===void 0&&(W={},n[w.id]=W);let I=W[L.id];I===void 0&&(I={},W[L.id]=I);let C=I[z];return C===void 0&&(C=h(c()),I[z]=C),C}function h(w){const L=[],D=[],z=[];for(let W=0;W<t;W++)L[W]=0,D[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:z,object:w,attributes:{},index:null}}function d(w,L,D,z){const W=r.attributes,I=L.attributes;let C=0;const N=D.getAttributes();for(const O in N)if(N[O].location>=0){const B=W[O];let J=I[O];if(J===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(J=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(J=w.instanceColor)),B===void 0||B.attribute!==J||J&&B.data!==J.data)return!0;C++}return r.attributesNum!==C||r.index!==z}function m(w,L,D,z){const W={},I=L.attributes;let C=0;const N=D.getAttributes();for(const O in N)if(N[O].location>=0){let B=I[O];B===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(B=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(B=w.instanceColor));const J={};J.attribute=B,B&&B.data&&(J.data=B.data),W[O]=J,C++}r.attributes=W,r.attributesNum=C,r.index=z}function v(){const w=r.newAttributes;for(let L=0,D=w.length;L<D;L++)w[L]=0}function g(w){p(w,0)}function p(w,L){const D=r.newAttributes,z=r.enabledAttributes,W=r.attributeDivisors;D[w]=1,z[w]===0&&(i.enableVertexAttribArray(w),z[w]=1),W[w]!==L&&(i.vertexAttribDivisor(w,L),W[w]=L)}function _(){const w=r.newAttributes,L=r.enabledAttributes;for(let D=0,z=L.length;D<z;D++)L[D]!==w[D]&&(i.disableVertexAttribArray(D),L[D]=0)}function x(w,L,D,z,W,I,C){C===!0?i.vertexAttribIPointer(w,L,D,W,I):i.vertexAttribPointer(w,L,D,z,W,I)}function b(w,L,D,z){v();const W=z.attributes,I=D.getAttributes(),C=L.defaultAttributeValues;for(const N in I){const O=I[N];if(O.location>=0){let F=W[N];if(F===void 0&&(N==="instanceMatrix"&&w.instanceMatrix&&(F=w.instanceMatrix),N==="instanceColor"&&w.instanceColor&&(F=w.instanceColor)),F!==void 0){const B=F.normalized,J=F.itemSize,Q=e.get(F);if(Q===void 0)continue;const H=Q.buffer,X=Q.type,me=Q.bytesPerElement,q=X===i.INT||X===i.UNSIGNED_INT||F.gpuType===Rf;if(F.isInterleavedBufferAttribute){const $=F.data,ue=$.stride,Ae=F.offset;if($.isInstancedInterleavedBuffer){for(let fe=0;fe<O.locationSize;fe++)p(O.location+fe,$.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let fe=0;fe<O.locationSize;fe++)g(O.location+fe);i.bindBuffer(i.ARRAY_BUFFER,H);for(let fe=0;fe<O.locationSize;fe++)x(O.location+fe,J/O.locationSize,X,B,ue*me,(Ae+J/O.locationSize*fe)*me,q)}else{if(F.isInstancedBufferAttribute){for(let $=0;$<O.locationSize;$++)p(O.location+$,F.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let $=0;$<O.locationSize;$++)g(O.location+$);i.bindBuffer(i.ARRAY_BUFFER,H);for(let $=0;$<O.locationSize;$++)x(O.location+$,J/O.locationSize,X,B,J*me,J/O.locationSize*$*me,q)}}else if(C!==void 0){const B=C[N];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(O.location,B);break;case 3:i.vertexAttrib3fv(O.location,B);break;case 4:i.vertexAttrib4fv(O.location,B);break;default:i.vertexAttrib1fv(O.location,B)}}}}_()}function S(){E();for(const w in n){const L=n[w];for(const D in L){const z=L[D];for(const W in z)u(z[W].object),delete z[W];delete L[D]}delete n[w]}}function T(w){if(n[w.id]===void 0)return;const L=n[w.id];for(const D in L){const z=L[D];for(const W in z)u(z[W].object),delete z[W];delete L[D]}delete n[w.id]}function A(w){for(const L in n){const D=n[L];if(D[w.id]===void 0)continue;const z=D[w.id];for(const W in z)u(z[W].object),delete z[W];delete D[w.id]}}function E(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function D1(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function o(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let d=0;for(let m=0;m<f;m++)d+=u[m];t.update(d,n,1)}function c(l,u,f,h){if(f===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)a(l[m],u[m],h[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let m=0;for(let v=0;v<f;v++)m+=u[v]*h[v];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function I1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==gn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const E=A===Nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==On&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Un&&!E)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:b,vertexTextures:S,maxSamples:T}}function k1(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new as,o=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){const m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{const _=r?0:n,x=_*4;let b=p.clippingState||null;c.value=b,b=u(m,h,x,d);for(let S=0;S!==x;++S)b[S]=t[S];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,m){const v=f!==null?f.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const p=d+v*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,b=d;x!==v;++x,b+=4)a.copy(f[x]).applyMatrix4(_,o),a.normal.toArray(g,b),g[b+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function U1(i){let e=new WeakMap;function t(a,o){return o===El?a.mapping=ir:o===Tl&&(a.mapping=sr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===El||o===Tl)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Ag(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const js=4,bh=[.125,.215,.35,.446,.526,.582],fs=20,Vc=new ic,xh=new _e;let Wc=null,qc=0,jc=0,Xc=!1;const os=(1+Math.sqrt(5))/2,ks=1/os,_h=[new k(-os,ks,0),new k(os,ks,0),new k(-ks,0,os),new k(ks,0,os),new k(0,os,-ks),new k(0,os,ks),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],N1=new k;class of{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=N1}=r;Wc=this._renderer.getRenderTarget(),qc=this._renderer.getActiveCubeFace(),jc=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wc,qc,jc),this._renderer.xr.enabled=Xc,e.scissorTest=!1,oo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ir||e.mapping===sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wc=this._renderer.getRenderTarget(),qc=this._renderer.getActiveCubeFace(),jc=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:Nn,format:gn,colorSpace:tn,depthBuffer:!1},s=yh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yh(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=F1(r)),this._blurMaterial=O1(r,e,t)}return s}_compileMaterial(e){const t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,Vc)}_sceneToCubeUV(e,t,n,s,r){const c=new Zt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(xh),f.toneMapping=Hi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const v=new kt({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),g=new Ze(new xa,v);let p=!1;const _=e.background;_?_.isColor&&(v.color.copy(_),e.background=null,p=!0):(v.color.copy(xh),p=!0);for(let x=0;x<6;x++){const b=x%3;b===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[x],r.y,r.z)):b===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[x]));const S=this._cubeSize;oo(s,b*S,x>2?S:0,S,S),f.setRenderTarget(s),p&&f.render(g,c),f.render(e,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=h,e.background=_}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===ir||e.mapping===sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ze(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;oo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Vc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=_h[(s-r-1)%_h.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Ze(this._lodPlanes[s],l),h=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*fs-1),v=r/m,g=isFinite(r)?1+Math.floor(u*v):fs;g>fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${fs}`);const p=[];let _=0;for(let A=0;A<fs;++A){const E=A/v,M=Math.exp(-E*E/2);p.push(M),A===0?_+=M:A<g&&(_+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/_;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:x}=this;h.dTheta.value=m,h.mipInt.value=x-n;const b=this._sizeLods[s],S=3*b*(s>x-js?s-x+js:0),T=4*(this._cubeSize-b);oo(t,S,T,3*b,2*b),c.setRenderTarget(t),c.render(f,Vc)}}function F1(i){const e=[],t=[],n=[];let s=i;const r=i-js+1+bh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let c=1/o;a>i-js?c=bh[a-i+js-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,m=6,v=3,g=2,p=1,_=new Float32Array(v*m*d),x=new Float32Array(g*m*d),b=new Float32Array(p*m*d);for(let T=0;T<d;T++){const A=T%3*2/3-1,E=T>2?0:-1,M=[A,E,0,A+2/3,E,0,A+2/3,E+1,0,A,E,0,A+2/3,E+1,0,A,E+1,0];_.set(M,v*m*T),x.set(h,g*m*T);const w=[T,T,T,T,T,T];b.set(w,p*m*T)}const S=new ut;S.setAttribute("position",new _t(_,v)),S.setAttribute("uv",new _t(x,g)),S.setAttribute("faceIndex",new _t(b,p)),e.push(S),s>js&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function yh(i,e,t){const n=new vn(i,e,t);return n.texture.mapping=Qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function oo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function O1(i,e,t){const n=new Float32Array(fs),s=new k(0,1,0);return new gt({name:"SphericalGaussianBlur",defines:{n:fs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ru(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function wh(){return new gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ru(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Mh(){return new gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function ru(){return`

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
	`}function z1(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===El||c===Tl,u=c===ir||c===sr;if(l||u){let f=e.get(o);const h=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new of(i)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{const d=o.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new of(i)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function B1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ua("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function H1(i,e,t,n){const s={},r=new WeakMap;function a(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const m in h.attributes)e.remove(h.attributes[m]);h.removeEventListener("dispose",a),delete s[h.id];const d=r.get(h);d&&(e.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(f,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function c(f){const h=f.attributes;for(const d in h)e.update(h[d],i.ARRAY_BUFFER)}function l(f){const h=[],d=f.index,m=f.attributes.position;let v=0;if(d!==null){const _=d.array;v=d.version;for(let x=0,b=_.length;x<b;x+=3){const S=_[x+0],T=_[x+1],A=_[x+2];h.push(S,T,T,A,A,S)}}else if(m!==void 0){const _=m.array;v=m.version;for(let x=0,b=_.length/3-1;x<b;x+=3){const S=x+0,T=x+1,A=x+2;h.push(S,T,T,A,A,S)}}else return;const g=new(ip(h)?op:ap)(h,1);g.version=v;const p=r.get(f);p&&e.remove(p),r.set(f,g)}function u(f){const h=r.get(f);if(h){const d=f.index;d!==null&&h.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:u}}function G1(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function l(h,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,h*a,m),t.update(d,n,m))}function u(h,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function f(h,d,m,v){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)l(h[p]/a,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,h,0,v,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*v[_];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function V1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function W1(i,e,t){const n=new WeakMap,s=new rt;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==f){let M=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();const d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let x=0;d===!0&&(x=1),m===!0&&(x=2),v===!0&&(x=3);let b=o.attributes.position.count*x,S=1;b>e.maxTextureSize&&(S=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const T=new Float32Array(b*S*4*f),A=new Nf(T,b,S,f);A.type=Un,A.needsUpdate=!0;const E=x*4;for(let w=0;w<f;w++){const L=g[w],D=p[w],z=_[w],W=b*S*4*w;for(let I=0;I<L.count;I++){const C=I*E;d===!0&&(s.fromBufferAttribute(L,I),T[W+C+0]=s.x,T[W+C+1]=s.y,T[W+C+2]=s.z,T[W+C+3]=0),m===!0&&(s.fromBufferAttribute(D,I),T[W+C+4]=s.x,T[W+C+5]=s.y,T[W+C+6]=s.z,T[W+C+7]=0),v===!0&&(s.fromBufferAttribute(z,I),T[W+C+8]=s.x,T[W+C+9]=s.y,T[W+C+10]=s.z,T[W+C+11]=z.itemSize===4?s.w:1)}}h={count:f,texture:A,size:new pe(b,S)},n.set(o,h),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];const m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function q1(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,f=e.get(c,u);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return f}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}const Lp=new It,Sh=new Vf(1,1),Dp=new Nf,Ip=new ug,kp=new fp,Eh=[],Th=[],Ah=new Float32Array(16),Rh=new Float32Array(9),Ch=new Float32Array(4);function xr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Eh[s];if(r===void 0&&(r=new Float32Array(s),Eh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Nt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sc(i,e){let t=Th[e];t===void 0&&(t=new Int32Array(e),Th[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function j1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function X1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Nt(t,e)}}function $1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Nt(t,e)}}function K1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Nt(t,e)}}function Y1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,n))return;Ch.set(n),i.uniformMatrix2fv(this.addr,!1,Ch),Nt(t,n)}}function J1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,n))return;Rh.set(n),i.uniformMatrix3fv(this.addr,!1,Rh),Nt(t,n)}}function Z1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,n))return;Ah.set(n),i.uniformMatrix4fv(this.addr,!1,Ah),Nt(t,n)}}function Q1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function e_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Nt(t,e)}}function t_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Nt(t,e)}}function n_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Nt(t,e)}}function i_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function s_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Nt(t,e)}}function r_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Nt(t,e)}}function a_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Nt(t,e)}}function o_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Sh.compareFunction=np,r=Sh):r=Lp,t.setTexture2D(e||r,s)}function c_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ip,s)}function l_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||kp,s)}function f_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Dp,s)}function u_(i){switch(i){case 5126:return j1;case 35664:return X1;case 35665:return $1;case 35666:return K1;case 35674:return Y1;case 35675:return J1;case 35676:return Z1;case 5124:case 35670:return Q1;case 35667:case 35671:return e_;case 35668:case 35672:return t_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return f_}}function h_(i,e){i.uniform1fv(this.addr,e)}function d_(i,e){const t=xr(e,this.size,2);i.uniform2fv(this.addr,t)}function p_(i,e){const t=xr(e,this.size,3);i.uniform3fv(this.addr,t)}function m_(i,e){const t=xr(e,this.size,4);i.uniform4fv(this.addr,t)}function g_(i,e){const t=xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function v_(i,e){const t=xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function b_(i,e){const t=xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function x_(i,e){i.uniform1iv(this.addr,e)}function __(i,e){i.uniform2iv(this.addr,e)}function y_(i,e){i.uniform3iv(this.addr,e)}function w_(i,e){i.uniform4iv(this.addr,e)}function M_(i,e){i.uniform1uiv(this.addr,e)}function S_(i,e){i.uniform2uiv(this.addr,e)}function E_(i,e){i.uniform3uiv(this.addr,e)}function T_(i,e){i.uniform4uiv(this.addr,e)}function A_(i,e,t){const n=this.cache,s=e.length,r=sc(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Lp,r[a])}function R_(i,e,t){const n=this.cache,s=e.length,r=sc(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ip,r[a])}function C_(i,e,t){const n=this.cache,s=e.length,r=sc(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||kp,r[a])}function P_(i,e,t){const n=this.cache,s=e.length,r=sc(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Dp,r[a])}function L_(i){switch(i){case 5126:return h_;case 35664:return d_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return v_;case 35676:return b_;case 5124:case 35670:return x_;case 35667:case 35671:return __;case 35668:case 35672:return y_;case 35669:case 35673:return w_;case 5125:return M_;case 36294:return S_;case 36295:return E_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return P_}}class D_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=u_(t.type)}}class I_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=L_(t.type)}}class k_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const $c=/(\w+)(\])?(\[|\.)?/g;function Ph(i,e){i.seq.push(e),i.map[e.id]=e}function U_(i,e,t){const n=i.name,s=n.length;for($c.lastIndex=0;;){const r=$c.exec(n),a=$c.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Ph(t,l===void 0?new D_(o,i,e):new I_(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new k_(o),Ph(t,f)),t=f}}}class Ro{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);U_(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Lh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const N_=37297;let F_=0;function O_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Dh=new et;function z_(i){ot._getMatrix(Dh,ot.workingColorSpace,i);const e=`mat3( ${Dh.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case Bo:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ih(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+O_(i.getShaderSource(e),o)}else return r}function B_(i,e){const t=z_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function H_(i,e){let t;switch(e){case w0:t="Linear";break;case M0:t="Reinhard";break;case S0:t="Cineon";break;case E0:t="ACESFilmic";break;case T0:t="AgX";break;case A0:t="Neutral";break;case Wd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const co=new k;function G_(){ot.getLuminanceCoefficients(co);const i=co.x.toFixed(4),e=co.y.toFixed(4),t=co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function W_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function q_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Gr(i){return i!==""}function kh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Uh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const j_=/^[ \t]*#include +<([\w\d./]+)>/gm;function cf(i){return i.replace(j_,$_)}const X_=new Map;function $_(i,e){let t=Je[e];if(t===void 0){const n=X_.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return cf(t)}const K_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nh(i){return i.replace(K_,Y_)}function Y_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function J_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Hd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mi&&(e="SHADOWMAP_TYPE_VSM"),e}function Z_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ir:case sr:e="ENVMAP_TYPE_CUBE";break;case Qo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Q_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===sr&&(e="ENVMAP_MODE_REFRACTION"),e}function ey(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vd:e="ENVMAP_BLENDING_MULTIPLY";break;case _0:e="ENVMAP_BLENDING_MIX";break;case y0:e="ENVMAP_BLENDING_ADD";break}return e}function ty(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ny(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=J_(t),l=Z_(t),u=Q_(t),f=ey(t),h=ty(t),d=V_(t),m=W_(r),v=s.createProgram();let g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Gr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Gr).join(`
`),p.length>0&&(p+=`
`)):(g=[Fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),p=[Fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?Je.tonemapping_pars_fragment:"",t.toneMapping!==Hi?H_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,B_("linearToOutputTexel",t.outputColorSpace),G_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gr).join(`
`)),a=cf(a),a=kh(a,t),a=Uh(a,t),o=cf(o),o=kh(o,t),o=Uh(o,t),a=Nh(a),o=Nh(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=_+g+a,b=_+p+o,S=Lh(s,s.VERTEX_SHADER,x),T=Lh(s,s.FRAGMENT_SHADER,b);s.attachShader(v,S),s.attachShader(v,T),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(L){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(v)||"",z=s.getShaderInfoLog(S)||"",W=s.getShaderInfoLog(T)||"",I=D.trim(),C=z.trim(),N=W.trim();let O=!0,F=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,S,T);else{const B=Ih(s,S,"vertex"),J=Ih(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+I+`
`+B+`
`+J)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(C===""||N==="")&&(F=!1);F&&(L.diagnostics={runnable:O,programLog:I,vertexShader:{log:C,prefix:g},fragmentShader:{log:N,prefix:p}})}s.deleteShader(S),s.deleteShader(T),E=new Ro(s,v),M=q_(s,v)}let E;this.getUniforms=function(){return E===void 0&&A(this),E};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(v,N_)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=F_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=T,this}let iy=0;class sy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new ry(e),t.set(e,n)),n}}class ry{constructor(e){this.id=iy++,this.code=e,this.usedTimes=0}}function ay(i,e,t,n,s,r,a){const o=new sp,c=new sy,l=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,w,L,D,z){const W=D.fog,I=z.geometry,C=M.isMeshStandardMaterial?D.environment:null,N=(M.isMeshStandardMaterial?t:e).get(M.envMap||C),O=N&&N.mapping===Qo?N.image.height:null,F=m[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const B=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,J=B!==void 0?B.length:0;let Q=0;I.morphAttributes.position!==void 0&&(Q=1),I.morphAttributes.normal!==void 0&&(Q=2),I.morphAttributes.color!==void 0&&(Q=3);let H,X,me,q;if(F){const it=qn[F];H=it.vertexShader,X=it.fragmentShader}else H=M.vertexShader,X=M.fragmentShader,c.update(M),me=c.getVertexShaderID(M),q=c.getFragmentShaderID(M);const $=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),Ae=z.isInstancedMesh===!0,fe=z.isBatchedMesh===!0,Me=!!M.map,He=!!M.matcap,U=!!N,ae=!!M.aoMap,te=!!M.lightMap,Z=!!M.bumpMap,se=!!M.normalMap,ve=!!M.displacementMap,le=!!M.emissiveMap,xe=!!M.metalnessMap,he=!!M.roughnessMap,ge=M.anisotropy>0,P=M.clearcoat>0,y=M.dispersion>0,V=M.iridescence>0,ee=M.sheen>0,ce=M.transmission>0,ne=ge&&!!M.anisotropyMap,Ie=P&&!!M.clearcoatMap,we=P&&!!M.clearcoatNormalMap,Ne=P&&!!M.clearcoatRoughnessMap,ke=V&&!!M.iridescenceMap,ye=V&&!!M.iridescenceThicknessMap,Le=ee&&!!M.sheenColorMap,qe=ee&&!!M.sheenRoughnessMap,ze=!!M.specularMap,Ce=!!M.specularColorMap,$e=!!M.specularIntensityMap,G=ce&&!!M.transmissionMap,Ee=ce&&!!M.thicknessMap,Re=!!M.gradientMap,Ue=!!M.alphaMap,be=M.alphaTest>0,de=!!M.alphaHash,Fe=!!M.extensions;let Ke=Hi;M.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ke=i.toneMapping);const at={shaderID:F,shaderType:M.type,shaderName:M.name,vertexShader:H,fragmentShader:X,defines:M.defines,customVertexShaderID:me,customFragmentShaderID:q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:fe,batchingColor:fe&&z._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&z.instanceColor!==null,instancingMorph:Ae&&z.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:tn,alphaToCoverage:!!M.alphaToCoverage,map:Me,matcap:He,envMap:U,envMapMode:U&&N.mapping,envMapCubeUVHeight:O,aoMap:ae,lightMap:te,bumpMap:Z,normalMap:se,displacementMap:h&&ve,emissiveMap:le,normalMapObjectSpace:se&&M.normalMapType===k0,normalMapTangentSpace:se&&M.normalMapType===tp,metalnessMap:xe,roughnessMap:he,anisotropy:ge,anisotropyMap:ne,clearcoat:P,clearcoatMap:Ie,clearcoatNormalMap:we,clearcoatRoughnessMap:Ne,dispersion:y,iridescence:V,iridescenceMap:ke,iridescenceThicknessMap:ye,sheen:ee,sheenColorMap:Le,sheenRoughnessMap:qe,specularMap:ze,specularColorMap:Ce,specularIntensityMap:$e,transmission:ce,transmissionMap:G,thicknessMap:Ee,gradientMap:Re,opaque:M.transparent===!1&&M.blending===Ks&&M.alphaToCoverage===!1,alphaMap:Ue,alphaTest:be,alphaHash:de,combine:M.combine,mapUv:Me&&v(M.map.channel),aoMapUv:ae&&v(M.aoMap.channel),lightMapUv:te&&v(M.lightMap.channel),bumpMapUv:Z&&v(M.bumpMap.channel),normalMapUv:se&&v(M.normalMap.channel),displacementMapUv:ve&&v(M.displacementMap.channel),emissiveMapUv:le&&v(M.emissiveMap.channel),metalnessMapUv:xe&&v(M.metalnessMap.channel),roughnessMapUv:he&&v(M.roughnessMap.channel),anisotropyMapUv:ne&&v(M.anisotropyMap.channel),clearcoatMapUv:Ie&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:we&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:qe&&v(M.sheenRoughnessMap.channel),specularMapUv:ze&&v(M.specularMap.channel),specularColorMapUv:Ce&&v(M.specularColorMap.channel),specularIntensityMapUv:$e&&v(M.specularIntensityMap.channel),transmissionMapUv:G&&v(M.transmissionMap.channel),thicknessMapUv:Ee&&v(M.thicknessMap.channel),alphaMapUv:Ue&&v(M.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(se||ge),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!I.attributes.uv&&(Me||Ue),fog:!!W,useFog:M.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ue,skinning:z.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:Q,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ke,decodeVideoTexture:Me&&M.map.isVideoTexture===!0&&ot.getTransfer(M.map.colorSpace)===mt,decodeVideoTextureEmissive:le&&M.emissiveMap.isVideoTexture===!0&&ot.getTransfer(M.emissiveMap.colorSpace)===mt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Tt,flipSided:M.side===Gt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Fe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&M.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at}function p(M){const w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(const L in M.defines)w.push(L),w.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(_(w,M),x(w,M),w.push(i.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function _(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function x(M,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),M.push(o.mask)}function b(M){const w=m[M.type];let L;if(w){const D=qn[w];L=Go.clone(D.uniforms)}else L=M.uniforms;return L}function S(M,w){let L;for(let D=0,z=u.length;D<z;D++){const W=u[D];if(W.cacheKey===w){L=W,++L.usedTimes;break}}return L===void 0&&(L=new ny(i,w,M,r),u.push(L)),L}function T(M){if(--M.usedTimes===0){const w=u.indexOf(M);u[w]=u[u.length-1],u.pop(),M.destroy()}}function A(M){c.remove(M)}function E(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:b,acquireProgram:S,releaseProgram:T,releaseShaderCache:A,programs:u,dispose:E}}function oy(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function cy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Oh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function zh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f,h,d,m,v,g){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:h,material:d,groupOrder:m,renderOrder:f.renderOrder,z:v,group:g},i[e]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=v,p.group=g),e++,p}function o(f,h,d,m,v,g){const p=a(f,h,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(f,h,d,m,v,g){const p=a(f,h,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(f,h){t.length>1&&t.sort(f||cy),n.length>1&&n.sort(h||Oh),s.length>1&&s.sort(h||Oh)}function u(){for(let f=e,h=i.length;f<h;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function ly(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new zh,i.set(n,[a])):s>=r.length?(a=new zh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function fy(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new _e};break;case"SpotLight":t={position:new k,direction:new k,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function uy(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let hy=0;function dy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function py(i){const e=new fy,t=uy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);const s=new k,r=new Qe,a=new Qe;function o(l){let u=0,f=0,h=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,_=0,x=0,b=0,S=0,T=0,A=0;l.sort(dy);for(let M=0,w=l.length;M<w;M++){const L=l[M],D=L.color,z=L.intensity,W=L.distance,I=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=D.r*z,f+=D.g*z,h+=D.b*z;else if(L.isLightProbe){for(let C=0;C<9;C++)n.probe[C].addScaledVector(L.sh.coefficients[C],z);A++}else if(L.isDirectionalLight){const C=e.get(L);if(C.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const N=L.shadow,O=t.get(L);O.shadowIntensity=N.intensity,O.shadowBias=N.bias,O.shadowNormalBias=N.normalBias,O.shadowRadius=N.radius,O.shadowMapSize=N.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=I,n.directionalShadowMatrix[d]=L.shadow.matrix,_++}n.directional[d]=C,d++}else if(L.isSpotLight){const C=e.get(L);C.position.setFromMatrixPosition(L.matrixWorld),C.color.copy(D).multiplyScalar(z),C.distance=W,C.coneCos=Math.cos(L.angle),C.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),C.decay=L.decay,n.spot[v]=C;const N=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,N.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[v]=N.matrix,L.castShadow){const O=t.get(L);O.shadowIntensity=N.intensity,O.shadowBias=N.bias,O.shadowNormalBias=N.normalBias,O.shadowRadius=N.radius,O.shadowMapSize=N.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=I,b++}v++}else if(L.isRectAreaLight){const C=e.get(L);C.color.copy(D).multiplyScalar(z),C.halfWidth.set(L.width*.5,0,0),C.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=C,g++}else if(L.isPointLight){const C=e.get(L);if(C.color.copy(L.color).multiplyScalar(L.intensity),C.distance=L.distance,C.decay=L.decay,L.castShadow){const N=L.shadow,O=t.get(L);O.shadowIntensity=N.intensity,O.shadowBias=N.bias,O.shadowNormalBias=N.normalBias,O.shadowRadius=N.radius,O.shadowMapSize=N.mapSize,O.shadowCameraNear=N.camera.near,O.shadowCameraFar=N.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=I,n.pointShadowMatrix[m]=L.shadow.matrix,x++}n.point[m]=C,m++}else if(L.isHemisphereLight){const C=e.get(L);C.skyColor.copy(L.color).multiplyScalar(z),C.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[p]=C,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const E=n.hash;(E.directionalLength!==d||E.pointLength!==m||E.spotLength!==v||E.rectAreaLength!==g||E.hemiLength!==p||E.numDirectionalShadows!==_||E.numPointShadows!==x||E.numSpotShadows!==b||E.numSpotMaps!==S||E.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=b+S-T,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,E.directionalLength=d,E.pointLength=m,E.spotLength=v,E.rectAreaLength=g,E.hemiLength=p,E.numDirectionalShadows=_,E.numPointShadows=x,E.numSpotShadows=b,E.numSpotMaps=S,E.numLightProbes=A,n.version=hy++)}function c(l,u){let f=0,h=0,d=0,m=0,v=0;const g=u.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){const x=l[p];if(x.isDirectionalLight){const b=n.directional[f];b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(x.isSpotLight){const b=n.spot[d];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),d++}else if(x.isRectAreaLight){const b=n.rectArea[m];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),m++}else if(x.isPointLight){const b=n.point[h];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(g),h++}else if(x.isHemisphereLight){const b=n.hemi[v];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(g),v++}}}return{setup:o,setupView:c,state:n}}function Bh(i){const e=new py(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function my(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Bh(i),e.set(s,[o])):r>=a.length?(o=new Bh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const gy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vy=`uniform sampler2D shadow_pass;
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
}`;function by(i,e,t){let n=new Hf;const s=new pe,r=new pe,a=new rt,o=new gv({depthPacking:I0}),c=new vv,l={},u=t.maxTextureSize,f={[Zn]:Gt,[Gt]:Zn,[Tt]:Tt},h=new gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:gy,fragmentShader:vy}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const m=new ut;m.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ze(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hd;let p=this.type;this.render=function(T,A,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const M=i.getRenderTarget(),w=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Mi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const z=p!==mi&&this.type===mi,W=p===mi&&this.type!==mi;for(let I=0,C=T.length;I<C;I++){const N=T[I],O=N.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const F=O.getFrameExtents();if(s.multiply(F),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/F.x),s.x=r.x*F.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/F.y),s.y=r.y*F.y,O.mapSize.y=r.y)),O.map===null||z===!0||W===!0){const J=this.type!==mi?{minFilter:Qt,magFilter:Qt}:{};O.map!==null&&O.map.dispose(),O.map=new vn(s.x,s.y,J),O.map.texture.name=N.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();const B=O.getViewportCount();for(let J=0;J<B;J++){const Q=O.getViewport(J);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),D.viewport(a),O.updateMatrices(N,J),n=O.getFrustum(),b(A,E,O.camera,N,this.type)}O.isPointLightShadow!==!0&&this.type===mi&&_(O,E),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(M,w,L)};function _(T,A){const E=e.update(v);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new vn(s.x,s.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,E,h,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,E,d,v,null)}function x(T,A,E,M){let w=null;const L=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)w=L;else if(w=E.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const D=w.uuid,z=A.uuid;let W=l[D];W===void 0&&(W={},l[D]=W);let I=W[z];I===void 0&&(I=w.clone(),W[z]=I,A.addEventListener("dispose",S)),w=I}if(w.visible=A.visible,w.wireframe=A.wireframe,M===mi?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:f[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const D=i.properties.get(w);D.light=E}return w}function b(T,A,E,M,w){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&w===mi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);const z=e.update(T),W=T.material;if(Array.isArray(W)){const I=z.groups;for(let C=0,N=I.length;C<N;C++){const O=I[C],F=W[O.materialIndex];if(F&&F.visible){const B=x(T,F,M,w);T.onBeforeShadow(i,T,A,E,z,B,O),i.renderBufferDirect(E,null,z,B,T,O),T.onAfterShadow(i,T,A,E,z,B,O)}}}else if(W.visible){const I=x(T,W,M,w);T.onBeforeShadow(i,T,A,E,z,I,null),i.renderBufferDirect(E,null,z,I,T,null),T.onAfterShadow(i,T,A,E,z,I,null)}}const D=T.children;for(let z=0,W=D.length;z<W;z++)b(D[z],A,E,M,w)}function S(T){T.target.removeEventListener("dispose",S);for(const E in l){const M=l[E],w=T.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}const xy={[bl]:xl,[_l]:Ml,[yl]:Sl,[nr]:wl,[xl]:bl,[Ml]:_l,[Sl]:yl,[wl]:nr};function _y(i,e){function t(){let G=!1;const Ee=new rt;let Re=null;const Ue=new rt(0,0,0,0);return{setMask:function(be){Re!==be&&!G&&(i.colorMask(be,be,be,be),Re=be)},setLocked:function(be){G=be},setClear:function(be,de,Fe,Ke,at){at===!0&&(be*=Ke,de*=Ke,Fe*=Ke),Ee.set(be,de,Fe,Ke),Ue.equals(Ee)===!1&&(i.clearColor(be,de,Fe,Ke),Ue.copy(Ee))},reset:function(){G=!1,Re=null,Ue.set(-1,0,0,0)}}}function n(){let G=!1,Ee=!1,Re=null,Ue=null,be=null;return{setReversed:function(de){if(Ee!==de){const Fe=e.get("EXT_clip_control");de?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),Ee=de;const Ke=be;be=null,this.setClear(Ke)}},getReversed:function(){return Ee},setTest:function(de){de?$(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(de){Re!==de&&!G&&(i.depthMask(de),Re=de)},setFunc:function(de){if(Ee&&(de=xy[de]),Ue!==de){switch(de){case bl:i.depthFunc(i.NEVER);break;case xl:i.depthFunc(i.ALWAYS);break;case _l:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case yl:i.depthFunc(i.EQUAL);break;case wl:i.depthFunc(i.GEQUAL);break;case Ml:i.depthFunc(i.GREATER);break;case Sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=de}},setLocked:function(de){G=de},setClear:function(de){be!==de&&(Ee&&(de=1-de),i.clearDepth(de),be=de)},reset:function(){G=!1,Re=null,Ue=null,be=null,Ee=!1}}}function s(){let G=!1,Ee=null,Re=null,Ue=null,be=null,de=null,Fe=null,Ke=null,at=null;return{setTest:function(it){G||(it?$(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(it){Ee!==it&&!G&&(i.stencilMask(it),Ee=it)},setFunc:function(it,Rn,xn){(Re!==it||Ue!==Rn||be!==xn)&&(i.stencilFunc(it,Rn,xn),Re=it,Ue=Rn,be=xn)},setOp:function(it,Rn,xn){(de!==it||Fe!==Rn||Ke!==xn)&&(i.stencilOp(it,Rn,xn),de=it,Fe=Rn,Ke=xn)},setLocked:function(it){G=it},setClear:function(it){at!==it&&(i.clearStencil(it),at=it)},reset:function(){G=!1,Ee=null,Re=null,Ue=null,be=null,de=null,Fe=null,Ke=null,at=null}}}const r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let u={},f={},h=new WeakMap,d=[],m=null,v=!1,g=null,p=null,_=null,x=null,b=null,S=null,T=null,A=new _e(0,0,0),E=0,M=!1,w=null,L=null,D=null,z=null,W=null;const I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let C=!1,N=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(O)[1]),C=N>=1):O.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),C=N>=2);let F=null,B={};const J=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),H=new rt().fromArray(J),X=new rt().fromArray(Q);function me(G,Ee,Re,Ue){const be=new Uint8Array(4),de=i.createTexture();i.bindTexture(G,de),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<Re;Fe++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Ee,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(Ee+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return de}const q={};q[i.TEXTURE_2D]=me(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(i.DEPTH_TEST),a.setFunc(nr),Z(!1),se(yu),$(i.CULL_FACE),ae(Mi);function $(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function ue(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function Ae(G,Ee){return f[G]!==Ee?(i.bindFramebuffer(G,Ee),f[G]=Ee,G===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Ee),G===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Ee),!0):!1}function fe(G,Ee){let Re=d,Ue=!1;if(G){Re=h.get(Ee),Re===void 0&&(Re=[],h.set(Ee,Re));const be=G.textures;if(Re.length!==be.length||Re[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Fe=be.length;de<Fe;de++)Re[de]=i.COLOR_ATTACHMENT0+de;Re.length=be.length,Ue=!0}}else Re[0]!==i.BACK&&(Re[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(Re)}function Me(G){return m!==G?(i.useProgram(G),m=G,!0):!1}const He={[ls]:i.FUNC_ADD,[i0]:i.FUNC_SUBTRACT,[s0]:i.FUNC_REVERSE_SUBTRACT};He[r0]=i.MIN,He[a0]=i.MAX;const U={[o0]:i.ZERO,[c0]:i.ONE,[l0]:i.SRC_COLOR,[gl]:i.SRC_ALPHA,[m0]:i.SRC_ALPHA_SATURATE,[d0]:i.DST_COLOR,[u0]:i.DST_ALPHA,[f0]:i.ONE_MINUS_SRC_COLOR,[vl]:i.ONE_MINUS_SRC_ALPHA,[p0]:i.ONE_MINUS_DST_COLOR,[h0]:i.ONE_MINUS_DST_ALPHA,[g0]:i.CONSTANT_COLOR,[v0]:i.ONE_MINUS_CONSTANT_COLOR,[b0]:i.CONSTANT_ALPHA,[x0]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(G,Ee,Re,Ue,be,de,Fe,Ke,at,it){if(G===Mi){v===!0&&(ue(i.BLEND),v=!1);return}if(v===!1&&($(i.BLEND),v=!0),G!==n0){if(G!==g||it!==M){if((p!==ls||b!==ls)&&(i.blendEquation(i.FUNC_ADD),p=ls,b=ls),it)switch(G){case Ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oo:i.blendFunc(i.ONE,i.ONE);break;case wu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}_=null,x=null,S=null,T=null,A.set(0,0,0),E=0,g=G,M=it}return}be=be||Ee,de=de||Re,Fe=Fe||Ue,(Ee!==p||be!==b)&&(i.blendEquationSeparate(He[Ee],He[be]),p=Ee,b=be),(Re!==_||Ue!==x||de!==S||Fe!==T)&&(i.blendFuncSeparate(U[Re],U[Ue],U[de],U[Fe]),_=Re,x=Ue,S=de,T=Fe),(Ke.equals(A)===!1||at!==E)&&(i.blendColor(Ke.r,Ke.g,Ke.b,at),A.copy(Ke),E=at),g=G,M=!1}function te(G,Ee){G.side===Tt?ue(i.CULL_FACE):$(i.CULL_FACE);let Re=G.side===Gt;Ee&&(Re=!Re),Z(Re),G.blending===Ks&&G.transparent===!1?ae(Mi):ae(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);const Ue=G.stencilWrite;o.setTest(Ue),Ue&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),le(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Z(G){w!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),w=G)}function se(G){G!==e0?($(i.CULL_FACE),G!==L&&(G===yu?i.cullFace(i.BACK):G===t0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),L=G}function ve(G){G!==D&&(C&&i.lineWidth(G),D=G)}function le(G,Ee,Re){G?($(i.POLYGON_OFFSET_FILL),(z!==Ee||W!==Re)&&(i.polygonOffset(Ee,Re),z=Ee,W=Re)):ue(i.POLYGON_OFFSET_FILL)}function xe(G){G?$(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function he(G){G===void 0&&(G=i.TEXTURE0+I-1),F!==G&&(i.activeTexture(G),F=G)}function ge(G,Ee,Re){Re===void 0&&(F===null?Re=i.TEXTURE0+I-1:Re=F);let Ue=B[Re];Ue===void 0&&(Ue={type:void 0,texture:void 0},B[Re]=Ue),(Ue.type!==G||Ue.texture!==Ee)&&(F!==Re&&(i.activeTexture(Re),F=Re),i.bindTexture(G,Ee||q[G]),Ue.type=G,Ue.texture=Ee)}function P(){const G=B[F];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ee(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ce(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function we(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ne(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ke(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ye(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Le(G){H.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),H.copy(G))}function qe(G){X.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),X.copy(G))}function ze(G,Ee){let Re=l.get(Ee);Re===void 0&&(Re=new WeakMap,l.set(Ee,Re));let Ue=Re.get(G);Ue===void 0&&(Ue=i.getUniformBlockIndex(Ee,G.name),Re.set(G,Ue))}function Ce(G,Ee){const Ue=l.get(Ee).get(G);c.get(Ee)!==Ue&&(i.uniformBlockBinding(Ee,Ue,G.__bindingPointIndex),c.set(Ee,Ue))}function $e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},F=null,B={},f={},h=new WeakMap,d=[],m=null,v=!1,g=null,p=null,_=null,x=null,b=null,S=null,T=null,A=new _e(0,0,0),E=0,M=!1,w=null,L=null,D=null,z=null,W=null,H.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:ue,bindFramebuffer:Ae,drawBuffers:fe,useProgram:Me,setBlending:ae,setMaterial:te,setFlipSided:Z,setCullFace:se,setLineWidth:ve,setPolygonOffset:le,setScissorTest:xe,activeTexture:he,bindTexture:ge,unbindTexture:P,compressedTexImage2D:y,compressedTexImage3D:V,texImage2D:ke,texImage3D:ye,updateUBOMapping:ze,uniformBlockBinding:Ce,texStorage2D:we,texStorage3D:Ne,texSubImage2D:ee,texSubImage3D:ce,compressedTexSubImage2D:ne,compressedTexSubImage3D:Ie,scissor:Le,viewport:qe,reset:$e}}function yy(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pe,u=new WeakMap;let f;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,y){return d?new OffscreenCanvas(P,y):fa("canvas")}function v(P,y,V){let ee=1;const ce=ge(P);if((ce.width>V||ce.height>V)&&(ee=V/Math.max(ce.width,ce.height)),ee<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ne=Math.floor(ee*ce.width),Ie=Math.floor(ee*ce.height);f===void 0&&(f=m(ne,Ie));const we=y?m(ne,Ie):f;return we.width=ne,we.height=Ie,we.getContext("2d").drawImage(P,0,0,ne,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ne+"x"+Ie+")."),we}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,y,V,ee,ce=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ne=y;if(y===i.RED&&(V===i.FLOAT&&(ne=i.R32F),V===i.HALF_FLOAT&&(ne=i.R16F),V===i.UNSIGNED_BYTE&&(ne=i.R8)),y===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(ne=i.R8UI),V===i.UNSIGNED_SHORT&&(ne=i.R16UI),V===i.UNSIGNED_INT&&(ne=i.R32UI),V===i.BYTE&&(ne=i.R8I),V===i.SHORT&&(ne=i.R16I),V===i.INT&&(ne=i.R32I)),y===i.RG&&(V===i.FLOAT&&(ne=i.RG32F),V===i.HALF_FLOAT&&(ne=i.RG16F),V===i.UNSIGNED_BYTE&&(ne=i.RG8)),y===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(ne=i.RG8UI),V===i.UNSIGNED_SHORT&&(ne=i.RG16UI),V===i.UNSIGNED_INT&&(ne=i.RG32UI),V===i.BYTE&&(ne=i.RG8I),V===i.SHORT&&(ne=i.RG16I),V===i.INT&&(ne=i.RG32I)),y===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),V===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),V===i.UNSIGNED_INT&&(ne=i.RGB32UI),V===i.BYTE&&(ne=i.RGB8I),V===i.SHORT&&(ne=i.RGB16I),V===i.INT&&(ne=i.RGB32I)),y===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),V===i.UNSIGNED_INT&&(ne=i.RGBA32UI),V===i.BYTE&&(ne=i.RGBA8I),V===i.SHORT&&(ne=i.RGBA16I),V===i.INT&&(ne=i.RGBA32I)),y===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),y===i.RGBA){const Ie=ce?Bo:ot.getTransfer(ee);V===i.FLOAT&&(ne=i.RGBA32F),V===i.HALF_FLOAT&&(ne=i.RGBA16F),V===i.UNSIGNED_BYTE&&(ne=Ie===mt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function b(P,y){let V;return P?y===null||y===qi||y===sa?V=i.DEPTH24_STENCIL8:y===Un?V=i.DEPTH32F_STENCIL8:y===ia&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===qi||y===sa?V=i.DEPTH_COMPONENT24:y===Un?V=i.DEPTH_COMPONENT32F:y===ia&&(V=i.DEPTH_COMPONENT16),V}function S(P,y){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Qt&&P.minFilter!==jt?Math.log2(Math.max(y.width,y.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?y.mipmaps.length:1}function T(P){const y=P.target;y.removeEventListener("dispose",T),E(y),y.isVideoTexture&&u.delete(y)}function A(P){const y=P.target;y.removeEventListener("dispose",A),w(y)}function E(P){const y=n.get(P);if(y.__webglInit===void 0)return;const V=P.source,ee=h.get(V);if(ee){const ce=ee[y.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&M(P),Object.keys(ee).length===0&&h.delete(V)}n.remove(P)}function M(P){const y=n.get(P);i.deleteTexture(y.__webglTexture);const V=P.source,ee=h.get(V);delete ee[y.__cacheKey],a.memory.textures--}function w(P){const y=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(y.__webglFramebuffer[ee]))for(let ce=0;ce<y.__webglFramebuffer[ee].length;ce++)i.deleteFramebuffer(y.__webglFramebuffer[ee][ce]);else i.deleteFramebuffer(y.__webglFramebuffer[ee]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[ee])}else{if(Array.isArray(y.__webglFramebuffer))for(let ee=0;ee<y.__webglFramebuffer.length;ee++)i.deleteFramebuffer(y.__webglFramebuffer[ee]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ee=0;ee<y.__webglColorRenderbuffer.length;ee++)y.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[ee]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const V=P.textures;for(let ee=0,ce=V.length;ee<ce;ee++){const ne=n.get(V[ee]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),a.memory.textures--),n.remove(V[ee])}n.remove(P)}let L=0;function D(){L=0}function z(){const P=L;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),L+=1,P}function W(P){const y=[];return y.push(P.wrapS),y.push(P.wrapT),y.push(P.wrapR||0),y.push(P.magFilter),y.push(P.minFilter),y.push(P.anisotropy),y.push(P.internalFormat),y.push(P.format),y.push(P.type),y.push(P.generateMipmaps),y.push(P.premultiplyAlpha),y.push(P.flipY),y.push(P.unpackAlignment),y.push(P.colorSpace),y.join()}function I(P,y){const V=n.get(P);if(P.isVideoTexture&&xe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){const ee=P.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(V,P,y);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+y)}function C(P,y){const V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){q(V,P,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+y)}function N(P,y){const V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){q(V,P,y);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+y)}function O(P,y){const V=n.get(P);if(P.version>0&&V.__version!==P.version){$(V,P,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+y)}const F={[Wi]:i.REPEAT,[zi]:i.CLAMP_TO_EDGE,[zo]:i.MIRRORED_REPEAT},B={[Qt]:i.NEAREST,[jd]:i.NEAREST_MIPMAP_NEAREST,[Br]:i.NEAREST_MIPMAP_LINEAR,[jt]:i.LINEAR,[Mo]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},J={[U0]:i.NEVER,[H0]:i.ALWAYS,[N0]:i.LESS,[np]:i.LEQUAL,[F0]:i.EQUAL,[B0]:i.GEQUAL,[O0]:i.GREATER,[z0]:i.NOTEQUAL};function Q(P,y){if(y.type===Un&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===jt||y.magFilter===Mo||y.magFilter===Br||y.magFilter===$n||y.minFilter===jt||y.minFilter===Mo||y.minFilter===Br||y.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,F[y.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,F[y.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,F[y.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,B[y.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,B[y.minFilter]),y.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,J[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Qt||y.minFilter!==Br&&y.minFilter!==$n||y.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function H(P,y){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,y.addEventListener("dispose",T));const ee=y.source;let ce=h.get(ee);ce===void 0&&(ce={},h.set(ee,ce));const ne=W(y);if(ne!==P.__cacheKey){ce[ne]===void 0&&(ce[ne]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ce[ne].usedTimes++;const Ie=ce[P.__cacheKey];Ie!==void 0&&(ce[P.__cacheKey].usedTimes--,Ie.usedTimes===0&&M(y)),P.__cacheKey=ne,P.__webglTexture=ce[ne].texture}return V}function X(P,y,V){return Math.floor(Math.floor(P/V)/y)}function me(P,y,V,ee){const ne=P.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,V,ee,y.data);else{ne.sort((ye,Le)=>ye.start-Le.start);let Ie=0;for(let ye=1;ye<ne.length;ye++){const Le=ne[Ie],qe=ne[ye],ze=Le.start+Le.count,Ce=X(qe.start,y.width,4),$e=X(Le.start,y.width,4);qe.start<=ze+1&&Ce===$e&&X(qe.start+qe.count-1,y.width,4)===Ce?Le.count=Math.max(Le.count,qe.start+qe.count-Le.start):(++Ie,ne[Ie]=qe)}ne.length=Ie+1;const we=i.getParameter(i.UNPACK_ROW_LENGTH),Ne=i.getParameter(i.UNPACK_SKIP_PIXELS),ke=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let ye=0,Le=ne.length;ye<Le;ye++){const qe=ne[ye],ze=Math.floor(qe.start/4),Ce=Math.ceil(qe.count/4),$e=ze%y.width,G=Math.floor(ze/y.width),Ee=Ce,Re=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,$e),i.pixelStorei(i.UNPACK_SKIP_ROWS,G),t.texSubImage2D(i.TEXTURE_2D,0,$e,G,Ee,Re,V,ee,y.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,we),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,ke)}}function q(P,y,V){let ee=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ee=i.TEXTURE_3D);const ce=H(P,y),ne=y.source;t.bindTexture(ee,P.__webglTexture,i.TEXTURE0+V);const Ie=n.get(ne);if(ne.version!==Ie.__version||ce===!0){t.activeTexture(i.TEXTURE0+V);const we=ot.getPrimaries(ot.workingColorSpace),Ne=y.colorSpace===yi?null:ot.getPrimaries(y.colorSpace),ke=y.colorSpace===yi||we===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let ye=v(y.image,!1,s.maxTextureSize);ye=he(y,ye);const Le=r.convert(y.format,y.colorSpace),qe=r.convert(y.type);let ze=x(y.internalFormat,Le,qe,y.colorSpace,y.isVideoTexture);Q(ee,y);let Ce;const $e=y.mipmaps,G=y.isVideoTexture!==!0,Ee=Ie.__version===void 0||ce===!0,Re=ne.dataReady,Ue=S(y,ye);if(y.isDepthTexture)ze=b(y.format===aa,y.type),Ee&&(G?t.texStorage2D(i.TEXTURE_2D,1,ze,ye.width,ye.height):t.texImage2D(i.TEXTURE_2D,0,ze,ye.width,ye.height,0,Le,qe,null));else if(y.isDataTexture)if($e.length>0){G&&Ee&&t.texStorage2D(i.TEXTURE_2D,Ue,ze,$e[0].width,$e[0].height);for(let be=0,de=$e.length;be<de;be++)Ce=$e[be],G?Re&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,Ce.width,Ce.height,Le,qe,Ce.data):t.texImage2D(i.TEXTURE_2D,be,ze,Ce.width,Ce.height,0,Le,qe,Ce.data);y.generateMipmaps=!1}else G?(Ee&&t.texStorage2D(i.TEXTURE_2D,Ue,ze,ye.width,ye.height),Re&&me(y,ye,Le,qe)):t.texImage2D(i.TEXTURE_2D,0,ze,ye.width,ye.height,0,Le,qe,ye.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){G&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,ze,$e[0].width,$e[0].height,ye.depth);for(let be=0,de=$e.length;be<de;be++)if(Ce=$e[be],y.format!==gn)if(Le!==null)if(G){if(Re)if(y.layerUpdates.size>0){const Fe=vh(Ce.width,Ce.height,y.format,y.type);for(const Ke of y.layerUpdates){const at=Ce.data.subarray(Ke*Fe/Ce.data.BYTES_PER_ELEMENT,(Ke+1)*Fe/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,Ke,Ce.width,Ce.height,1,Le,at)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,Ce.width,Ce.height,ye.depth,Le,Ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,be,ze,Ce.width,Ce.height,ye.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,Ce.width,Ce.height,ye.depth,Le,qe,Ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,be,ze,Ce.width,Ce.height,ye.depth,0,Le,qe,Ce.data)}else{G&&Ee&&t.texStorage2D(i.TEXTURE_2D,Ue,ze,$e[0].width,$e[0].height);for(let be=0,de=$e.length;be<de;be++)Ce=$e[be],y.format!==gn?Le!==null?G?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,be,0,0,Ce.width,Ce.height,Le,Ce.data):t.compressedTexImage2D(i.TEXTURE_2D,be,ze,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Re&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,Ce.width,Ce.height,Le,qe,Ce.data):t.texImage2D(i.TEXTURE_2D,be,ze,Ce.width,Ce.height,0,Le,qe,Ce.data)}else if(y.isDataArrayTexture)if(G){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,ze,ye.width,ye.height,ye.depth),Re)if(y.layerUpdates.size>0){const be=vh(ye.width,ye.height,y.format,y.type);for(const de of y.layerUpdates){const Fe=ye.data.subarray(de*be/ye.data.BYTES_PER_ELEMENT,(de+1)*be/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,ye.width,ye.height,1,Le,qe,Fe)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Le,qe,ye.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,ye.width,ye.height,ye.depth,0,Le,qe,ye.data);else if(y.isData3DTexture)G?(Ee&&t.texStorage3D(i.TEXTURE_3D,Ue,ze,ye.width,ye.height,ye.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Le,qe,ye.data)):t.texImage3D(i.TEXTURE_3D,0,ze,ye.width,ye.height,ye.depth,0,Le,qe,ye.data);else if(y.isFramebufferTexture){if(Ee)if(G)t.texStorage2D(i.TEXTURE_2D,Ue,ze,ye.width,ye.height);else{let be=ye.width,de=ye.height;for(let Fe=0;Fe<Ue;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,ze,be,de,0,Le,qe,null),be>>=1,de>>=1}}else if($e.length>0){if(G&&Ee){const be=ge($e[0]);t.texStorage2D(i.TEXTURE_2D,Ue,ze,be.width,be.height)}for(let be=0,de=$e.length;be<de;be++)Ce=$e[be],G?Re&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,Le,qe,Ce):t.texImage2D(i.TEXTURE_2D,be,ze,Le,qe,Ce);y.generateMipmaps=!1}else if(G){if(Ee){const be=ge(ye);t.texStorage2D(i.TEXTURE_2D,Ue,ze,be.width,be.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Le,qe,ye)}else t.texImage2D(i.TEXTURE_2D,0,ze,Le,qe,ye);g(y)&&p(ee),Ie.__version=ne.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function $(P,y,V){if(y.image.length!==6)return;const ee=H(P,y),ce=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+V);const ne=n.get(ce);if(ce.version!==ne.__version||ee===!0){t.activeTexture(i.TEXTURE0+V);const Ie=ot.getPrimaries(ot.workingColorSpace),we=y.colorSpace===yi?null:ot.getPrimaries(y.colorSpace),Ne=y.colorSpace===yi||Ie===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);const ke=y.isCompressedTexture||y.image[0].isCompressedTexture,ye=y.image[0]&&y.image[0].isDataTexture,Le=[];for(let de=0;de<6;de++)!ke&&!ye?Le[de]=v(y.image[de],!0,s.maxCubemapSize):Le[de]=ye?y.image[de].image:y.image[de],Le[de]=he(y,Le[de]);const qe=Le[0],ze=r.convert(y.format,y.colorSpace),Ce=r.convert(y.type),$e=x(y.internalFormat,ze,Ce,y.colorSpace),G=y.isVideoTexture!==!0,Ee=ne.__version===void 0||ee===!0,Re=ce.dataReady;let Ue=S(y,qe);Q(i.TEXTURE_CUBE_MAP,y);let be;if(ke){G&&Ee&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,$e,qe.width,qe.height);for(let de=0;de<6;de++){be=Le[de].mipmaps;for(let Fe=0;Fe<be.length;Fe++){const Ke=be[Fe];y.format!==gn?ze!==null?G?Re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe,0,0,Ke.width,Ke.height,ze,Ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe,$e,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe,0,0,Ke.width,Ke.height,ze,Ce,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe,$e,Ke.width,Ke.height,0,ze,Ce,Ke.data)}}}else{if(be=y.mipmaps,G&&Ee){be.length>0&&Ue++;const de=ge(Le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,$e,de.width,de.height)}for(let de=0;de<6;de++)if(ye){G?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Le[de].width,Le[de].height,ze,Ce,Le[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,$e,Le[de].width,Le[de].height,0,ze,Ce,Le[de].data);for(let Fe=0;Fe<be.length;Fe++){const at=be[Fe].image[de].image;G?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe+1,0,0,at.width,at.height,ze,Ce,at.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe+1,$e,at.width,at.height,0,ze,Ce,at.data)}}else{G?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ze,Ce,Le[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,$e,ze,Ce,Le[de]);for(let Fe=0;Fe<be.length;Fe++){const Ke=be[Fe];G?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe+1,0,0,ze,Ce,Ke.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe+1,$e,ze,Ce,Ke.image[de])}}}g(y)&&p(i.TEXTURE_CUBE_MAP),ne.__version=ce.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function ue(P,y,V,ee,ce,ne){const Ie=r.convert(V.format,V.colorSpace),we=r.convert(V.type),Ne=x(V.internalFormat,Ie,we,V.colorSpace),ke=n.get(y),ye=n.get(V);if(ye.__renderTarget=y,!ke.__hasExternalTextures){const Le=Math.max(1,y.width>>ne),qe=Math.max(1,y.height>>ne);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,ne,Ne,Le,qe,y.depth,0,Ie,we,null):t.texImage2D(ce,ne,Ne,Le,qe,0,Ie,we,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),le(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,ce,ye.__webglTexture,0,ve(y)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,ce,ye.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(P,y,V){if(i.bindRenderbuffer(i.RENDERBUFFER,P),y.depthBuffer){const ee=y.depthTexture,ce=ee&&ee.isDepthTexture?ee.type:null,ne=b(y.stencilBuffer,ce),Ie=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=ve(y);le(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,ne,y.width,y.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,ne,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ne,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,P)}else{const ee=y.textures;for(let ce=0;ce<ee.length;ce++){const ne=ee[ce],Ie=r.convert(ne.format,ne.colorSpace),we=r.convert(ne.type),Ne=x(ne.internalFormat,Ie,we,ne.colorSpace),ke=ve(y);V&&le(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Ne,y.width,y.height):le(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke,Ne,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(P,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=n.get(y.depthTexture);ee.__renderTarget=y,(!ee.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),I(y.depthTexture,0);const ce=ee.__webglTexture,ne=ve(y);if(y.depthTexture.format===ra)le(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(y.depthTexture.format===aa)le(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Me(P){const y=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==P.depthTexture){const ee=P.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ee){const ce=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ee.removeEventListener("dispose",ce)};ee.addEventListener("dispose",ce),y.__depthDisposeCallback=ce}y.__boundDepthTexture=ee}if(P.depthTexture&&!y.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const ee=P.texture.mipmaps;ee&&ee.length>0?fe(y.__webglFramebuffer[0],P):fe(y.__webglFramebuffer,P)}else if(V){y.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[ee]),y.__webglDepthbuffer[ee]===void 0)y.__webglDepthbuffer[ee]=i.createRenderbuffer(),Ae(y.__webglDepthbuffer[ee],P,!1);else{const ce=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=y.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ne)}}else{const ee=P.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ae(y.__webglDepthbuffer,P,!1);else{const ce=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(P,y,V){const ee=n.get(P);y!==void 0&&ue(ee.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Me(P)}function U(P){const y=P.texture,V=n.get(P),ee=n.get(y);P.addEventListener("dispose",A);const ce=P.textures,ne=P.isWebGLCubeRenderTarget===!0,Ie=ce.length>1;if(Ie||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=y.version,a.memory.textures++),ne){V.__webglFramebuffer=[];for(let we=0;we<6;we++)if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer[we]=[];for(let Ne=0;Ne<y.mipmaps.length;Ne++)V.__webglFramebuffer[we][Ne]=i.createFramebuffer()}else V.__webglFramebuffer[we]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer=[];for(let we=0;we<y.mipmaps.length;we++)V.__webglFramebuffer[we]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let we=0,Ne=ce.length;we<Ne;we++){const ke=n.get(ce[we]);ke.__webglTexture===void 0&&(ke.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&le(P)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let we=0;we<ce.length;we++){const Ne=ce[we];V.__webglColorRenderbuffer[we]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[we]);const ke=r.convert(Ne.format,Ne.colorSpace),ye=r.convert(Ne.type),Le=x(Ne.internalFormat,ke,ye,Ne.colorSpace,P.isXRRenderTarget===!0),qe=ve(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,Le,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,V.__webglColorRenderbuffer[we])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ae(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),Q(i.TEXTURE_CUBE_MAP,y);for(let we=0;we<6;we++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ne=0;Ne<y.mipmaps.length;Ne++)ue(V.__webglFramebuffer[we][Ne],P,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ne);else ue(V.__webglFramebuffer[we],P,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);g(y)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let we=0,Ne=ce.length;we<Ne;we++){const ke=ce[we],ye=n.get(ke);let Le=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Le=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Le,ye.__webglTexture),Q(Le,ke),ue(V.__webglFramebuffer,P,ke,i.COLOR_ATTACHMENT0+we,Le,0),g(ke)&&p(Le)}t.unbindTexture()}else{let we=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(we=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,ee.__webglTexture),Q(we,y),y.mipmaps&&y.mipmaps.length>0)for(let Ne=0;Ne<y.mipmaps.length;Ne++)ue(V.__webglFramebuffer[Ne],P,y,i.COLOR_ATTACHMENT0,we,Ne);else ue(V.__webglFramebuffer,P,y,i.COLOR_ATTACHMENT0,we,0);g(y)&&p(we),t.unbindTexture()}P.depthBuffer&&Me(P)}function ae(P){const y=P.textures;for(let V=0,ee=y.length;V<ee;V++){const ce=y[V];if(g(ce)){const ne=_(P),Ie=n.get(ce).__webglTexture;t.bindTexture(ne,Ie),p(ne),t.unbindTexture()}}}const te=[],Z=[];function se(P){if(P.samples>0){if(le(P)===!1){const y=P.textures,V=P.width,ee=P.height;let ce=i.COLOR_BUFFER_BIT;const ne=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(P),we=y.length>1;if(we)for(let ke=0;ke<y.length;ke++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);const Ne=P.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let ke=0;ke<y.length;ke++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),we){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[ke]);const ye=n.get(y[ke]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ye,0)}i.blitFramebuffer(0,0,V,ee,0,0,V,ee,ce,i.NEAREST),c===!0&&(te.length=0,Z.length=0,te.push(i.COLOR_ATTACHMENT0+ke),P.depthBuffer&&P.resolveDepthBuffer===!1&&(te.push(ne),Z.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),we)for(let ke=0;ke<y.length;ke++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[ke]);const ye=n.get(y[ke]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ve(P){return Math.min(s.maxSamples,P.samples)}function le(P){const y=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function xe(P){const y=a.render.frame;u.get(P)!==y&&(u.set(P,y),P.update())}function he(P,y){const V=P.colorSpace,ee=P.format,ce=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==tn&&V!==yi&&(ot.getTransfer(V)===mt?(ee!==gn||ce!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),y}function ge(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=D,this.setTexture2D=I,this.setTexture2DArray=C,this.setTexture3D=N,this.setTextureCube=O,this.rebindTextures=He,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=le}function wy(i,e){function t(n,s=yi){let r;const a=ot.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===Cf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xd)return i.BYTE;if(n===$d)return i.SHORT;if(n===ia)return i.UNSIGNED_SHORT;if(n===Rf)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===Nn)return i.HALF_FLOAT;if(n===Jd)return i.ALPHA;if(n===Zd)return i.RGB;if(n===gn)return i.RGBA;if(n===ra)return i.DEPTH_COMPONENT;if(n===aa)return i.DEPTH_STENCIL;if(n===ec)return i.RED;if(n===Lf)return i.RED_INTEGER;if(n===Qd)return i.RG;if(n===Df)return i.RG_INTEGER;if(n===If)return i.RGBA_INTEGER;if(n===So||n===Eo||n===To||n===Ao)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===So)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===So)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===Rl||n===Cl||n===Pl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ll||n===Dl||n===Il)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ll||n===Dl)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Il)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===kl||n===Ul||n===Nl||n===Fl||n===Ol||n===zl||n===Bl||n===Hl||n===Gl||n===Vl||n===Wl||n===ql||n===jl||n===Xl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ul)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ol)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ql)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$l||n===Kl||n===Yl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$l)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jl||n===Zl||n===Ql||n===ef)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ql)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ef)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const My=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Ey{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new vp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new gt({vertexShader:My,fragmentShader:Sy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new Fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ty extends mr{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,m=null;const v=typeof XRWebGLBinding<"u",g=new Ey,p={},_=t.getContextAttributes();let x=null,b=null;const S=[],T=[],A=new pe;let E=null;const M=new Zt;M.viewport=new rt;const w=new Zt;w.viewport=new rt;const L=[M,w],D=new Fv;let z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let $=S[q];return $===void 0&&($=new Dc,S[q]=$),$.getTargetRaySpace()},this.getControllerGrip=function(q){let $=S[q];return $===void 0&&($=new Dc,S[q]=$),$.getGripSpace()},this.getHand=function(q){let $=S[q];return $===void 0&&($=new Dc,S[q]=$),$.getHandSpace()};function I(q){const $=T.indexOf(q.inputSource);if($===-1)return;const ue=S[$];ue!==void 0&&(ue.update(q.inputSource,q.frame,l||a),ue.dispatchEvent({type:q.type,data:q.inputSource}))}function C(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",N);for(let q=0;q<S.length;q++){const $=T[q];$!==null&&(T[q]=null,S[q].disconnect($))}z=null,W=null,g.reset();for(const q in p)delete p[q];e.setRenderTarget(x),d=null,h=null,f=null,s=null,b=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",C),s.addEventListener("inputsourceschange",N),_.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,Ae=null,fe=null;_.depth&&(fe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=_.stencil?aa:ra,Ae=_.stencil?sa:qi);const Me={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Me),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new vn(h.textureWidth,h.textureHeight,{format:gn,type:On,depthTexture:new Vf(h.textureWidth,h.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const ue={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new vn(d.framebufferWidth,d.framebufferHeight,{format:gn,type:On,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),me.setContext(s),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function N(q){for(let $=0;$<q.removed.length;$++){const ue=q.removed[$],Ae=T.indexOf(ue);Ae>=0&&(T[Ae]=null,S[Ae].disconnect(ue))}for(let $=0;$<q.added.length;$++){const ue=q.added[$];let Ae=T.indexOf(ue);if(Ae===-1){for(let Me=0;Me<S.length;Me++)if(Me>=T.length){T.push(ue),Ae=Me;break}else if(T[Me]===null){T[Me]=ue,Ae=Me;break}if(Ae===-1)break}const fe=S[Ae];fe&&fe.connect(ue)}}const O=new k,F=new k;function B(q,$,ue){O.setFromMatrixPosition($.matrixWorld),F.setFromMatrixPosition(ue.matrixWorld);const Ae=O.distanceTo(F),fe=$.projectionMatrix.elements,Me=ue.projectionMatrix.elements,He=fe[14]/(fe[10]-1),U=fe[14]/(fe[10]+1),ae=(fe[9]+1)/fe[5],te=(fe[9]-1)/fe[5],Z=(fe[8]-1)/fe[0],se=(Me[8]+1)/Me[0],ve=He*Z,le=He*se,xe=Ae/(-Z+se),he=xe*-Z;if($.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(he),q.translateZ(xe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),fe[10]===-1)q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const ge=He+xe,P=U+xe,y=ve-he,V=le+(Ae-he),ee=ae*U/P*ge,ce=te*U/P*ge;q.projectionMatrix.makePerspective(y,V,ee,ce,ge,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function J(q,$){$===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices($.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let $=q.near,ue=q.far;g.texture!==null&&(g.depthNear>0&&($=g.depthNear),g.depthFar>0&&(ue=g.depthFar)),D.near=w.near=M.near=$,D.far=w.far=M.far=ue,(z!==D.near||W!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,W=D.far),D.layers.mask=q.layers.mask|6,M.layers.mask=D.layers.mask&3,w.layers.mask=D.layers.mask&5;const Ae=q.parent,fe=D.cameras;J(D,Ae);for(let Me=0;Me<fe.length;Me++)J(fe[Me],Ae);fe.length===2?B(D,M,w):D.projectionMatrix.copy(M.projectionMatrix),Q(q,D,Ae)};function Q(q,$,ue){ue===null?q.matrix.copy($.matrixWorld):(q.matrix.copy(ue.matrixWorld),q.matrix.invert(),q.matrix.multiply($.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=rr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(q){c=q,h!==null&&(h.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(q){return p[q]};let H=null;function X(q,$){if(u=$.getViewerPose(l||a),m=$,u!==null){const ue=u.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let Ae=!1;ue.length!==D.cameras.length&&(D.cameras.length=0,Ae=!0);for(let U=0;U<ue.length;U++){const ae=ue[U];let te=null;if(d!==null)te=d.getViewport(ae);else{const se=f.getViewSubImage(h,ae);te=se.viewport,U===0&&(e.setRenderTargetTextures(b,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(b))}let Z=L[U];Z===void 0&&(Z=new Zt,Z.layers.enable(U),Z.viewport=new rt,L[U]=Z),Z.matrix.fromArray(ae.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(ae.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(te.x,te.y,te.width,te.height),U===0&&(D.matrix.copy(Z.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ae===!0&&D.cameras.push(Z)}const fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const U=f.getDepthInformation(ue[0]);U&&U.isValid&&U.texture&&g.init(U,s.renderState)}if(fe&&fe.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let U=0;U<ue.length;U++){const ae=ue[U].camera;if(ae){let te=p[ae];te||(te=new vp,p[ae]=te);const Z=f.getCameraImage(ae);te.sourceTexture=Z}}}}for(let ue=0;ue<S.length;ue++){const Ae=T[ue],fe=S[ue];Ae!==null&&fe!==void 0&&fe.update(Ae,$,l||a)}H&&H(q,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),m=null}const me=new Pp;me.setAnimationLoop(X),this.setAnimationLoop=function(q){H=q},this.dispose=function(){}}}const Zi=new Qn,Ay=new Qe;function Ry(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,cp(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,x,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&d(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,_,x):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Gt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Gt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const _=e.get(p),x=_.envMap,b=_.envMapRotation;x&&(g.envMap.value=x,Zi.copy(b),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),g.envMapRotation.value.setFromMatrix4(Ay.makeRotationFromEuler(Zi)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=x*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Gt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cy(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,x){const b=x.program;n.uniformBlockBinding(_,b)}function l(_,x){let b=s[_.id];b===void 0&&(m(_),b=u(_),s[_.id]=b,_.addEventListener("dispose",g));const S=x.program;n.updateUBOMapping(_,S);const T=e.render.frame;r[_.id]!==T&&(h(_),r[_.id]=T)}function u(_){const x=f();_.__bindingPointIndex=x;const b=i.createBuffer(),S=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,b),b}function f(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){const x=s[_.id],b=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let T=0,A=b.length;T<A;T++){const E=Array.isArray(b[T])?b[T]:[b[T]];for(let M=0,w=E.length;M<w;M++){const L=E[M];if(d(L,T,M,S)===!0){const D=L.__offset,z=Array.isArray(L.value)?L.value:[L.value];let W=0;for(let I=0;I<z.length;I++){const C=z[I],N=v(C);typeof C=="number"||typeof C=="boolean"?(L.__data[0]=C,i.bufferSubData(i.UNIFORM_BUFFER,D+W,L.__data)):C.isMatrix3?(L.__data[0]=C.elements[0],L.__data[1]=C.elements[1],L.__data[2]=C.elements[2],L.__data[3]=0,L.__data[4]=C.elements[3],L.__data[5]=C.elements[4],L.__data[6]=C.elements[5],L.__data[7]=0,L.__data[8]=C.elements[6],L.__data[9]=C.elements[7],L.__data[10]=C.elements[8],L.__data[11]=0):(C.toArray(L.__data,W),W+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,x,b,S){const T=_.value,A=x+"_"+b;if(S[A]===void 0)return typeof T=="number"||typeof T=="boolean"?S[A]=T:S[A]=T.clone(),!0;{const E=S[A];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return S[A]=T,!0}else if(E.equals(T)===!1)return E.copy(T),!0}return!1}function m(_){const x=_.uniforms;let b=0;const S=16;for(let A=0,E=x.length;A<E;A++){const M=Array.isArray(x[A])?x[A]:[x[A]];for(let w=0,L=M.length;w<L;w++){const D=M[w],z=Array.isArray(D.value)?D.value:[D.value];for(let W=0,I=z.length;W<I;W++){const C=z[W],N=v(C),O=b%S,F=O%N.boundary,B=O+F;b+=F,B!==0&&S-B<N.storage&&(b+=S-B),D.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=b,b+=N.storage}}}const T=b%S;return T>0&&(b+=S-T),_.__size=b,_.__cache={},this}function v(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function g(_){const x=_.target;x.removeEventListener("dispose",g);const b=a.indexOf(x.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Py{constructor(e={}){const{canvas:t=sg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const _=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let S=!1;this._outputColorSpace=Dt;let T=0,A=0,E=null,M=-1,w=null;const L=new rt,D=new rt;let z=null;const W=new _e(0);let I=0,C=t.width,N=t.height,O=1,F=null,B=null;const J=new rt(0,0,C,N),Q=new rt(0,0,C,N);let H=!1;const X=new Hf;let me=!1,q=!1;const $=new Qe,ue=new k,Ae=new rt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Me=!1;function He(){return E===null?O:1}let U=n;function ae(R,j){return t.getContext(R,j)}try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Af}`),t.addEventListener("webglcontextlost",Re,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",be,!1),U===null){const j="webgl2";if(U=ae(j,R),U===null)throw ae(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let te,Z,se,ve,le,xe,he,ge,P,y,V,ee,ce,ne,Ie,we,Ne,ke,ye,Le,qe,ze,Ce,$e;function G(){te=new B1(U),te.init(),ze=new wy(U,te),Z=new I1(U,te,e,ze),se=new _y(U,te),Z.reversedDepthBuffer&&h&&se.buffers.depth.setReversed(!0),ve=new V1(U),le=new oy,xe=new yy(U,te,se,le,Z,ze,ve),he=new U1(b),ge=new z1(b),P=new Kv(U),Ce=new L1(U,P),y=new H1(U,P,ve,Ce),V=new q1(U,y,P,ve),ye=new W1(U,Z,xe),we=new k1(le),ee=new ay(b,he,ge,te,Z,Ce,we),ce=new Ry(b,le),ne=new ly,Ie=new my(te),ke=new P1(b,he,ge,se,V,d,c),Ne=new by(b,V,Z),$e=new Cy(U,ve,Z,se),Le=new D1(U,te,ve),qe=new G1(U,te,ve),ve.programs=ee.programs,b.capabilities=Z,b.extensions=te,b.properties=le,b.renderLists=ne,b.shadowMap=Ne,b.state=se,b.info=ve}G();const Ee=new Ty(b,U);this.xr=Ee,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const R=te.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=te.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(R){R!==void 0&&(O=R,this.setSize(C,N,!1))},this.getSize=function(R){return R.set(C,N)},this.setSize=function(R,j,ie=!0){if(Ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}C=R,N=j,t.width=Math.floor(R*O),t.height=Math.floor(j*O),ie===!0&&(t.style.width=R+"px",t.style.height=j+"px"),this.setViewport(0,0,R,j)},this.getDrawingBufferSize=function(R){return R.set(C*O,N*O).floor()},this.setDrawingBufferSize=function(R,j,ie){C=R,N=j,O=ie,t.width=Math.floor(R*ie),t.height=Math.floor(j*ie),this.setViewport(0,0,R,j)},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(J)},this.setViewport=function(R,j,ie,re){R.isVector4?J.set(R.x,R.y,R.z,R.w):J.set(R,j,ie,re),se.viewport(L.copy(J).multiplyScalar(O).round())},this.getScissor=function(R){return R.copy(Q)},this.setScissor=function(R,j,ie,re){R.isVector4?Q.set(R.x,R.y,R.z,R.w):Q.set(R,j,ie,re),se.scissor(D.copy(Q).multiplyScalar(O).round())},this.getScissorTest=function(){return H},this.setScissorTest=function(R){se.setScissorTest(H=R)},this.setOpaqueSort=function(R){F=R},this.setTransparentSort=function(R){B=R},this.getClearColor=function(R){return R.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(R=!0,j=!0,ie=!0){let re=0;if(R){let K=!1;if(E!==null){const Te=E.texture.format;K=Te===If||Te===Df||Te===Lf}if(K){const Te=E.texture.type,De=Te===On||Te===qi||Te===ia||Te===sa||Te===Cf||Te===Pf,Be=ke.getClearColor(),Oe=ke.getClearAlpha(),je=Be.r,Xe=Be.g,Ve=Be.b;De?(m[0]=je,m[1]=Xe,m[2]=Ve,m[3]=Oe,U.clearBufferuiv(U.COLOR,0,m)):(v[0]=je,v[1]=Xe,v[2]=Ve,v[3]=Oe,U.clearBufferiv(U.COLOR,0,v))}else re|=U.COLOR_BUFFER_BIT}j&&(re|=U.DEPTH_BUFFER_BIT),ie&&(re|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",be,!1),ke.dispose(),ne.dispose(),Ie.dispose(),le.dispose(),he.dispose(),ge.dispose(),V.dispose(),Ce.dispose(),$e.dispose(),ee.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",xn),Ee.removeEventListener("sessionend",Aa),ii.stop()};function Re(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const R=ve.autoReset,j=Ne.enabled,ie=Ne.autoUpdate,re=Ne.needsUpdate,K=Ne.type;G(),ve.autoReset=R,Ne.enabled=j,Ne.autoUpdate=ie,Ne.needsUpdate=re,Ne.type=K}function be(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function de(R){const j=R.target;j.removeEventListener("dispose",de),Fe(j)}function Fe(R){Ke(R),le.remove(R)}function Ke(R){const j=le.get(R).programs;j!==void 0&&(j.forEach(function(ie){ee.releaseProgram(ie)}),R.isShaderMaterial&&ee.releaseShaderCache(R))}this.renderBufferDirect=function(R,j,ie,re,K,Te){j===null&&(j=fe);const De=K.isMesh&&K.matrixWorld.determinant()<0,Be=Y(R,j,ie,re,K);se.setMaterial(re,De);let Oe=ie.index,je=1;if(re.wireframe===!0){if(Oe=y.getWireframeAttribute(ie),Oe===void 0)return;je=2}const Xe=ie.drawRange,Ve=ie.attributes.position;let st=Xe.start*je,pt=(Xe.start+Xe.count)*je;Te!==null&&(st=Math.max(st,Te.start*je),pt=Math.min(pt,(Te.start+Te.count)*je)),Oe!==null?(st=Math.max(st,0),pt=Math.min(pt,Oe.count)):Ve!=null&&(st=Math.max(st,0),pt=Math.min(pt,Ve.count));const Rt=pt-st;if(Rt<0||Rt===1/0)return;Ce.setup(K,re,Be,ie,Oe);let bt,vt=Le;if(Oe!==null&&(bt=P.get(Oe),vt=qe,vt.setIndex(bt)),K.isMesh)re.wireframe===!0?(se.setLineWidth(re.wireframeLinewidth*He()),vt.setMode(U.LINES)):vt.setMode(U.TRIANGLES);else if(K.isLine){let We=re.linewidth;We===void 0&&(We=1),se.setLineWidth(We*He()),K.isLineSegments?vt.setMode(U.LINES):K.isLineLoop?vt.setMode(U.LINE_LOOP):vt.setMode(U.LINE_STRIP)}else K.isPoints?vt.setMode(U.POINTS):K.isSprite&&vt.setMode(U.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)ua("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))vt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const We=K._multiDrawStarts,yt=K._multiDrawCounts,lt=K._multiDrawCount,cn=Oe?P.get(Oe).bytesPerElement:1,bs=le.get(re).currentProgram.getUniforms();for(let ln=0;ln<lt;ln++)bs.setValue(U,"_gl_DrawID",ln),vt.render(We[ln]/cn,yt[ln])}else if(K.isInstancedMesh)vt.renderInstances(st,Rt,K.count);else if(ie.isInstancedBufferGeometry){const We=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,yt=Math.min(ie.instanceCount,We);vt.renderInstances(st,Rt,yt)}else vt.render(st,Rt)};function at(R,j,ie){R.transparent===!0&&R.side===Tt&&R.forceSinglePass===!1?(R.side=Gt,R.needsUpdate=!0,vs(R,j,ie),R.side=Zn,R.needsUpdate=!0,vs(R,j,ie),R.side=Tt):vs(R,j,ie)}this.compile=function(R,j,ie=null){ie===null&&(ie=R),p=Ie.get(ie),p.init(j),x.push(p),ie.traverseVisible(function(K){K.isLight&&K.layers.test(j.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),R!==ie&&R.traverseVisible(function(K){K.isLight&&K.layers.test(j.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();const re=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Te=K.material;if(Te)if(Array.isArray(Te))for(let De=0;De<Te.length;De++){const Be=Te[De];at(Be,ie,K),re.add(Be)}else at(Te,ie,K),re.add(Te)}),p=x.pop(),re},this.compileAsync=function(R,j,ie=null){const re=this.compile(R,j,ie);return new Promise(K=>{function Te(){if(re.forEach(function(De){le.get(De).currentProgram.isReady()&&re.delete(De)}),re.size===0){K(R);return}setTimeout(Te,10)}te.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let it=null;function Rn(R){it&&it(R)}function xn(){ii.stop()}function Aa(){ii.start()}const ii=new Pp;ii.setAnimationLoop(Rn),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(R){it=R,Ee.setAnimationLoop(R),R===null?ii.stop():ii.start()},Ee.addEventListener("sessionstart",xn),Ee.addEventListener("sessionend",Aa),this.render=function(R,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(j),j=Ee.getCamera()),R.isScene===!0&&R.onBeforeRender(b,R,j,E),p=Ie.get(R,x.length),p.init(j),x.push(p),$.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),X.setFromProjectionMatrix($,Kn,j.reversedDepth),q=this.localClippingEnabled,me=we.init(this.clippingPlanes,q),g=ne.get(R,_.length),g.init(),_.push(g),Ee.enabled===!0&&Ee.isPresenting===!0){const Te=b.xr.getDepthSensingMesh();Te!==null&&si(Te,j,-1/0,b.sortObjects)}si(R,j,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(F,B),Me=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,Me&&ke.addToRenderList(g,R),this.info.render.frame++,me===!0&&we.beginShadows();const ie=p.state.shadowsArray;Ne.render(ie,R,j),me===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();const re=g.opaque,K=g.transmissive;if(p.setupLights(),j.isArrayCamera){const Te=j.cameras;if(K.length>0)for(let De=0,Be=Te.length;De<Be;De++){const Oe=Te[De];Ca(re,K,R,Oe)}Me&&ke.render(R);for(let De=0,Be=Te.length;De<Be;De++){const Oe=Te[De];Ra(g,R,Oe,Oe.viewport)}}else K.length>0&&Ca(re,K,R,j),Me&&ke.render(R),Ra(g,R,j);E!==null&&A===0&&(xe.updateMultisampleRenderTarget(E),xe.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(b,R,j),Ce.resetDefaultState(),M=-1,w=null,x.pop(),x.length>0?(p=x[x.length-1],me===!0&&we.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function si(R,j,ie,re){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)ie=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(j);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||X.intersectsSprite(R)){re&&Ae.setFromMatrixPosition(R.matrixWorld).applyMatrix4($);const De=V.update(R),Be=R.material;Be.visible&&g.push(R,De,Be,ie,Ae.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||X.intersectsObject(R))){const De=V.update(R),Be=R.material;if(re&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ae.copy(R.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Ae.copy(De.boundingSphere.center)),Ae.applyMatrix4(R.matrixWorld).applyMatrix4($)),Array.isArray(Be)){const Oe=De.groups;for(let je=0,Xe=Oe.length;je<Xe;je++){const Ve=Oe[je],st=Be[Ve.materialIndex];st&&st.visible&&g.push(R,De,st,ie,Ae.z,Ve)}}else Be.visible&&g.push(R,De,Be,ie,Ae.z,null)}}const Te=R.children;for(let De=0,Be=Te.length;De<Be;De++)si(Te[De],j,ie,re)}function Ra(R,j,ie,re){const K=R.opaque,Te=R.transmissive,De=R.transparent;p.setupLightsView(ie),me===!0&&we.setGlobalState(b.clippingPlanes,ie),re&&se.viewport(L.copy(re)),K.length>0&&ms(K,j,ie),Te.length>0&&ms(Te,j,ie),De.length>0&&ms(De,j,ie),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function Ca(R,j,ie,re){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[re.id]===void 0&&(p.state.transmissionRenderTarget[re.id]=new vn(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?Nn:On,minFilter:$n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));const Te=p.state.transmissionRenderTarget[re.id],De=re.viewport||L;Te.setSize(De.z*b.transmissionResolutionScale,De.w*b.transmissionResolutionScale);const Be=b.getRenderTarget(),Oe=b.getActiveCubeFace(),je=b.getActiveMipmapLevel();b.setRenderTarget(Te),b.getClearColor(W),I=b.getClearAlpha(),I<1&&b.setClearColor(16777215,.5),b.clear(),Me&&ke.render(ie);const Xe=b.toneMapping;b.toneMapping=Hi;const Ve=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),p.setupLightsView(re),me===!0&&we.setGlobalState(b.clippingPlanes,re),ms(R,ie,re),xe.updateMultisampleRenderTarget(Te),xe.updateRenderTargetMipmap(Te),te.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let pt=0,Rt=j.length;pt<Rt;pt++){const bt=j[pt],vt=bt.object,We=bt.geometry,yt=bt.material,lt=bt.group;if(yt.side===Tt&&vt.layers.test(re.layers)){const cn=yt.side;yt.side=Gt,yt.needsUpdate=!0,gs(vt,ie,re,We,yt,lt),yt.side=cn,yt.needsUpdate=!0,st=!0}}st===!0&&(xe.updateMultisampleRenderTarget(Te),xe.updateRenderTargetMipmap(Te))}b.setRenderTarget(Be,Oe,je),b.setClearColor(W,I),Ve!==void 0&&(re.viewport=Ve),b.toneMapping=Xe}function ms(R,j,ie){const re=j.isScene===!0?j.overrideMaterial:null;for(let K=0,Te=R.length;K<Te;K++){const De=R[K],Be=De.object,Oe=De.geometry,je=De.group;let Xe=De.material;Xe.allowOverride===!0&&re!==null&&(Xe=re),Be.layers.test(ie.layers)&&gs(Be,j,ie,Oe,Xe,je)}}function gs(R,j,ie,re,K,Te){R.onBeforeRender(b,j,ie,re,K,Te),R.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(b,j,ie,re,R,Te),K.transparent===!0&&K.side===Tt&&K.forceSinglePass===!1?(K.side=Gt,K.needsUpdate=!0,b.renderBufferDirect(ie,j,re,K,R,Te),K.side=Zn,K.needsUpdate=!0,b.renderBufferDirect(ie,j,re,K,R,Te),K.side=Tt):b.renderBufferDirect(ie,j,re,K,R,Te),R.onAfterRender(b,j,ie,re,K,Te)}function vs(R,j,ie){j.isScene!==!0&&(j=fe);const re=le.get(R),K=p.state.lights,Te=p.state.shadowsArray,De=K.state.version,Be=ee.getParameters(R,K.state,Te,j,ie),Oe=ee.getProgramCacheKey(Be);let je=re.programs;re.environment=R.isMeshStandardMaterial?j.environment:null,re.fog=j.fog,re.envMap=(R.isMeshStandardMaterial?ge:he).get(R.envMap||re.environment),re.envMapRotation=re.environment!==null&&R.envMap===null?j.environmentRotation:R.envMapRotation,je===void 0&&(R.addEventListener("dispose",de),je=new Map,re.programs=je);let Xe=je.get(Oe);if(Xe!==void 0){if(re.currentProgram===Xe&&re.lightsStateVersion===De)return _r(R,Be),Xe}else Be.uniforms=ee.getUniforms(R),R.onBeforeCompile(Be,b),Xe=ee.acquireProgram(Be,Oe),je.set(Oe,Xe),re.uniforms=Be.uniforms;const Ve=re.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ve.clippingPlanes=we.uniform),_r(R,Be),re.needsLights=Se(R),re.lightsStateVersion=De,re.needsLights&&(Ve.ambientLightColor.value=K.state.ambient,Ve.lightProbe.value=K.state.probe,Ve.directionalLights.value=K.state.directional,Ve.directionalLightShadows.value=K.state.directionalShadow,Ve.spotLights.value=K.state.spot,Ve.spotLightShadows.value=K.state.spotShadow,Ve.rectAreaLights.value=K.state.rectArea,Ve.ltc_1.value=K.state.rectAreaLTC1,Ve.ltc_2.value=K.state.rectAreaLTC2,Ve.pointLights.value=K.state.point,Ve.pointLightShadows.value=K.state.pointShadow,Ve.hemisphereLights.value=K.state.hemi,Ve.directionalShadowMap.value=K.state.directionalShadowMap,Ve.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ve.spotShadowMap.value=K.state.spotShadowMap,Ve.spotLightMatrix.value=K.state.spotLightMatrix,Ve.spotLightMap.value=K.state.spotLightMap,Ve.pointShadowMap.value=K.state.pointShadowMap,Ve.pointShadowMatrix.value=K.state.pointShadowMatrix),re.currentProgram=Xe,re.uniformsList=null,Xe}function Ci(R){if(R.uniformsList===null){const j=R.currentProgram.getUniforms();R.uniformsList=Ro.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function _r(R,j){const ie=le.get(R);ie.outputColorSpace=j.outputColorSpace,ie.batching=j.batching,ie.batchingColor=j.batchingColor,ie.instancing=j.instancing,ie.instancingColor=j.instancingColor,ie.instancingMorph=j.instancingMorph,ie.skinning=j.skinning,ie.morphTargets=j.morphTargets,ie.morphNormals=j.morphNormals,ie.morphColors=j.morphColors,ie.morphTargetsCount=j.morphTargetsCount,ie.numClippingPlanes=j.numClippingPlanes,ie.numIntersection=j.numClipIntersection,ie.vertexAlphas=j.vertexAlphas,ie.vertexTangents=j.vertexTangents,ie.toneMapping=j.toneMapping}function Y(R,j,ie,re,K){j.isScene!==!0&&(j=fe),xe.resetTextureUnits();const Te=j.fog,De=re.isMeshStandardMaterial?j.environment:null,Be=E===null?b.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:tn,Oe=(re.isMeshStandardMaterial?ge:he).get(re.envMap||De),je=re.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Xe=!!ie.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Ve=!!ie.morphAttributes.position,st=!!ie.morphAttributes.normal,pt=!!ie.morphAttributes.color;let Rt=Hi;re.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Rt=b.toneMapping);const bt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,vt=bt!==void 0?bt.length:0,We=le.get(re),yt=p.state.lights;if(me===!0&&(q===!0||R!==w)){const $t=R===w&&re.id===M;we.setState(re,R,$t)}let lt=!1;re.version===We.__version?(We.needsLights&&We.lightsStateVersion!==yt.state.version||We.outputColorSpace!==Be||K.isBatchedMesh&&We.batching===!1||!K.isBatchedMesh&&We.batching===!0||K.isBatchedMesh&&We.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&We.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&We.instancing===!1||!K.isInstancedMesh&&We.instancing===!0||K.isSkinnedMesh&&We.skinning===!1||!K.isSkinnedMesh&&We.skinning===!0||K.isInstancedMesh&&We.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&We.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&We.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&We.instancingMorph===!1&&K.morphTexture!==null||We.envMap!==Oe||re.fog===!0&&We.fog!==Te||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==we.numPlanes||We.numIntersection!==we.numIntersection)||We.vertexAlphas!==je||We.vertexTangents!==Xe||We.morphTargets!==Ve||We.morphNormals!==st||We.morphColors!==pt||We.toneMapping!==Rt||We.morphTargetsCount!==vt)&&(lt=!0):(lt=!0,We.__version=re.version);let cn=We.currentProgram;lt===!0&&(cn=vs(re,j,K));let bs=!1,ln=!1,yr=!1;const wt=cn.getUniforms(),_n=We.uniforms;if(se.useProgram(cn.program)&&(bs=!0,ln=!0,yr=!0),re.id!==M&&(M=re.id,ln=!0),bs||w!==R){se.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),wt.setValue(U,"projectionMatrix",R.projectionMatrix),wt.setValue(U,"viewMatrix",R.matrixWorldInverse);const nn=wt.map.cameraPosition;nn!==void 0&&nn.setValue(U,ue.setFromMatrixPosition(R.matrixWorld)),Z.logarithmicDepthBuffer&&wt.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&wt.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,ln=!0,yr=!0)}if(K.isSkinnedMesh){wt.setOptional(U,K,"bindMatrix"),wt.setOptional(U,K,"bindMatrixInverse");const $t=K.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),wt.setValue(U,"boneTexture",$t.boneTexture,xe))}K.isBatchedMesh&&(wt.setOptional(U,K,"batchingTexture"),wt.setValue(U,"batchingTexture",K._matricesTexture,xe),wt.setOptional(U,K,"batchingIdTexture"),wt.setValue(U,"batchingIdTexture",K._indirectTexture,xe),wt.setOptional(U,K,"batchingColorTexture"),K._colorsTexture!==null&&wt.setValue(U,"batchingColorTexture",K._colorsTexture,xe));const yn=ie.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&ye.update(K,ie,cn),(ln||We.receiveShadow!==K.receiveShadow)&&(We.receiveShadow=K.receiveShadow,wt.setValue(U,"receiveShadow",K.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(_n.envMap.value=Oe,_n.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&j.environment!==null&&(_n.envMapIntensity.value=j.environmentIntensity),ln&&(wt.setValue(U,"toneMappingExposure",b.toneMappingExposure),We.needsLights&&oe(_n,yr),Te&&re.fog===!0&&ce.refreshFogUniforms(_n,Te),ce.refreshMaterialUniforms(_n,re,O,N,p.state.transmissionRenderTarget[R.id]),Ro.upload(U,Ci(We),_n,xe)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Ro.upload(U,Ci(We),_n,xe),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&wt.setValue(U,"center",K.center),wt.setValue(U,"modelViewMatrix",K.modelViewMatrix),wt.setValue(U,"normalMatrix",K.normalMatrix),wt.setValue(U,"modelMatrix",K.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){const $t=re.uniformsGroups;for(let nn=0,ac=$t.length;nn<ac;nn++){const ji=$t[nn];$e.update(ji,cn),$e.bind(ji,cn)}}return cn}function oe(R,j){R.ambientLightColor.needsUpdate=j,R.lightProbe.needsUpdate=j,R.directionalLights.needsUpdate=j,R.directionalLightShadows.needsUpdate=j,R.pointLights.needsUpdate=j,R.pointLightShadows.needsUpdate=j,R.spotLights.needsUpdate=j,R.spotLightShadows.needsUpdate=j,R.rectAreaLights.needsUpdate=j,R.hemisphereLights.needsUpdate=j}function Se(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,j,ie){const re=le.get(R);re.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),le.get(R.texture).__webglTexture=j,le.get(R.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ie,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,j){const ie=le.get(R);ie.__webglFramebuffer=j,ie.__useDefaultFramebuffer=j===void 0};const ct=U.createFramebuffer();this.setRenderTarget=function(R,j=0,ie=0){E=R,T=j,A=ie;let re=!0,K=null,Te=!1,De=!1;if(R){const Oe=le.get(R);if(Oe.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(U.FRAMEBUFFER,null),re=!1;else if(Oe.__webglFramebuffer===void 0)xe.setupRenderTarget(R);else if(Oe.__hasExternalTextures)xe.rebindTextures(R,le.get(R.texture).__webglTexture,le.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ve=R.depthTexture;if(Oe.__boundDepthTexture!==Ve){if(Ve!==null&&le.has(Ve)&&(R.width!==Ve.image.width||R.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(R)}}const je=R.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(De=!0);const Xe=le.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xe[j])?K=Xe[j][ie]:K=Xe[j],Te=!0):R.samples>0&&xe.useMultisampledRTT(R)===!1?K=le.get(R).__webglMultisampledFramebuffer:Array.isArray(Xe)?K=Xe[ie]:K=Xe,L.copy(R.viewport),D.copy(R.scissor),z=R.scissorTest}else L.copy(J).multiplyScalar(O).floor(),D.copy(Q).multiplyScalar(O).floor(),z=H;if(ie!==0&&(K=ct),se.bindFramebuffer(U.FRAMEBUFFER,K)&&re&&se.drawBuffers(R,K),se.viewport(L),se.scissor(D),se.setScissorTest(z),Te){const Oe=le.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+j,Oe.__webglTexture,ie)}else if(De){const Oe=j;for(let je=0;je<R.textures.length;je++){const Xe=le.get(R.textures[je]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+je,Xe.__webglTexture,ie,Oe)}}else if(R!==null&&ie!==0){const Oe=le.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Oe.__webglTexture,ie)}M=-1},this.readRenderTargetPixels=function(R,j,ie,re,K,Te,De,Be=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=le.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&De!==void 0&&(Oe=Oe[De]),Oe){se.bindFramebuffer(U.FRAMEBUFFER,Oe);try{const je=R.textures[Be],Xe=je.format,Ve=je.type;if(!Z.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=R.width-re&&ie>=0&&ie<=R.height-K&&(R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Be),U.readPixels(j,ie,re,K,ze.convert(Xe),ze.convert(Ve),Te))}finally{const je=E!==null?le.get(E).__webglFramebuffer:null;se.bindFramebuffer(U.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(R,j,ie,re,K,Te,De,Be=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=le.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&De!==void 0&&(Oe=Oe[De]),Oe)if(j>=0&&j<=R.width-re&&ie>=0&&ie<=R.height-K){se.bindFramebuffer(U.FRAMEBUFFER,Oe);const je=R.textures[Be],Xe=je.format,Ve=je.type;if(!Z.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const st=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,st),U.bufferData(U.PIXEL_PACK_BUFFER,Te.byteLength,U.STREAM_READ),R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Be),U.readPixels(j,ie,re,K,ze.convert(Xe),ze.convert(Ve),0);const pt=E!==null?le.get(E).__webglFramebuffer:null;se.bindFramebuffer(U.FRAMEBUFFER,pt);const Rt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await rg(U,Rt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,st),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Te),U.deleteBuffer(st),U.deleteSync(Rt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,j=null,ie=0){const re=Math.pow(2,-ie),K=Math.floor(R.image.width*re),Te=Math.floor(R.image.height*re),De=j!==null?j.x:0,Be=j!==null?j.y:0;xe.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,ie,0,0,De,Be,K,Te),se.unbindTexture()};const Ye=U.createFramebuffer(),Ct=U.createFramebuffer();this.copyTextureToTexture=function(R,j,ie=null,re=null,K=0,Te=null){Te===null&&(K!==0?(ua("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=K,K=0):Te=0);let De,Be,Oe,je,Xe,Ve,st,pt,Rt;const bt=R.isCompressedTexture?R.mipmaps[Te]:R.image;if(ie!==null)De=ie.max.x-ie.min.x,Be=ie.max.y-ie.min.y,Oe=ie.isBox3?ie.max.z-ie.min.z:1,je=ie.min.x,Xe=ie.min.y,Ve=ie.isBox3?ie.min.z:0;else{const yn=Math.pow(2,-K);De=Math.floor(bt.width*yn),Be=Math.floor(bt.height*yn),R.isDataArrayTexture?Oe=bt.depth:R.isData3DTexture?Oe=Math.floor(bt.depth*yn):Oe=1,je=0,Xe=0,Ve=0}re!==null?(st=re.x,pt=re.y,Rt=re.z):(st=0,pt=0,Rt=0);const vt=ze.convert(j.format),We=ze.convert(j.type);let yt;j.isData3DTexture?(xe.setTexture3D(j,0),yt=U.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(xe.setTexture2DArray(j,0),yt=U.TEXTURE_2D_ARRAY):(xe.setTexture2D(j,0),yt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,j.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,j.unpackAlignment);const lt=U.getParameter(U.UNPACK_ROW_LENGTH),cn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),bs=U.getParameter(U.UNPACK_SKIP_PIXELS),ln=U.getParameter(U.UNPACK_SKIP_ROWS),yr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,bt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,bt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,je),U.pixelStorei(U.UNPACK_SKIP_ROWS,Xe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ve);const wt=R.isDataArrayTexture||R.isData3DTexture,_n=j.isDataArrayTexture||j.isData3DTexture;if(R.isDepthTexture){const yn=le.get(R),$t=le.get(j),nn=le.get(yn.__renderTarget),ac=le.get($t.__renderTarget);se.bindFramebuffer(U.READ_FRAMEBUFFER,nn.__webglFramebuffer),se.bindFramebuffer(U.DRAW_FRAMEBUFFER,ac.__webglFramebuffer);for(let ji=0;ji<Oe;ji++)wt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,le.get(R).__webglTexture,K,Ve+ji),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,le.get(j).__webglTexture,Te,Rt+ji)),U.blitFramebuffer(je,Xe,De,Be,st,pt,De,Be,U.DEPTH_BUFFER_BIT,U.NEAREST);se.bindFramebuffer(U.READ_FRAMEBUFFER,null),se.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||le.has(R)){const yn=le.get(R),$t=le.get(j);se.bindFramebuffer(U.READ_FRAMEBUFFER,Ye),se.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ct);for(let nn=0;nn<Oe;nn++)wt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yn.__webglTexture,K,Ve+nn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yn.__webglTexture,K),_n?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$t.__webglTexture,Te,Rt+nn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,$t.__webglTexture,Te),K!==0?U.blitFramebuffer(je,Xe,De,Be,st,pt,De,Be,U.COLOR_BUFFER_BIT,U.NEAREST):_n?U.copyTexSubImage3D(yt,Te,st,pt,Rt+nn,je,Xe,De,Be):U.copyTexSubImage2D(yt,Te,st,pt,je,Xe,De,Be);se.bindFramebuffer(U.READ_FRAMEBUFFER,null),se.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else _n?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(yt,Te,st,pt,Rt,De,Be,Oe,vt,We,bt.data):j.isCompressedArrayTexture?U.compressedTexSubImage3D(yt,Te,st,pt,Rt,De,Be,Oe,vt,bt.data):U.texSubImage3D(yt,Te,st,pt,Rt,De,Be,Oe,vt,We,bt):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Te,st,pt,De,Be,vt,We,bt.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Te,st,pt,bt.width,bt.height,vt,bt.data):U.texSubImage2D(U.TEXTURE_2D,Te,st,pt,De,Be,vt,We,bt);U.pixelStorei(U.UNPACK_ROW_LENGTH,lt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,cn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,bs),U.pixelStorei(U.UNPACK_SKIP_ROWS,ln),U.pixelStorei(U.UNPACK_SKIP_IMAGES,yr),Te===0&&j.generateMipmaps&&U.generateMipmap(yt),se.unbindTexture()},this.initRenderTarget=function(R){le.get(R).__webglFramebuffer===void 0&&xe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?xe.setTextureCube(R,0):R.isData3DTexture?xe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?xe.setTexture2DArray(R,0):xe.setTexture2D(R,0),se.unbindTexture()},this.resetState=function(){T=0,A=0,E=null,se.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}const Co={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ps{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ly=new ic(-1,1,1,-1,0,1);class Dy extends ut{constructor(){super(),this.setAttribute("position",new Ge([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ge([0,2,0,0,2,0],2))}}const Iy=new Dy;class rc{constructor(e){this._mesh=new Ze(Iy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ly)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ky extends ps{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof gt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Go.clone(e.uniforms),this.material=new gt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new rc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Hh extends ps{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Uy extends ps{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Ny{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new pe);this._width=n.width,this._height=n.height,t=new vn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Nn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ky(Co),this.copyPass.material.blending=Mi,this.clock=new Ov}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Hh!==void 0&&(a instanceof Hh?n=!0:a instanceof Uy&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Fy extends ps{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new _e}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const Oy={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new _e(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ur extends ps{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new pe(e.x,e.y):new pe(256,256),this.clearColor=new _e(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new vn(r,a,{type:Nn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new vn(r,a,{type:Nn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const h=new vn(r,a,{type:Nn});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}const o=Oy;this.highPassUniforms=Go.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new pe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Go.clone(Co.uniforms),this.blendMaterial=new gt({uniforms:this.copyUniforms,vertexShader:Co.vertexShader,fragmentShader:Co.fragmentShader,blending:Oo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new _e,this._oldClearAlpha=1,this._basic=new kt,this._fsQuad=new rc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new pe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=ur.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=ur.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new gt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new pe(.5,.5)},direction:{value:new pe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new gt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}ur.BlurDirectionX=new pe(1,0);ur.BlurDirectionY=new pe(0,1);const Up=`
  vec3 candy(vec3 c) {
    c *= 1.2; c = max(vec3(0.), mix(vec3(dot(c, vec3(.25, .6, .15))), c, 1.48));
    float peak = max(c.r, max(c.g, c.b)), to = peak < .72 ? peak : .72 + .28 * (1. - exp(-(peak - .72) / .6));
    c *= to / max(peak, 1e-4); return mix(c, c * c * (3. - 2. * c), .26);
  }
`;Je.tonemapping_pars_fragment=Je.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",Up+"vec3 CustomToneMapping( vec3 color ) { return candy( color * toneMappingExposure ); }");class zy extends ps{constructor(){super(),this.surge=this.fever=0,this.material=new gt({toneMapped:!1,depthTest:!1,depthWrite:!1,uniforms:{map:{value:null},aspect:{value:1},surge:{value:0},fever:{value:0}},vertexShader:"varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`varying vec2 at; uniform sampler2D map; uniform float aspect, surge, fever; ${Up}
        float speck(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
        void main() {
          vec2 middle = vec2(.5, .56), d = at - middle; float r = length(d * vec2(aspect, 1.) / max(1., aspect * .62));
          float pull = smoothstep(.3, 1.05, r) * .15 * surge; vec3 c;
          if (pull < .002) c = texture2D(map, at).rgb;
          else {
            c = vec3(0.); float jitter = speck(gl_FragCoord.xy), split = pull * .04;
            for (int i = 0; i < 9; i++) {
              vec2 q = d * (1. - (float(i) + jitter) / 9. * pull);
              c += vec3(texture2D(map, middle + q * (1. + split)).r, texture2D(map, middle + q).g, texture2D(map, middle + q * (1. - split)).b);
            }
            c /= 9.;
          }
          float rim = smoothstep(.55, 1.25, r);
          c += mix(vec3(1., .45, 0.), vec3(1., .05, .32), smoothstep(-.35, .35, d.x)) * rim * rim * .2 * surge;
          // Fever wraps the picture in a rainbow.
          vec3 party = .5 + .5 * cos(6.28318 * (atan(d.y, d.x) / 6.28318 + vec3(0., .33, .67))); c += party * smoothstep(.5, 1.15, r) * .2 * fever;
          gl_FragColor = vec4(candy(c), 1.);
          #include <colorspace_fragment>
        }`}),this.quad=new rc(this.material)}setSize(e,t){this.material.uniforms.aspect.value=e/t}render(e,t,n){const s=this.material.uniforms;s.map.value=n.texture,s.surge.value=this.surge,s.fever.value=this.fever,e.setRenderTarget(this.renderToScreen?null:t),this.quad.render(e)}dispose(){this.material.dispose(),this.quad.dispose()}}const Gh="varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0., 1.); }",Vh=`
  varying vec2 at; uniform highp sampler2D depth; uniform vec2 range, lens;
  float away(vec2 p) { float z = textureLod(depth, p, 0.).r; return range.x * range.y / (range.y - z * (range.y - range.x)); }
  vec3 spot(vec2 p, float z) { return vec3((p * 2. - 1.) * lens * z, z); }
`;class By extends ps{constructor(){super(),this.needsSwap=!0,this.camera=null;const e={depth:{value:null},range:{value:new pe(.1,1e3)},lens:{value:new pe(1,1)},pixel:{value:new pe}};this.target=new vn(1,1,{depthBuffer:!1,type:Nn}),this.find=new gt({uniforms:e,vertexShader:Gh,fragmentShader:`${Vh} uniform vec2 pixel;
        void main() {
          float z = away(at); if (z > 170.) { gl_FragColor = vec4(1., z, 0., 1.); return; }
          vec3 p = spot(at, z);
          vec2 x = vec2(pixel.x, 0.), y = vec2(0., pixel.y);
          vec3 r = spot(at + x, away(at + x)) - p, l = p - spot(at - x, away(at - x));
          vec3 u = spot(at + y, away(at + y)) - p, d = p - spot(at - y, away(at - y));
          vec3 n = normalize(cross(abs(u.z) < abs(d.z) ? u : d, abs(r.z) < abs(l.z) ? r : l));
          if (dot(n, p) > 0.) n = -n;
          float turn = 6.28318 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
          // Look about a hand's width out near the disc, and metres out at the cliffs.
          float reach = mix(.9, 5., smoothstep(8., 90., z)); float wide = min(.16, reach / (z * lens.y) * .5), sum = 0.;
          for (int i = 0; i < 12; i++) {
            float t = (float(i) + .5) / 12.; float a = turn + t * 6.28318 * 3.; vec2 q = at + vec2(cos(a) * lens.y / lens.x, sin(a)) * wide * t;
            vec3 v = spot(q, away(q)) - p; float s = dot(v, v);
            sum += max(0., dot(v, n) / sqrt(s + .0001) - .12) * smoothstep(reach * reach * 1.4, 0., s);
          }
          float shade = clamp(1. - sum / 12. * 2.1, 0., 1.);
          gl_FragColor = vec4(mix(shade, 1., smoothstep(90., 170., z)), z, 0., 1.);
        }`}),this.apply=new gt({uniforms:{...e,picture:{value:null},shade:{value:this.target.texture}},vertexShader:Gh,fragmentShader:`${Vh} uniform sampler2D picture, shade; uniform vec2 pixel;
        void main() {
          vec4 c = texture2D(picture, at); float z = away(at), sum = 0., all = 0.;
          for (int y = -2; y <= 1; y++) for (int x = -2; x <= 1; x++) {
            vec2 s = texture2D(shade, at + (vec2(x, y) + .5) * pixel).rg; float w = exp(-abs(s.g - z) / (.04 * z + .05));
            sum += s.r * w; all += w; }
          float k = all > .01 ? sum / all : 1.;
          // Creases keep a little of their own colour instead of going grey.
          c.rgb *= mix(vec3(.16, .13, .2) + .25 * c.rgb / max(.2, max(c.r, max(c.g, c.b))), vec3(1.), k);
          gl_FragColor = c;
        }`}),this.quad=new rc}setSize(e,t){const n=Math.max(1,Math.round(e/2)),s=Math.max(1,Math.round(t/2));this.target.setSize(n,s),this.find.uniforms.pixel.value.set(1/n,1/s)}render(e,t,n){const{find:s,apply:r,camera:a,quad:o}=this;s.uniforms.depth.value=n.depthTexture,s.uniforms.range.value.set(a.near,a.far);const c=Math.tan(a.fov*Math.PI/360);s.uniforms.lens.value.set(c*a.aspect,c),r.uniforms.picture.value=n.texture,o.material=s,e.setRenderTarget(this.target),o.render(e),o.material=r,e.setRenderTarget(this.renderToScreen?null:t),o.render(e)}dispose(){this.target.dispose(),this.find.dispose(),this.apply.dispose(),this.quad.dispose()}}function Hy(i,e,t){const n=t.quality==="low",s=new Py({canvas:i,context:e});s.toneMapping=Wd,s.info.autoReset=!1;const r=new up;r.background=new _e(8445695),r.fog=new Ff(12380671,110,430);const a=new Cp(16773324,2.5);a.castShadow=s.shadowMap.enabled=!n,s.shadowMap.type=Gd,a.shadow.mapSize.setScalar(2048),Object.assign(a.shadow.camera,{left:-26,right:26,top:30,bottom:-26,near:.4,far:118}),a.shadow.camera.updateProjectionMatrix(),a.shadow.normalBias=.03,a.shadow.bias=-2e-4,a.shadow.intensity=.72,r.add(a,a.target);let o,c,l,u,f;n||(o=new Ny(s,new vn(1,1,{type:Nn,samples:4,depthTexture:new Vf(1,1,qi)})),c=new Fy(r,null),l=new ur(new pe(1,1),.36,.55,.95),u=new By,o.addPass(c),o.addPass(u),o.addPass(l),f=new zy,o.addPass(f));const h=[];function d(p){const _=performance.now()+4;for(;h.length&&performance.now()<_;){const x=h[0];if(x.maps.length)s.initTexture(x.maps.pop());else if(x.crew)if(x.ready)h.shift(),x.done();else return;else{x.crew=new Bt().add(...x.meshes);const b=s.getRenderTarget();s.setRenderTarget(o?.readBuffer??null),s.compileAsync(x.crew,p,r).then(()=>x.ready=!0),s.setRenderTarget(b);return}}}let m="new";function v(p){if(m==="new"){m="busy";const _=s.getRenderTarget();s.setRenderTarget(o?.readBuffer??null),s.compileAsync(r,p).then(()=>m="ready",()=>m="ready"),s.setRenderTarget(_)}return m==="ready"}let g;return{prepared:v,admit(p,_){const x=new Set;for(const{material:b}of p)for(const S of[b.map,b.normalMap,b.aoMap,b.roughnessMap,b.metalnessMap])S&&x.add(S);h.push({meshes:p,maps:[...x],done:_})},gpu:s,scene:r,light(p,_,x,b){const S=Math.round((p+9)/2)*2;a.target.position.set(0,0,-S),a.position.copy(a.target.position).addScaledVector(_,62),a.color.copy(x),a.intensity=b},resize(p,_,x){const b=[p,_,x].join();g!==b&&(g=b,s.setPixelRatio(x),s.setSize(p,_,!1),o?.setPixelRatio(x),o?.setSize(p,_))},warm(p){const _=[];r.traverse(x=>{_.push([x,x.visible,x.count,x.frustumCulled]),x.visible=!0,x.isInstancedMesh&&!x.count&&(x.count=1),x.isMesh&&(x.frustumCulled=!1)}),this.render(p);for(const[x,b,S,T]of _)x.visible=b,x.isInstancedMesh&&(x.count=S),x.frustumCulled=T},render(p,_=0,x=0){if(s.info.reset(),d(p),!o)return s.render(r,p);c.camera=u.camera=p,f.surge=_,f.fever=x,o.render()},dispose(){h.length=0,a.shadow.dispose(),l?.dispose(),u?.dispose(),f?.dispose(),o?.dispose(),s.dispose()}}}const En=[{id:"course",ground:["grass",5.5,"grass",9],path:["grass",4.2],sky:[3112934,7780599,14216956],sun:16774872,light:16773592,power:3,fill:.85,fog:[150,520],floor:[5216821,7321668,3964716],road:[8177227,6927679,16777215],rail:16777215,hoops:[16762911,15220783],wild:.5,clouds:1},{id:"forest",ground:["moss",6.5,"moss",8],path:["deck",7],kerb:["bark",2.6,.34,1.15],sky:[4169648,10476724,15332560],sun:16774064,light:16772792,power:2.5,fill:.6,fog:[45,250],floor:[3100450,5009456,5981479],road:[9067832,7095593,13081187],rail:8015661,hoops:[16751918,4182410],wild:1.15,clouds:.25},{id:"canyon",ground:["sand",8,"cliff",15],path:["slab",11],kerb:["cliff",5,.95,1.9],sky:[2066136,8177898,16768942],sun:16773312,light:16767392,power:3.3,fill:.7,fog:[110,420],floor:[13129772,15305285,10238754],road:[14852706,13205574,16507056],rail:11029032,hoops:[1685705,16765499],wild:1.5,clouds:.45},{id:"glacier",ground:["snow",11,"ice",17],path:["ice",13],kerb:["snow",6,.8,2],sky:[863334,4165577,12577525],sun:16777215,light:15004927,power:2.6,fill:.95,fog:[80,360],floor:[14676987,10475246,4166598],road:[9428212,13169403,16777215],rail:6079722,hoops:[16734858,4021247],wild:1.5,aurora:1,stars:.35},{id:"volcano",ground:["basalt",12,"basalt",15],path:["tiles",8],kerb:["basalt",5,.95,1.9],sky:[1708070,7021622,16747077],sun:16747068,light:16768458,power:2.9,fill:.8,fog:[90,380],floor:[2826788,4864569,16742940],road:[3813168,5522239,16747052],rail:16742940,railGlow:1.1,hoops:[16761375,14688314],wild:1.8,clouds:.8},{id:"storm",ground:["pier",8,"pier",8],path:["pier",7],kerb:["bark",3,.16,1],sky:[857893,2900568,8231077],sun:13624044,light:12375786,power:2.1,fill:1.1,fog:[70,340],floor:[801356,1730680,14152434],road:[5785660,4536367,15262418],rail:3878953,hoops:[16769354,4973567],wild:2.1,clouds:1.4,bolts:1},{id:"clouds",ground:["snow",8,"snow",8],path:["snow",15],kerb:["snow",9,1.5,2.6],sky:[1327006,5217520,16769988],sun:16774876,light:16773330,power:2.2,fill:.72,fog:[140,520],floor:[16777215,14478335,16767424],road:[16777215,14150911,16758861],rail:16758861,railGlow:.6,hoops:[16736158,3112447],wild:2.2,clouds:.5,bare:1},{id:"orbit",ground:["plate",8,"plate",8],path:["plate",9],kerb:["plate",5,0,1],sky:[66313,199196,731740],sun:16777215,light:16777215,power:3.4,fill:.6,fog:[260,900],floor:[0,0,0],road:[2304568,3423826,6280959],rail:6280959,railGlow:2,hoops:[3520767,16738859],wild:1.5,stars:1,bare:1},{id:"belt",ground:["plate",8,"plate",8],path:["plate",9],kerb:["plate",5,0,1],sky:[328458,1182232,2823200],sun:16769712,light:16768174,power:3.1,fill:.42,fog:[220,800],floor:[0,0,0],road:[2827568,3813952,16751165],rail:16751165,railGlow:2,hoops:[16747051,3130546],wild:2.3,stars:1,nebula:.25,bare:1},{id:"nebula",ground:["plate",8,"plate",8],path:["plate",9],kerb:["plate",5,0,1],sky:[1312046,4985200,876422],sun:16766719,light:15320831,power:2.1,fill:.85,fog:[200,720],floor:[0,0,0],road:[1903933,3216732,16740336],rail:16740336,railGlow:2.2,hoops:[5832672,16740336],wild:2.4,stars:1,nebula:1,bare:1},{id:"fourth",ground:["ice",8,"ice",8],path:["ice",12],kerb:["ice",5,.5,1.2],sky:[655384,16723891,2156799],sun:16777215,light:16777215,power:2.2,fill:1,fog:[240,800],floor:[0,0,0],road:[723730,16053503,2156799],rail:16777215,railGlow:2.2,hoops:[6958079,16769070],wild:2.2,twist:1,fold:1,bare:1},{id:"singularity",ground:["basalt",8,"basalt",8],path:["basalt",12],kerb:["basalt",5,0,1],sky:[0,0,65795],sun:0,light:12176639,power:1.1,fill:.12,fog:[30,260],floor:[0,0,0],road:[0,0,1844275],rail:2568778,railGlow:.5,hoops:[12570864,12570864],wild:.6,hole:1,bare:1}],Tn={curve:{value:new k},from:{value:0}},jo=`
  uniform vec3 bendCurve;
  uniform float bendFrom;
  vec3 bent(vec3 p) {
    float d = max(0., bendFrom - p.z);
    float a = bendCurve.z * d;
    vec2 q = p.xy - vec2(0., 5.);
    p.xy = vec2(q.x * cos(a) - q.y * sin(a), q.x * sin(a) + q.y * cos(a)) + vec2(0., 5.);
    p.xy += bendCurve.xy * d * d;
    return p;
  }
`;Je.common+=`
#ifdef BENDS
  ${jo}
#endif
`;Je.project_vertex=`
vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
  mvPosition = instanceMatrix * mvPosition;
#endif
#ifdef BENDS
  mvPosition = viewMatrix * vec4( bent( ( modelMatrix * mvPosition ).xyz ), 1. );
#else
  mvPosition = modelViewMatrix * mvPosition;
#endif
gl_Position = projectionMatrix * mvPosition;
`;const Wh=new WeakSet;function Ei(i){if(Wh.has(i)||i.isShaderMaterial)return i;Wh.add(i);const e=i.onBeforeCompile,t=i.customProgramCacheKey.call(i)+"bends";return i.defines={...i.defines,BENDS:""},i.onBeforeCompile=(n,s)=>{n.uniforms.bendCurve=Tn.curve,n.uniforms.bendFrom=Tn.from,e.call(i,n,s)},i.customProgramCacheKey=()=>t,i}function au(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new ut;let l=0;for(let u=0;u<i.length;++u){const f=i[u];let h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0;const f=[];for(let h=0;h<i.length;++h){const d=i[h].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+u);u+=i[h].attributes.position.count}c.setIndex(f)}for(const u in r){const f=qh(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in a){const f=a[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){const d=[];for(let v=0;v<a[u].length;++v)d.push(a[u][v][h]);const m=qh(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function qh(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new _t(a,t,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const f=c/t;for(let h=0,d=u.count;h<d;h++)for(let m=0;m<t;m++){const v=u.getComponent(h,m);o.setComponent(h+f,m,v)}}else a.set(u.array,c);c+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function jh(i,e){if(e===L0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===tf||e===ep){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===tf)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}const{sin:Lr,cos:lo,PI:lf,abs:Gy,floor:Kc}=Math,Xh=lf*2,Po=k,$h=(i,e,t)=>{let n=Math.imul(i,374761393)^Math.imul(e,668265263)^Math.imul(t,873357470);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295};function Qi(i,e,t){const n=Kc(i),s=Kc(e),r=Kc(t),a=h=>h*h*(3-2*h),o=a(i-n),c=a(e-s),l=a(t-r),u=(h,d,m)=>h+(d-h)*m,f=(h,d)=>u($h(n,s+h,r+d),$h(n+1,s+h,r+d),o);return u(u(f(0,0),f(1,0),c),u(f(0,1),f(1,1),c),l)*2-1}const Kh=(i,e,t=8,n=40,s=!1)=>new Qf(new $f(i.map(r=>new Po(...r)),s),n,e,t,s),Yh=i=>au(i.map(e=>e.index?e.toNonIndexed():e)),Np={value:0};function Vy(){const i=new on({color:16760331,roughness:.34,clearcoat:.6,side:Tt});return i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 onBasket;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 onBasket = position;`),e.fragmentShader=`varying vec3 onBasket;
`+e.fragmentShader.replace("#include <color_fragment>",`float high = (onBasket.y - 6.75) / .42, turn = atan(onBasket.z, onBasket.x) / 6.28318;
          if (abs(high) < .94) {
            float v = abs(fract(turn * 14. + abs(high) * .3) - .5), w = clamp(fwidth(v), .001, .2);
            diffuseColor.rgb = mix(vec3(.9, .05, .1), vec3(1., .96, .86), smoothstep(.25 - w, .25 + w, v));
            float edge = smoothstep(.72, .76, abs(high)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.06, .04, .22), edge);
          }`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += diffuseColor.rgb * .16;")},i.customProgramCacheKey=()=>"basket",i}const Wy={basket(){const i=[new da(.16,.18,7.2,16).translate(0,3.6,0)],e=[],t=(n,s,r)=>new wa(n,r,8,40).rotateX(lf/2).translate(0,s,0);for(let n=0;n<24;n++){const s=n/24*Xh,r=n%2===0,a=[];for(let o=0;o<=8;o++){const c=o/8,l=(r?1.55:1.05)*(1-c)**.62+.24;a.push([lo(s)*l,6.55-c*3.1-.2*Lr(c*lf),Lr(s)*l])}i.push(Kh(a,.045,5,14))}e.push(new da(1.95,1.95,.85,40,1,!0).translate(0,6.75,0)),e.push(t(1.95,7.17,.08),t(1.95,6.33,.08),t(2.1,3.3,.09),t(2.05,2.75,.06),t(1.9,2.2,.07),t(1,2.15,.05));for(let n=0;n<20;n++){const s=n/20*Xh;e.push(Kh([[lo(s)*2.1,3.3,Lr(s)*2.1],[lo(s)*1.9,2.2,Lr(s)*1.9],[lo(s)*.2,2.1,Lr(s)*.2]],.045,5,10))}return[{geometry:Yh(i),material:new bn({color:13621471,metalness:.9,roughness:.28})},{geometry:Yh(e),material:Vy()}]},breaker(){const i=new $f([[30,-12],[35,4],[32,20],[21,33],[4,39],[-12,36],[-21,27],[-22,21]].map(([o,c])=>new Po(o,c,0))),e=new Fn(1,1,150,110),t=e.attributes.position,n=e.attributes.uv,s=new Po,r=new Po;for(let o=0;o<t.count;o++){const c=t.getX(o)*2,l=t.getY(o)+.5,u=1-Gy(c)**5,f=.86+.14*Qi(c*9,3,7)+.07*Qi(c*31,5,2),h=Math.min(1,l*(.35+.65*u)*(l>.7?1+(f-1)*(l-.7)*3.3:1));i.getPoint(h,s),i.getTangent(h,r);const d=1.5*Qi(c*5,l*4,1)+.7*Qi(c*13,l*11,4),m=.34*Qi(c*30+l*3,l*3,9)+.16*Qi(c*62,l*9,5),v=d+m*(.4+l);t.setXYZ(o,s.x-r.y*v,s.y+r.x*v,c*46+9*l*l+1.4*Qi(c*8,l*6,13)),n.setXY(o,c*46,l)}e.computeVertexNormals();const a=new bn({side:Tt});return a.onBeforeCompile=o=>{o.uniforms.waveTime=Np,o.vertexShader=`varying vec2 waveUv;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 waveUv = uv;`),o.fragmentShader=`uniform float waveTime; varying vec2 waveUv;
        float gh(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
        float gv(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); return mix(mix(gh(i), gh(i + vec2(1, 0)), f.x), mix(gh(i + vec2(0, 1)), gh(i + vec2(1, 1)), f.x), f.y); }
        float gf(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * gv(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= .5; } return s; }
        // Water drawn up the face: long warped filaments that fray into lace.
        float face(vec2 w, float flow) { vec2 q = vec2(w.x * .32 + w.y * 3., w.y * 7. - flow); vec2 warp = vec2(gf(q * .7), gf(q * .7 + 9.)); return gf(q * vec2(1.5, .55) + warp * 2.2); }
        `+o.fragmentShader.replace("#include <color_fragment>",`float flow = waveTime * 1.25, up = waveUv.y, h = face(waveUv, flow), e = .03;
            float hx = face(waveUv + vec2(e * 6., 0.), flow) - h, hy = face(waveUv + vec2(0., e * .25), flow) - h;
            vec2 lp = vec2(waveUv.x * .9, up * 26. - flow * 3.); float web = 1. - abs(gf(lp + gf(lp * .6) * 2.5) * 2. - 1.);
            float lace = smoothstep(.72, .97, web) * smoothstep(.3, .62, h + up * .18);
            float crown = smoothstep(.74, 1.02, up + (h - .5) * .55); float foam = clamp(lace * .85 + crown, 0., 1.);
            vec3 water = mix(vec3(.004, .07, .12), vec3(.02, .42, .46), smoothstep(.0, .85, up + (h - .5) * .5));
            diffuseColor.rgb = mix(water, vec3(.86, .97, 1.) * (.72 + .4 * h), foam);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(.12, .85, foam);").replace("#include <normal_fragment_maps>","normal = normalize(normal + vec3(hx, hy, 0.) * (2.2 + 2. * foam));").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += (1. - foam) * vec3(.0, .42, .42) * pow(smoothstep(.15, 1., up), 2.) * (.35 + .9 * h);")},a.customProgramCacheKey=()=>"breaker",[{geometry:e,material:a}]},star(){const i=new kt({color:new _e(16770815).multiplyScalar(3.2)});return[{geometry:new _a(1,4),material:i}]}},qy=i=>Wy[i]();class Fp extends br{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Yy(t)}),this.register(function(t){return new Jy(t)}),this.register(function(t){return new aw(t)}),this.register(function(t){return new ow(t)}),this.register(function(t){return new cw(t)}),this.register(function(t){return new Qy(t)}),this.register(function(t){return new ew(t)}),this.register(function(t){return new tw(t)}),this.register(function(t){return new nw(t)}),this.register(function(t){return new Ky(t)}),this.register(function(t){return new iw(t)}),this.register(function(t){return new Zy(t)}),this.register(function(t){return new rw(t)}),this.register(function(t){return new sw(t)}),this.register(function(t){return new Xy(t)}),this.register(function(t){return new lw(t)}),this.register(function(t){return new fw(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=Jr.extractUrlBase(e);a=Jr.resolveURL(l,this.path)}else a=Jr.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Rp(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Op){try{a[nt.KHR_BINARY_GLTF]=new uw(e)}catch(f){s&&s(f);return}r=JSON.parse(a[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Sw(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case nt.KHR_MATERIALS_UNLIT:a[f]=new $y;break;case nt.KHR_DRACO_MESH_COMPRESSION:a[f]=new hw(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:a[f]=new dw;break;case nt.KHR_MESH_QUANTIZATION:a[f]=new pw;break;default:h.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function jy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Xy{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new _e(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],tn);const f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Cp(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new kv(u),l.distance=f;break;case"spot":l=new Dv(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Wn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class $y{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return kt}extendParams(e,t,n){const s=[];e.color=new _e(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],tn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Dt))}return Promise.all(s)}}class Ky{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Yy{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:on}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pe(o,o)}return Promise.all(r)}}class Jy{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:on}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Zy{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:on}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class Qy{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:on}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new _e(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],tn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Dt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class ew{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:on}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class tw{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:on}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new _e().setRGB(o[0],o[1],o[2],tn),Promise.all(r)}}class nw{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:on}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class iw{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:on}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new _e().setRGB(o[0],o[1],o[2],tn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Dt)),Promise.all(r)}}class sw{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:on}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class rw{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:on}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class aw{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class ow{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class cw{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class lw{constructor(e){this.name=nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=s.byteOffset||0,l=s.byteLength||0,u=s.count,f=s.byteStride,h=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,f,h,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(u*f);return a.decodeGltfBuffer(new Uint8Array(d),u,f,h,s.mode,s.filter),d})})}else return null}}class fw{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==Sn.TRIANGLES&&l.mode!==Sn.TRIANGLE_STRIP&&l.mode!==Sn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const u=l.pop(),f=u.isGroup?u.children:[u],h=l[0].count,d=[];for(const m of f){const v=new Qe,g=new k,p=new zn,_=new k(1,1,1),x=new ha(m.geometry,m.material,h);for(let b=0;b<h;b++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,b),c.SCALE&&_.fromBufferAttribute(c.SCALE,b),x.setMatrixAt(b,v.compose(g,p,_));for(const b in c)if(b==="_COLOR_0"){const S=c[b];x.instanceColor=new Ai(S.array,S.itemSize,S.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&m.geometry.setAttribute(b,c[b]);xt.prototype.copy.call(x,m),this.parser.assignFinalMaterial(x),d.push(x)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}}const Op="glTF",Dr=12,Jh={JSON:1313821514,BIN:5130562};class uw{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Dr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Op)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Dr,r=new DataView(e,Dr);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===Jh.JSON){const l=new Uint8Array(e,Dr+a,o);this.content=n.decode(l)}else if(c===Jh.BIN){const l=Dr+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class hw{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const u in a){const f=ff[u]||u.toLowerCase();o[f]=a[u]}for(const u in e.attributes){const f=ff[u]||u.toLowerCase();if(a[u]!==void 0){const h=n.accessors[e.attributes[u]],d=Js[h.componentType];l[f]=d.name,c[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){s.decodeDracoFile(u,function(d){for(const m in d.attributes){const v=d.attributes[m],g=c[m];g!==void 0&&(v.normalized=g)}f(d)},o,l,tn,h)})})}}class dw{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class pw{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}}class zp extends Ma{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,f=(n-t)/u,h=f*f,d=h*f,m=e*l,v=m-l,g=-2*d+3*h,p=d-h,_=1-g,x=p-h+f;for(let b=0;b!==o;b++){const S=a[v+b+o],T=a[v+b+c]*u,A=a[m+b+o],E=a[m+b]*u;r[b]=_*S+x*T+g*A+p*E}return r}}const mw=new zn;class gw extends zp{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return mw.fromArray(r).normalize().toArray(r),r}}const Sn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Js={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Zh={9728:Qt,9729:jt,9984:jd,9985:Mo,9986:Br,9987:$n},Qh={33071:zi,33648:zo,10497:Wi},Yc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ff={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ni={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},vw={CUBICSPLINE:void 0,LINEAR:ca,STEP:oa},Jc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function bw(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new bn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Zn})),i.DefaultMaterial}function es(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Wn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function xw(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){const f=e[l];if(n){const h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(h)}if(s){const h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(h)}if(r){const h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;c.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const u=l[0],f=l[1],h=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function _w(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function yw(i){let e;const t=i.extensions&&i.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Zc(t.attributes):e=i.indices+":"+Zc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Zc(i.targets[n]);return e}function Zc(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function uf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ww(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Mw=new Qe;class Sw{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new jy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new eu(this.options.manager):this.textureLoader=new Nv(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Rp(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return es(r,o,s),Wn(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,u]of a.children.entries())r(u,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(Jr.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Yc[s.type],o=Js[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new _t(l,a,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=Yc[s.type],l=Js[s.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,h=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0;let v,g;if(d&&d!==f){const p=Math.floor(h/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let x=t.cache.get(_);x||(v=new l(o,p*d,s.count*d/u),x=new Cg(v,d/u),t.cache.add(_,x)),g=new Of(x,c,h%d/u,m)}else o===null?v=new l(s.count*c):v=new l(o,h,s.count*c),g=new _t(v,c,m);if(s.sparse!==void 0){const p=Yc.SCALAR,_=Js[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,S=new _(a[1],x,s.sparse.count*p),T=new l(a[2],b,s.sparse.count*c);o!==null&&(g=new _t(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,E=S.length;A<E;A++){const M=S[A];if(g.setX(M,T[A*c]),c>=2&&g.setY(M,T[A*c+1]),c>=3&&g.setZ(M,T[A*c+2]),c>=4&&g.setW(M,T[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const h=(r.samplers||{})[a.sampler]||{};return u.magFilter=Zh[h.magFilter]||jt,u.minFilter=Zh[h.minFilter]||$n,u.wrapS=Qh[h.wrapS]||Wi,u.wrapT=Qh[h.wrapT]||Wi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Qt&&u.minFilter!==jt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const a=s.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;const h=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(h),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(f){return new Promise(function(h,d){let m=h;t.isImageBitmapLoader===!0&&(m=function(v){const g=new It(v);g.needsUpdate=!0,h(g)}),t.load(Jr.resolveURL(f,r.path),m,void 0,d)})}).then(function(f){return l===!0&&o.revokeObjectURL(c),Wn(f,a),f.userData.mimeType=a.mimeType||ww(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new mp,Yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new dp,Yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return bn}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[nt.KHR_MATERIALS_UNLIT]){const f=s[nt.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),l.push(f.extendParams(o,r,t))}else{const f=r.pbrMetallicRoughness||{};if(o.color=new _e(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){const h=f.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],tn),o.opacity=h[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",f.baseColorTexture,Dt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Tt);const u=r.alphaMode||Jc.OPAQUE;if(u===Jc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Jc.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==kt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new pe(1,1),r.normalTexture.scale!==void 0)){const f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==kt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==kt){const f=r.emissiveFactor;o.emissive=new _e().setRGB(f[0],f[1],f[2],tn)}return r.emissiveTexture!==void 0&&a!==kt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Dt)),Promise.all(l).then(function(){const f=new a(o);return r.name&&(f.name=r.name),Wn(f,r),t.associations.set(f,{materials:e}),r.extensions&&es(s,f,r),f})}createUniqueName(e){const t=dt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return ed(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],u=yw(l),f=s[u];if(f)a.push(f.promise);else{let h;l.extensions&&l.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=ed(new ut,l,t),s[u]={primitive:l,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const u=a[c].material===void 0?bw(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let d=0,m=u.length;d<m;d++){const v=u[d],g=a[d];let p;const _=l[d];if(g.mode===Sn.TRIANGLES||g.mode===Sn.TRIANGLE_STRIP||g.mode===Sn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Lg(v,_):new Ze(v,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Sn.TRIANGLE_STRIP?p.geometry=jh(p.geometry,ep):g.mode===Sn.TRIANGLE_FAN&&(p.geometry=jh(p.geometry,tf));else if(g.mode===Sn.LINES)p=new pp(v,_);else if(g.mode===Sn.LINE_STRIP)p=new Gf(v,_);else if(g.mode===Sn.LINE_LOOP)p=new Fg(v,_);else if(g.mode===Sn.POINTS)p=new Og(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&_w(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Wn(p,r),g.extensions&&es(s,p,g),t.assignFinalMaterial(p),f.push(p)}for(let d=0,m=f.length;d<m;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&es(s,f[0],r),f[0];const h=new Bt;r.extensions&&es(s,h,r),t.associations.set(h,{meshes:e});for(let d=0,m=f.length;d<m;d++)h.add(f[d]);return h})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Zt(ei.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ic(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Wn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){const f=a[l];if(f){o.push(f);const h=new Qe;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Bf(o,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let f=0,h=s.channels.length;f<h;f++){const d=s.channels[f],m=s.samplers[d.sampler],v=d.target,g=v.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,_=s.parameters!==void 0?s.parameters[m.output]:m.output;v.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(m),u.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){const h=f[0],d=f[1],m=f[2],v=f[3],g=f[4],p=[];for(let x=0,b=h.length;x<b;x++){const S=h[x],T=d[x],A=m[x],E=v[x],M=g[x];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();const w=n._createAnimationTracks(S,T,A,E,M);if(w)for(let L=0;L<w.length;L++)p.push(w[L])}const _=new Sv(r,void 0,p);return Wn(_,s),_})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const u=l[0],f=l[1],h=l[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,Mw)});for(let d=0,m=f.length;d<m;d++)u.add(f[d]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new hp:l.length>1?u=new Bt:l.length===1?u=l[0]:u=new xt,u!==l[0])for(let f=0,h=l.length;f<h;f++)u.add(l[f]);if(r.name&&(u.userData.name=r.name,u.name=a),Wn(u,r),r.extensions&&es(n,u,r),r.matrix!==void 0){const f=new Qe;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Bt;n.name&&(r.name=s.createUniqueName(n.name)),Wn(r,n),n.extensions&&es(t,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,f=c.length;u<f;u++)r.add(c[u]);const l=u=>{const f=new Map;for(const[h,d]of s.associations)(h instanceof Yn||h instanceof It)&&f.set(h,d);return u.traverse(h=>{const d=s.associations.get(h);d!=null&&f.set(h,d)}),f};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,c=[];Ni[r.path]===Ni.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(o);let l;switch(Ni[r.path]){case Ni.weights:l=cr;break;case Ni.rotation:l=lr;break;case Ni.translation:case Ni.scale:l=fr;break;default:n.itemSize===1?l=cr:l=fr;break}const u=s.interpolation!==void 0?vw[s.interpolation]:ca,f=this._getArrayFromAccessor(n);for(let h=0,d=c.length;h<d;h++){const m=new l(c[h]+"."+Ni[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=uf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof lr?gw:zp;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Ew(i,e,t){const n=e.attributes,s=new Ri;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new k(c[0],c[1],c[2]),new k(l[0],l[1],l[2])),o.normalized){const u=uf(Js[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new k,c=new k;for(let l=0,u=r.length;l<u;l++){const f=r[l];if(f.POSITION!==void 0){const h=t.json.accessors[f.POSITION],d=h.min,m=h.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),h.normalized){const v=uf(Js[h.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new ti;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function ed(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(const a in n){const o=ff[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ot.workingColorSpace!==tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),Wn(i,e),Ew(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?xw(i,e.targets,t):i})}const ou=["grass","moss","sand","cliff","slab","snow","ice","basalt","tiles","deck","pier","plate","bark"],cs=i=>ou.indexOf(i),hf={coat:{value:null},form:{value:null}};function td(i,e,t){const n=new Nf(null,i,i,ou.length);return n.format=gn,n.type=On,n.colorSpace=t?Dt:yi,n.wrapS=n.wrapT=Wi,n.magFilter=jt,n.minFilter=$n,n.generateMipmaps=!0,n.anisotropy=Math.min(i>512?8:2,e.capabilities.getMaxAnisotropy()),n.source.dataReady=!1,n.needsUpdate=!0,n}function Tw(i,{low:e}){const t=e?512:1024,n=td(t,i,!0),s=td(t,i,!1);hf.coat.value=n,hf.form.value=s;const r=new AbortController,a=new k;async function o(l,u,f){const h=new URL(`./world/ground/${u}.webp`,document.baseURI),d=await fetch(h,{signal:r.signal});if(!d.ok)throw new Error(`${u} ${d.status}`);const m=await createImageBitmap(await d.blob(),{resizeWidth:t,resizeHeight:t,resizeQuality:"high",premultiplyAlpha:"none",colorSpaceConversion:"none"});if(r.signal.aborted)return;const v=new It(m);v.colorSpace=l.colorSpace,v.flipY=!1,v.generateMipmaps=!1,v.minFilter=jt,v.needsUpdate=!0,i.copyTextureToTexture(v,l,null,a.set(0,0,f)),v.dispose(),m.close()}const c=Promise.all(ou.flatMap((l,u)=>[o(n,l,u),o(s,`${l}-form`,u)])).catch(l=>{r.signal.aborted||console.warn("Ground texture unavailable",l.message)});return{coat:{value:n},form:{value:s},ready:c,dispose(){r.abort(),n.dispose(),s.dispose()}}}var Aw=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var _=new Uint8Array(p.length),x=0;x<p.length;++x){var b=p.charCodeAt(x);_[x]=b>96?b-97:b>64?b-39:b+4}for(var S=0,x=0;x<p.length;++x)_[S++]=_[x]<60?n[_[x]]:(_[x]-60)*64+_[++x];return _.buffer.slice(0,S)}function c(p,_,x,b,S,T,A){var E=p.exports.sbrk,M=b+3&-4,w=E(M*S),L=E(T.length),D=new Uint8Array(p.exports.memory.buffer);D.set(T,L);var z=_(w,b,S,L,T.length);if(z==0&&A&&A(w,M,S),x.set(D.subarray(w,w+b*S)),E(w-E(0)),z!=0)throw new Error("Malformed buffer data: "+z)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],h=0;function d(p){var _={object:new Worker(p),pending:0,requests:{}};return _.object.onmessage=function(x){var b=x.data;_.pending-=b.count,_.requests[b.id][b.action](b.value),delete _.requests[b.id]},_}function m(p){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),x=new Blob([_],{type:"text/javascript"}),b=URL.createObjectURL(x),S=f.length;S<p;++S)f[S]=d(b);for(var S=p;S<f.length;++S)f[S].object.postMessage({});f.length=p,URL.revokeObjectURL(b)}function v(p,_,x,b,S){for(var T=f[0],A=1;A<f.length;++A)f[A].pending<T.pending&&(T=f[A]);return new Promise(function(E,M){var w=new Uint8Array(x),L=++h;T.pending+=p,T.requests[L]={resolve:E,reject:M},T.object.postMessage({id:L,count:p,size:_,source:w,mode:b,filter:S},[w.buffer])})}function g(p){var _=p.data;if(!_.id)return self.close();self.ready.then(function(x){try{var b=new Uint8Array(_.count*_.size);c(x,x.exports[_.mode],b,_.count,_.size,_.source,x.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:b},[b.buffer])}catch(S){self.postMessage({id:_.id,count:_.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,_,x,b,S){c(r,r.exports.meshopt_decodeVertexBuffer,p,_,x,b,r.exports[l[S]])},decodeIndexBuffer:function(p,_,x,b){c(r,r.exports.meshopt_decodeIndexBuffer,p,_,x,b)},decodeIndexSequence:function(p,_,x,b){c(r,r.exports.meshopt_decodeIndexSequence,p,_,x,b)},decodeGltfBuffer:function(p,_,x,b,S,T){c(r,r.exports[u[S]],p,_,x,b,r.exports[l[T]])},decodeGltfBufferAsync:function(p,_,x,b,S){return f.length>0?v(p,_,x,u[b],l[S]):a.then(function(){var T=new Uint8Array(p*_);return c(r,r.exports[u[b]],T,p,_,x,r.exports[l[S]]),T})}}})();const Bp={time:{value:0}},Rw=Bp.time,Qc={plain:{keep:1,lift:1.15},mossy:{grit:["moss",2.4],keep:.9,lift:1.25,cap:7311148,from:[.5,.95]},stone:{low:4937328,mid:10727362,high:16185596,keep:.12,lift:1.3,cap:8176188,from:[.45,.8]},leaf:{low:1458702,mid:6136620,high:14873212,keep:.12,lift:1.55,glow:.3,sway:1},deepleaf:{low:799506,mid:4033072,high:12838506,keep:.12,lift:1.5,glow:.28,sway:1},needle:{low:668448,mid:3113032,high:11066494,keep:.1,lift:1.5,glow:.24,sway:.5},blossom:{low:8135760,mid:15761328,high:16773366,keep:.05,lift:1.7,glow:.3,sway:1},flower:{keep:1,lift:1.7,glow:.3,sway:1.4},blade:{low:2054674,mid:5609770,high:10933586,keep:.05,lift:1.5,glow:.3,sway:2},red:{grit:["cliff",5],low:5183244,mid:12867371,high:16761220,keep:.35,lift:1.1},ice:{grit:["ice",4.5],low:739974,mid:5220824,high:15399679,keep:.02,lift:1.25,gloss:.2,cap:15857919,from:[.42,.72],rim:3120096,deep:405583},basalt:{grit:["basalt",5],low:854285,mid:4207162,high:10190194,keep:.2,lift:1,hot:1},wet:{grit:["basalt",5],low:529176,mid:3953242,high:10730939,keep:.25,lift:1,gloss:.42,cap:5271599,from:[.72,1.02]},moon:{grit:["slab",5],low:2364959,mid:9069136,high:15781282,keep:.1,lift:1.15},slate:{grit:["basalt",5],low:1053215,mid:5068403,high:12175078,keep:.1,lift:1.1},geode:{grit:["ice",4],low:1772093,mid:6960560,high:16757742,keep:.05,lift:1.1,gloss:.35,rim:16736224},sea:{low:467002,mid:2846623,high:15333631,keep:.12,lift:1.5,gloss:.45,rim:6273279},chrome:{keep:0,low:7829367,mid:16777215,high:16777215,lift:1,oil:1},lost:{keep:.6,low:658968,mid:5596556,high:14082815,lift:1.25,rim:9416959,edge:1}};function Cw(i,e,t=0){const n=Qc[e]??Qc.plain,s=!!n.oil,r=new bn({map:s?null:i.map,normalMap:i.normalMap,aoMap:i.aoMap,roughnessMap:n.gloss||s?null:i.roughnessMap,metalnessMap:n.gloss||s?null:i.metalnessMap,roughness:s?.07:n.gloss??i.roughness,metalness:s?1:n.gloss?0:i.metalness,color:i.color,side:i.side,alphaTest:n.sway?.34:i.alphaTest||(i.transparent?.5:0)});r.normalScale.copy(i.normalScale),n.sway&&(r.side=Tt,r.aoMap=r.roughnessMap=r.metalnessMap=r.normalMap=null,r.roughness=.85,r.metalness=0),i.map||r.color.setHex(s?16777215:9278630);const a=l=>({value:new _e(l??0)}),o={low3:a(n.low),mid3:a(n.mid),high3:a(n.high),cap3:a(n.cap),rim3:a(n.rim),deep3:a(n.deep),capFrom:{value:new pe(...n.from??[2,3])},keep:{value:n.keep},lift:{value:n.lift},time:Bp.time,...hf},c=n.keep===1||!Qc[e];return r.onBeforeCompile=l=>{Object.assign(l.uniforms,o),l.vertexShader=`varying float tall; varying vec3 own, face; uniform float time;
`+l.vertexShader.replace("#include <project_vertex>",`${n.sway?`#ifdef USE_INSTANCING
          float gust = instanceMatrix[3].x * .21 + instanceMatrix[3].z * .17;
          transformed.xz += ${(n.sway*.011).toFixed(3)} * transformed.y * vec2(sin(time * 1.7 + gust + transformed.y * 5.), cos(time * 1.3 + gust));
        #endif`:""}
        #ifdef USE_INSTANCING
          tall = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).y;
          own = transformed * vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        #else
          tall = (modelMatrix * vec4(transformed, 1.)).y; own = transformed;
        #endif
        face = objectNormal;
        #include <project_vertex>`),l.fragmentShader=`varying float tall; varying vec3 own, face; ${n.grit?"uniform sampler2DArray coat, form;":""} uniform vec3 low3, mid3, high3, cap3, rim3, deep3; uniform vec2 capFrom; uniform float keep, lift, time;
      `+l.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
          ${n.grit?`vec3 blend = pow(abs(normalize(face)), vec3(4.)); blend /= blend.x + blend.y + blend.z; vec3 g3 = own / ${n.grit[1].toFixed(2)}; const float gk = ${cs(n.grit[0])}.;
          float closeBy = smoothstep(75., 14., vViewPosition.z);
          vec3 fx = texture(form, vec3(g3.zy * vec2(1., -1.), gk)).rgb, fy = texture(form, vec3(g3.xz, gk)).rgb, fz = texture(form, vec3(g3.xy * vec2(1., -1.), gk)).rgb;
          float speck = dot(vec3(fx.b, fy.b, fz.b), blend);
          diffuseColor.rgb *= mix(1., .5 + speck, closeBy);`:""}
          float grain = clamp(pow(max(0., dot(diffuseColor.rgb, vec3(.3, .59, .11))), .5) * lift, 0., 1.);
          ${c?"diffuseColor.rgb *= lift;":`vec3 graded = grain < .5 ? mix(low3, mid3, grain * 2.) : mix(mid3, high3, grain * 2. - 1.);
          diffuseColor.rgb = mix(graded, diffuseColor.rgb * lift, keep);`}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
          ${n.grit?`{ vec2 a = fx.rg * 2. - 1., b = fy.rg * 2. - 1., c = fz.rg * 2. - 1.;
            vec3 push = vec3(0., a.y, a.x) * blend.x + vec3(b.x, 0., -b.y) * blend.y + vec3(c.x, c.y, 0.) * blend.z;
            // Close enough to the model's own axes; the grain is tiny.
            normal = normalize(normal + (viewMatrix * vec4(push, 0.)).xyz * .6 * closeBy); }`:""}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          float crease = 1.;
          #ifdef USE_AOMAP
            crease = texture2D(aoMap, vAoMapUv).r;
          #endif
          ${n.cap?`float settled = smoothstep(capFrom.x, capFrom.y, inverseTransformDirection(normal, viewMatrix).y + (grain - .5) * .45);
          diffuseColor.rgb = mix(diffuseColor.rgb, cap3 * (.72 + .45 * grain), settled);
          ${n.gloss?"roughnessFactor = mix(roughnessFactor, .8, settled);":""}`:""}
          diffuseColor.rgb *= mix(1., smoothstep(.0, .9, crease), .62);
          float facing = abs(dot(normal, normalize(vViewPosition)));
          ${n.rim?`totalEmissiveRadiance += rim3 * pow(1. - facing, ${n.edge?"2.6":"4."}) * ${n.edge?".55":".5"};`:""}
          ${t?`totalEmissiveRadiance += diffuseColor.rgb * ${t.toFixed(2)};`:""}
          ${n.glow?`totalEmissiveRadiance += diffuseColor.rgb * ${n.glow};`:""}
          ${n.deep?"totalEmissiveRadiance += deep3 * (1. - facing * .5);":""}
          ${n.hot?`float heat = smoothstep(.34, .1, crease + (grain - .4) * .3) * smoothstep(30., 1., tall);
          totalEmissiveRadiance += mix(vec3(1., .16, .01), vec3(1., .62, .12), heat) * heat * (2.2 + .6 * sin(time * 1.5 + tall * .4));`:""}
          ${n.oil?`float film = facing * 1.35 + grain * .1 + tall * .012 + time * .05;
          diffuseColor.rgb = mix(vec3(1.), .55 + .55 * cos(6.28318 * (film + vec3(0., .33, .67))), .82);
          totalEmissiveRadiance += diffuseColor.rgb * pow(1. - facing, 3.) * .6;`:""}`),n.edge&&(l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight = outgoingLight * 1.6 + totalEmissiveRadiance * .9;
#include <opaque_fragment>`))},r.customProgramCacheKey=()=>["scan",c,n.cap,n.gloss,n.rim,n.edge,n.deep,n.hot,n.oil].map(Boolean).join()+n.grit+t+[n.sway,n.glow],r}function Pw(i){const e=new ut;for(const t of["position","normal","uv"]){const n=i.geometry.attributes[t];if(!n)continue;const s=n.itemSize,r=new Float32Array(n.count*s);for(let a=0;a<n.count;a++)for(let o=0;o<s;o++)r[a*s+o]=n.getComponent(a,o);e.setAttribute(t,new _t(r,s))}return e.setIndex(i.geometry.index),e.applyMatrix4(i.matrixWorld)}async function Lw(i,e){const t=await fetch(new URL(`./world/scans/${i}.glb`,document.baseURI),{signal:e});if(!t.ok)throw new Error(`${i} ${t.status}`);const n=new Fp().setMeshoptDecoder(Aw),{scene:s}=await n.parseAsync(await t.arrayBuffer(),"");s.updateMatrixWorld(!0);const r={near:[],far:[]};return s.traverse(a=>{if(!a.isMesh)return;for(const c of[a.material.map,a.material.normalMap,a.material.aoMap])c&&(c.anisotropy=4);const o=a.name.startsWith("far")||a.parent?.name.startsWith("far");r[o?"far":"near"].push({geometry:Pw(a),source:a.material})}),r.far.length||(r.far=r.near),r}const{sin:ui,PI:df,floor:nd}=Math,hn=df*2,Us=24,Dw=(i,e,t)=>{let n=Math.imul(i+7,374761393)^Math.imul(e+13,668265263)^Math.imul(t+29,1103515245);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},fo=[[{model:"oak",dress:"mossy",leaf:"leaf",n:1.2,x:[24,105],s:[13,23],tint:[12177286,16774848]},{model:"ash",dress:"mossy",leaf:"leaf",n:1.3,x:[22,110],s:[12,20],tint:[10275210,15925168]},{model:"spread",dress:"mossy",leaf:"blossom",n:.5,x:[22,60],s:[10,15],tint:[16765148,16777215]},{model:"fir",dress:"mossy",leaf:"needle",n:.9,x:[44,130],s:[17,30],tint:[11128750,15794134]},{model:"grass",dress:"plain",leaf:"blade",near:20,far:100,n:46,x:[14.4,34],s:[1.5,3]},{model:"gazania",dress:"plain",leaf:"flower",near:34,far:140,n:6,x:[15,28],s:[1.3,2.4]},{model:"periwinkle",dress:"plain",leaf:"flower",near:34,far:140,n:6,x:[15,28],s:[1.4,2.6]},{model:"fern",dress:"plain",leaf:"leaf",near:34,far:130,n:1.6,x:[17,34],s:[2,3.4]},{model:"basket",n:.24,x:[18.5,23],s:[1.05,1.2]},{model:"mossrock_1",dress:"stone",n:.45,x:[18.5,46],s:[2,5],sink:.12},{model:"mossrock_4",dress:"stone",n:.35,x:[18,60],s:[2,4.5],sink:.12},{model:"tree_stump_01",dress:"mossy",n:.15,x:[20,32],s:[4,6],sink:.08}],[{model:"giant",dress:"mossy",n:1.5,x:[25,78],s:[.8,1.35],tall:[1.35,1.8]},{model:"ash",dress:"mossy",leaf:"leaf",only:!0,n:2.6,x:[16,92],s:[46,70],y:[34,66],tint:[11131274,16777152]},{model:"oak",dress:"mossy",leaf:"deepleaf",n:.9,x:[21,60],s:[14,24],tint:[11127178,16056256]},{model:"spread",dress:"mossy",leaf:"deepleaf",n:.8,x:[20,50],s:[11,18],tint:[10470538,15400888]},{model:"fir",dress:"mossy",leaf:"needle",n:1.4,x:[30,90],s:[22,38],tint:[10273954,15138768]},{model:"fern",dress:"plain",leaf:"deepleaf",near:36,far:120,n:7,x:[15.2,30],s:[2,4]},{model:"grass",dress:"plain",leaf:"blade",near:18,far:70,n:10,x:[15,26],s:[.7,1.4],tint:[9416832,14217392]},{model:"root_cluster_01",dress:"mossy",n:.35,x:[22,32],s:[9,15],face:!0,sink:.1},{model:"mossrock_2",dress:"stone",n:.9,x:[18,40],s:[2.5,7],sink:.12},{model:"mossrock_4",dress:"stone",n:.5,x:[18,40],s:[2.5,6],sink:.12},{model:"tree_stump_01",dress:"mossy",n:.4,x:[19,30],s:[5,9],sink:.08},{model:"dead_tree_trunk_02",dress:"mossy",n:.4,x:[20,32],s:[9,16],sink:.03},{model:"log",dress:"mossy",over:5,s:[1,1.1],lift:17}],[{model:"namaqualand_cliff_02",dress:"red",n:.5,x:[38,62],s:[36,54],face:!0,sink:.1},{model:"mountainside",dress:"red",n:.3,x:[60,84],s:[44,62],face:!0,sink:.1},{model:"namaqualand_cliff_01",dress:"red",n:.45,x:[25,40],s:[14,24],face:!0,sink:.08},{model:"hoodoo",dress:"red",n:.55,x:[24,62],s:[.5,1.15]},{model:"namaqualand_boulder_02",dress:"red",n:.4,x:[18.5,30],s:[5,10],sink:.06},{model:"namaqualand_boulder_04",dress:"red",n:.6,x:[17.5,44],s:[2,7],sink:.15},{model:"namaqualand_boulder_06",dress:"red",n:.6,x:[17.5,44],s:[2,7],sink:.15},{model:"quiver_tree_02",dress:"plain",n:.5,x:[18.5,36],s:[5,9]},{model:"quiver_tree_01",dress:"plain",n:.35,x:[20,44],s:[8,13]},{model:"redArch",dress:"red",over:5,s:[1,1.15]}],[{model:"namaqualand_cliff_02",dress:"ice",n:.45,x:[40,66],s:[36,54],face:!0,sink:.1,tall:[1,1.6]},{model:"mountainside",dress:"ice",n:.35,x:[58,88],s:[44,66],face:!0,sink:.1,tall:[1,1.4]},{model:"namaqualand_boulder_03",dress:"ice",n:.8,x:[20,52],s:[4,13],sink:.15,tall:[1,2.6]},{model:"namaqualand_boulder_04",dress:"ice",n:.8,x:[18,48],s:[3,9],sink:.15,tall:[1,2]},{model:"boulder_01",dress:"ice",n:.5,x:[18,40],s:[3,9],sink:.1,tall:[1,1.8]},{model:"iceArch",dress:"ice",over:5,s:[1,1.1]}],[{model:"namaqualand_cliff_02",dress:"basalt",n:.45,x:[40,66],s:[36,56],face:!0,sink:.1,tall:[1,1.5]},{model:"mountainside",dress:"basalt",n:.4,x:[56,84],s:[44,66],face:!0,sink:.1,tall:[1,1.5]},{model:"seaStack",dress:"basalt",n:.35,x:[34,72],s:[.5,1.1]},{model:"boulder_01",dress:"basalt",n:.8,x:[18,44],s:[3,10],sink:.12},{model:"namaqualand_boulder_02",dress:"basalt",n:.4,x:[19,32],s:[6,11],sink:.06},{model:"lavaArch",dress:"basalt",over:6,s:[1,1.12]}],[{model:"seaStack",dress:"wet",n:.5,x:[36,95],s:[.5,1.25],y:-4},{model:"coast_rocks_05",dress:"wet",n:.5,x:[26,50],s:[14,26],y:-2.5},{model:"coastal_cliff_02",dress:"wet",n:.16,x:[80,120],s:[90,130],face:!0,y:-6},{model:"ship",dress:"plain",n:.1,x:[46,74],s:[40,52],y:-2.5,toss:!0},{model:"ocean_buoy",dress:"plain",n:.25,x:[21,34],s:[6,9],y:-1.5,toss:!0},{model:"breaker",over:4,s:[1,1.15],flip:!0,sway:!0}],[{model:"whale",dress:"sea",n:.14,x:[30,62],s:[26,40],y:[-4,20],swim:1},{model:"ray",dress:"sea",n:.3,x:[20,46],s:[8,15],y:[2,26],swim:1.6}],[{model:"voyager",dress:"plain",glow:.5,n:.12,x:[24,48],s:[16,24],y:[2,30],spin:.12,free:!0},{model:"cassini",dress:"plain",glow:.5,n:.12,x:[24,48],s:[16,24],y:[2,30],spin:.14,free:!0},{model:"lander",dress:"plain",glow:.5,n:.1,x:[22,40],s:[10,14],y:[0,24],spin:.16,free:!0},{model:"shuttle",dress:"plain",glow:.4,n:.08,x:[30,50],s:[26,34],y:[0,26],spin:.06,free:!0}],[{model:"moon_rock_01",dress:"moon",n:1.2,x:[22,90],s:[5,30],y:[-30,50],spin:.4,free:!0},{model:"moon_rock_03",dress:"moon",n:1.2,x:[20,90],s:[4,26],y:[-30,50],spin:.5,free:!0},{model:"moon_rock_04",dress:"moon",n:1.6,x:[18,70],s:[2,12],y:[-16,40],spin:.8,free:!0},{model:"moon_rock_06",dress:"moon",n:1.6,x:[18,70],s:[2,12],y:[-16,40],spin:.8,free:!0}],[{model:"moon_rock_01",dress:"geode",n:.5,x:[24,80],s:[5,22],y:[-24,44],spin:.3,free:!0},{model:"moon_rock_06",dress:"geode",n:.7,x:[20,70],s:[2,11],y:[-16,36],spin:.5,free:!0},{model:"star",n:3,x:[20,110],s:[.25,1.2],y:[-40,70],free:!0,pulse:!0}],[...[["marble_bust_01",.3,[10,24]],["horse_head",.25,[10,22]],["lion_head",.25,[10,24]],["chess_knight",.25,[9,20]],["chess_king",.2,[10,20]],["horse_statue_01",.25,[12,24]]].map(([i,e,t])=>({model:i,dress:"chrome",n:e,x:[20,60],s:t,y:[-10,38],spin:.35,free:!0}))],Iw().map(i=>({model:`lost_${i}`,dress:"lost",n:.24,x:[4,30],s:[1.2,3],y:[-4,24],spin:.3,free:!0,drift:!0}))];function Iw(){return"rubber_duck_toy alarm_clock schoolchair garden_gnome lightbulb korean_public_payphone pocket_watch carved_wooden_elephant concrete_cat_statue lantern television ladder_sectioned round_spectacles ukulele gamepad".split(" ")}function kw(i,e,t){const n=e.quality==="low",s=n?250:400,r=new Map,a=new AbortController,o=new xt,c=new _e,l=new _e;let u=!0,f=!1;const h={};for(const E of fo)for(const M of E){const w=Math.ceil((s+60)/Us)+1;M.key=[M.model,M.dress,M.leaf,M.only&&"crown"].filter(Boolean).join(":"),h[M.key]=(h[M.key]??0)+(M.over?Math.ceil(w/M.over)+2:Math.ceil(M.n)*2*w)}function d(E,M,w=M){if(f)return;const L=[M,w].flatMap((D,z)=>D.map(({geometry:W,material:I,leaf:C})=>{const N=new ha(W,Ei(I),h[E]),O=!I.isMeshBasicMaterial;return N.count=0,N.frustumCulled=!1,N.castShadow=!z&&O&&!n,N.receiveShadow=O,C&&N.setColorAt(0,c.set(16777215)),Object.assign(N.userData,{leaf:C,near:!z}),N}));t.admit(L,()=>{f||(i.add(...L),r.set(E,L),u=!0)})}const m=new Map,v=new Set,g=[],p=new Set;let _=0;function x(E){for(const{model:M,dress:w,key:L,glow:D,leaf:z,only:W}of fo[E]??[]){if(v.has(L))continue;v.add(L);const I=C=>{p.add(L),f||console.warn("Scenery unavailable",C.message)};w?(m.has(M)||(_++,m.set(M,Lw(M,a.signal).finally(()=>_--))),m.get(M).then(({near:C,far:N})=>{const O=new Map,F=({geometry:J,source:Q})=>{const H=z&&Q.name.startsWith("leaves");return O.has(Q)||O.set(Q,Cw(Q,H?z:w,D)),{geometry:J,material:O.get(Q),leaf:!z||H?"all":"bark"}},B=J=>J.map(F).filter(Q=>!W||Q.leaf==="all");d(L,B(C),B(N))}).catch(I)):g.push(M)}}let b="",S=0;function T({run:E,clock:M,phase:w},{rate:L,warp:D,land:z}){if(x(z),_<4&&x(z+1),_<2&&x(z+2),g.length){const B=g.shift();d(B,qy(B))}Np.value=e.reduced?0:M,Rw.value=e.reduced?0:M;const W=nd(E.z/Us)-2;S=-(W+2)*Us;const I=[W,L,D.toFixed(4),E.seed].join(),C=u||I!==b;b=I,u=!1;const N=e.reduced?0:M;for(const B of r.values())for(const J of B)(C||J.userData.moving)&&(J.count=0);const O=new Set,F=W+Math.ceil((s+60)/Us);for(let B=W;B<=F;B++){if(B<0)continue;const J=(B+.5)*Us,Q=Ht(J*L+D);fo[Q].forEach((H,X)=>{const me=r.get(H.key);if(!me)return;if(!!(H.spin||H.roll||H.drift||H.pulse||H.sway||H.toss||H.swim))O.add(H.key);else if(!C&&!me[0].userData.moving)return;const $=ue=>Dw(B,X*37+ue,Q+E.seed);if(H.over){if(B%H.over!==2%H.over||B<3)return;const ue=H.s[0]+(H.s[1]-H.s[0])*$(1);o.position.set(0,H.lift??0,-J),o.rotation.set(0,H.flip&&$(2)>.5?df:0,H.roll?N*H.roll*(B%2?1:-1)+B*.3:0),H.sway&&(o.position.y=1.5*ui(N*.9+B)),o.scale.setScalar(ue),A(me,H,$(3));return}for(const ue of[-1,1]){const Ae=nd(H.n)+($(ue*3+11)<H.n%1?1:0);for(let fe=0;fe<Ae;fe++){const Me=Z=>$(50+(ue>0?400:0)+fe*11+Z),He=ue*(H.x[0]+(H.x[1]-H.x[0])*Me(1)**1.35),U=(B+Me(2))*Us;if(H.far&&U>E.z+H.far)continue;const ae=H.s[0]+(H.s[1]-H.s[0])*Me(3);let te=Array.isArray(H.y)?H.y[0]+(H.y[1]-H.y[0])*Me(4):Bw(Q,He,-U)+(H.y??0);H.drift&&(te+=1.6*ui(N*.4+Me(5)*hn)),H.sink&&(te-=H.sink*ae),H.toss&&(te+=1.3*ui(N*.9+Me(5)*hn)),H.swim&&(te+=ae*.12*ui(N*.5*H.swim+Me(5)*hn)),o.position.set(He,te,-U),H.free?o.rotation.set(Me(6)*hn+N*(H.spin??0)*(Me(7)-.3),Me(8)*hn+N*(H.spin??0)*.7,Me(9)*hn):H.face?o.rotation.set(0,-ue*(df/2-.45)+(Me(6)-.5)*.7,0):H.toss?o.rotation.set(.09*ui(N*.8+Me(5)*hn),Me(6)*hn,.13*ui(N*.63+Me(7)*hn)):H.swim?o.rotation.set(.16*ui(N*.5*H.swim+Me(5)*hn+1.4),(ue>0?.35:-.35)+Me(6)*.5,.14*ui(N*.9*H.swim+Me(7)*hn)):o.rotation.set(0,Me(6)*hn,0),o.scale.setScalar(ae*(H.pulse?1+.25*ui(N*2.2+Me(5)*hn):1)),H.tall&&(o.scale.y*=H.tall[0]+(H.tall[1]-H.tall[0])*Me(8)),A(me,H,Me(10))}}})}for(const[B,J]of r)for(const Q of J)Q.userData.moving=O.has(B),Q.visible=Q.count>0,Q.instanceMatrix.needsUpdate=!0,Q.instanceColor&&(Q.instanceColor.needsUpdate=!0)}function A(E,M,w){o.updateMatrix();const L=o.position.z>S-(n?M.over?75:18:M.near??62);for(const D of E)D.userData.near!==L||D.count>=D.instanceMatrix.count||(D.userData.leaf&&D.setColorAt(D.count,M.tint&&D.userData.leaf!=="bark"?c.set(M.tint[0]).lerp(l.set(M.tint[1]),w):c.setScalar(M.dress?.82+.34*w:1)),D.setMatrixAt(D.count++,o.matrix))}return{update:T,settled:E=>(fo[E]??[]).every(({key:M})=>r.has(M)||p.has(M)),dispose(){f=!0,a.abort()}}}const{sin:pf,floor:Vr,PI:id}=Math,uo=30,Uw=[],Nw={1:[{n:.7,x:[0,70],y:[1,7],s:[34,60],lit:15990738,shade:9420938,thick:.2,flat:.45}],4:[{n:.9,x:[46,120],y:[16,62],s:[40,90],lit:13199434,shade:1904662,thick:.9},{n:.4,x:[20,60],y:[34,60],s:[40,70],lit:9389112,shade:1313810,thick:.7}],5:[{n:1.3,x:[0,130],y:[44,78],s:[60,110],lit:9414838,shade:1318699,thick:.95,flat:.6},{n:1.1,x:[24,60],y:[-9,0],s:[16,34],lit:15925247,shade:7315628,thick:.55,flat:.5}],6:[{n:3.2,x:[0,170],y:[-58,-26],s:[50,110],lit:16775920,shade:8825322,thick:1},{n:1.5,x:[30,120],y:[-14,24],s:[26,64],lit:16777215,shade:9417456,thick:1},{n:.5,x:[60,170],y:[20,74],s:[50,110],lit:16774111,shade:12166364,thick:.95}],8:[{n:.5,x:[30,130],y:[-40,50],s:[60,120],lit:12153407,shade:1838356,thick:.35}],9:[{n:1,x:[26,130],y:[-50,50],s:[50,120],lit:16744416,shade:2887534,thick:.75,glow:1.25},{n:.8,x:[30,140],y:[-40,60],s:[50,130],lit:7336959,shade:1057902,thick:.7,glow:1.2},{n:.3,x:[30,90],y:[-30,40],s:[30,70],lit:16767370,shade:9052010,thick:.75,glow:1.3}]},sd=(i,e,t)=>{const n=pf(i*127.1+e*311.7+t*74.7)*43758.5453;return n-Vr(n)};function Fw(i,e){const t=e.quality==="low",n=t?60:190,s=t?300:470,r=new Sa;r.setAttribute("position",new Ge([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);const a=g=>{const p=new Ai(new Float32Array(n*g),g);return p.setUsage(la),p},o=a(4),c=a(4),l=a(3),u=a(3);for(const[g,p]of Object.entries({at:o,form:c,lit:l,shade:u}))r.setAttribute(g,p);const f=new eu().load("./world/sky/clouds.webp");f.colorSpace=Dt,f.anisotropy=2;const h=new gt({transparent:!0,depthWrite:!1,uniforms:{map:{value:f},time:{value:0},mist:{value:new _e},haze:{value:new pe},flash:{value:0},bendCurve:Tn.curve,bendFrom:Tn.from},vertexShader:`attribute vec4 at, form; attribute vec3 lit, shade; varying vec2 uv2, own; varying vec3 bright, dark; varying vec4 body; varying float away;
      ${jo}
      void main() {
        vec3 c = bent(at.xyz); vec4 v = viewMatrix * vec4(c, 1.); away = -v.z;
        v.xy += position.xy * form.xy * .5; gl_Position = projectionMatrix * v;
        float pic = abs(at.w) - 1.; own = position.xy; vec2 q = vec2(position.x * sign(at.w), -position.y) * .5 + .5;
        uv2 = (vec2(mod(pic, 3.), floor(pic / 3.)) + q) / vec2(3., 2.); uv2.y = 1. - uv2.y;
        bright = lit; dark = shade; body = form;
      }`,fragmentShader:`uniform sampler2D map; uniform vec3 mist; uniform vec2 haze; uniform float time, flash; varying vec2 uv2, own; varying vec3 bright, dark; varying vec4 body; varying float away;
      float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float value(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
      void main() {
        // Torn, drifting edges around the solid heart of the cloud.
        vec2 p = own * vec2(body.x, body.y) * .09; float n = value(p + time * .12) * .6 + value(p * 2.7 - time * .1) * .4;
        vec2 push = (vec2(n, value(p + 31.)) - .5) * .035; vec4 c = texture2D(map, uv2 + push * vec2(.33, .5));
        float a = smoothstep(.06 + .5 * n, .95, c.a) * body.z;
        a *= smoothstep(6., 34., away) * smoothstep(${s.toFixed(1)}, ${(s*.72).toFixed(1)}, away);
        if (a < .01) discard;
        float light = smoothstep(.12, .98, dot(c.rgb, vec3(.3, .55, .15)) / max(c.a, .05));
        vec3 tone = mix(dark, bright, light) * body.w + flash * vec3(.5, .6, .8) * light;
        tone = mix(tone, mist, smoothstep(haze.x, haze.y * 1.35, away) * .8);
        gl_FragColor = vec4(tone, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),d=new Ze(r,h);d.frustumCulled=!1,d.renderOrder=1,i.add(d);const m=new _e,v=[];return{update({run:g,clock:p},{rate:_,warp:x},b,S){const T=e.reduced?0:p,A=Vr(g.z/uo);v.length=0;for(let w=A+Math.ceil(s/uo);w>=A-1;w--){const L=Ht((w+.5)*uo*_+x);for(const[D,z]of(Nw[L]??Uw).entries()){const W=Vr(z.n*(t?.5:1)+sd(w,D,1+L));for(let I=0;I<W;I++){const C=N=>sd(w*3+g.seed*.01,D*17+I,N+L*5);v.push({r:z,q:C,z:(w+C(1))*uo,side:C(2)>.5?1:-1})}}}v.sort((w,L)=>L.z-w.z);const E=Math.min(n,v.length);for(let w=0;w<E;w++){const{r:L,q:D,z,side:W}=v[v.length-E+w],I=(F,B)=>F[0]+(F[1]-F[0])*D(B),C=I(L.s,3),N=L.flat?2+Vr(D(4)*2):Vr(D(4)*6),O=C*(L.flat??(N>3?1.15:N>1?.42:.62));o.setXYZW(w,W*I(L.x,5)+2*pf(T*.1+D(6)*id*2),I(L.y,7)+.8*pf(T*.23+D(8)*id*2),-z,(N+1)*(D(9)>.5?1:-1)),c.setXYZW(w,C*(N>3?.75:1),O,L.thick,L.glow??1),m.setHex(L.lit).toArray(l.array,w*3),m.setHex(L.shade).toArray(u.array,w*3)}r.instanceCount=E,d.visible=E>0;for(const w of[o,c,l,u])w.needsUpdate=!0;const M=h.uniforms;M.time.value=T,M.mist.value.copy(b.color),M.haze.value.set(b.near,b.far),M.flash.value=S},dispose:()=>f.dispose()}}const rd=[{color:16774856,size:.05,vel:[.6,.15,0],long:0,amount:.3},{color:15324266,size:.11,vel:[.9,-.9,.3],long:0,amount:.5,flutter:1},{color:16767392,size:.06,vel:[5,.3,1],long:.05,amount:.5},{color:16777215,size:.09,vel:[2.2,-4,1],long:0,amount:1,flutter:.6},{color:16747052,size:.1,vel:[1.2,4.2,0],long:.06,amount:.9,flutter:1,glow:3},{color:12574962,size:.035,vel:[9,-46,4],long:.045,amount:1},{color:16777215,size:.16,vel:[3,.4,0],long:.25,amount:.35},{color:13626111,size:.05,vel:[0,0,0],long:.02,amount:.4,glow:1.5},{color:16763024,size:.07,vel:[.8,.4,0],long:.02,amount:.8,glow:1.2},{color:16751861,size:.08,vel:[.3,.6,0],long:.03,amount:.8,flutter:.5,glow:2.4},{color:16777215,size:.1,vel:[0,3,0],long:.03,amount:.7,flutter:2,glow:2},{color:9348304,size:.035,vel:[0,.1,0],long:0,amount:.25}];function Ow(i,e){const t=Math.round((e.quality==="low"?220:700)*(e.particles??1)),n=new Sa;n.setAttribute("position",new Ge([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);const s=new Float32Array(t*4);for(let l=0;l<s.length;l++)s[l]=Math.random();n.setAttribute("seed",new Ai(s,4));const r={time:{value:0},drift:{value:new k},wind:{value:new k},tint:{value:new _e},shape:{value:new rt},rush:{value:0}},a=new Ze(n,new gt({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 seed; uniform float time, rush; uniform vec3 drift, wind; uniform vec4 shape; varying vec2 p; varying float fade;
        void main() {
          p = position.xy; vec3 room = vec3(90., 52., 120.);
          vec3 at = seed.xyz * room + drift;
          at += shape.z * vec3(sin(time * 1.3 + seed.w * 40.), sin(time * .9 + seed.w * 70.) * .6, cos(time * 1.1 + seed.w * 55.));
          vec3 middle = cameraPosition + vec3(0., 4., -46.);
          at = mod(at - middle + room * .5, room) - room * .5 + middle;
          vec3 go = wind + vec3(0., 0., rush);
          vec4 a = viewMatrix * vec4(at, 1.), b = viewMatrix * vec4(at - go * shape.y, 1.);
          vec2 along = a.xy / -a.z - b.xy / -b.z; float l = length(along);
          vec2 dir = l > 1e-5 ? along / l : vec2(0., 1.); vec2 side = vec2(-dir.y, dir.x);
          float size = shape.x * (.6 + .8 * seed.w);
          vec4 view = mix(b, a, .5 + .5 * position.y);
          view.xy += (side * position.x + dir * position.y) * size;
          gl_Position = projectionMatrix * view;
          float d = -a.z; fade = smoothstep(1.5, 6., d) * smoothstep(104., 60., d) * step(seed.w, shape.w);
          if (d < .5 || -b.z < .5) gl_Position = vec4(2., 2., 2., 1.);
        }`,fragmentShader:`uniform vec3 tint; varying vec2 p; varying float fade;
        void main() { float a = smoothstep(1., .25, length(p)) * fade; if (a < .01) discard; gl_FragColor = vec4(tint, a * .85);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));a.frustumCulled=!1,a.renderOrder=4,i.add(a);const o=new _e,c=new k;return{update({run:l,clock:u,dt:f},h,d,m){const v=rd[h],g=rd[d],p=(x=0,b=0)=>x+(b-x)*m,_=e.reduced;c.set(p(v.vel[0],g.vel[0]),p(v.vel[1],g.vel[1]),p(v.vel[2],g.vel[2])),_||r.drift.value.addScaledVector(c,f),r.time.value=_?0:u,r.wind.value.copy(c),r.rush.value=l.done||_?0:l.vz*(l.time>0?1:0),r.tint.value.set(v.color).multiplyScalar(v.glow??1).lerp(o.set(g.color).multiplyScalar(g.glow??1),m),r.shape.value.set(p(v.size,g.size),p(v.long,g.long),p(v.flutter,g.flutter),p(v.amount,g.amount)*(_?.3:1))}}}const{lerp:ts,smoothstep:ns}=ei,{sin:pn,cos:ad,floor:Hp,max:zw,min:Xo,abs:Zs}=Math,sn=En.length,od=14,cd=(i,e)=>.5*pn(i*.031+e*.021)+.3*pn(e*.047-i*.02+1.7)+.2*pn(i*.083+e*.061),Ns=(i,e,t)=>{const n=Xo(1,zw(0,(t-i)/(e-i)));return n*n*(3-2*n)};function Bw(i,e,t){const n=Zs(e),s=cd(e,t);if(i===0)return Ns(20,95,n)*(7+9*s)-.35;if(i===1)return Ns(17,60,n)*(7+9*s)-.35;if(i===2){const r=Ns(20+9*s,62+16*s,n)*(40+22*s),a=Hp(r/9);return(a+Ns(.62,1,r/9-a))*9-.5}return i===3?Ns(18,80,n)*(13+26*Zs(s))-.5:i===4?Ns(18,90,n)*(16+30*Zs(cd(t,e)))-.9:-12}const Hw=`
  float roll(float x, float z) { return .5 * sin(x * .031 + z * .021) + .3 * sin(z * .047 - x * .02 + 1.7) + .2 * sin(x * .083 + z * .061); }
  float groundAt(int land, float x, float z, float time) {
    float side = abs(x), r = roll(x, z);
    if (land == 0) return smoothstep(20., 95., side) * (7. + 9. * r) - .35;
    if (land == 1) return smoothstep(17., 60., side) * (7. + 9. * r) - .35;
    if (land == 2) { float h = smoothstep(20. + 9. * r, 62. + 16. * r, side) * (40. + 22. * r); float s = floor(h / 9.);
      return (s + smoothstep(.62, 1., h / 9. - s)) * 9. - .5; }
    if (land == 3) return smoothstep(18., 80., side) * (13. + 26. * abs(r)) - .5;
    if (land == 4) return smoothstep(18., 90., side) * (16. + 30. * abs(roll(z, x))) - .9;
    if (land == 5) return -7. + 3.2 * sin(z * .07 + time * 1.3 + x * .03) + 2.4 * sin(x * .09 - time * 1.1 + z * .04) + 1.2 * sin((x + z) * .19 + time * 2.);
    return -60.;
  }
`,Ir=`
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float value(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
  float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * value(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= .5; } return s; }
  float cracks(vec2 p) { vec2 i = floor(p), f = fract(p); float a = 8., b = 8.;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y);
      vec2 o = vec2(hash(i + g), hash(i + g + 19.7)); float d = length(g + o - f);
      if (d < a) { b = a; a = d; } else b = min(b, d); } return b - a; }
`,el=i=>`
  uniform sampler2DArray coat, form;
  vec3 bump = vec3(0.); float pit = 1.;
  vec2 relief(vec2 uv, vec3 eye, int k, float depth) {
    ${i?`float far = length(eye); vec2 dx = dFdx(uv) * 1024., dy = dFdy(uv) * 1024.; float lod = .5 * log2(max(dot(dx, dx), dot(dy, dy)));
    if (far > 60.) return uv;
    vec3 v = eye / far; float fade = smoothstep(60., 30., far); vec2 slide = v.xz / max(.22, v.y) * depth * fade;
    float at = 1., seen = 0., last = 0.; vec2 p = uv, q = uv;
    for (int i = 0; i < 9; i++) { seen = textureLod(form, vec3(p, k), lod).b; if (seen >= at) break; q = p; last = at - seen; at -= 1. / 9.; p -= slide / 9.; }
    float over = seen - at; return mix(p, q, clamp(over / max(.001, over + last), 0., 1.));`:"return uv;"}
  }
  // Colour of one layer, tilting bump and darkening pit by how much it counts.
  vec3 lay(vec2 uv, int k, float amount, vec3 across, vec3 along2) {
    vec3 f = texture(form, vec3(uv, k)).rgb; vec2 t = f.rg * 2. - 1.;
    bump += amount * (across * t.x + along2 * t.y); pit = mix(pit, pit * mix(.42, 1.08, smoothstep(.02, .62, f.b)), amount);
    return texture(coat, vec3(uv, k)).rgb;
  }
`,Gw=i=>{const e=new _e(i),t=e.getHSL({});return e.setHSL(t.h,Xo(1,t.s*1.35),t.l).getHex()},Vw={bomb:16734748,trampoline:3538880,rocket:3135231,charge:16760878,bounce:16767050,spring:6160294,rockets:16738859,gem:13921279,fever:16732120,wild:16732120},Fs=En.map(i=>i.sky.map(Gw)),is=(i,e)=>En.map(t=>new _e(e===void 0?t[i]:t[i][e])),ld=i=>En.map(e=>e[i]??0);function Ww(i,e={}){const{scene:t,gpu:n}=i,s=e.quality==="low",r=new Bt;r.name="World",t.add(r);const a={time:{value:0},along:{value:0},rate:{value:1/ta},warp:{value:0},depth:{value:0},top:{value:new _e},middle:{value:new _e},horizon:{value:new _e},sunColor:{value:new _e},sunAt:{value:new k(-.72,.42,-.62).normalize()},clouds:{value:0},stars:{value:0},aurora:{value:0},nebula:{value:0},fold:{value:0},hole:{value:0},flash:{value:0},surge:{value:0},fever:{value:0},waves:{value:[0,1,2].map(()=>new rt(0,0,1,0))},waveColor:{value:[0,1,2].map(()=>new _e)},accent:{value:new _e},bendCurve:Tn.curve,bendFrom:Tn.from},o={floorA:{value:is("floor",0)},floorB:{value:is("floor",1)},floorC:{value:is("floor",2)},roadA:{value:is("road",0)},roadB:{value:is("road",1)},roadC:{value:is("road",2)},railA:{value:is("rail")},railGlow:{value:ld("railGlow")},bare:{value:ld("bare")},flatSkin:{value:En.map(({ground:F})=>new pe(cs(F[0]),F[1]))},steepSkin:{value:En.map(({ground:F})=>new pe(cs(F[2]),F[3]))},pathSkin:{value:En.map(({path:F})=>new pe(cs(F[0]),F[1]))},kerbSkin:{value:En.map(({kerb:F=["bark",3,0,1]})=>new rt(cs(F[0]),...F.slice(1)))}},c=Tw(n,{low:s});o.coat=c.coat,o.form=c.form;const l=`
    uniform float along, rate, warp, time;
    float depthAt(float z) { return -z * rate + warp; }
  `,u=`
    uniform vec4 waves[3]; uniform vec3 waveColor[3]; uniform float fever;
    vec3 hue(float h) { return .5 + .5 * cos(6.28318 * (h + vec3(0., .33, .67))); }
    vec3 shock(vec2 at2) { vec3 sum = vec3(0.); for (int i = 0; i < 3; i++) { vec4 w = waves[i]; float d = length(at2 - w.xy), edge = w.z * 62.;
      sum += waveColor[i] * w.w * (1. - w.z) * (exp(-pow((d - edge) / (1. + w.z * 3.), 2.)) * 2.4 + smoothstep(edge, edge * .4, d) * .16); } return sum; }
    // Measured from the disc, so the bands glide past instead of flickering.
    vec3 flow(vec2 at2) { vec3 c = hue(length(vec2(at2.x, at2.y + along)) * .012 - time * .55); return c * c; }
  `,f=new Ze(new us(1,48,32),new gt({side:Gt,depthTest:!1,depthWrite:!1,uniforms:a,vertexShader:"varying vec3 ray; void main() { ray = position; gl_Position = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position * 10., 1.); }",fragmentShader:`varying vec3 ray;
        uniform vec3 top, middle, horizon, sunColor, sunAt, accent; uniform float surge, fever;
        uniform float time, clouds, stars, aurora, nebula, fold, hole, flash, depth;
        ${Ir}
        float star(vec2 p, float size) { vec2 i = floor(p); float h = hash(i); vec2 o = vec2(hash(i + 3.1), hash(i + 7.7)) * .6 + .2;
          return step(.9, h) * smoothstep(size, 0., length(fract(p) - o)) * (.55 + .45 * sin(time * 3. + h * 90.)); }
        void main() {
          vec3 d = normalize(ray);
          float seam = atan(d.x, -d.z);
          if (fold > 0.) {
            // Mirror the sky into wedges that breathe and turn.
            float r = acos(clamp(-d.z, -1., 1.)); float a = atan(d.y, d.x) + fold * (time * .12 + r * 1.3);
            float wedge = 6.28318 / 8.; a = abs(mod(a, wedge) - wedge * .5);
            vec3 m = vec3(cos(a) * sin(r), sin(a) * sin(r), -cos(r));
            d = normalize(mix(d, m, fold));
          }
          vec3 c = mix(horizon, middle, smoothstep(-.02, .26, d.y));
          c = mix(c, top, smoothstep(.18, .8, d.y));
          vec2 flat2 = d.xz / max(.06, abs(d.y) + .12);
          if (stars > 0.) {
            vec2 g = vec2(seam, asin(d.y)) * 34.;
            float s = star(g, .12) + star(g * 2.3 + 9., .14) * .7 + star(g * .6 + 4., .07) * 1.6;
            c += vec3(.85, .92, 1.15) * s * stars * smoothstep(-.3, .15, d.y + stars * .6 - .3) * 1.6;
          }
          if (nebula > 0.) {
            vec2 p = vec2(seam * 1.5, d.y * 2.4) + vec2(time * .006, 0.);
            float w = fbm(p * 1.4 + fbm(p * 2.1 + 3.) * 1.6); float v = fbm(p * 2.6 - w * 1.2 + 8.);
            vec3 gas = mix(vec3(.95, .18, .72), vec3(.1, .75, .95), smoothstep(.32, .68, v));
            gas = mix(gas, vec3(1., .78, .35), smoothstep(.6, .82, w) * .8);
            c += gas * pow(smoothstep(.3, .9, w), 1.6) * 1.5 * nebula;
          }
          if (aurora > 0.) {
            float h = d.y; float wave = fbm(vec2(seam * 2.2 + time * .05, time * .07)) * .5 + .12;
            float curtain = pow(.5 + .5 * sin(seam * 34. + fbm(vec2(seam * 6., time * .25)) * 9.), 2.);
            float band = smoothstep(wave - .05, wave + .03, h) * smoothstep(wave + .5, wave + .05, h);
            c += mix(vec3(.1, 1., .55), vec3(.55, .25, 1.), smoothstep(0., .4, h - wave)) * band * (.35 + .75 * curtain) * aurora;
          }
          float away = acos(clamp(dot(d, sunAt), -1., 1.));
          c += sunColor * (smoothstep(.062, .05, away) * 2.6 + exp(-away * 7.) * .38 + exp(-away * 2.2) * .12) * (1. - fold * .6);
          if (clouds > 0. && d.y > -.02) {
            vec2 p = flat2 * .75 + vec2(time * .004, -depth * 1.5);
            float n = fbm(p * 1.25 + fbm(p * 2.5) * .5); float lit = fbm(p * 1.25 + sunAt.xz * .16);
            float cover = smoothstep(.6 - .2 * clouds, .74 - .12 * clouds, n) * smoothstep(0., .14, d.y);
            vec3 puff = mix(mix(middle, vec3(1.), .55) * .86, vec3(1.) * (.75 + .25 * sunColor), smoothstep(.12, -.1, lit - n));
            puff = mix(puff, mix(horizon, top, .55), clamp(clouds - .7, 0., .75));
            c = mix(c, puff, cover * .94);
          }
          if (d.z < 0. && hole + fold < .99) {
            // A sunburst turning slowly behind the end of the road.
            vec2 v = d.xy / max(.05, -d.z) - vec2(0., .06); float r = length(v), a = atan(v.y, v.x) / 6.28318;
            float ray = pow(.5 + .5 * cos(6.28318 * (a * 11. + time * .05)), 1.6) * smoothstep(.02, .5, r);
            c += (mix(sunColor, accent, .55) * ray * (.17 + .3 * surge) + mix(vec3(1.), accent, .5) * exp(-r * 7.) * (.04 + .12 * surge)) * (1. - fold) * (1. - hole);
          }
          if (fever > 0.) {
            vec2 v = d.xy / max(.05, abs(d.z)) - vec2(0., .06); float r = length(v), a = atan(v.y, v.x) / 6.28318;
            vec3 glow = .5 + .5 * cos(6.28318 * (a * 2. + r * .35 - time * .3 + vec3(0., .33, .67))); float w = fract(a * 14. - time * .12);
            c = mix(c, glow * glow * (.34 + .42 * smoothstep(.0, .04, w) * smoothstep(.54, .5, w)), fever * .9);
          }
          c += vec3(.75, .85, 1.) * flash * (.35 + .5 * fbm(flat2 * 2.));
          if (fold > 0.) {
            // Ink folding into ink, mirrored into slow petals.
            vec2 q = vec2(length(d.xy) * 2.6 + d.z - time * .1, atan(abs(d.y), abs(d.x)) * 1.6);
            vec2 w = vec2(fbm(q * 1.5 + time * .04), fbm(q * 1.5 + 4.7)); float v = fbm(q * 1.2 + w * 3.1 + time * .03), u = fbm(q * 3.2 + w * 2.2 + 9.);
            vec3 ink = .5 + .5 * cos(6.28318 * (v * 1.9 + w.x * .7 - time * .03 + vec3(0., .33, .67)));
            float vein = smoothstep(.0, .09, abs(fract(v * 5. + u) - .5)); ink = mix(ink * ink * 1.15, ink * .12, (1. - vein) * .8);
            ink *= .35 + .95 * smoothstep(.25, .7, u); ink += vec3(1., .95, .9) * smoothstep(.72, .86, u) * .6;
            c = mix(c, ink, fold * .96);
          }
          if (hole > 0.) {
            vec3 o = normalize(vec3(.12, .2, -1.)); float e = acos(clamp(dot(d, o), -1., 1.));
            vec2 q = vec2(dot(d, vec3(1., 0., .12)), d.y - o.y) ;
            float disk = exp(-pow(abs(q.y + q.x * .22) * 42., 1.3)) * smoothstep(.42, .1, abs(q.x - .12)) * smoothstep(.055, .075, e);
            float rim = exp(-pow(abs(e - .07) * 260., 1.1));
            c = mix(c, vec3(.0), hole);
            c += (vec3(1., .72, .45) * disk * (.4 + .5 * fbm(vec2(q.x * 30. - time, 1.))) * .5 + vec3(.8, .85, 1.) * rim * .5) * hole;
          }
          gl_FragColor = vec4(c, 1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));f.frustumCulled=!1,f.renderOrder=-10,r.add(f);const h=new Fn(1,1,s?70:170,s?70:170);{const F=h.attributes.position;for(let B=0;B<F.count;B++){const J=F.getX(B)*2,Q=F.getY(B)+.5;F.setXYZ(B,Math.sign(J)*(9*Zs(J)+211*Zs(J)**2.1),0,40-500*Q**1.35)}h.computeVertexNormals()}const d=new bn({roughness:.92,side:Tt});d.onBeforeCompile=F=>{Object.assign(F.uniforms,a,o),F.vertexShader=`varying vec3 spot, hill;
      ${l} ${Hw}
      float shape(float x, float z) { float d = clamp(depthAt(z), 0., ${mn}.);
        float i = floor(d), t = smoothstep(.0, 1., (d - i - 1.) * max(1., 1. / (rate * 46.)) + 1.);
        return mix(groundAt(int(i), x, z, time), groundAt(int(min(${mn}., i + 1.)), x, z, time), t); }
      `+F.vertexShader.replace("#include <beginnormal_vertex>",`vec3 base = (modelMatrix * vec4(position, 1.)).xyz; float e = 1.6;
          float h0 = shape(base.x, base.z);
          vec3 objectNormal = normalize(vec3(h0 - shape(base.x + e, base.z), e, h0 - shape(base.x, base.z + e)));
          hill = objectNormal;`).replace("#include <begin_vertex>","vec3 transformed = position; transformed.y += h0; spot = vec3(base.x, h0, base.z);"),F.fragmentShader=`varying vec3 spot, hill;
      ${l} ${Ir} ${el(!s)} ${u}
      uniform vec3 floorA[${sn}], floorB[${sn}], floorC[${sn}]; uniform float bare[${sn}];
      uniform vec2 flatSkin[${sn}], steepSkin[${sn}];
      const vec3 X = vec3(1., 0., 0.), Y = vec3(0., 1., 0.), Z = vec3(0., 0., 1.);
      `+F.fragmentShader.replace("#include <color_fragment>",`float deep = clamp(depthAt(spot.z + (fbm(spot.xz * .09) - .5) * 26.), 0., ${mn}.999);
          int id = int(floor(deep));
          if (bare[id] > .5 || spot.y < -45.) discard;
          vec3 tone, shine = vec3(0.), c3 = floorC[id]; float gloss = .92;
          vec2 p = spot.xz; float n = fbm(p * .07), wide = fbm(p * .021 + 7.);
          vec3 eye = cameraPosition - spot, up = normalize(hill);
          if (id == 5) { // Open sea: deep troughs, lit crests, torn foam.
            vec2 q = p * .42; float t = time * .9, e = .22;
            float r0 = fbm(q + vec2(t * .3, t)) + .6 * fbm(q * 2.3 - t);
            bump = .95 * vec3(r0 - fbm(q + vec2(t * .3 + e, t)) - .6 * fbm(q * 2.3 - t + vec2(e, 0.)), 0., r0 - fbm(q + vec2(t * .3, t + e)) - .6 * fbm(q * 2.3 - t + vec2(0., e))) / e * .5;
            float crest = smoothstep(-9., -1.6, spot.y);
            float lace = fbm(p * .55 + vec2(time * .25, 0.)), web = cracks(p * .32 + lace * 2.2);
            float foam = smoothstep(.45, .95, crest * .85 + lace * .55) * smoothstep(.34, .02, web * (1.25 - crest)) + smoothstep(.9, 1.15, crest + lace * .5);
            tone = mix(floorA[5], floorB[5], crest); tone += vec3(.02, .16, .15) * crest * (.4 + r0);
            tone = mix(tone, c3, clamp(foam, 0., 1.)); gloss = mix(.09, .75, clamp(foam, 0., 1.));
          } else {
            vec2 a = flatSkin[id], b = steepSkin[id]; vec2 uv = p / a.y;
            float s = smoothstep(.1, .34, 1. - up.y + (n - .5) * .2);
            tone = lay(relief(uv, eye, int(a.x), .45 / a.y), int(a.x), 1. - s, X, -Z);
            // A larger, turned copy hides the repeat in the distance.
            tone = mix(tone, texture(coat, vec3(mat2(.8, .6, -.6, .8) * uv * .23, a.x)).rgb, .42);
            if (s > .01) tone = mix(tone, mix(lay(vec2(spot.z, -spot.y) / b.y, int(b.x), s, Z, Y), texture(coat, vec3(vec2(spot.z, -spot.y) / b.y * .31, b.x)).rgb, .3), s);
            if (id == 0) { tone *= mix(vec3(.72, .9, .66), vec3(1.32, 1.18, .8), n) * (.86 + .3 * wide); }
            else if (id == 1) tone *= mix(vec3(.5, .66, .48), vec3(1.15, 1.12, .8), n);
            else if (id == 2) { float band = fract(spot.y * .19 + n * .8 + wide); tone *= mix(vec3(1.), mix(vec3(1.02, .66, .58), vec3(1.3, 1.16, .98), smoothstep(.25, .6, band) * smoothstep(1., .82, band)), s) * (.85 + .35 * n); }
            else if (id == 3) { shine = vec3(.02, .1, .17) * s; gloss = mix(.72, .16, s); tone *= .88 + .22 * n; }
            else if (id == 4) { float k = cracks(p * .075 + .9 * n) + (pit - .75) * .22; float low2 = smoothstep(26., -1., spot.y);
              float hot = smoothstep(.13 + .07 * wide, .0, k), warm = smoothstep(.42, .0, k); float pulse = .75 + .4 * sin(time * 1.3 + n * 14.);
              tone *= .62 + .7 * n; shine = (c3 * warm * warm * .35 + mix(c3, vec3(1., .72, .2), hot * hot) * hot * 2.6 * pulse) * low2; }
          }
          vec3 dance = flow(spot.xz); tone = mix(tone, (dot(tone, vec3(.4)) + .1) * dance * 2., fever * .8); shine += dance * .07 * fever + shock(spot.xz);
          diffuseColor.rgb = tone * mix(1., pit, .85);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gloss;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(up + bump * 1.15, 0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += shine;")};const m=new Ze(h,Ei(d));m.frustumCulled=!1,m.receiveShadow=!0,r.add(m);const v=560,g=new Fn(od*2,v,6,s?90:180).rotateX(-Math.PI/2),p=new bn({roughness:.7,side:Tt});p.onBeforeCompile=F=>{Object.assign(F.uniforms,a,o),F.vertexShader=`varying vec3 spot;
`+F.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 spot = (modelMatrix * vec4(position, 1.)).xyz;`),F.fragmentShader=`varying vec3 spot;
      ${l} ${Ir} ${el(!s)} ${u}
      uniform vec3 accent; uniform float surge; uniform vec3 roadA[${sn}], roadB[${sn}], roadC[${sn}]; uniform vec2 pathSkin[${sn}];
      const vec3 X = vec3(1., 0., 0.), Y = vec3(0., 1., 0.), Z = vec3(0., 0., 1.);
      float line(float d, float w) { float e = fwidth(d); return 1. - smoothstep(w - e, w + e, abs(d)); }
      vec3 wheel(float h) { return .5 + .5 * cos(6.28318 * (h + vec3(0., .33, .67))); }
      `+F.fragmentShader.replace("#include <color_fragment>",`float deep = clamp(depthAt(spot.z), 0., ${mn}.999); int id = int(floor(deep));
          vec2 p = vec2(spot.x, -spot.z); vec3 tone, shine = vec3(0.); float gloss = .8, metal = 0., alpha = 1., paint = 0.;
          vec3 a = roadA[id], b = roadB[id], c3 = roadC[id], eye = cameraPosition - spot; float side = abs(p.x), n = fbm(p * .11), f = fbm(p * .9);
          vec2 k = pathSkin[id]; int K = int(k.x);
          if (id == 1 || id == 5) { vec2 uv = vec2(p.y, p.x) / k.y; tone = lay(relief(uv, vec3(-eye.z, eye.y, eye.x), K, .3 / k.y), K, 1., -Z, -X); tone *= .82 + .4 * n; gloss = id == 5 ? mix(.16, .6, smoothstep(.35, .6, n)) : .74; if (id == 5) tone *= mix(.55, 1., gloss); }
          else if (id < 10) { vec2 uv = vec2(p.x, -p.y) / k.y; tone = lay(relief(uv, eye, K, (id > 5 ? .12 : .5) / k.y), K, 1., X, -Z); if (id < 7) tone = mix(tone, texture(coat, vec3(mat2(.8, .6, -.6, .8) * uv * .29, K)).rgb, .3); }
          if (id == 0) { float mow = step(.5, fract(p.y / 12.)); tone *= mix(vec3(.92, 1., .78), vec3(1.34, 1.3, 1.), mow) * (.9 + .22 * n); paint = max(line(side - 12.6, .17), line(p.y - 2.2, .24) * step(side, 12.6)); tone = mix(tone, vec3(.95) * (.7 + .4 * pit), paint * smoothstep(.25, .5, pit)); gloss = .95; }
          else if (id == 2) tone *= .82 + .4 * n;
          else if (id == 3) { float drift = smoothstep(.5, .66, n + .22 * smoothstep(6., 13., side)); vec3 snow2 = texture(coat, vec3(p / 9., ${cs("snow")}.)).rgb; gloss = mix(.1, .8, drift); shine = vec3(.02, .13, .2) * (1. - drift) * (.5 + pit * .5); tone = mix(tone, snow2, drift); bump *= mix(.55, 1., drift); }
          else if (id == 4) { float hot = smoothstep(.62, .42, pit) * smoothstep(.38, .62, n + .12); shine = mix(c3, vec3(1., .7, .2), hot) * hot * (1.5 + .7 * sin(time * 1.8 + n * 16.)); }
          else if (id == 6) { float puff = fbm(p * .22 + vec2(0., time * .05)); tone = mix(vec3(.45, .6, .95), vec3(.86, .9, 1.), smoothstep(.3, .62, puff)) * (.8 + .2 * pit); shine = vec3(.05, .06, .09) + vec3(.22, .09, .03) * smoothstep(8., 14., side); bump *= .8; gloss = 1.; }
          else if (id >= 7 && id < 10) { tone *= mix(vec3(.5), a * 9., .5) * (.8 + .4 * n); metal = .55; gloss = .38 + .3 * f;
            float pulse = smoothstep(.0, .12, fract(p.y / 54. - time * .9)) * smoothstep(.3, .12, fract(p.y / 54. - time * .9));
            shine = c3 * (line(side - 11.6, .12) * 1.3 + line(side - 4.6, .05) * .8 * step(.5, fract(p.y / 9.)) + pulse * line(side - 11.6, .5)); }
          else if (id == 10) { // Ink dropped in water, forever folding into itself.
            vec2 q = p * .055; vec2 w = vec2(fbm(q + time * .05), fbm(q + 5.2 - time * .04)); vec2 w2 = vec2(fbm(q + 3. * w + 1.7), fbm(q + 3. * w + 9.2 + time * .06)); float v = fbm(q + 3.4 * w2);
            tone = wheel(v * 1.7 + w.x * .8 - time * .04); tone *= smoothstep(.0, .25, abs(v - .5) * 2.) * .8 + .12; shine = tone * tone * .5; bump = vec3(w2.x - .5, 0., w2.y - .5) * 1.4; gloss = .12; metal = .35; }
          else if (id == 11) { float dots = smoothstep(.09, .0, length(fract(p / vec2(7., 18.)) - .5) - .012); tone = vec3(0.); shine = c3 * dots * 1.6; alpha = dots > .02 ? 1. : 0.; }
          if (id < 11) {
            // Lights racing down both sides, and arrows that rush you on.
            float lap = fract(p.y / 42. - time * 1.6), comet = smoothstep(.0, .05, lap) * smoothstep(.55, .05, lap), lane = side - 13.1;
            shine += accent * (line(lane, .13) * (.5 + 2.6 * comet) + exp(-abs(lane) * 1.1) * (.05 + .4 * comet)) * (.55 + .7 * surge);
            float ch = fract((p.y + side * 1.1) / 9. - time * 2.2), arrow = smoothstep(.0, .04, ch) * smoothstep(.34, .3, ch) * smoothstep(3.4, 3.2, side);
            shine += mix(accent, vec3(1.), .25) * arrow * (.05 + .42 * surge);
          }
          // Landing rings under every hoop, worn into the surface.
          if (id < 11) { float row = p.y - 17. - 36. * floor((p.y - 17.) / 36. + .5); float r = length(vec2(p.x, row));
            float mark = max(line(r - 3.2, .2), line(r - 6.6, .12)) * step(2., p.y) * smoothstep(.2, .55, pit + .2 * f);
            tone = mix(tone, id == 0 ? vec3(.95) : c3, mark * .6); shine += c3 * mark * (id > 5 ? .5 : .05); }
          { vec3 dance = hue((p.y - along) * .014 - time * .7); dance *= dance; float lane = smoothstep(4.4, 4.1, side) * .5 + smoothstep(8.9, 8.6, side) * .5;
            tone = mix(tone, dance * (.22 + .5 * lane), fever * .92); shine += dance * (.05 + .2 * lane) * fever; if (fever > .5 || id < 11) { shine += shock(spot.xz); } if (fever > .5) alpha = 1.; }
          if (alpha < .5) discard;
          diffuseColor.rgb = tone * mix(1., pit, id == 10 ? 0. : .8);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gloss;").replace("#include <metalnessmap_fragment>","float metalnessFactor = metal;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(Y + bump, 0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += shine;")},p.customProgramCacheKey=()=>"road";const _=new Ze(g,Ei(p));_.receiveShadow=!0,_.frustumCulled=!1,r.add(_);const x=new ut;{const F=s?8:16,B=[0];for(;B.at(-1)<v;)B.push(B.at(-1)+(B.at(-1)<(s?90:170)?s?1.8:.75:4.5));const J=[],Q=[],H=[];for(const me of B)for(let q=0;q<=F;q++){const $=-.9+q/F*(Math.PI+1.8),ue=$<0||$>Math.PI,Ae=ue?Math.sign(Math.PI/2-$):ad($);J.push(Ae*.6,ue?pn($)*2:pn($)*.8,50-me),Q.push(ue?Ae:ad($),ue?0:pn($),q/F)}const X=F+1;for(let me=0;me<B.length-1;me++)for(let q=0;q<F;q++){const $=me*X+q;H.push($,$+X,$+1,$+1,$+X,$+X+1)}x.setAttribute("position",new Ge(J,3)),x.setAttribute("normal",new Ge(J,3)),x.setAttribute("rim",new Ge(Q,3)),x.setIndex(H)}const b=new bn({roughness:.5,side:Tt});b.onBeforeCompile=F=>{Object.assign(F.uniforms,a,o),F.vertexShader=`attribute vec3 rim; varying vec3 spot, hill, wrap; varying float arc; uniform vec4 kerbSkin[${sn}];
      ${l}
      float hash3(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
      float soft3(vec3 p) { vec3 i = floor(p), f = fract(p); f *= f * (3. - 2. * f);
        return mix(mix(mix(hash3(i), hash3(i + vec3(1, 0, 0)), f.x), mix(hash3(i + vec3(0, 1, 0)), hash3(i + vec3(1, 1, 0)), f.x), f.y),
          mix(mix(hash3(i + vec3(0, 0, 1)), hash3(i + vec3(1, 0, 1)), f.x), mix(hash3(i + vec3(0, 1, 1)), hash3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
      vec3 swell(vec2 at, vec2 out2, float z, vec4 k) { vec3 q = vec3(at * k.w, z); vec3 s = q + vec3(modelMatrix[3].x * 3.1, 0., 0.);
        float d = (soft3(s * vec3(.5, .5, .3) / max(.5, k.w * .55)) - .42) * 1.5 + (soft3(s * 1.1 / max(.5, k.w * .5)) - .5) * .55;
        return q + vec3(out2, 0.) * d * k.z; }
      `+F.vertexShader.replace("#include <beginnormal_vertex>",`float wz = position.z + modelMatrix[3].z; vec4 k = kerbSkin[int(clamp(depthAt(wz), 0., ${mn}.))];
          vec2 turn = vec2(-rim.y, rim.x);
          vec3 here = swell(position.xy, rim.xy, wz, k), next = swell(position.xy + turn * .2, rim.xy, wz, k), on = swell(position.xy, rim.xy, wz + .5, k);
          vec3 objectNormal = normalize(cross(next - here, on - here)); objectNormal *= dot(objectNormal.xy, rim.xy) < 0. ? -1. : 1.;
          float flip = sign(modelMatrix[0].x); hill = objectNormal * vec3(flip, 1., 1.); wrap = vec3(turn * vec2(flip, 1.), 0.); arc = rim.z * 4.4 * k.w;`).replace("#include <begin_vertex>","vec3 transformed = vec3(here.xy, position.z); spot = (modelMatrix * vec4(transformed, 1.)).xyz;"),F.fragmentShader=`varying vec3 spot, hill, wrap; varying float arc;
      ${l} ${Ir} ${el(!1)}
      uniform float fever; uniform vec3 railA[${sn}]; uniform float railGlow[${sn}]; uniform vec4 kerbSkin[${sn}];
      vec3 wheel(float h) { return .5 + .5 * cos(6.28318 * (h + vec3(0., .33, .67))); }
      `+F.fragmentShader.replace("#include <color_fragment>",`float deep = clamp(depthAt(spot.z), 0., ${mn}.999); int id = int(floor(deep)); if (id == 0 || id == 11) discard;
          vec4 k = kerbSkin[id]; vec3 out3 = normalize(hill), shine = vec3(0.); float gloss = .85, metal = 0., n = fbm(vec2(spot.z * .2, arc * .5)); float high = smoothstep(-.3, .6, spot.y);
          // Bark runs along a log, everything else lies as it fell.
          bool wood = id == 1 || id == 5; vec2 uv = (wood ? vec2(arc, spot.z) : vec2(spot.z, -arc)) / k.y;
          vec3 tone = wood ? lay(uv, int(k.x), 1., wrap, vec3(0., 0., -1.)) : lay(uv, int(k.x), 1., vec3(0., 0., 1.), wrap);
          tone *= .8 + .45 * n;
          if (id == 1) tone = mix(tone, texture(coat, vec3(spot.xz / 4., ${cs("moss")}.)).rgb, smoothstep(.55, .8, out3.y * .6 + n * .7));
          if (id == 2) tone *= 1.25; if (id == 3) gloss = .7; if (id == 5) { gloss = .35; tone *= .7; }
          if (id == 4) { float hot = smoothstep(.62, .36, pit) * smoothstep(1.5, -.2, spot.y); shine = railA[4] * hot * 2.4 * (.8 + .3 * sin(time * 1.6 + n * 12.)); }
          if (id == 6) { tone = mix(vec3(.5, .64, .96), vec3(.95, .93, .96), high); shine = vec3(.05, .06, .1) + vec3(.16, .07, .02) * max(0., out3.y); gloss = 1.; bump *= .45; }
          if (fever > 0.) { vec3 dance = wheel((spot.z + along) * .02 + time * .8); tone = mix(tone, dance, fever * .8); shine += dance * fever * .4; }
          if (id >= 7 && id < 10) { float strip = smoothstep(.5, .62, out3.y) * smoothstep(.2, .3, .5 - abs(fract(spot.z / 9.) - .5) + .18); metal = .6; gloss = .35; tone *= .8; shine = railA[id] * railGlow[id] * strip; }
          if (id == 10) { tone = wheel(spot.z * .012 + n * .8 - time * .2); shine = tone * tone * .9; gloss = .1; metal = .4; }
          
          diffuseColor.rgb = tone * mix(1., pit, .85);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gloss;").replace("#include <metalnessmap_fragment>","float metalnessFactor = metal;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(out3 + bump * .9, 0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += shine;")},b.customProgramCacheKey=()=>"rail",Ei(b);const S=[1,-1].map(F=>{const B=new Ze(x,b);return B.scale.x=F,B.position.x=F*(od+.45),B.frustumCulled=!1,B.receiveShadow=!0,r.add(B),B}),T=(F,B)=>new Ze(new us(1,s?48:96,s?32:64),new gt({uniforms:{...a,shown:{value:0}},transparent:!0,vertexShader:"varying vec3 n, v, at; varying mat3 turn; void main() { at = position; turn = mat3(modelMatrix) / length(modelMatrix[0].xyz); n = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); v = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 n, v, at; varying mat3 turn; uniform vec3 sunAt; uniform float time, shown;
          ${Ir}
          float ball(vec3 p) { vec3 w = pow(abs(normalize(p)), vec3(4.)); w /= w.x + w.y + w.z; return fbm(p.yz + 3.) * w.x + fbm(p.zx + 11.) * w.y + fbm(p.xy + 23.) * w.z; }
          void main() { vec3 s = normalize(at);  float day = smoothstep(-.12, .45, dot(normalize(n), sunAt)); vec3 c; float rim = pow(1. - max(0., dot(normalize(n), normalize(v))), 3.);
            ${F}
            c += ${B} * rim * (.25 + day);
            gl_FragColor = vec4(c, shown);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`})),A=T(`float land = smoothstep(.5, .55, ball(s * 1.9)); float high = ball(s * 7.); vec3 sea = mix(vec3(.01, .07, .25), vec3(.02, .24, .5), ball(s * 5.));
     vec3 soil = mix(vec3(.08, .24, .05), vec3(.45, .34, .16), smoothstep(.4, .62, high)); soil = mix(soil, vec3(.92), smoothstep(.8, .92, abs(s.y)));
     c = mix(sea, soil, land); float cloud = smoothstep(.5, .7, ball(s * 3.4 + vec3(time * .004, 0., 0.) + ball(s * 8.) * .5)); c = mix(c, vec3(.96), cloud * .9);
     vec3 lights = vec3(1., .7, .3) * land * smoothstep(.6, .72, ball(s * 46.)) * 1.3; c = c * (day * 1.5 + .015) + lights * (1. - day) * (1. - cloud);`,"vec3(.25, .6, 1.5)"),E=T(`float bowl = 0., bright = 0.; vec3 tip = vec3(0.);
     for (int o = 0; o < 4; o++) {
       float size = 2.2 * pow(2.1, float(o)); vec3 q = s * size + float(o) * 7.3, i = floor(q);
       for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
         vec3 g = i + vec3(x, y, z); vec3 h = vec3(hash(g.xy + g.z * 3.1), hash(g.yz + g.x * 5.7), hash(g.zx + g.y * 2.3)); if (h.x > .62) continue;
         vec3 to = q - g - h.yzx * .7 - .15; float r = .22 + .3 * h.z, d = length(to) / r; if (d > 1.5) continue;
         float wall = smoothstep(.55, .95, d) * smoothstep(1.45, 1., d); tip += to / (r * d + .01) * (smoothstep(.45, .85, d) * smoothstep(1., .85, d) - .7 * smoothstep(.95, 1.1, d) * smoothstep(1.45, 1.1, d)) * (-.75 + .1 * float(o));
         bowl += (1. - smoothstep(.6, 1., d)) * .16; bright += wall * .1; } }
     vec3 m = normalize(normalize(n) + turn * tip); day = smoothstep(-.05, .8, dot(m, sunAt)) * smoothstep(-.2, .2, dot(normalize(n), sunAt));
     float sea = smoothstep(.42, .6, ball(s * 1.3 + 4.)); c = vec3(.62, .6, .58) * (.62 + .55 * ball(s * 6.)) * mix(1., .62, sea) * (1. + bright - bowl) * (day * 1.9 + .015);`,"vec3(.02)");for(const F of[A,E])F.frustumCulled=!1,F.visible=!1,r.add(F);const M=kw(r,e,i),w=Ow(r,e),L=Fw(r,e),D=new of(n),z=En.map(({sky:[F,B,J],light:Q,power:H})=>{const X=new up,me=new Ze(new us(40,24,16),new gt({side:Gt,uniforms:{a:{value:new _e(F)},b:{value:new _e(B)},c:{value:new _e(J)}},vertexShader:"varying float h; void main() { h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying float h; uniform vec3 a, b, c; void main() { gl_FragColor = vec4(mix(c * .8, mix(b, a, smoothstep(.2, 1., h)), smoothstep(-.08, .3, h)), 1.); }"})),q=new Ze(new Fn(18,12),new kt({color:new _e(Q).multiplyScalar(H*2.4),side:Tt}));q.position.set(-16,22,-14),q.lookAt(0,0,0),X.add(me,q);const $=D.fromScene(X,.03,.1,100);for(const ue of[me,q])ue.geometry.dispose(),ue.material.dispose();return $});D.dispose();const W=new _e,I=new _e,C=new _e,N=new k;function O(F){const{run:B,clock:J,camera:Q}=F,H=a.time.value=e.reduced?0:J,X=B.depth,me=Ht(X),q=Xo(mn,me+1),$=B.rate/ta,ue=Xo(.45,90*$),Ae=ns(X-me,1-ue,1),fe=En[me],Me=En[q],He=(y,V,ee)=>ee.copy(W.setHex(y)).lerp(I.setHex(V),Ae),U=y=>ts(fe[y]??0,Me[y]??0,Ae);a.along.value=B.z,a.rate.value=$,a.warp.value=X-B.z*$,a.depth.value=X,a.surge.value=F.surge??0,a.fever.value=F.fever??0;let ae=0;if(!e.reduced)for(let y=B.events.length-1;y>=0&&ae<3;y--){const V=B.events[y],ee=(B.time-V.time)/.85;if(ee>1)break;const ce=V.type==="hoop"?fe.hoops[0]:Vw[V.type];ce===void 0||V.type==="bounce"&&!V.extra||(a.waves.value[ae].set(V.x,-V.z,ee,V.type==="hoop"?.7:1),a.waveColor.value[ae++].setHex(ce))}for(;ae<3;ae++)a.waves.value[ae].w=0;He(fe.hoops[0],Me.hoops[0],a.accent.value),He(Fs[me][0],Fs[q][0],a.top.value),He(Fs[me][1],Fs[q][1],a.middle.value),He(Fs[me][2],Fs[q][2],a.horizon.value),He(fe.sun,Me.sun,a.sunColor.value);for(const y of["clouds","stars","aurora","nebula","fold","hole"])a[y].value=U(y);const te=H*.37%1,Z=U("bolts")*(te<.1?Zs(pn(te*90))*(1-te*10):0);a.flash.value=e.reduced?0:Z,t.fog.color.copy(a.horizon.value),t.fog.near=ts(fe.fog[0],Me.fog[0],Ae),t.fog.far=ts(fe.fog[1],Me.fog[1],Ae),t.background=t.fog.color,t.environment=z[Ae>.5?q:me].texture,t.environmentIntensity=U("fill")+Z*.8,He(fe.light,Me.light,C),N.set(-.72,.85,.5).normalize(),a.fever.value>.01&&C.lerp(I.setHSL(H*.4%1,1,.62),.6*a.fever.value),i.light(B.z,N,C,U("power")+Z*3);const se=e.reduced?.25:1,ve=U("wild")*se*ns(B.z,10,190),le=B.z;Tn.curve.value.set(72e-5*ve*(pn(le/97)+.6*pn(le/41+1)),52e-5*ve*(pn(le/73+2)+.55*pn(le/33))-12e-5,se*(U("twist")*(.011+.006*pn(le/60))+6e-4*ve*pn(le/83))),Tn.from.value=-B.z,m.visible=!(fe.bare&&Me.bare),m.position.z=-B.z;const xe=Hp(B.z/9)*9;_.position.z=-xe-v/2+50;for(const y of S)y.position.z=-xe;const he=(y,V)=>{y.visible=V>.01,y.material.uniforms.shown.value=V},ge=X-6.55;if(he(A,ns(ge,0,.5)*(1-ns(X,8.6,9))),A.visible){const y=ns(ge,0,2.4);A.scale.setScalar(ts(2250,760,y)),A.position.set(Q.position.x-ts(500,1500,y),Q.position.y-ts(1900,900,y),Q.position.z-ts(2300,2700,y)),A.rotation.set(.5,H*.008+1.2,.2)}const P=X-7.15;he(E,ns(P,0,.25)*(1-ns(P,1,1.25))),E.visible&&(E.scale.setScalar(150),E.position.set(Q.position.x+330+P*130,Q.position.y+120,Q.position.z-900+P*760),E.rotation.y=H*.01),M.update(F,{rate:$,warp:a.warp.value,land:me}),w.update(F,me,q,Ae),L.update(F,{rate:$,warp:a.warp.value},t.fog,a.flash.value)}return{update:O,settled:M.settled,dispose(){r.removeFromParent(),M.dispose(),c.dispose(),L.dispose();for(const F of z)F.dispose();r.traverse(F=>{F.geometry?.dispose(),F.material?.dispose?.()})}}}let Gp;function qw(){const i=new URL("./grip/glove.glb",document.baseURI);return Gp??=new Fp().loadAsync(i.href).then(({scene:e})=>{const t=e.getObjectByName("Glove").geometry,{position:n,normal:s}=t.attributes;return t.morphAttributes.normal=t.morphAttributes.position.map(r=>{const a=n.clone();for(let l=0;l<a.array.length;l++)a.array[l]+=r.array[l];const o=new ut().setIndex(t.index).setAttribute("position",a);o.computeVertexNormals();const c=o.attributes.normal;for(let l=0;l<c.array.length;l++)c.array[l]-=s.array[l];return c}),t})}const Ea=k,Vp=new Ea(1.365,-.148,.651),jw=new Ea(.654,-.492,.599).normalize(),Xw=new Ea(.34,-.25,.91).normalize(),{PI:Lo,cos:$w,sin:mf}=Math,{smoothstep:tl}=ei;function Kw(){const i=new bn({roughness:.68});return i.onBeforeCompile=e=>{e.vertexShader=`
      varying vec4 cut;
      #ifndef USE_UV1
        attribute vec2 uv1;
      #endif
    `+e.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      cut=vec4(uv.x,uv1.x,uv.y,uv1.y);
    `),e.fragmentShader=`
      varying vec4 cut;
      float stitch(float d,float stepLength){
        float pulse=smoothstep(-.35,.17,cos(stepLength*125.));
        return pulse*(1.-smoothstep(.001,.005+fwidth(d),abs(d)));
      }
      float panel(float d,float thickness){
        return 1.-smoothstep(thickness,thickness+fwidth(d)+.0009,abs(d));
      }
    `+e.fragmentShader.replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      vec3 navy=vec3(.012,.024,.059);
      vec3 sky=vec3(.012,.37,.58);
      vec3 ice=vec3(.78,.836,.845);
      vec3 gold=vec3(1.,.54,.025);
      float t=dot(cut.xyz-vec3(-.286,-.096,-.01),vec3(-.26,-.46,-.85));
      float lateral=dot(cut.xyz-vec3(-.286,-.096,-.01),vec3(.961,0.,-.276));
      float hand=-cut.z;
      float face=dot(cut.xyz,vec3(-.84,-.46,-.29));
      float a=face - .17*sin(3.6*hand+.04) - .25;
      float b=t+.37*lateral;
      float c=cut.y+.14-.53*cut.x-.02*cos(14.*hand);
      vec3 tint=mix(navy,vec3(.036,.089,.182),smoothstep(-.085,.085,c));
      tint=mix(tint,vec3(.004,.011,.025),panel(c,.023));
      tint=mix(tint,vec3(.3,.45,.57),stitch(c,hand));
      float accent=cut.x+.062+hand*.24-.085*cos(4.*hand);
      tint=mix(tint,sky,panel(accent,.036));
      tint=mix(tint,ice,panel(accent+.077,.013));
      tint=mix(tint,ice,smoothstep(.015,.029,a));
      tint=mix(tint,sky,panel(a,.018));
      tint=mix(tint,navy,panel(a-.036,.004));
      tint=mix(tint,navy,panel(b-.577,.028)*smoothstep(.34,.8,cut.w));
      tint=mix(tint,gold,panel(b-.566,.01)*smoothstep(.34,.8,cut.w));
      tint=mix(tint,navy,panel(lateral+.054,.012)*smoothstep(.29,.59,cut.w));
      tint=mix(tint,vec3(.22,.34,.51),stitch(lateral+.054,t)*smoothstep(.29,.59,cut.w));
      tint=mix(tint,navy,smoothstep(.93,.955,b)*smoothstep(.7,.9,cut.w));
      float wear=smoothstep(.51,.68,hand)*(1.-smoothstep(.1,.55,cut.w));
      tint=mix(tint,vec3(.009,.019,.038),wear);
      tint=mix(tint,ice,wear*panel(hand-1.28+cut.x*.61,.052));
      vec2 weave=vec2(t,lateral)*32.;
      vec2 width=fwidth(weave);
      float detail=1.-smoothstep(.38,1.1,max(width.x,width.y));
      vec2 coord=fract(weave+vec2(.5*mod(floor(weave.y),2.),0.))-.5;
      float dimples=(1.-smoothstep(.10,.26,length(coord)))*detail;
      float grain=fract(52.982*fract(dot(floor(vec2(hand,face)*253.),vec2(.06711,.00583))));
      tint *= .956+.088*grain*detail-.47*dimples;
      tint *= .71+.29*smoothstep(-.05,.19,hand);
      tint *= 1.-.3*smoothstep(.3,.47,hand)*(1.-smoothstep(.55,.78,hand))*(1.-cut.w);
      diffuseColor.rgb*=tint;
      roughnessFactor-=.18*smoothstep(.05,.4,a);
    `)},i}function Yw(){const i=[[-.217,.104,.143,0],[-.175,.215,.26,0],[-.117,.253,.329,1],[-.08,.278,.353,2],[-.04,.281,.358,3],[.027,.289,.347,3],[.038,.318,.361,0],[.052,.329,.367,1],[.068,.329,.367,2],[.075,.329,.367,3],[.09,.325,.36,3],[.245,.331,.362,3],[.267,.334,.367,2],[.284,.333,.367,1],[.298,.314,.353,0],[.32,.306,.345,0],[.339,.323,.364,1],[.4,.328,.366,2],[.408,.325,.36,2],[.42,.321,.355,0],[.442,.323,.356,1],[.48,.343,.369,2],[.54,.351,.378,3],[.62,.36,.388,3],[.675,.372,.401,2],[.736,.375,.404,2],[.83,.393,.417,3],[1.1,.435,.453,3],[1.48,.467,.492,3],[1.9,.485,.496,3],[2.29,.478,.484,3],[2.48,.454,.466,3],[2.68,.44,.467,3],[3.22,.5,.53,3],[4.2,.527,.57,3]],e=[],t=[],n=[],s=[],r=Vp.clone(),a=64;for(let c=0;c<i.length;c++){const[l,u,f,h]=i[c],d=Xw.clone().lerp(jw,tl(l,-.2,.57)).normalize();r.addScaledVector(d,l-(c?i[c-1][0]:0));const m=d.clone().cross(new Ea(-.66,.52,.61)).normalize(),v=m.clone().cross(d).normalize();for(let g=0;g<=a;g++){const p=2*Lo*(g/a-.5),_=mf(p),x=$w(p),b=tl(l,.43,.62)*(1-tl(l,.64,1.15)),S=r.clone().addScaledVector(m,u*_*.964).addScaledVector(v,f*x*.937);S.addScaledVector(d,b*(.018*mf(p*4+l*16)+.036*_)),e.push(...S.toArray()),t.push(g/a,l);const T=[.24,.52,.82,1][h];n.push(T,T,T);const A=c*(a+1)+g,E=A+a+1;g<a&&c<i.length-1&&s.push(A,A+1,E,A+1,E+1,E)}}const o=new ut;return o.setAttribute("position",new Ge(e,3)),o.setAttribute("uv",new Ge(t,2)),o.setAttribute("color",new Ge(n,3)),o.setIndex(s),o.computeVertexNormals(),o}function Jw(){const i=document.createElement("canvas");i.width=1024,i.height=2048;const e=i.getContext("2d");e.scale(1,-1),e.translate(0,-2048),e.scale(1024,2048/4.6),e.translate(0,.3);const t="#132745",n="#09172b",s="#ffbe20",r="#00aeda",a="#ecf5ed";function o(f,h,d){e.fillStyle=d,e.fillRect(-.01,f,1.02,h-f)}o(-.3,4.3,t),o(-.11,-.064,r),o(.045,.29,n),o(.065,.08,s),o(.263,.287,s),o(.31,.45,n),o(.342,.391,a),o(.432,.63,"#1855a3"),o(.655,.713,r),o(.738,.762,a);for(let f=0;f<400;f++)e.fillStyle="#09172b49",e.fillRect(f/400,-.3,.001,.36),e.fillRect(f/400,.31,.001,.12);for(const f of[.093,.25]){e.fillStyle="#9dabca";for(let h=0;h<66;h++)e.fillRect(h/66,f,.01,.0035)}e.save(),e.translate(.5,.172),e.scale(1/1024,4.6/2048),e.fillStyle="#325480",e.beginPath(),e.roundRect(-97,-42,249,84,16),e.fill(),e.fillStyle=t,e.beginPath(),e.roundRect(-94,-39,243,78,13),e.fill(),e.fillStyle=s,e.beginPath(),e.ellipse(0,0,52,15,.23,0,2*Lo),e.fill(),e.fillStyle="#fbfcf4",e.beginPath(),e.ellipse(0,-6,50,11,.23,0,2*Lo),e.fill(),e.fillStyle=t,e.beginPath(),e.ellipse(3,-5,37,7,.23,0,2*Lo),e.fill();for(let f=0;f<3;f++)e.fillStyle=f===0?s:r,e.setTransform(1,0,0,-1,590+f*20,1838),e.transform(1,0,.38,1,0,0),e.fillRect(-5,-21,10,42);e.restore();for(let f=0;f<8;f++)e.strokeStyle=f===3?r:"#214878",e.lineWidth=f===3?.02:.01,e.beginPath(),e.moveTo(f*.125,.77),e.lineTo(f*.125+.25,2.6),e.lineTo(f*.125+.18,4.4),e.stroke();const c=document.createElement("canvas");c.width=c.height=8;const l=c.getContext("2d");for(const f of[0,4])l.fillStyle="rgba(255,255,255,.38)",l.fillRect(f,f,2,3),l.fillStyle="rgba(0,0,0,.32)",l.fillRect(f+2,f,2,4);e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="overlay",e.fillStyle=e.createPattern(c,"repeat"),e.fillRect(0,0,1024,2048);const u=new gp(i);return u.colorSpace=Dt,u.anisotropy=4,u.repeat.set(1,1/4.6),u.offset.set(0,.3/4.6),u}function Zw(){const i=new Bt,e=new Bt;e.visible=!1,i.add(e);const t=new pe,n=new Ea,s=new zn;let r,a={},o=!1;qw().then(u=>{if(o)return;r=new Ze(u.clone(),Kw()),e.add(r);const f=new bn({map:Jw(),vertexColors:!0,roughness:.79});f.onBeforeCompile=d=>{d.uniforms.wristTurn={value:t},d.uniforms.pivot={value:Vp},d.vertexShader=`
        uniform vec2 wristTurn;
        uniform vec3 pivot;
      `+d.vertexShader.replace("#include <beginnormal_vertex>",`
          #include <beginnormal_vertex>
          vec2 phase=smoothstep(-.04,.85,uv.y)*wristTurn;
          vec2 c=cos(phase);
          vec2 s=sin(phase);
          mat2 roll=mat2(c.x,s.x,-s.x,c.x);
          mat2 hinge=mat2(c.y,s.y,-s.y,c.y);
          objectNormal.xy=roll*objectNormal.xy;
          objectNormal.xz=hinge*objectNormal.xz;
        `).replace("#include <begin_vertex>",`
          #include <begin_vertex>
          transformed-=pivot;
          transformed.xy=roll*transformed.xy;
          transformed.xz=hinge*transformed.xz;
          transformed+=pivot;
        `)};const h=new Ze(Yw(),f);e.add(h),e.visible=!0,c(a)}).catch(u=>{Gp=null,o||console.warn("Could not initialize the throwing glove.",u)});function c(u={}){if(a=u,!r)return;const{type:f,open:h=0,draw:d=0,snap:m=0,time:v=0,reduced:g=!1}=u;n.set(0,1,0).applyQuaternion(s.copy(i.quaternion).invert());const p=Math.atan2(n.x,n.y),_=g?0:d*(1-m);t.set(-p*.55+(g?0:.012*mf(v*2.8)-h*.13),_*(f==="forehand"?.16:-.21));const{morphTargetInfluences:x}=r;x[0]=f==="forehand"?1-h:0,x[1]=f==="putt"||f==="approach"?1-h:0,x[2]=h}function l(){o=!0,i.traverse(u=>{u.geometry?.dispose(),u.material?.map?.dispose(),u.material?.dispose()}),i.removeFromParent()}return{group:i,update:c,dispose:l}}const{lerp:Qw,smoothstep:fd,degToRad:ud}=ei,{sin:hd,PI:eM}=Math,tM=.76,dd=new k(0,3.6,0);function nM(i,e){const t=Zw(),n=t.group;i.add(n),n.scale.setScalar(tM);const s=dd.clone(),r=new k;let a=0,o;return{held:s,hold(c,l){const{aim:u,angle:f,clock:h,dt:d,draw:m=0,snap:v=0}=c,g=e.reduced,p=m*(1-v);a=g?p*.3:Qw(a,p,1-Math.exp(-16*d));const _=g?0:.018*hd(h*2.1);return s.set(-.62*a,dd.y+_-.12*a,.72*a-(g?0:.5*v*m)),l.position.copy(s),l.rotation.set(ud(6+f*.32)-.1*a,-ud(u)+.42*a,-.05-.2*a,"YXZ"),n.visible=!0,n.position.copy(s),n.quaternion.copy(l.quaternion),t.update({type:"backhand",draw:m,snap:v,open:0,time:h,reduced:g}),o=null,s},follow({run:c,clock:l}){o!==c&&(o=c,r.copy(s));const u=c.time/.34;if(n.visible=u<1&&!e.reduced,!n.visible)return;const f=fd(u,0,1);n.position.copy(r),n.position.x+=1.5*f,n.position.y-=.9*f*f,n.position.z-=1.15*hd(eM*.62*f),n.rotation.set(.1-.3*f,-.95*f,-.1-.35*f,"YXZ"),t.update({type:"backhand",draw:1,snap:1,open:fd(c.time,0,.07),time:l,reduced:!1})},update(){},dispose(){t.dispose()}}}const iM=`
  uniform float toyTime;
  // 1 inside an edge, softened by exactly one pixel.
  float cut(float d) { float w = clamp(fwidth(d), 1e-4, .2); return smoothstep(w, -w, d); }
  float stripe(float v, float share) { return cut(abs(fract(v) - .5) - share * .5); }
  float chance(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float fuzz(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f);
    return mix(mix(chance(i), chance(i + vec2(1, 0)), f.x), mix(chance(i + vec2(0, 1)), chance(i + vec2(1, 1)), f.x), f.y); }
  float web(vec2 p) { vec2 i = floor(p), f = fract(p); float a = 8., b = 8.;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y); float d = length(g + vec2(chance(i + g), chance(i + g + 9.1)) * .8 + .1 - f);
      if (d < a) { b = a; a = d; } else b = min(b, d); } return b - a; }
  // One flat print per land. q runs along the cushion and across its face.
  float print(vec2 q, int land) {
    if (land == 0) return stripe((q.x + abs(q.y) * .8) * 4.3, .46); // chevrons
    if (land == 1) return stripe(length(q * vec2(1., 1.7) + .03 * vec2(fuzz(q * 7.), fuzz(q * 7. + 7.))) * 9., .42); // growth rings
    if (land == 2) return stripe(q.y * 5. + abs(fract(q.x * 4.3) - .5) * 1.3, .46); // woven zigzag
    if (land == 3) { vec2 c = fract(q * vec2(4.3, 4.) + .5) - .5; float r = length(c), a = atan(c.y, c.x); a = abs(mod(a, 1.0472) - .5236); vec2 k = r * vec2(cos(a), sin(a));
      return cut(max(min(k.y - .05, max(abs(k.y - (k.x - .18) * .9) - .045, k.x - .33)), r - .43)); } // frost stars
    if (land == 4) return cut(web(q * 5.5 + 3.) - .14); // cracks
    if (land == 5) return stripe(q.y * 4.6 + .36 * sin(q.x * 18.), .46); // swell
    if (land == 6) { vec2 p = q * 4.3; vec2 c = vec2(fract(p.x) - .5, fract(p.y * .5) * 2. - 1.), e = vec2(fract(p.x + .5) - .5, fract(p.y * .5 + .5) * 2. - 1.);
      return max(cut(abs(length(c) - .48) - .1) * step(-.2, c.y), cut(abs(length(e) - .48) - .1) * step(-.2, e.y)); } // billows
    if (land == 7) { vec2 c = abs(fract(q * vec2(3.6, 3.6) + .5) - .5); return max(cut(.44 - max(c.x, c.y)), cut(length(c - .32) - .06)); } // hull plates
    if (land == 8) { vec2 i = floor(q * 4.); vec2 c = fract(q * 4.) - .5 - (vec2(chance(i), chance(i + 3.)) - .5) * .3; float r = .2 + .16 * chance(i + 5.); return cut(abs(length(c) - r) - .07); } // craters
    if (land == 9) { vec2 i = floor(q * 4.6); vec2 c = abs(fract(q * 4.6) - .5 - (vec2(chance(i), chance(i + 3.)) - .5) * .3); return cut(sqrt(c.x) + sqrt(c.y) - .5 - .24 * chance(i + 5.)); } // stars
    if (land == 10) { float r = length(q) + .01; return stripe((atan(q.y, q.x) * 2. + log(r) * 4. - toyTime * 1.5) / 6.28318, .5); } // whirl
    if (land == 11) return stripe(log(length(q) + .02) * 1.6 + toyTime * .3, .2); // falling rings
    return cut(length(fract(q * 7.) - .5) - .27); // grip dots
  }
`,sM=`
  float cord(float off, float along) { return cut(abs(off) - .009) * stripe(along, .68); }
`,gi={ring:({pairs:i,split:e,fat:t,collars:n=!0,land:s=null})=>`
    {
      float t = fract(spot.x); bool second = t > ${e.toFixed(4)};
      float size = second ? ${(1-e).toFixed(4)} : ${e.toFixed(4)}, along = (second ? t - ${e.toFixed(4)} : t) / size;
      float reach = ${(Math.PI*2/i*(1.03+t)).toFixed(4)} * size;
      vec2 q = vec2((along - .5) * reach, (spot.y - .25) * ${(Math.PI*2*t).toFixed(4)});
      float end = min(along, 1. - along) * reach;
      vec3 base = second ? toyTrim : toyMain; skin = base;
      if (${n?"second":"false"}) {
        // A moulded collar with two bands, a lamp and a pair of screws.
        float line2 = cut(abs(end - .032) - .011); skin = mix(skin, toyMain * .8, line2); bulge -= .05 * line2;
        float r = length(q), cup = cut(r - .066), bulb = cut(r - .047);
        skin = mix(skin, vec3(.09, .06, .25), cup); bulge += .07 * cup - .04 * bulb;
        float blink = .35 + .65 * pow(.5 + .5 * sin(toyTime * 5. - floor(spot.x) * ${(Math.PI*2/i).toFixed(4)}), 3.);
        skin = mix(skin, vec3(1., .86, .42), bulb); lamp += vec3(1.7, 1.1, .35) * bulb * blink; bulge += .09 * bulb * sqrt(max(0., 1. - r * r / .0023));
        float s = length(vec2(q.x, abs(q.y) - .128)), head = cut(s - .019); skin = mix(skin, vec3(.78, .82, .92), head); metal = max(metal, head * .7);
        bulge += .05 * head; skin *= 1. - .6 * head * cut(abs(q.x + q.y * .6 - sign(q.y) * .077) - .004);
      } else {
        float p = print(q, ${s===null?"int(toyLand + .5)":s}) * smoothstep(.075, .1, end);
        // Pale colours get a darker print, strong ones a lighter print.
        vec3 stamp = dot(base, vec3(.3, .59, .11)) > .62 ? base * vec3(.5, .58, .72) : mix(base * 1.1, vec3(1.), .4); skin = mix(base, stamp, p); bulge += .012 * p;
        ${s===null?"if (toyLand > 3.5 && toyLand < 4.5) lamp += vec3(1.5, .42, .05) * p * (.6 + .4 * sin(toyTime * 3. + q.x * 20.));":""}
        float hem = cut(end - .055); skin = mix(skin, base * .62, hem); bulge -= .03 * hem;
        float sew = cord(end - .036, q.y * 16.); skin = mix(skin, vec3(1., .96, .86), sew); bulge += .045 * sew;
      }
      // A soft sheen across the top of the tube.
      skin *= toyColor * max(.62, 1.05 - .45 * q.y * q.y / ${(t*t*4).toFixed(4)});
    }`,mat:`
    if (spot.z > .5) {
      vec2 q = toyAt.xz; float r = length(q), a = atan(q.y, q.x) / 6.28318;
      skin = mix(vec3(.05, .2, .95), vec3(1., .95, .82), cut(abs(r - .36) - .045)); skin = mix(skin, vec3(1., .72, .04), cut(r - .17));
      float ray = cut(abs(fract(a * 10.) - .5) * r * .63 - (r - .41) * .32) * cut(r - .53) * cut(.43 - r); skin = mix(skin, vec3(1., .95, .82), ray);
      float weave = sin(q.x * 150.) * sin(q.y * 150.); bulge += .012 * weave * smoothstep(40., 10., vViewPosition.z); skin *= .93 + .07 * weave;
      float hem = cut(abs(r - .562) - .022); skin = mix(skin, vec3(1., .2, .3), hem); bulge += .05 * hem; float sew = cord(r - .562, a * 90.); skin = mix(skin, vec3(1., .96, .86), sew);
      float gap = cut(.584 - r); skin = mix(skin, vec3(.05, .03, .16), gap);
      float s = (fract(a * 26.) - .5) * r * .242, coil = cut(abs(s) - .03) * gap; float wind = .5 + .5 * sin(r * 190. + s * 70.);
      skin = mix(skin, mix(vec3(.62, .34, .05), vec3(1., .82, .3), wind), coil); bulge += .06 * coil * wind; metal = max(metal, coil * .6);
    }`,ball:i=>`
    {
      vec3 d = normalize(toyAt), c = vec3(0.); float one = 0., two = 0.;
      ${i}
      vec3 u = normalize(cross(c, vec3(.31, .87, .22))), v = cross(c, u); float a = atan(dot(d, v), dot(d, u)) / 6.28318, r = acos(clamp(one, -1., 1.)), e = one - two;
      float beat = .5 + .5 * sin(toyTime * 6.);
      float sew = cord(e - .17, a * 34.); skin = mix(skin, vec3(1., .94, .8), sew); bulge += .04 * sew;
      float cup = cut(r - .205), bulb = cut(r - .135); skin = mix(skin, vec3(.1, .06, .26), cup); bulge += .11 * cup; metal = max(metal, .3 * cup);
      float tooth = cut(abs(r - .17) - .012) * stripe(a * 12., .5); skin = mix(skin, vec3(1., .78, .2), tooth);
      skin = mix(skin, vec3(1., .75, .2), bulb); bulge += .14 * bulb * sqrt(max(0., 1. - r * r / .0183)); lamp += vec3(2.1, 1., .12) * bulb * (.25 + .75 * beat);
      float gap = smoothstep(.1, .045, e); skin *= 1. - gap; lamp = mix(lamp, vec3(2.6, 1.35, .16), gap);
    }`,coin:`
    {
      float r = length(toyAt.xy), a = atan(toyAt.y, toyAt.x) / 6.28318; bool bolt = toyColor.b > .6; metal = .25;
      if (!bolt) {
        float ray = stripe(a * 16., .5) * cut(r - .71) * cut(.1 - r); skin = mix(skin, skin * vec3(1., .82, .4), ray * .6); bulge += .01 * ray;
        float bead = cut(length(vec2((fract(a * 28.) - .5) * r * .2244, r - .87)) - .052); skin = mix(skin, vec3(1., .9, .42), bead); bulge += .06 * bead;
        float mill = stripe(a * 46., .5) * cut(.965 - r); skin *= 1. - .42 * mill; bulge -= .05 * mill;
        float groove = cut(abs(r - .745) - .016); skin *= 1. - .45 * groove;
      }
      float glint = toyAt.x + toyAt.y * .55 - (mod(toyTime * 1.5, 5.) - 1.9); lamp += vec3(.9, .8, .5) * smoothstep(.16, .0, abs(glint));
    }`,gem:`
    {
      vec3 flatN = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))), ray = reflect(-normalize(vViewPosition), flatN);
      float fire = pow(.5 + .5 * sin(dot(ray, vec3(9., 13., 7.)) + toyTime * 1.6), 6.); lamp += mix(vec3(.9, .2, 1.3), vec3(.5, .9, 1.4), .5 + .5 * sin(ray.x * 8.)) * fire * .8;
      vec2 q = toyAt.xz; float r = length(q); skin = mix(skin, vec3(1.), .3 * cut(abs(r - .36) - .02) * step(.45, toyAt.y));
    }`,twist:`
    {
      vec3 hue2 = .5 + .5 * cos(6.28318 * (spot.x * 2. - toyTime * .5 + vec3(0., .33, .67)));
      float twine = stripe(spot.x * 26. + spot.y * 2. - toyTime * .8, .36); skin = mix(hue2 * hue2 * 1.1, vec3(1.), .8 * twine); bulge += .03 * twine; lamp += hue2 * hue2 * .5;
    }`,swoosh:`
    {
      float side = abs(abs(spot.y - .5) * 2. - .5) * 2.; // 0 on the faces, 1 on the edges
      float arrow = stripe(spot.x * 6.5 - side * .55 - toyTime * 2.4, .36) * smoothstep(.04, .2, spot.x) * smoothstep(.97, .8, spot.x);
      skin = mix(skin, mix(skin, vec3(1.), .62), arrow); bulge += .04 * arrow; lamp += skin * arrow * .28;
      float keel = cut(.83 - side); skin = mix(skin, vec3(.02, .12, .55), keel); bulge -= .03 * keel;
    }`},rM=iM+sM,{sin:Ti,cos:Gi,PI:jn,min:Zr,max:aM,sqrt:Wp}=Math,hr=jn*2,$o=k,Ko=(i,e,t)=>ei.smoothstep(t,i,e);function Ta(){const i=[],e=[],t=[],n=[],s=new _e;return{get count(){return i.length/3},put(r,a,o,c,l=1,u=[0,0,0]){s.set(c).multiplyScalar(l),i.push(r,a,o),e.push(s.r,s.g,s.b),t.push(...u)},grid(r,a,o){for(let c=0;c<a;c++)for(let l=0;l<o;l++){const u=r+c*(o+1)+l,f=u+o+1;n.push(u,f,u+1,u+1,f,f+1)}},done(){const r=new ut;return r.setAttribute("position",new Ge(i,3)),r.setAttribute("tone",new Ge(e,3)),r.setAttribute("spot0",new Ge(t,3)),n.length&&r.setIndex(n),r.computeVertexNormals(),r}}}function va(i,e="normal"){const t=i.attributes.position,n=i.attributes.normal,s=new Map,r=c=>[t.getX(c),t.getY(c),t.getZ(c)].map(l=>Math.round(l*2e3)).join(),a=new $o;for(let c=0;c<t.count;c++){const l=r(c);s.has(l)||s.set(l,new $o),s.get(l).add(a.fromBufferAttribute(n,c))}const o=new Float32Array(t.count*3);for(let c=0;c<t.count;c++)a.copy(s.get(r(c))).normalize().toArray(o,c*3);return i.setAttribute(e,new _t(o,3)),i}const ba=i=>va(va(i),"swell");function gf(i,e){const t=new _e(e),n=new Float32Array(i.attributes.position.count*3);for(let s=0;s<n.length;s+=3)t.toArray(n,s);return i.setAttribute("tone",new _t(n,3)),i.deleteAttribute("uv"),i.index?i.toNonIndexed():i}function vf({pairs:i=8,split:e=.75,fat:t=.16,around:n=144,over:s=20,collars:r=!0}={}){const a=Ta();for(let o=0;o<=n;o++){const c=o/n*hr,l=o/n*i%1,u=l>=e,f=u?1-e:e,h=(l-(u?e:0))/f,d=Zr(1,Zr(h,1-h)*f/(u&&r?.045:.1)),m=u&&r?1.1:1,v=.8+(m-.8)*Wp(1-(1-d)**2);for(let g=0;g<=s;g++){const p=g/s*hr,_=1.03+t+t*v*Gi(p)*(Gi(p)<0?Zr(1,1/m):1);a.put(Gi(c)*_,Ti(c)*_,t*v*1.12*Ti(p),16777215,.62+.38*Ko(0,.6,d),[o/n*i,g/s,0])}}return a.grid(0,n,s),ba(a.done())}function oM({around:i=96,over:e=16}={}){const t=vf({pairs:5,split:.5,fat:.2,around:i,over:e,collars:!1});t.scale(.72,.72,.95).rotateX(-jn/2).translate(0,.2,0);const n=Ta(),s=16;for(let r=0;r<=s;r++)for(let a=0;a<=i;a++){const o=r/s*.78,c=a/i*hr;n.put(Gi(c)*o,.24+.13*(1-(o/.78)**2),Ti(c)*o,16777215,1,[0,0,1])}return n.grid(0,s,i),ba(au([t,n.done()].map(Yo)))}function Yo(i){const e=i.index?i.toNonIndexed():i;for(const t of Object.keys(e.attributes))["position","normal","tone","spot0"].includes(t)||e.deleteAttribute(t);return e}const Mn=(1+Wp(5))/2,dr=[[0,1,Mn],[0,1,-Mn],[0,-1,Mn],[0,-1,-Mn],[1,Mn,0],[1,-Mn,0],[-1,Mn,0],[-1,-Mn,0],[Mn,0,1],[-Mn,0,1],[Mn,0,-1],[-Mn,0,-1]].map(i=>new $o(...i).normalize());function pd(i=24,e=-1){const n=new _a(1,i).attributes.position,s=Ta(),r=new $o,a=[];for(let u=0;u<n.count;u+=3){const f=[0,1,2].map(h=>{r.fromBufferAttribute(n,u+h).normalize();const d=dr.map((m,v)=>[m.dot(r),v]).sort((m,v)=>v[0]-m[0]);return{at:r.clone(),panel:d[0][1],edge:d[0][0]-d[1][0]}});if(!(e>=0&&!f.every(h=>h.panel===e)))for(const h of f){const m=.84+.16*Ti(jn/2*Zr(1,h.edge*2.4))**.75,v=new _e(h.panel%3?16721732:16742938);s.put(h.at.x*m,h.at.y*m,h.at.z*m,v),a.push(a.length)}}const o=s.done();if(o.setIndex(a),o.computeVertexNormals(),e>=0)return o.translate(...dr[e].clone().multiplyScalar(-.85).toArray()),ba(Yo(o));const c=ba(Yo(o)),l=c.attributes.swell;for(let u=0;u<l.count;u++){r.fromBufferAttribute(c.attributes.position,u);const f=Ko(.86,.95,r.length());r.normalize().multiplyScalar(f),l.setXYZ(u,r.x,r.y,r.z)}return c}function cM(i=48){const e=[[0,.11],[.7,.11],[.75,.13],[.78,.2],[.84,.24],[.94,.22],[1,.14]],t=[...e.map(([l,u])=>[l,-u]),...e.toReversed()].map(l=>new pe(...l)),n=gf(new ya(t,i).rotateX(jn/2),16757760),s=n.attributes.position,r=n.attributes.tone,a=new _e(16767034);for(let l=0;l<s.count;l++)Math.hypot(s.getX(l),s.getY(l))<.76&&r.setXYZ(l,a.r,a.g,a.b);const o=new Yf([[.14,.58],[-.36,-.08],[-.03,-.08],[-.14,-.58],[.36,.1],[.03,.1]].map(l=>new pe(...l))),c=new nc(o,{depth:.34,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3}).translate(0,0,-.17);return va(au([n,gf(c,16776160)].map(Yo)),"swell")}function lM(){const e=(f,h,d=0)=>Array.from({length:9},(m,v)=>{const g=(v+d)/9*hr;return[Gi(g)*f,h,Ti(g)*f]}),t=e(.54,.52),n=e(.84,.36,.5),s=e(1,.1),r=e(.62,-.38,.5),a=[0,-.95,0],o=[0,.52,0],c=Ta(),l=(f,h,d,m)=>[f,h,d].forEach(v=>c.put(...v,m));for(let f=0;f<9;f++){const h=(f+1)%9;l(o,t[h],t[f],16767487),l(t[f],t[h],n[f],f%2?14917887:15973887),l(n[f],t[h],n[h],f%2?13137151:14060287),l(n[f],s[h],s[f],f%2?10767359:11689215),l(n[f],n[h],s[h],f%2?12282111:11031551),l(s[f],s[h],r[f],f%2?9121274:8003568),l(r[f],s[h],r[h],f%2?6952158:8463602),l(r[f],r[h],a,f%2?6032585:9647871)}const u=c.done();return u.computeVertexNormals(),va(u,"swell")}function fM(i=150,e=14){const t=new Zf(.66,.27,i,e,2,3),{uv:n,position:s}=t.attributes,r=new Float32Array(s.count*3);for(let u=0;u<s.count;u++)r.set([n.getX(u),n.getY(u),0],u*3);const a=gf(t,16777215),o=new _t(r,3),c=t.index.array,l=new Float32Array(c.length*3);return c.forEach((u,f)=>l.set([o.getX(u),o.getY(u),0],f*3)),a.setAttribute("spot0",new _t(l,3)),va(a,"swell")}function uM(i=48,e=10){const t=Ta();for(let n=0;n<3;n++){const s=t.count;for(let r=0;r<=i;r++){const a=r/i,o=n/3*hr+a*2.5,c=.02+.44*Ti(jn*a**.62)**.8,l=new _e(689919).lerp(new _e(4191487),Ko(0,.5,a));l.lerp(new _e(16777215),Ko(.5,.95,a));for(let u=0;u<=e;u++){const f=u/e*hr,h=.98+c*.4*Gi(f);t.put(Gi(o)*h,Ti(o)*h,1.15-a*2.3+c*Ti(f),l,1,[a,u/e,0])}}t.grid(s,i,e)}return ba(t.done())}const bf={value:0};function hi(i={},{lift:e=.14,craft:t="",colors:n=[16777215,16774884],lands:s=!1}={}){const r=new on({roughness:.3,clearcoat:.7,clearcoatRoughness:.1,envMapIntensity:.7,side:Tt,...i}),a={toyTime:bf,mainColor:{value:new _e(n[0])},toyTrim:{value:new _e(n[1])}},o="varying vec3 toyColor, toyAt, toyMain, spot; varying float toyLand;";return r.onBeforeCompile=c=>{Object.assign(c.uniforms,a),c.vertexShader=`attribute vec3 tone; ${t?"attribute vec3 spot0;":""} ${s?"attribute float land;":""} uniform vec3 mainColor; ${o}
`+c.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
        toyColor = tone; toyAt = position; toyMain = mainColor;
        spot = ${t?"spot0":"vec3(0.)"}; toyLand = ${s?"land":"0."};
        #ifdef USE_INSTANCING_COLOR
          toyMain = instanceColor;
        #endif`),c.fragmentShader=`${o} uniform vec3 toyTrim; ${t?rM:""}
`+c.fragmentShader.replace("#include <color_fragment>",`vec3 skin = toyColor, lamp = vec3(0.); float bulge = 0., sheen = roughness, metal = 0.;
          ${t}
          diffuseColor.rgb *= skin * .9;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = sheen;").replace("#include <metalnessmap_fragment>","float metalnessFactor = metal;").replace("#include <normal_fragment_maps>",t?`{ // Tilt the light by the slope of the raised work.
            vec3 vx = dFdx(-vViewPosition), vy = dFdy(-vViewPosition), r1 = cross(vy, normal), r2 = cross(normal, vx);
            float det = dot(vx, r1); vec3 slope = sign(det) * (clamp(dFdx(bulge), -.06, .06) * r1 + clamp(dFdy(bulge), -.06, .06) * r2);
            normal = normalize(abs(det) * normal - slope); }`:"").replace("#include <emissivemap_fragment>",`float toward = abs(dot(normal, normalize(vViewPosition)));
          totalEmissiveRadiance += diffuseColor.rgb * (${e.toFixed(2)} + .6 * pow(1. - toward, 2.5)) + lamp;`)},r.customProgramCacheKey=()=>["toy",e,s,t].join(),Ei(r)}const hM=gi.ball(dr.map(i=>`{ vec3 w = vec3(${i.toArray().map(e=>e.toFixed(5)).join()}); float k = dot(d, w); if (k > one) { two = one; one = k; c = w; } else two = max(two, k); }`).join(`
`));function dM(){const i=new kt({color:1773381,side:Gt});return i.onBeforeCompile=e=>{e.vertexShader=`attribute vec3 swell;
`+e.vertexShader.replace("#include <begin_vertex>",`#ifdef USE_INSTANCING
          mat4 stand = modelMatrix * instanceMatrix;
        #else
          mat4 stand = modelMatrix;
        #endif
        float far = distance(stand[3].xyz, cameraPosition);
        vec3 transformed = position + swell * (.035 + .0032 * far) / vec3(length(stand[0].xyz), length(stand[1].xyz), length(stand[2].xyz));`)},i.customProgramCacheKey=()=>"ink",Ei(i)}function nl(i,e,t,n=96,s=4){const r=Zr(e,t)*.45,a=[],o=[[r,-t/2+r,jn],[e-r,-t/2+r,jn*1.5],[e-r,t/2-r,0],[r,t/2-r,jn/2]];for(const[c,l,u]of o)for(let f=0;f<=s;f++){const h=u+f/s*(jn/2);a.push(new pe(i+c+r*Gi(h),l+r*Ti(h)))}return a.push(a[0].clone()),new ya(a,aM(12,n)).rotateX(jn/2)}const{sin:Os,cos:pM,max:mM,min:gM}=Math,{smoothstep:ss,lerp:vM}=ei,md=125,bM=dr.length;function xM(i,e){const t=e.quality==="low",n=new Bt;n.name="Hoops and pickups",i.add(n);const s=[],r=new xt,a=new _e,o=new _e,c=new _e(16777215),l=new _e;function u(fe,Me,He,{colored:U=!1,shadow:ae=!0,edge:te=null}={}){const Z=new ha(fe,Me,He);if(Z.count=0,Z.frustumCulled=!1,Z.castShadow=ae,Z.receiveShadow=ae,U&&Z.setColorAt(0,a.set(16777215)),s.push(Z),n.add(Z),te){const se=new ha(fe,te,He);se.instanceMatrix=Z.instanceMatrix,se.frustumCulled=!1,Z.userData.line=se,n.add(se)}return Z}function f(fe,Me,He=1){fe.count>=fe.instanceMatrix.count||(r.updateMatrix(),Me&&fe.setColorAt(fe.count,a.copy(Me).multiplyScalar(He)),fe.setMatrixAt(fe.count++,r.matrix))}const h=hi(),d=dM(),m=Ei(new kt),v=t?64:160,g=t?9:16,p=14,_={pairs:8,split:.75,fat:.16},x=vf({..._,around:v,over:g}),b=new Ai(new Float32Array(p),1);x.setAttribute("land",b);const S=u(x,hi({},{lift:.24,craft:gi.ring(_),lands:!0}),p,{colored:!0,edge:d}),T=u(new Fn(5.2,5.2),new gt({transparent:!0,depthWrite:!1,blending:Oo,uniforms:{time:bf,bendCurve:Tn.curve,bendFrom:Tn.from},vertexShader:`varying vec2 p; varying vec3 tint; ${jo}
        void main() { p = position.xy; tint = instanceColor; gl_Position = projectionMatrix * viewMatrix * vec4(bent((modelMatrix * instanceMatrix * vec4(position, 1.)).xyz), 1.); }`,fragmentShader:`varying vec2 p; varying vec3 tint; uniform float time;
        void main() {
          float r = length(p), a = atan(p.y, p.x) / 6.28318; if (r < 1. || r > 2.6) discard;
          float ray = .35 + .65 * pow(.5 + .5 * cos(6.28318 * (a * 12. + time * .35)), 2.);
          gl_FragColor = vec4(tint * ray * smoothstep(1.02, 1.35, r) * exp(-max(0., r - 1.3) * 2.6) * smoothstep(2.6, 1.9, r) * .5, 1.);
        }`}),p,{colored:!0,shadow:!1}),A=u(nl(.985,.05,.16,v),m,p,{colored:!0,shadow:!1}),E=u(cM(t?24:48),hi({},{lift:.62,craft:gi.coin}),30,{edge:d}),M=hi({roughness:.12,flatShading:!0},{lift:.4,craft:gi.gem}),w=u(lM(),M,3,{edge:d}),L=u(new da(.09,.09,1,10,1,!0),Ei(new kt({color:13794303,transparent:!0,opacity:.4,depthWrite:!1})),3,{shadow:!1}),D=hi({},{lift:.22,craft:gi.ring({pairs:5,split:.5,fat:.2,collars:!1,land:12})+gi.mat,colors:[16724823,16774884]}),z=u(oM({around:t?50:100,over:t?8:16}),D,12,{edge:d}),W=u(pd(t?9:20),hi({},{lift:.24,craft:hM}),9,{edge:d}),I=u(pd(t?6:12,0),h,4*bM,{shadow:!1,edge:d}),C=u(new us(1,t?16:32,t?10:20),m,9,{colored:!0,shadow:!1}),N=u(fM(t?72:150,t?8:14),hi({},{lift:.5,craft:gi.twist}),2,{edge:d}),O=u(uM(t?24:52,t?8:12),hi({},{craft:gi.swoosh}),12,{edge:d}),F=new Bt;F.visible=!1,n.add(F);const B=Ei(new kt({color:new _e(10767871).multiplyScalar(2.2)})),J={pairs:10,split:.75,fat:.13},Q=vf({...J,around:t?80:160,over:g}),H=hi({},{craft:gi.ring({...J,land:9}),colors:[8072191,16744408]}),X=[new Ze(nl(4.62,.12,.34,v),B),new Ze(nl(6.25,.16,.3,v),B),new Ze(Q,H),new Ze(Q,d)];for(const fe of X.slice(2))fe.userData.wide=4.7;X[2].castShadow=!0,F.add(...X);const me=new Ze(new Wf(4.75,72),new gt({transparent:!0,side:Tt,uniforms:{time:{value:0},open:{value:0},bendCurve:Tn.curve,bendFrom:Tn.from},vertexShader:`varying vec2 p; ${jo}
        void main() { p = position.xy / 4.75; gl_Position = projectionMatrix * viewMatrix * vec4(bent((modelMatrix * vec4(position, 1.)).xyz), 1.); }`,fragmentShader:`varying vec2 p; uniform float time, open;
        void main() {
          float r = length(p), a = atan(p.y, p.x);
          float deep = log(r + .05);
          float arm = .5 + .5 * sin(a * 3. + deep * 7. - time * 5.);
          float fine = .5 + .5 * sin(a * 7. - deep * 15. + time * 3.2);
          float rings = .5 + .5 * sin(deep * 22. + time * 9.);
          vec3 c = mix(vec3(.05, .01, .25), vec3(.62, .1, 1.), arm * arm);
          c = mix(c, vec3(1., .3, .75), pow(fine, 4.) * .7);
          c += vec3(.25, .75, 1.) * pow(rings, 10.) * .5;
          c += vec3(1.5, 1.2, 1.9) * smoothstep(.34, .0, r);
          float edge = smoothstep(open, open - .06, r);
          gl_FragColor = vec4(c, edge * .97);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));F.add(me);const q=new zn,$=new k,ue=new k;function Ae({run:fe,objects:Me=fe.objects,clock:He,surge:U,fever:ae=0}){const te=e.reduced,Z=te?0:He;for(const he of s)he.count=0;const se=new Map;for(let he=fe.events.length-1;he>=0;he--){const ge=fe.events[he];if(fe.time-ge.time>.5)break;ge.objectId!=null&&se.set(ge.objectId,fe.time-ge.time)}let ve=!0;for(const he of Me){const ge=he.z-fe.z,P=se.get(he.id);if(ge>md||ge<-14||he.hit&&(P===void 0||te)||!he.hit&&ge<-1.5)continue;const y=he.r*ss(md-ge,0,16),V=P??0;if(r.rotation.set(0,0,0),r.position.set(he.x,he.y,-he.z),r.scale.setScalar(y),he.type==="hoop"){const ee=he.hit?1+ss(V,0,.15)*.45:1;if(he.hit&&(V>.15||ge<-4.5))continue;r.scale.set(y*ee,y*ee,y*(he.hit?1-V/.15:1));const ce=!he.hit&&ve;he.hit||(ve=!1);const ne=Ht(fe.depth+ge*fe.rate/ta),Ie=En[ne].hoops,we=(ne===mn?.3:1)*(1-.65*ae),Ne=ke=>(ke.setHex(Ie[(he.row??0)%2]),ae?ke.lerp(l.setHSL((Z*.35+he.id*.137)%1,1,.42),ae):ke);r.rotation.z=Z*.25*(he.id%2?1:-1),b.setX(S.count,ne),f(S,Ne(o).offsetHSL(0,.3,0)),r.position.z-=.3,f(T,Ne(o),we*((ce?1.3:.8)+.7*(U??0))),r.position.z+=.3,Ne(o).lerp(c,.45),ae&&o.lerp(c,.8*ae),f(A,o,ce?2.7+.35*Os(Z*7):1.6)}else if(he.type==="coin"){if(he.hit)continue;r.scale.setScalar(y*(1.05+.35*ae)),r.rotation.set(0,Z*2.8+he.id*.6,0),f(E)}else if(he.type==="gem"){if(he.hit)continue;r.position.y+=.18*Os(Z*2),r.rotation.set(.16,Z*1.3,0),r.scale.setScalar(y*.78),f(w),r.rotation.set(0,0,0),r.position.y=30,r.scale.set(1,60,1),f(L)}else if(he.type==="wild"){if(he.hit)continue;r.position.y+=.25*Os(Z*2.2),r.rotation.set(.3*Os(Z*1.3),Z*1.8,Z*.7),f(N)}else if(he.type==="trampoline"){const ee=he.hit?Math.exp(-V*9)*pM(V*34):0,ce=te?0:.03*Os(Z*2.6+he.id),ne=y*(1+.16*ee);r.position.y=.05,r.rotation.y=he.id,r.scale.set(ne,y*(1+ce-.55*ee),ne),f(z)}else if(he.type==="bomb"){if(he.hit&&V>.42)continue;const ee=1-ss(ge,4,40),ce=y*1.02*(1+(te?0:(.03+.05*ee)*Os(Z*(5+9*ee)+he.id)));if(r.rotation.set(he.id,Z*.7+he.id,0),!he.hit){r.scale.setScalar(ce),f(W);continue}const ne=ss(V,0,.42);q.setFromEuler(r.rotation),r.scale.setScalar(ce*(.72+ne*.5)*(1-ne)),f(C,o.setHex(16742938),2.4);for(const Ie of dr)$.copy(Ie).applyQuaternion(q),r.position.set(he.x,he.y,-he.z).addScaledVector($,ce*(.85+ne*3.6)),r.quaternion.setFromUnitVectors(ue.copy(dr[0]),$),r.scale.setScalar(ce*(1-ne*ne)),f(I)}else if(he.type==="rocket"){if(he.hit)continue;r.rotation.z=-Z*5,f(O)}}b.needsUpdate=!0,bf.value=Z;for(const he of s){he.visible=he.count>0;const{line:ge}=he.userData;ge&&(ge.visible=he.visible,ge.count=he.count),he.visible&&(he.instanceMatrix.needsUpdate=!0,he.instanceColor&&(he.instanceColor.needsUpdate=!0))}const le=fe.gate;if(F.visible=!!le,!le)return;const xe=ei.clamp((fe.z-le.from)/(le.z-le.from),0,1);F.position.set(le.x,le.y,-le.z),X.forEach((he,ge)=>{const P=gM(ge,2),y=ss(xe,P*.07,.34+P*.07),V=1-ss(xe,.1,.62);he.scale.setScalar(mM(.001,(he.userData.wide??1)*y*(1+.5*V*(P%2?1:-.5)))),he.rotation.set(V*(P%2?2.6:-2.1),V*(P%2?-1.7:2.9),Z*(P%2?.8:-.6))}),me.material.uniforms.time.value=Z,me.material.uniforms.open.value=vM(0,1.06,ss(xe,.16,.56))}return{update:Ae,dispose(){n.removeFromParent();const fe=new Set;n.traverse(Me=>{Me.geometry?.dispose(),Me.material&&fe.add(Me.material),Me.isInstancedMesh&&Me.dispose()});for(const Me of fe)Me.dispose()}}}const{sin:Dn,cos:zs,PI:Gn,random:Mt,floor:ho,max:_M,min:Bs}=Math,il=Gn*2,sl=0,gd=1,yM=2,wM=3,vd=4,rl=5,rn=(i=1)=>(Mt()-.5)*2*i,di=(i,e=.95,t=.6)=>new _e().setHSL((i%1+1)%1,e,t);function MM(i,e){const t=e.quality==="low",n=t?220:620,s=new Sa;s.setAttribute("position",new Ge([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]);const r=(I,C)=>{const N=new Ai(new Float32Array(n*C),C).setUsage(la);return s.setAttribute(I,N),N},a=r("spot",3),o=r("form",4),c=r("tone",3),l=new Ze(s,new gt({transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 spot, tone; attribute vec4 form; varying vec2 p; varying vec3 c; varying vec2 k;
        void main() { p = position.xy; c = tone; k = form.zw; float a = form.y; vec2 q = mat2(cos(a), sin(a), -sin(a), cos(a)) * (position.xy * vec2(form.z > 4.5 ? .16 : 1., 1.));
          vec4 v = viewMatrix * vec4(spot, 1.); v.xy += q * form.x; gl_Position = projectionMatrix * v; }`,fragmentShader:`varying vec2 p; varying vec3 c; varying vec2 k;
        void main() { float r = length(p), a = 0.; vec3 col = c;
          if (k.x < .5) { a = smoothstep(1., 0., r); a *= a; col += .5 * smoothstep(.45, 0., r); }
          else if (k.x < 1.5) { vec2 b = abs(p); a = step(max(b.x, b.y), .82); col *= .75 + .5 * step(p.x, .5) * step(-.5, p.y); }
          else if (k.x < 2.5) { a = smoothstep(1., .94, r) * (.12 + .9 * smoothstep(.7, .97, r)); a = max(a, smoothstep(.2, .08, length(p - vec2(-.38, .42)))); }
          else if (k.x < 3.5) { float t = atan(p.y, p.x); a = smoothstep(1., .1, r + .12 * sin(t * 3. + c.g * 40.) + .09 * sin(t * 4. - c.g * 90.)); col = mix(col, vec3(2.2, 1.7, .7), smoothstep(.55, .0, r)); }
          else if (k.x < 4.5) { float t = atan(p.y, p.x), rim = .74 + .07 * sin(t * 2. + c.r * 20.) + .07 * sin(t * 5. + c.g * 30.) + .06 * sin(t * 9. + c.b * 40.); a = smoothstep(rim, rim - .12, r); }
          else { a = smoothstep(1., .2, abs(p.x)) * smoothstep(1., .5, abs(p.y)); col += .6; }
          a *= k.y; if (a < .01) discard; gl_FragColor = vec4(col, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment> }`}));l.frustumCulled=!1,l.renderOrder=5,i.add(l);const u=Array.from({length:n},()=>({life:0}));let f=0;function h(I,C,N){const O=u[f++%n];Object.assign(O,{x:I.x,y:I.y,z:I.z,vx:C[0],vy:C[1],vz:C[2],age:0,life:.6,size:.2,grow:0,turn:rn(Gn),spin:0,shape:sl,drag:1.5,fall:0,alpha:1,pull:null},N),O.color=N.color}const d=new Bt;i.add(d);const m=(I,C=1.8)=>new kt({color:new _e(I).multiplyScalar(C)}),v={none:()=>()=>{},halo(){const I=[1.05,1.22,1.4].map((C,N)=>{const O=new Ze(new wa(C,.022,8,80),m([16769658,16777215,16754236][N]));return d.add(O),O});return C=>I.forEach((N,O)=>N.rotation.set(Gn/2+.5*Dn(C*(1.1+O*.3)+O),.5*zs(C*(.9+O*.4)+O*2),C))},moons(){const I=[14278376,16757626,9425151].map((C,N)=>{const O=new Ze(new _a(.15-N*.028,3),new bn({color:C,roughness:.7,emissive:C,emissiveIntensity:.25}));return d.add(O),O});return C=>I.forEach((N,O)=>{const F=C*(2.2-O*.45)+O*2.1;N.position.set(zs(F)*(1.1+O*.2),Dn(F+O)*.32,Dn(F)*(1.1+O*.2))})},static(){const C=new ut,N=new Float32Array(270);C.setAttribute("position",new _t(N,3));const O=new pp(C,m(9425151,2.6));O.frustumCulled=!1,d.add(O);let F=-1;return B=>{if(ho(B*18)===F)return;F=ho(B*18);let J=0;for(let Q=0;Q<5;Q++){const H=Mt()*il,X=.7+Mt()*1.1;let me;for(let q=0;q<10;q++){const $=q/9,ue=.84+.42*Dn($*Gn)*Mt(),Ae=[zs(H+$*X)*ue,rn(.2)*Dn($*Gn),Dn(H+$*X)*ue];me&&(N.set([...me,...Ae],J),J+=6),me=Ae}}C.attributes.position.needsUpdate=!0}},petals(){const I=new Yf;I.moveTo(0,0),I.bezierCurveTo(.24,.2,.2,.65,0,.95),I.bezierCurveTo(-.08,.6,-.1,.25,0,0);const C=new nc(I,{depth:.02,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:10}).rotateX(-Gn/2),N=new on({color:16732038,roughness:.2,clearcoat:1,emissive:16719710,emissiveIntensity:.55,side:Tt}),O=Array.from({length:9},()=>{const B=new Ze(C,N);return d.add(B),B});let F=0;return(B,J)=>{F+=((J.done?0:Bs(1,J.vz/55))-F)*.06,O.forEach((Q,H)=>{const X=H/O.length*il+B*(.8+F*3);Q.position.set(zs(X)*.74,-.03,Dn(X)*.74),Q.rotation.set(0,-X-Gn/2-.9+F*.75,.15+F*.2),Q.scale.setScalar(.45+.65*F)})}},gravity(){const I=new Ze(new Jf(.8,1.95,96,1),new gt({transparent:!0,side:Tt,depthWrite:!1,uniforms:{time:{value:0}},vertexShader:"varying vec2 p; void main() { p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 p; uniform float time;
            void main() { float r = length(p), a = atan(p.y, p.x); float s = .5 + .5 * sin(a * 3. + 9. / r - time * 7.); float f = .5 + .5 * sin(a * 11. - 24. / r + time * 11.);
              vec3 c = mix(vec3(.35, .05, 1.), vec3(1., .55, .25), smoothstep(1.5, .85, r)) * (.5 + 1.6 * s * s + .8 * f * f * f); gl_FragColor = vec4(c, smoothstep(1.95, 1.05, r) * (.35 + .65 * s));
              #include <tonemapping_fragment>
              #include <colorspace_fragment> }`}));return I.rotation.x=Gn/2,d.add(I),C=>{I.material.uniforms.time.value=C,I.rotation.z=.2*Dn(C)}}};let g,p=v.none();function _(I){g!==I&&(g=I,d.traverse(C=>{C.geometry?.dispose(),C.material?.dispose()}),d.clear(),p=(v[I]??v.none)())}const x=[];let b=0;const S=new k,T=new k;function A(I,C,N,O,F,B){const J={pixel:46,bubble:20,fire:90,bolt:26,ink:44,prism:110,echo:0}[I];if(J!==void 0){for(b=Bs(20,b+N*J*(t?.5:1)*Bs(1,F.vz/20));b>=1;){b--;const Q=Mt();S.lerpVectors(T,C,Q);const H=rn(.55);if(S.x+=H,I==="pixel")h(S,[rn(1.2),rn(1),0],{shape:gd,size:.1+Mt()*.13,color:di(.38+Mt()*.22),life:.9,turn:0,grow:-.1,drag:.5});else if(I==="bubble")h(S,[rn(.9),.6+Mt()*1.3,0],{shape:yM,size:.1+Mt()*.24,color:di(.5+Mt()*.3,.8,.8),life:1.5,grow:.12,drag:.8});else if(I==="fire")h(S,[rn(.7),.8+Mt()*1.8,1],{shape:wM,size:.34,color:new _e(1.9,.5+Mt()*.35,.06),life:.5,grow:-.4,spin:rn(5)});else if(I==="bolt")h(S,[rn(6),rn(6),0],{shape:rl,size:.5+Mt()*.6,color:new _e(.9,1.5,2.6),life:.16,drag:0});else if(I==="ink")h(S,[rn(1.3),rn(.8),0],{shape:vd,size:.16,color:di(.62+.18*Dn(O*1.5)+Mt()*.08,.9,.5),life:1.2,grow:.55,spin:rn(1),alpha:.75});else if(I==="prism"){const X=(H+.55)/1.1;h(S,[H*1.6,0,0],{shape:sl,size:.17,color:di(X*.85,1,.58).multiplyScalar(1.5),life:.75,grow:.05,drag:0})}}if(I==="echo"){if(b=0,!x.length)for(let Q=0;Q<6;Q++){const H=new Ze(B.geometry,new kt({transparent:!0,depthWrite:!1}));H.userData.trail=[],i.add(H),x.push(H)}E.unshift([C.x,C.y,C.z,F.time]),E.length>60&&E.pop(),x.forEach((Q,H)=>{const X=E.find(([,,,me])=>F.time-me>=(H+1)*.045);Q.visible=!!X,X&&(Q.position.set(X[0],X[1],X[2]),Q.material.color.copy(di(.55+H*.07,.9,.65)).multiplyScalar(1.3),Q.material.opacity=.42*(1-H/6),Q.scale.setScalar(1-H*.07))})}}}const E=[],M=()=>x.forEach(I=>I.visible=!1),w=new k;function L(I,C,N){if(I==="none"||I==="confetti")return;w.set(C.x,C.y,-C.z);const O=ho((N?56:30)*(t?.4:1)*(e.particles??1)),F=Mt();for(let B=0;B<O;B++){const J=B/O*il,Q=4+Mt()*9,H=[zs(J)*Q,Dn(J)*Q,-26-Mt()*12];if(I==="paint")h(w,H,{shape:vd,size:.25+Mt()*.65,color:di(F+B%3*.3,1,.56),life:.9,drag:3,fall:9,grow:.3});else if(I==="blocks")h(w,H,{shape:gd,size:.14+Mt()*.3,color:di(F+Mt()*.12,.9,.6),life:1,drag:1.2,fall:20,spin:rn(9)});else if(I==="works")h(w,[H[0]*1.5,H[1]*1.5,H[2]],{shape:B%4?sl:rl,size:B%4?.2:.7,turn:J-Gn/2,color:di(F+ho(B/(O/3))*.33,1,.62).multiplyScalar(1.9),life:.75+Mt()*.4,drag:2.2,fall:5,grow:-.1});else if(I==="implode"){const X=5+Mt()*3;S.set(C.x+zs(J)*X,C.y+Dn(J)*X,-C.z-6),h(S,[0,0,-34],{shape:rl,size:.9,turn:J-Gn/2,color:di(.72+Mt()*.14,1,.65).multiplyScalar(1.8),life:.55,drag:0,pull:C})}}}let D=0,z;function W({run:I,phase:C,clock:N,dt:O,flair:F={}},B,J){const Q=e.reduced;for(_(Q&&F.aura!=="none"?"halo":F.aura??"none"),d.position.copy(B.position),d.rotation.copy(B.rotation),d.scale.setScalar(C==="flight"||C==="over"?Bs(1,.55+I.time*1.5):.9),p(Q?1:N,I),z!==I&&(z=I,D=0,E.length=0,T.copy(B.position),M()),C==="flight"&&!I.done&&!I.warp&&!Q?A(F.trail,B.position,O,N,I,J):M(),T.copy(B.position);D<I.events.length;D++){const X=I.events[D];!Q&&["hoop","bomb","trampoline","rocket","charge","gem"].includes(X.type)&&L(F.impact,X,X.type!=="hoop")}let H=0;for(const X of u){if(X.life<=0)continue;X.age+=O;const me=X.age/X.life;if(me>=1){X.life=0;continue}const q=Math.exp(-X.drag*O);X.vx*=q,X.vy=X.vy*q-X.fall*O,X.x+=X.vx*O,X.y+=X.vy*O,X.z+=X.vz*O,X.pull&&(X.x+=(X.pull.x-X.x)*Bs(1,O*7),X.y+=(X.pull.y-X.y)*Bs(1,O*7)),a.setXYZ(H,X.x,X.y,X.z),o.setXYZW(H,_M(.01,X.size+X.grow*X.age),X.turn+X.spin*X.age,X.shape,X.alpha*(1-me*me)),c.setXYZ(H,X.color.r,X.color.g,X.color.b),H++}s.instanceCount=H,l.visible=H>0,a.needsUpdate=o.needsUpdate=c.needsUpdate=!0}return{update:W,dispose(){_("none");for(const I of x)I.material.dispose(),I.removeFromParent();d.removeFromParent(),l.removeFromParent(),s.dispose(),l.material.dispose()}}}const Qr=.78,{PI:po}=Math;function SM(i){const e=[[0,.104],[.34,.1],[.6,.087],[.74,.068],[.765,.078],[.8,.079],[.83,.058],[.9,.034],[.965,-.004],[.998,-.05],[.994,-.088],[.955,-.132],[.89,-.158],[.83,-.16],[.795,-.14],[.783,-.08],[.77,-.01],[.7,.022],[.45,.046],[0,.052]].map(([s,r])=>new pe(s,r)),t=new Kf(e).getPoints(i?40:110);t[0].x=t.at(-1).x=0;const n=new ya(t.reverse(),i?64:160);return n.scale(Qr,Qr,Qr),n}const EM=`
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float value(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
  float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * value(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= .5; } return s; }
  // Distance to the nearest crack between random plates.
  float cracks(vec2 p) { vec2 i = floor(p), f = fract(p); float a = 8., b = 8.;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y);
      vec2 o = vec2(hash(i + g), hash(i + g + 19.7)); float d = length(g + o - f);
      if (d < a) { b = a; a = d; } else b = min(b, d); } return b - a; }
  vec3 rainbow(float h) { return .5 + .5 * cos(6.28318 * (h + vec3(0., .33, .67))); }
  float ring(float r, float at, float w) { float e = fwidth(r) * .75; return 1. - smoothstep(w - e, w + e, abs(r - at)); }
`,bd={basic:{code:`paint = vec3(.9, .91, .9); rough = .42;
      paint = mix(paint, vec3(.03, .19, .62), max(ring(r, .5, .016), ring(r, .545, .005)));`},swirl:{code:`vec2 w = p * 1.7 + 1.5 * vec2(fbm(p * 1.6 + 3.), fbm(p * 1.6 + 9.));
      float n = smoothstep(.36, .64, fbm(w * 1.5 + .35 * vec2(a, r * 4.)));
      paint = mix(vec3(.93, .9, .82), vec3(.86, .16, .03), n); rough = .36;`},dye:{code:`float twist = a / 6.28318 * 3. + r * 1.7 + .34 * fbm(p * 3.4);
      vec3 dyed = rainbow(twist);
      paint = mix(vec3(.9), dyed * dyed * .95, .86 - .5 * smoothstep(.55, .8, fbm(p * 6. + 4.))); rough = .44;`},glow:{physical:{clearcoat:.5},code:`float milk = .7 + .5 * fbm(p * 2.5);
      paint = mix(vec3(.16, .62, .3), vec3(.5, .9, .5), smoothstep(.1, .75, r)); rough = .4;
      float stamp = max(ring(r, .36, .05), max(ring(r, .54, .025), ring(r, .66, .012)));
      paint *= 1. - .55 * stamp;
      light = vec3(.07, .9, .3) * (.1 + .8 * smoothstep(.6, 1., r) + .75 * stamp) * milk;`},carbon:{physical:{clearcoat:1,clearcoatRoughness:.05},code:`vec2 q = p * 15.; vec2 c = floor(q), f = fract(q);
      float over = step(mod(c.x + c.y, 4.), 1.5);
      float fold = over > .5 ? f.x : f.y;
      float sheen = pow(.5 + .5 * cos((fold - .5) * 3.1 + (over > .5 ? look.x : look.y) * 2.6), 2.);
      paint = vec3(.012) + vec3(.1, .105, .115) * sheen; rough = .42; metal = .35;
      float trim = ring(r, .79, .012); paint = mix(paint, vec3(.9, .16, .02), trim);`},ice:{physical:{clearcoat:1,clearcoatRoughness:.02,transparent:!0,opacity:.66,side:Zn},code:`float deep = fbm(p * 2.2 + .5 * look);
      float line = 1. - smoothstep(0., .05, cracks(p * 2.6 + .12 * look + deep * .5));
      paint = mix(vec3(.16, .5, .68), vec3(.78, .94, 1.), smoothstep(.3, .8, deep) * .7 + line * .5);
      rough = .12; light = vec3(.25, .6, .8) * (line * .35 + .1 * smoothstep(.8, 1., r));`},chrome:{code:`paint = vec3(.93, .95, .97); rough = .045; metal = 1.;
      float cut = max(ring(r, .8, .004), ring(r, .3, .003)); paint *= 1. - .6 * cut;`},holo:{physical:{clearcoat:1,clearcoatRoughness:.08},code:`float fan = r * 1.5 + dot(look, p) * 2.4 + look.x * .8 + .04 * sin(a * 9.);
      vec3 band = rainbow(fan); paint = mix(vec3(.72), band, .78); rough = .17; metal = 1.;
      light = band * band * .1;`},gold:{code:`paint = vec3(1., .66, .17); metal = 1.; light = vec3(.17, .075, .0);
      rough = .15 + .12 * value(vec2(r * 230., a * 1.5));
      float cut = max(max(ring(r, .5, .004), ring(r, .545, .009)), max(ring(r, .59, .004), ring(r, .81, .005)));
      paint *= 1. - .62 * cut; rough += .3 * cut;`},magma:{code:`vec2 q = p * 3.1 + .5 * vec2(fbm(p * 3.), fbm(p * 3. + 7.));
      float gap = cracks(q); float heat = fbm(p * 2.2 - vec2(0., time * .13));
      float gem = 1. - smoothstep(.0, .055 + .09 * heat, gap);
      float halo = 1. - smoothstep(.0, .3, gap);
      paint = vec3(.045, .037, .034) * (.6 + fbm(p * 14.)); rough = .88;
      light = vec3(1., .17, .012) * halo * halo * (.35 + 1.5 * heat) + vec3(3.4, 1.2, .2) * gem * (.35 + 1.5 * heat);`},galaxy:{physical:{clearcoat:1,clearcoatRoughness:.04},code:`float arms = .5 + .5 * sin(a * 2. - 9. * sqrt(r) + 2.4 * fbm(p * 3.) + time * .12);
      vec2 d = p + look * .12;
      float gas = fbm(d * 2.6 + .4 * arms) ;
      paint = vec3(.004, .005, .02); rough = .3;
      light = mix(vec3(.07, .03, .34), vec3(.62, .08, .55), gas) * (.25 + 1.1 * arms * gas) * smoothstep(1.05, .1, r);
      light += vec3(1.5, 1.15, .9) * exp(-r * r * 34.) ;
      for (float k = 1.; k < 4.; k++) { vec2 s = (p + look * .09 * k) * (11. + 9. * k); vec2 c = floor(s);
        float h = hash(c + k * 7.); float dist = length(fract(s) - .5 - .3 * (vec2(hash(c + 3.), hash(c + 8.)) - .5));
        light += vec3(.9, .95, 1.2) * step(.87, h) * smoothstep(.16, .0, dist) * (.9 + .7 * sin(time * 2. + h * 60.)); }`},neon:{physical:{clearcoat:1,clearcoatRoughness:.05},code:`vec2 q = p * 5.5; vec2 e = abs(fract(q) - .5); vec2 w = fwidth(q) * 1.2;
      float wire = max(smoothstep(.44 - w.x, .47, e.x), smoothstep(.44 - w.y, .47, e.y));
      float pulse = smoothstep(.22, .0, abs(fract(r * 1.6 - time * .5) - .5));
      float cell = step(.72, hash(floor(q) + floor(time * 1.5)));
      paint = vec3(.01, .015, .04); rough = .25;
      light = mix(vec3(.05, .9, 1.), vec3(1., .1, .75), smoothstep(-.7, .7, p.x)) * (wire * (.5 + 1.8 * pulse) + cell * .4 * (1. - wire)) + vec3(.1, 1., 1.) * ring(r, .93, .02) * 2.;`},lava:{physical:{clearcoat:1,clearcoatRoughness:.03},code:`float m = 0.; for (float k = 0.; k < 7.; k++) { vec2 c = .62 * vec2(sin(time * (.25 + .05 * k) + k * 2.1), cos(time * (.19 + .04 * k) + k * 1.7)); m += (.016 + .008 * sin(k * 3.)) / max(.002, dot(p + look * .1 - c, p + look * .1 - c)); }
      float blob = smoothstep(.45, .62, m);
      paint = vec3(.05, .01, .09); rough = .2;
      light = mix(vec3(.3, .02, .28), mix(vec3(1.6, .25, .05), vec3(2., 1.1, .25), smoothstep(.6, 1.7, m)), blob) * (.75 + .25 * smoothstep(1., .3, r));`},clock:{physical:{clearcoat:1,clearcoatRoughness:.02},code:`paint = vec3(.05, .035, .025); rough = .5; vec2 q = p + look * .06;
      for (float k = 0.; k < 5.; k++) { float an = k * 1.2566; vec2 c = k < 1. ? vec2(0.) : .5 * vec2(cos(an), sin(an)); float R = k < 1. ? .34 : .24 + .04 * sin(k * 7.);
        vec2 g = q - c; float t = atan(g.y, g.x) + time * (mod(k, 2.) < 1. ? 1. : -1.) * .34 / R; float teeth = R + .028 * smoothstep(-.3, .3, sin(t * floor(R * 50.)));
        float l = length(g); float e = fwidth(l) * 1.2; float hit = 1. - smoothstep(teeth - e, teeth + e, l); float hole = smoothstep(R * .36, R * .4, abs(l - R * .52) + R * .28 * step(.55, abs(sin(t * 2.5))));
        float gear = hit * max(hole, smoothstep(R * .22, R * .2, l)); vec3 brass = mix(vec3(1., .66, .25), vec3(.95, .5, .36), mod(k, 2.));
        paint = mix(paint, brass * (.75 + .3 * sin(t * 2. + l * 30.)), gear); metal = mix(metal, 1., gear); rough = mix(rough, .28, gear); }
      float frame = smoothstep(.8, .815, r); paint = mix(paint, vec3(1., .72, .3), frame); metal = mix(metal, 1., frame); rough = mix(rough, .2, frame);`},glass:{physical:{clearcoat:1,clearcoatRoughness:.04},code:`float n = 12.; float wedge = a / 6.28318 * n; float tier = floor(r * 4.2 + .25 * sin(a * 6.)); vec2 cell = vec2(floor(wedge + tier * .5), tier);
      float side = min(fract(wedge + tier * .5), 1. - fract(wedge + tier * .5)) * r * 6.28318 / n; float up = fract(r * 4.2 + .25 * sin(a * 6.)); up = min(up, 1. - up) / 4.2;
      float lead = smoothstep(.022, .012, min(side, up)); vec3 pane = rainbow(hash(cell) * .9 + .55);
      paint = mix(pane * pane * .5, vec3(.03), lead); rough = mix(.1, .6, lead); metal = lead * .6;
      light = pane * pane * (1. - lead) * (.55 + .35 * sin(time * 1.6 + hash(cell + 4.) * 30.) + .4 * smoothstep(.0, .05, min(side, up)));`},glitch:{code:`float beat = floor(time * 9.); float slab = floor(p.y * 9.); float jump = step(.72, hash(vec2(slab, beat))) * (hash(vec2(beat, slab + 3.)) - .5) * .7;
      vec2 q = p + vec2(jump, 0.); vec2 block = floor(q * 9.); float h = hash(block + floor(time * 3.) * step(.8, hash(block)));
      vec3 test = h < .2 ? vec3(0., 1., .35) : h < .36 ? vec3(1., 0., .8) : h < .5 ? vec3(0., .85, 1.) : vec3(.02, .03, .03);
      float chk = mod(block.x + block.y, 2.); paint = mix(vec3(.02), vec3(.1), chk); rough = .5;
      light = test * (h < .5 ? .95 : .25) * (.75 + .25 * sin(p.y * 190.)) + vec3(.9, 1., 1.) * step(.985, hash(vec2(slab, beat + 9.))) ;`},eye:{physical:{clearcoat:1,clearcoatRoughness:.02},code:`vec2 g = p - clamp(look * .55, -.28, .28) - .05 * vec2(sin(time * .9), cos(time * .7)); float l = length(g), t = atan(g.y, g.x);
      float lid = abs(p.y) / max(.02, (.78 - .74 * pow(abs(sin(time * .37 + .6)), 60.)) * sqrt(max(0., 1. - p.x * p.x * 1.06)));
      float iris = smoothstep(.42, .4, l); float fib = fbm(vec2(t * 7., l * 5.)); float slit = smoothstep(.05, .035, abs(g.x) / max(.05, 1. - abs(g.y) * 2.9)) * step(abs(g.y), .34);
      vec3 white = vec3(.86, .82, .88) - vec3(.1, .5, .45) * smoothstep(.62, .75, fbm(vec2(t * 3., r * 9.))) * smoothstep(.4, .9, r);
      vec3 ring2 = mix(vec3(.35, .05, .9), vec3(1., .45, .95), fib) * (.5 + 1.2 * smoothstep(.1, .38, l));
      paint = mix(white, vec3(.05, .0, .1), iris); light = ring2 * iris * (1. - slit) * 1.1; paint *= 1. - slit * iris; rough = .12;
      float shut = smoothstep(.97, 1.03, lid); paint = mix(paint, vec3(.13, .03, .2) * (.7 + .5 * fbm(p * 9.)), shut); light *= 1. - shut; rough = mix(rough, .5, shut);`},eclipse:{code:`float fire = fbm(vec2(a * 2.2 + time * .25, r * 5.5 - time * .9)) * fbm(vec2(a * 5. - time * .2, r * 9. - time * 1.3)) * 2.;
      float seam = smoothstep(.62, .74, r);
      paint = vec3(.002); rough = .7;
      light = mix(vec3(2.6, .55, .08), vec3(1.1, .16, .85), smoothstep(.75, 1., r)) * seam * (.15 + 2.1 * fire);
      light += vec3(4.2, 2.7, 1.5) * ring(r, .735, .007 + .007 * fire);`}};function TM(i,{low:e=!1}={}){const{code:t,physical:n}=bd[i]??bd.basic,s={value:0},r=n&&!e?on:bn,{clearcoat:a,clearcoatRoughness:o,...c}=n??{},l=new r(e?c:n??{});l.onBeforeCompile=f=>{f.uniforms.time=s,f.vertexShader=`varying vec3 mold, across;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        mold = position / ${Qr.toFixed(3)};
        across = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz - position;`),f.fragmentShader=`varying vec3 mold, across;
      uniform float time;
      ${EM}
      `+f.fragmentShader.replace("#include <map_fragment>",`vec2 p = mold.xz; float r = length(p), a = atan(p.y, p.x + 1e-5);
          vec2 look = normalize(across).xz;
          vec3 paint = vec3(.8), light = vec3(0.); float rough = .5, metal = 0.;
          ${t}
          // Hollow underside and a fine parting line around the nose.
          float under = smoothstep(.0, -.06, mold.y) * (1. - smoothstep(.76, .83, r));
          paint *= 1. - .55 * under; light *= 1. - .7 * under;
          paint *= 1. - .25 * (1. - smoothstep(.0, .006, abs(mold.y + .05))) * step(.9, r);
          diffuseColor.rgb = paint;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = rough;").replace("#include <metalnessmap_fragment>","float metalnessFactor = metal;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += light;")},l.customProgramCacheKey=()=>i+e;const u=new Ze(SM(e),l);return u.castShadow=u.receiveShadow=!0,{mesh:u,time:s}}const AM=Object.fromEntries(pr.map(i=>[i.id,new _e(i.color)]));function RM(i,e){const t=MM(i,e),n=e.quality==="low",s=new Bt;i.add(s);const r=new Bt;s.add(r);const a=Array.from({length:3},(m,v)=>{const g=new Ze(new wa(Qr*.985,.0135,n?5:8,n?16:40,2*po/3-.34),new kt);return g.rotation.set(po/2,0,v*2*po/3+.17-po/2),g.position.y=-.118,s.add(g),g}),o=[-1,1].map(m=>{const v=new Bt;return v.userData.side=m,i.add(v),v});let c,l,u=0;const f=[new k,new k];function h(m){if(c!==m){if(c=m,l){r.clear();for(const v of o)v.clear();l.mesh.geometry.dispose(),l.mesh.material.dispose()}l=TM(m,{low:n}),r.add(l.mesh);for(const v of o){const g=new Ze(l.mesh.geometry,l.mesh.material);g.scale.setScalar(.4),g.castShadow=!0,v.add(g)}}}function d(m){const{run:v,skin:g,phase:p,clock:_,dt:x}=m;h(g);const b=e.reduced;l.time.value=b?4:_,p==="flight"&&!v.done&&!b&&(u-=x*(9+v.vz*.16)),r.rotation.y=u;const T=Object.keys(v.powers??{});a.forEach((E,M)=>{const w=T[M];if(E.visible=!!w,!w)return;const L=v.uses[w],D=w==="rockets"&&v.rocket>0||w==="warp"&&(v.gate||v.warp);E.material.color.copy(AM[w]).multiplyScalar(L===0&&!D?.16:D?4:1.7)});const A=v.powers?.wingmen??0;o.forEach((E,M)=>{if(E.visible=A>0&&p==="flight",!E.visible)return;const{side:w}=E.userData,L=1.25+.28*A,D=f[M],z=s.position.x+w*L,W=s.position.y+.1+(b?0:.08*Math.sin(_*3+M*2));(D.lengthSq()===0||Math.abs(D.z-s.position.z)>8)&&D.set(z,W,s.position.z);const I=1-Math.exp(-11*x);D.x+=(z-D.x)*I,D.y+=(W-D.y)*I,D.z=s.position.z+.5,E.position.copy(D),E.rotation.set(s.rotation.x,-u*w,s.rotation.z*1.3)})}return{model:s,update:d,follow:m=>t.update(m,s,l.mesh),dispose(){t.dispose(),l?.mesh.geometry.dispose(),l?.mesh.material.dispose();for(const m of a)m.geometry.dispose(),m.material.dispose();for(const m of o)m.removeFromParent();s.removeFromParent()}}}const{sin:dn,cos:rs,PI:vi,exp:CM}=Math,{clamp:xf,smoothstep:mo}=ei,go=k,vo=vi*2,bi=i=>xf(i,0,1),Lt=16776424,Ot=16766748,Bi=16725871,Jo=10765055,ea=5177261,Fi=1953791,kr=0,PM=1,LM=2,bo=4,Ur=5,al=6,ol=7,Hs=8,DM=9,Do=[Ot,Bi,ea,Fi,Lt,Jo],xd=Object.fromEntries([...Jn,...er.disc].map(({id:i,color:e})=>{const t=new _e(e);return[i,[t.getHex(),16776168,t.clone().offsetHSL(.06,0,-.14).getHex()]]})),IM={launch:[Lt,Ot,Bi],coin:[Ot,Lt],hoop:[ea,Ot,Lt,Fi],boost:[Ot,Fi,Lt],bounce:[Ot,Lt],slam:[16738345,Ot,Lt],dive:[Bi,Lt,16744756],finish:Do,bomb:[16729363,16751115,Ot],fever:Do,wild:Do,trampoline:[ea,Fi,Lt],rocket:[16733994,Ot,Lt],gate:[Jo,Bi,Fi],gem:[Jo,Lt,Bi],rockets:[16733994,Ot,Lt],charge:[16729363,16751115,Ot],spring:[ea,Lt,Ot],save:[Fi,Lt]};function qp(i,e,t,n){const s=new gt({transparent:!0,depthWrite:!1,side:Tt,forceSinglePass:!0,...t}),r=new Ze(e,s);return r.name="Frenzy • "+i,r.frustumCulled=r.visible=!1,r.renderOrder=n,r}function kM(){const e=new Sa;e.setAttribute("position",new Ge([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);function t(f){const h=new Ai(new Float32Array(5600),4).setUsage(la);return e.setAttribute(f,h),h}const n=t("anchor"),s=t("scaleSpin"),r=t("tint"),a=typeof document>"u"?null:new eu().load("./arcade/effects/stamps.webp"),o=new rt,c=qp("Fireworks",e,{uniforms:{stamps:{value:a},riderView:{value:o}},vertexShader:`
      attribute vec4 anchor,scaleSpin,tint;
      uniform vec4 riderView;
      varying vec2 p,fromRider;
      varying vec4 paint;
      varying float kind,above;
      void main(){
        above=9.;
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
        else {
          v.xy+=d;
          above=anchor.y+dot(viewMatrix[1].xy,d);
        }
        // Prevent a shockwave overtaking the camera from washing out the view.
        paint.a*=smoothstep(1.5,4.7,-center.z);
        gl_Position=projectionMatrix*v;
        fromRider=(gl_Position.xy/max(.1,gl_Position.w)-riderView.xy)*riderView.zw;
      }`,fragmentShader:`
      uniform sampler2D stamps;
      varying vec2 p,fromRider;
      varying vec4 paint;
      varying float kind,above;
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
        // Upright glows melt into the ground instead of being sliced by it.
        color.a*=smoothstep(.05,1.5,above);
        gl_FragColor=color;
        #include <colorspace_fragment>
      }`},8),l=new _e;function u(f,h,d,m,v,g,p,_,x,b=0){if(e.instanceCount>=1400||x<=.012||v<=0||g<=0)return;const S=e.instanceCount++;n.setXYZW(S,h,d,m,f),s.setXYZW(S,v,g,p,b),l.set(_),r.setXYZW(S,l.r,l.g,l.b,bi(x))}return{mesh:c,add:u,focus(f,h){o.set(h.x,h.y,h.z,1).applyMatrix4(f.matrixWorldInverse).applyMatrix4(f.projectionMatrix);const d=Math.max(.1,o.w),m=f.projectionMatrix.elements;o.set(o.x/d,o.y/d,d/m[0],d/m[5])},begin(){e.instanceCount=0},end(){c.visible=e.instanceCount>0,c.visible&&(n.needsUpdate=s.needsUpdate=r.needsUpdate=!0)},dispose(){a?.dispose()}}}function UM(){const i=new ut,e=(u,f)=>{const h=new _t(new Float32Array(768*f),f).setUsage(la);return i.setAttribute(u,h),h},t=e("position",3),n=e("tint",4),s=e("edge",1),r=new _t(new Uint16Array(768*3),1).setUsage(la);i.setIndex(r);const a=qp("Contrails",i,{vertexShader:`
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
      }`},7);let o,c;function l(u,f,h,d,m){if(!(o+2>t.count)){u||(r.setXYZ(c,o-2,o-1,o),r.setXYZ(c+3,o-1,o+1,o),c+=6);for(let v=-1;v<=1;v+=2)s.setX(o,v),t.setXYZ(o,f.x+v*h.x,f.y+v*h.y,f.z+v*h.z),n.setXYZW(o++,d.r,d.g,d.b,m)}}return{mesh:a,point:l,begin(){o=c=0},end(){a.visible=c>0,a.visible&&(i.setDrawRange(0,c),t.needsUpdate=n.needsUpdate=s.needsUpdate=r.needsUpdate=!0)}}}function NM(i,e){const t=kM(),n=UM();i.add(t.mesh,n.mesh);const s=t.add;let r,a=0,o=!1,c=0,l=1,u=0,f;function h(){return f=Math.imul(f,1664525)+1013904223>>>0,f/4294967296}const d=D=>D[Math.floor(h()*D.length)],m=new go,v=new go,g=new _e,p=new go,_=Array.from({length:64},()=>new go);let x=0;function b(D,z,W){if(!(W>=.22||!(D.levels?.magnet||D.fever)))for(const I of D.objects){if(I.id!==z.objectId)continue;const C=bi(W/.22);let N,O,F;for(let J=0;J<=10;J++){const Q=C*(C*.2+.8*J/10),H=dn(Q*vi);N=I.x+(p.x-I.x)*Q,O=I.y+(p.y-I.y)*Q+H*1.7,F=-I.z+(p.z+I.z)*Q,m.set(N,O,F),v.set(.026+.064*Q,.08*Q,0),g.setHex(J<7?ea:Ot),n.point(!J,m,v,g,(1-C)*.89)}const B=.26+.11*dn(C*vi);s(Ur,N,O,F,B,B,W*8,Ot,1-C*C),s(kr,N,O,F,1,1,0,Ot,.67*(1-C));return}}function S(D,z,W,I){const C=c-z.time;if(C<0||C>.92)return;const N=z.extra==="slam"||z.extra==="skip"?"slam":z.type,O=IM[N];if(!O)return;const F=z.x,B=z.y,J=-z.z;f=D.seed^Math.imul(41596+W,2654435761);const Q=N==="coin",H=N==="bomb"||N==="charge",X=N==="bounce"||N==="slam"||N==="trampoline",me=N==="boost"||N==="dive"||N==="launch",q=H||N==="slam",ue=bi(C/(Q?.37:q?.71:.57)),Ae=1-(1-ue)**3,fe=1-mo(ue,.19,1);if(!I&&!q){Q&&b(D,z,C);return}const Me=Q?1.2:N==="fever"?11:q?7:X?5:5.6,He=.22+Me*Ae,U=O[0];if(e.reduced){s(kr,F,B,J,.9,.9,0,U,fe*.46);return}if(Q&&b(D,z,C),N==="finish")return;if(Q||(s(bo,F,X?.1:B,J,He,He,C,U,fe*.82,X?1:0),(q||N==="gate")&&s(bo,F,B,J,He*.72,He*.72,C,Lt,fe*.67)),s(kr,F,B,J,He*1.4,He*1.4,0,U,fe*(Q?.52:.7)),q){if(C<.28){const te=Math.min(1,C*17+.19)*(N==="bomb"?2.14:1.55);s(DM,F,B,J,te,te,C*1.5,16725014,.9*(1-mo(C,.09,.28)))}for(let te=0;te<Math.ceil(8*l);te++){const Z=vo*te/8+h()*.5,se=.38+Ae*(.4+h()*.97),ve=Ae*(1.64+h()*1.61);s(LM,F+rs(Z)*ve,B+dn(Z)*ve+C,J+.8,se,se,Z,H?16764601:Lt,.8*fe)}}if(N==="hoop"&&C<.5){const te=bi(C/.5);for(let Z=0;Z<16;Z++){const se=vo*Z/16+.1,ve=4+9*(1-(1-te)**2);s(Hs,F+rs(se)*ve,B+dn(se)*ve,J,.16,1.7*(1-te)+.3,se-vi/2,Z%2?Lt:d(O),1-te)}}N==="hoop"&&(z.combo>=3||D.fever>0)&&T(z,C);const ae=Math.round((I?1:0)*(N==="fever"?110:Q?8:me?20:q?56:N==="hoop"?50:40)*l);for(let te=0;te<ae;te++){const Z=vo*(te+h())/ae,se=rs(Z),ve=dn(Z),le=bi(ue*(.81+h()*.64)),xe=Me*(1-(1-le)**2)*(.49+.94*h()),ge=(Q?.065:q?.22:.16)*(.65+1.3*h()),P=Q?.69:.36+h()*.54,y=F+se*xe+(D.x-F)*P,V=B+(X?Math.abs(ve):ve)*xe+.4*C+(D.y-B)*P-5.5*C*C,ee=J-(D.z+J)*P,ce=te+C*(h()-.5)*14,ne=1-mo(le,.28,1),Ie=Q?te%2?Ur:al:te%5===0?Ur:te%3===0?al:q||me?Hs:ol,we=d(O);Ie===Hs?s(Hs,y,V,ee,ge*.53,ge*3.8,Z-vi/2,we,ne):Ie===ol?s(ol,y,V,ee,ge*(.21+.53*Math.abs(rs(ce))),ge,ce,we,ne):s(Ie,y,V,ee,ge,ge,Ie===Ur?ce*.6:.21,we,ne)}}function T(D,z){for(let W=0;W<3;W++){const I=(z-.07*W)/.8,C=(W%2?1:-1)*(9+h()*9),N=D.x*.4+C,O=11+h()*8,F=-D.z-34-h()*26,B=d(Do),J=Math.round(20*l);for(let Q=0;Q<J;Q++){const H=vo*(Q+h()*.5)/J,X=.7+.6*h();if(I<=0||I>=1)continue;const me=7.5*X*(1-(1-I)**3);s(Q%3?Hs:Ur,N+rs(H)*me,O+dn(H)*me-2.2*I*I,F,.16,Q%3?1:.34,H-vi/2,Q%4?B:Lt,1-I*I)}I>0&&I<.3&&s(kr,N,O,F,6,6,0,B,.8*(1-I/.3))}}function A(D){if(e.reduced||D.done)return;const z=bi((D.vz-25)*.022+u*.68);if(z<.04)return;const W=Math.round(96*l);for(let I=0;I<W;I++){const C=I*2.3999632,N=(c*(1.53+z+.4*dn(I))+I*.3561)%1,O=rs(C),F=dn(C),B=(.57+.16*dn(I*7)+N*.88)/Math.max(Math.abs(O),Math.abs(F)),J=(.0036+.0095*z)*(.75+.38*rs(I));s(Hs,B*O,B*F,0,J,(.075+.19*z)*N,C-vi/2,D.gate?I%2?Fi:Bi:[Lt,Ot,16731546,4253951][I%4],z*dn(N*vi)*.86,2)}}function E(D){const{run:z,skin:W,surge:I=0}=D,C=xd[W]??xd.basic,N=z.fever>0,O=!!z.gate,F=z.rocket>0||z.boosting,B=bi(z.vz/12)*(1-mo(a,0,.24));if(!x||_[0].distanceToSquared(p)>.018){const H=_[0],X=x?xf(Math.ceil(H.distanceTo(p)/.19),1,36):1;for(let me=1;me<=X;me++){const q=_.pop();q.lerpVectors(H,p,me/X),_.unshift(q),x=Math.min(x+1,_.length)}}if(x<2||!B)return;const J=N||D.flair?.trail==="rainbow",Q=e.reduced?2.7:7+3*u+6*Number(N);for(let H=-1;J&&H<=1;H++){if(e.reduced&&H)continue;const X=!H;let me=0;for(let q=0;q<x;q++){q&&(me+=_[q-1].distanceTo(_[q]));const $=bi(me/Q),ue=e.reduced?0:.23*dn(me*1.37-c*10.8),fe=(e.reduced?X?.3:.085:(X?.5:.17)*(1+.35*I+.9*Number(N)))*(1-$*.8)*(1+u*.25),Me=H*(.49+.48*$+ue*$)+ue*$*.51;if(m.copy(_[q]),m.x+=Me,m.y+=.085*H-.085+$*ue,v.set(fe,fe*(.3*H+ue*$),0),e.reduced?z.diving?g.setHex(X?Bi:Ot):F?g.setHex(X?Ot:H===1?Bi:16739082):g.setHex(C[H+1]):g.setHSL((c*.6+$*.5+H*.22+1)%1,1,.6).multiplyScalar(1.15+.6*I),n.point(!q,m,v,g,B*(1-$*$)*(e.reduced?X?.21:.36:X?.72:.95)),q%9===2&&!X&&!e.reduced&&l>.5){const He=.066+.074*u;s(al,m.x+H*.11,m.y+.17*dn(q+c*11),m.z,He,He,$,Lt,(1-$)*B)}if($>=1)break}}if(!e.reduced){if(F)for(let H=-1;H<=1;H+=2){const X=.57+.12*dn(c*58+H);s(PM,z.x+H*.39,z.y-.39,-z.z+.77,X,X*1.12,vi+H*.31,16754208,.86)}if(N){s(kr,z.x,z.y,-z.z+.4,3.4,3.4,0,g.setHSL(c*.8%1,1,.6).getHex(),.75);for(let H=0;H<5;H++){const X=(c*1.9+H*.2)%1,me=.9+X*4.6;s(bo,z.x,z.y,-z.z+X*7,me,me,0,g.setHSL((c*.8+H*.2)%1,1,.6).getHex(),(1-X)*.4)}}if(O)for(let H=0;H<4;H++){const X=(c*3.1+H*.25)%1,me=.98+X*3.8;s(bo,z.x,z.y,-z.z+X*4,me,me,0,H%2?Jo:Fi,(1-X)*.49)}}}const M={type:"launch",x:0,y:3.6,z:0,time:0};function w(D){const{run:z,phase:W,dt:I}=D,C=W==="flight"||W==="over";if(l=bi(e.particles??1)*(e.quality==="low"?.54:1),(z!==r||!C)&&(r=z,o=!1,x=a=u=0),t.begin(),n.begin(),C&&l>0){z.done&&(a+=xf(I,0,.125)),c=z.time+a,o||(_[0].set(0,3.6,0),x=1,o=!0),D.disc?.position?p.copy(D.disc.position):p.set(z.x,z.y,-z.z),t.focus(D.camera,p);let N=z.boosting||z.diving||z.rocket>0||z.gate?1:0;const O=D.flair?.impact==="confetti"||z.fever>0;c<.92&&S(z,M,-1,O);for(let F=z.events.length-1;F>=0;F--){const B=z.events[F];if(c-B.time>.92)break;B.type!=="coin"&&B.type!=="miss"&&(N=Math.max(N,1-2.5*(c-B.time))),S(z,B,F,O||["fever","wild"].includes(B.type))}u+=(N-u)*(1-CM(-I*17)),E(D),A(z)}t.end(),n.end()}function L(){t.dispose();for(const D of[t.mesh,n.mesh])i.remove(D),D.material.dispose(),D.geometry.dispose()}return{update:w,dispose:L}}const{smoothstep:xo,clamp:_o}=ei,FM=Math.PI*2,jp=`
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
`,Xp=`
  uniform float opacity, mode, travel, speed, motion, boost;
  uniform vec3 rider, plasma, arc, shade;
  float clearance(vec2 p){ return length((p-rider.xy)*vec2(1.,1.33))/rider.z; }
`;function OM(){const e=new Uint8Array(16384);let t=9281;for(let s=0;s<e.length;s++)t=Math.imul(1664525,t)+1013904223>>>0,e[s]=t>>>24;const n=new zf(e,128,128,ec);return n.wrapS=n.wrapT=Wi,n.magFilter=jt,n.minFilter=C0,n.generateMipmaps=n.needsUpdate=!0,n}const zM=jp+`
  varying vec2 position2;
  varying vec2 polar;
  void main() {
    float r=.065*(exp(uv.y*log(1.+(length(screen)+.9)/.065))-1.);
    float a=tau*uv.x;
    polar=vec2(a,r);
    position2=axis(r)+r*radial(a);
    gl_Position=vec4(position2/screen,0.,1.);
  }
`,BM=Xp+`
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
`;function HM(i){const e=new Sa;e.setAttribute("position",new Ge([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);let t=8941;const n=new Float32Array(i*4);for(let s=0;s<n.length;s++)t=Math.imul(1664525,t)+1013904223>>>0,n[s]=t/4294967296;return e.setAttribute("orbit",new Ai(n,4)),e.instanceCount=i,e}const GM=jp+`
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
`,VM=Xp+`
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
`;function WM(i,e){const t=e.quality==="low",n=OM(),s={},r=new pe,a=new k,o=new k;for(const[m,v]of Object.entries({randomMap:n,screen:r,rider:a,riderDepth:.992,travel:0,mode:0,jump:0,speed:1,motion:1,opacity:0,boost:0,plasma:new k,arc:new k,shade:new k}))s[m]={value:v};const c=new Bt;c.name="Frenzy • Hyperspace",c.visible=!1,i.add(c);function l(m,v,g,p,_=!0,x=!1){const b=new gt({uniforms:s,vertexShader:v,fragmentShader:g,transparent:!0,depthTest:_,depthWrite:x,side:Tt,forceSinglePass:!0}),S=new Ze(m,b);return S.frustumCulled=!1,S.renderOrder=p,c.add(S),S}l(new Fn(1,1,t?80:144,t?34:66),zM,BM,30);const u=t?270:680,f=l(HM(u),GM,VM,31,!1);function h({run:m,camera:v,disc:g}){const p=m.warp;if(c.visible=!!(p&&p.progress>0&&p.progress<1),!c.visible)return;const _=_o(p.progress,0,1),x=e.reduced,b=_o((p.tier??1)/8,0,1),S=p.boostAt==null?0:_o((_-p.boostAt)/(1-p.boostAt),0,1),T=xo(S,0,1),A=xo(_,0,1),E=p.type==="supernova"?2:1,M=v.aspect,w=Math.min(1,M*1.34);r.set(M/w,1/w),g?o.copy(g.position):o.set(m.x,m.y,-m.z),o.applyMatrix4(v.matrixWorldInverse);const L=Math.max(.1,-o.z);o.applyMatrix4(v.projectionMatrix),a.set(o.x*r.x,o.y*r.y,r.y*v.projectionMatrix.elements[5]*1.21/L),o.set(0,0,-L-1.31).applyMatrix4(v.projectionMatrix),s.riderDepth.value=.5+.5*o.z,s.opacity.value=xo(_,0,x?.28:.035)*(1-xo(_,x?.72:.838,1)),s.motion.value=x?0:1,s.travel.value=x?.2:A*(.98+.24*b)+T*.45,s.jump.value=(Math.imul((m.seed??0)^(m.jumps??0),2654435761)>>>0)/4294967296*FM,s.mode.value=E,s.speed.value=x?0:Math.min(1.55,4*_*(1-_)+2.4*S*(1-S)),s.boost.value=x?0:T;const{plasma:D,arc:z,shade:W}=s;E===1?(D.value.set(.95,.18,.96),z.value.set(.13,1,.95),W.value.set(.323,.032,.58)):(D.value.set(1,.54,.04),z.value.set(.21,.7,1),W.value.set(.57,.036,.22)),f.geometry.instanceCount=Math.round(u*_o(e.particles??1,0,1)*(x?.32:1)),f.visible=f.geometry.instanceCount>0}function d(){c.removeFromParent(),n.dispose();for(const m of c.children)m.geometry.dispose(),m.material.dispose()}return{update:h,dispose:d}}const{clamp:Oi,lerp:Gs,smoothstep:Io,degToRad:qM,damp:xi}=ei,{sin:cl,cos:jM,atan2:_d}=Math,Wr=k,yd={bomb:1,box:.55,trampoline:.6,bounce:.28,hoop:.15,rocket:.65,rockets:.6,charge:1,spring:.6,gate:.5,gem:.4,dive:.22,fever:1},XM={hoop:.55,coin:.06,gem:1,bomb:1,charge:1,rocket:.8,rockets:.8,gate:1,fever:1,wild:1};function $M(i){const e=new Zt(60,1,.1,6e3),t=new Wr,n=new Wr,s=new zn,r=new Wr,a=new Wr;let o,c=0,l=0,u=0,f=0,h=0,d=0,m=0,v=0,g=0,p=0,_=0;function x(b){const{run:S,dt:T,angle:A,aim:E,phase:M,clock:w}=b,L=e.aspect,D=Io(1/L,1,2.1),z=i.reduced,W=Gs(1,1.22,D),I=Gs(50,64,D);o!==S&&(o=S,c=0,u=f=h=d=m=v=g=p=_=0,l=M==="flight"?.3:0);const C=M==="ready"||M==="charging",N=z?0:(b.draw||0)*(1-(b.snap||0)),O=!z&&C?.07*cl(w*.63):0;if(t.set(.45+O,4.62+.06*N,3.75+D*.75+N*.42),n.set(.12+E*.1,2.55-.15*D+(A-21)*.045,-8),e.position.copy(t),e.lookAt(n),e.fov=I-N*2.5,!C){s.copy(e.quaternion);const F=Io(S.time,0,z?.33:.61),B=S.done?0:S.warp?1.25:S.gate?1:S.boosting||S.rocket?.8:0,J=Oi((S.vz-20)/38,0,1),Q=Oi(i.camera||1,.7,1.35);S.done&&(v+=T);const H=Io(v,0,1.15),X=z?0:1;m=xi(m,B,6,T),u=xi(u,S.vx*(.036+.018*D),7,T),d=xi(d,S.vx*.026,4.5,T),f=xi(f,Oi(-S.vy*.048+S.y*.085,-.43,2.45),8,T),h=xi(h,Oi(-S.vx*.0075,-.15,.15),6,T);const me=Q*(7.85+W*.7+J*.83+m*.72-H*1.7),q=Q*(2.87+f+D*.57);for(e.position.set(S.x-d,S.y+q,-S.z+me),e.position.x=Gs(t.x,e.position.x,F),e.position.y=Gs(t.y,e.position.y,F),e.position.z=Gs(t.z-S.z,e.position.z,F),a.set(S.x+u*.62,S.y+me*(.14-.052*H),-S.z),e.lookAt(a),e.quaternion.slerp(s,1-F),e.rotateZ(h*F*X),e.fov=Gs(I,61+D*12+(J*9+m*9+g*6+_*6)*X-H*6,F);c<S.events.length;){const{type:ue}=S.events[c++];l=Math.max(l,yd[ue]||0),g=Math.max(g,XM[ue]??(yd[ue]||0))}g*=Math.exp(-3.4*T);const $=S.done?0:J*.28+m*.55+Math.min(S.combo,6)*.07+_*.6;_=xi(_,S.fever>0&&!S.done?1:0,6,T),p=xi(p,$,5,T),!z&&l>.015&&(r.set(.092*cl(w*98),.088*cl(w*131),.06*jM(w*105)),e.position.addScaledVector(r,l),l*=Math.exp(-8.5*T))}if(b.fever=C?0:_,b.surge=(C?0:Oi(p+g*.5,0,1))*(z?.15:1),b.shot){const{from:F,at:B,fov:J}=b.shot;e.position.set(S.x+F[0],S.y+F[1],-S.z+F[2]),e.fov=J,e.lookAt(S.x+B[0],S.y+B[1],-S.z+B[2])}e.updateProjectionMatrix(),e.updateMatrixWorld()}return{camera:e,update:x}}function KM(i){const e=new ha(new us(1,10,6),new kt({color:16776144}),32);e.frustumCulled=!1;const t=document.createElement("canvas");t.width=t.height=128;const n=t.getContext("2d"),s=n.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"#131735c4"),s.addColorStop(.68,"#1511378c"),s.addColorStop(1,"#25104400"),n.fillStyle=s,n.fillRect(0,0,128,128);const r=new Ze(new Fn(2,2),new kt({map:new gp(t),transparent:!0,depthWrite:!1}));r.rotation.x=-Math.PI/2;const a=new Qe;i.add(r,e);let o,c;return{update({run:l,angle:u,aim:f,power:h,phase:d,clock:m}){if(r.visible=d==="flight"||d==="over",r.visible&&(r.position.set(l.x,.065,-l.z),r.scale.setScalar(.95+Math.min(1.15,l.y*.075)),r.material.opacity=Oi(.95-l.y*.026,.25,.95)),e.visible=!r.visible,!e.visible)return;const v=[u,f,h,l.levels.launch,l.ride].join(",");o!==v&&(o=v,c=pm(l,{angle:u,aim:f,power:h}).filter(_=>_.z>1.2&&_.z<19.5));let g=0,p=0;for(const _ of c){if(_.z-p<1.04||g>=32)continue;p=_.z;const x=.081+_.z*.0028;a.makeScale(x,x,x).setPosition(_.x,_.y,-_.z),e.setMatrixAt(g++,a)}e.count=g,e.instanceMatrix.needsUpdate=!0},dispose(){r.geometry.dispose(),r.material.map.dispose(),r.material.dispose(),e.geometry.dispose(),e.material.dispose(),e.dispose()}}}function YM(i,e){const t=e.quality==="low",n=i.getContext("webgl2",{antialias:t,alpha:!1,powerPreference:"high-performance"});if(!n)throw new Error("WebGL 2 is unavailable");const s=Hy(i,n,e),{scene:r}=s,a=$M(e),o=a.camera,c=Ww(s,e),l=nM(r,e),u=RM(r,e),f=[c,l,u,KM(r),xM(r,e),NM(r,e),WM(r,e)],h=u.model,d=new Wr;let m,v,g=0,p=0,_,x=0,b=0;function S(){if(b++%20)return;let W=0;r.traverse(()=>W++),W!==x&&(x=W,s.warm(o))}const T=Math.min(window.devicePixelRatio||1,t?1:1.65),A=performance.now();let E=!1,M=0,w=T,L=0,D=0;function z(W){const{run:I,dt:C,phase:N,angle:O,aim:F}=W,B=N==="ready"||N==="charging",J=Math.max(1,i.clientWidth),Q=Math.max(1,i.clientHeight);C>.035?(L++,D=0,L>=6&&(w=Math.max(Math.min(.64,T),w*(C>.078?.68:.87)),L=0)):C<.021&&(L=Math.max(0,L-1),++D>=120&&(w=Math.min(T,w*1.12),D=0));const H=N==="flight"?w:T;if((M!==H||J!==m||Q!==v)&&(m=J,v=Q,M=H,s.resize(J,Q,H),o.aspect=J/Q),a.update(W),W.camera=o,W.disc=h,_!==I&&(_=I,g=0,p=qM(O)),B)d.copy(l.hold(W,h));else{l.follow(W);const X=Io(I.time,0,.16);h.position.set(I.x,I.y,-I.z).lerp(d,1-X),g=xi(g,Oi(-I.vx*.032,-.62,.62),10,C),p=xi(p,Oi(_d(I.vy,Math.max(7,I.vz))*.56,-.76,.63),12,C),h.rotation.set(p,-_d(I.vx,Math.max(14,I.vz))*.42,g,"YXZ")}for(const X of f)X.update(W);u.follow(W),s.prepared(o)&&(B&&S(),s.render(o,e.reduced||I.warp?0:W.surge,e.reduced?0:W.fever),!E&&(c.settled(Ht(I.depth))||performance.now()-A>6e3)&&(E=!0,i.dataset.shown=""))}return{draw:z,info(){const{calls:W,triangles:I}=s.gpu.info.render;return{calls:W,triangles:I,settled:C=>c.settled(C)}},dispose(){for(const W of f.reverse())W.dispose();s.dispose()}}}const pi=(i,e,t)=>Math.min(t,Math.max(e,i)),Vn=i=>Math.round(i).toLocaleString("en-US"),JM=()=>Math.floor(Math.random()*4294967296),wd=(i,e)=>Vn(i)+" "+e+(i===1?"":"s"),ll='<svg viewBox="0 0 46 42" class="fr-ring" aria-hidden="true"><g fill="none" transform="rotate(25 22 21)" stroke-width="9"><ellipse cx="22" cy="21" rx="12" ry="16" stroke="#361655"/><ellipse cx="22" cy="21" rx="12" ry="16" stroke="#ff6739" stroke-width="6"/><ellipse cx="21" cy="20" rx="12" ry="16" stroke="#ffef67" stroke-width="3"/></g><path fill="white" d="M36 0l2 7 7 2-7 2-2 6-2-6-7-2 7-2z"/></svg>',qt=(i,e,t="",n="")=>`<button type="button" data-fr="${i}" class="fr-btn ${t}" ${n}>${e}</button>`,yo=(i,e,t)=>qt(i,ft(e,22),"fr-round",`aria-label="${t}" title="${t}"`),Md={bomb:"POP!",trampoline:"BOING!",rocket:"SWOOSH!",rockets:"AFTERBURN!",charge:"SHOCKWAVE!",spring:"SECOND WIND!",save:"CHAIN SAVED!",dive:"SLAM!",wild:"FEVER CHARGE!"},Nr=i=>`<kbd>${i}</kbd>`,wo=(i,e,t)=>`<div class="fr-stat"><small>${i}</small><strong data-stat="${t}">${e}</strong></div>`;function QM(i){const{root:e,save:t,commit:n}=i,s=t.settings,r=s.units==="m",a=Y=>Y<1e7?Vn(Y):_i(Y),o=Y=>r?a(Y)+" m":a(Y/.3048)+" ft",c=Y=>r?a(Y*3.6)+" km/h":a(Y/.44704)+" mph",l=en(t),u=document.querySelector("#dialog"),f=new AbortController,h=(Y,oe,Se)=>Y.addEventListener(oe,Se,{signal:f.signal});e.innerHTML=`<section class="fr" aria-label="Disc Golf Frenzy">
 <canvas class="fr-field" aria-label="Pull the disc back, then flick forward to throw. Or hold Throw and release."></canvas>
 <canvas class="fr-trace" aria-hidden="true"></canvas>
 <div class="fr-interface"></div><div class="fr-shouts" aria-live="polite"></div></section>`;const d=e.firstElementChild,m=Y=>d.querySelector(Y),v=m(".fr-field"),g=m(".fr-trace"),p=m(".fr-interface"),_=m(".fr-shouts"),x=YM(v,s),b=Qm(s),S=new Set,T=new Map;let A,E,M,w,L,D,z,W,I=0,C=0,N=0,O=!1,F=!1,B=0,J=21,Q=.8,H=!1,X=null,me=0,q=null,$=null,ue=0,Ae=0,fe=!1,Me=0,He=-1,U,ae,te,Z=0,se=0,ve=0,le=0,xe=!1,he=performance.now(),ge={};const P={};function y(Y,oe){const Se=ge[Y];Se&&P[Y]!==oe&&(P[Y]=oe,Se.textContent=oe)}function V(){return`<div class="fr-tools">${yo("audio",s.muted?"VolumeX":"Volume2",s.muted?"Unmute":"Mute")}${A==="flight"?yo("pause","Pause","Pause"):yo("help","CircleHelp","How to play")}${A==="flight"?"":yo("settings","Settings","Settings")}</div>`}function ee(){const Y=(Se,ct)=>Se!==null&&ct>=Se,oe=hs.some(({id:Se})=>Y(Uo(Se,l.levels[Se]),l.bank))||Jn.some(({id:Se,price:ct})=>!l.owned.includes(Se)&&Y(ct,l.bank))||pr.some(({id:Se})=>Y(Ef(Se,l.powers[Se]),l.gems))||l.slots<Sf&&Y(Tf(l.slots),l.gems);return qt("garage",ft("Wrench",22)+" Garage"+(oe?"<i>!</i>":""),"fr-aqua fr-shop")}const ce=()=>`<div class="fr-bank" title="Coins">${zr}<strong>${_i(l.bank)}</strong></div>
     <div class="fr-bank" title="Gems">${Ws}<strong>${_i(l.gems)}</strong></div>`;function ne(){const[Y]=[...hs.map(({id:Se,name:ct})=>({name:ct,cost:Uo(Se,l.levels[Se])})),...Jn.filter(({id:Se})=>!l.owned.includes(Se)).map(({name:Se,price:ct})=>({name:Se,cost:ct}))].filter(({cost:Se})=>Se!==null).sort((Se,ct)=>Se.cost-ct.cost);if(!Y)return"";const oe=Math.min(1,l.bank/Y.cost);return`<div class="fr-goal"><span>${oe<1?`${_i(Y.cost-l.bank)} coins to ${Y.name}`:`You can afford ${Y.name}!`}</span><div><i style="width:${oe*100}%"></i></div></div>`}function Ie(){return'<h1 class="fr-title"><img src="./logo.webp" alt="Disc Golf Frenzy" draggable="false"></h1>'}function we(){return`<div class="fr-top">
     ${Ie()}
     <div class="fr-side">${ce()}${V()}</div>
   </div>
   <div class="fr-prepare">
    ${ee()}
    <div class="fr-launch-box">
     <div class="fr-guide" data-stat="message">Pull back and flick</div>
     ${qt("launch",'<span data-stat="fire">THROW!</span>'+Nr("Space"),"fr-gold fr-launch",'aria-label="Hold and release to throw"')}
     <div class="fr-charge"><span></span><i></i></div>
    </div>
    <div class="fr-best">${wo("Best",o(l.best.distance),"best")}
      <div class="fr-loft">${qt("lower",ft("Minus",18),"fr-round",'aria-label="Throw lower"')}<small data-stat="sight"></small>${qt("higher",ft("Plus",18),"fr-round",'aria-label="Throw higher"')}</div>
    </div>
   </div>`}const Ne=["KeyE","KeyQ","KeyR"],ke=()=>Object.keys(E.powers).map(Vi).filter(Y=>Y.active);function ye(){return`<div class="fr-top fr-air">
     <div class="fr-count">${ll}<strong data-stat="rings">0</strong><div class="fr-chain" hidden><b data-stat="combo"></b><i></i></div></div>
     <div class="fr-run-range"><strong data-stat="distance"></strong><small data-stat="speed"></small></div>
     <div class="fr-side"><div class="fr-bank">${zr}<strong data-stat="coins"></strong></div>${E.powers.warp?`<div class="fr-bank" title="Gems">${Ws}<strong data-stat="gems"></strong></div>`:""}${V()}</div>
   </div>
   <div class="fr-party" hidden><b>Rainbow fever</b><i></i></div>
   <div class="fr-warp" hidden><strong data-stat="jump"></strong><b data-stat="range"></b><span data-stat="trick"></span></div>
   <div class="fr-drive">
     <div class="fr-steer">
       ${qt("left",ft("ChevronLeft",36),"",'aria-label="Steer left"')}
       ${qt("right",ft("ChevronRight",36),"",'aria-label="Steer right"')}
     </div>
     <div class="fr-thrust">
       ${ke().map(({id:Y,name:oe},Se)=>qt("use-"+Y,`${ft(Vi(Y).icon,24)}<span data-stat="use-${Y}"></span>${Nr(Ne[Se].slice(3))}`,"fr-purple fr-use",`aria-label="Use ${oe}"`)).join("")}
       ${qt("use-fever",ft("Rainbow",24)+'<span data-stat="use-fever"></span>'+Nr("F"),"fr-purple fr-use fr-rainbow",'aria-label="Use Rainbow Fever"')}
       ${qt("slam",ft("ArrowDown",28)+'<span data-stat="slam">Slam</span>'+Nr("S"),"fr-pink fr-slam")}
       ${qt("boost",ft("Zap",25)+"<span>Boost</span>"+Nr("Space")+'<div class="fr-fuel"><i></i></div>',"fr-aqua fr-boost")}
     </div>
   </div>`}function Le(Y){const oe=Math.max(Ht(Y),Ht(qr(l.best.distance))),Se=an[Ht(Y)+1];return`<div class="fr-journey"><p>You reached <b>${an[Ht(Y)].name}</b>${Se?` · Next: <b>${oe>Ht(Y)?Se.name:"???"}</b> at ${o(Se.feet*.3048)}`:""}</p>
      <div style="--at:${Math.min(1,Y/mn)}">${an.map((ct,Ye)=>`<i class="${Ye<=Y?"on":Ye<=oe?"seen":""}"></i>`).join("")}</div></div>`}function qe(){const oe=Ht(E.depth)>Ht(qr(U)),Se=ct=>M.records.includes(ct)?"<i>NEW BEST</i>":"";return`<div class="fr-top">${Ie()}<div class="fr-side">${ce()}${V()}</div></div>
     <div class="fr-results"><section class="fr-bill">
       <div class="fr-finish">${oe?"NEW LAND!":M.records.length?"NEW RECORD!":"NICE THROW!"}</div>
       <h2 data-stat="reach">${o(E.distance)} ${Se("distance")}</h2>
       ${Le(E.depth)}
       <div class="fr-totals">
          <div>${ft("Trophy",23)}${wo("Score",Vn(E.score),"score")}${Se("score")}</div>
          <div>${ll}${wo("Hoops",Vn(E.hoops),"hoops")}${Se("hoops")}</div>
          <div>${ft("Zap",25)}${wo("Best chain","×"+E.maxCombo,"chain")}${Se("combo")}</div>
       </div>
       <div class="fr-details">${E.time.toFixed(1)} s · ${E.jumps?wd(E.jumps,"wormhole")+" · "+c(E.peakSpeed)+" top speed":wd(E.bounces,"bounce")+" · "+o(E.peak)+" peak"}</div>
       <div class="fr-earned"><span>${zr} +${_i(M.earned)}</span>${M.gems?`<span class="gem">${Ws} +${Vn(M.gems)}</span>`:""}${M.fevers?`<span class="wild">${ft("Rainbow",24)} +${Vn(M.fevers)}</span>`:""}</div>
       ${ne()}
       <div class="fr-again">${qt("again",ft("RotateCcw")+" Same track","fr-light",'title="Same track"')}${qt("new",ft("Disc3",24)+" Throw again","fr-gold")}</div>
       ${ee()}
     </section></div>`}function ze(){d.dataset.phase=A,te=Cm(t),p.innerHTML=A==="over"?qe():A==="flight"?ye():we(),ge=Object.fromEntries([...p.querySelectorAll("[data-stat]")].map(Y=>[Y.dataset.stat,Y]));for(const Y of Object.keys(P))delete P[Y];if(A==="flight"){ge.chain=m(".fr-chain"),ge.chainTime=m(".fr-chain i"),ge.fuel=m(".fr-fuel i"),ge.warp=m(".fr-warp"),ge.party=m(".fr-party"),ge.feverBtn=m("[data-fr=use-fever]"),ge.partyTime=m(".fr-party i"),ge.slamBtn=m(".fr-slam"),ge.boostBtn=m(".fr-boost");for(const{id:Y}of ke())ge["btn-"+Y]=m(`[data-fr=use-${Y}]`)}else A!=="over"&&(ge.chargeFill=m(".fr-charge span"),Ce(B,J));$e()}function Ce(Y,oe){B=pi(Y,-16,16),J=pi(oe,8,46),y("sight",`Loft ${Math.round(J)}° · Aim ${Math.round(B)}°`)}function $e(){if(A==="charging"||A==="ready"){const Se=Math.round(Q*100);ge.chargeFill.style.width=Se+"%",y("fire",A==="charging"?Se>=98?"PERFECT!":Se+"%":de()?"THROW!":"LOADING");return}if(A!=="flight")return;y("rings",Vn(E.hoops)),y("coins",Vn(E.coins)),y("distance",o(E.distance));const Y=E.warp;ge.distance.classList.toggle("long",E.distance>30479.9),y("speed",c(E.speed)),ge.warp.hidden=!Y,Y&&(y("jump",Y.type==="supernova"?"Supernova! ×1.5":"Wormhole!"),y("range",an[Ht(E.depth)].name),y("trick",Y.extra?"Slingshot! +50%":Y.progress>.73?"Back to the track!":_f(Y.progress)?"Boost now! +50%":"Hold boost for +50%"),ge.warp.classList.toggle("hit",!!Y.extra)),ge.chain.hidden=E.combo<2,y("combo","×"+E.combo),ge.chainTime.style.transform="scaleX("+pi(E.comboTime/4,0,1)+")",y("gems",Vn(E.gems));const{fever:oe}=E;Z=oe?Math.max(Z,oe):0,ge.party.hidden=!oe||!!Y,oe&&(ge.partyTime.style.transform=`scaleX(${oe/Z})`),ge.feverBtn.hidden=!oe&&!E.fevers,ge.feverBtn.classList.toggle("on",!!oe),y("use-fever",oe?oe.toFixed(1):"×"+E.fevers);for(const{id:Se}of ke()){const ct=ge["btn-"+Se],Ye=Se==="warp"&&(E.gate||Y),Ct=fl(E.jumps),R=Se==="warp"?ul(E)&&E.gems>=Ct:E.uses[Se]>0&&!E.gate&&!Y;y("use-"+Se,Se!=="warp"?"×"+E.uses[Se]:Ye?"···":Ct+(yf(E.wormholes+E.jumps)===1?" ×1.5":"")),ct.classList.toggle("empty",!R),ct.classList.toggle("on",!!Ye||Se==="rockets"&&E.rocket>0)}ge.slamBtn.classList.toggle("empty",!!Y||!E.diveReady),ge.boostBtn.classList.toggle("empty",!Y&&E.fuel<=0),ge.boostBtn.classList.toggle("on",E.boosting||!!Y?.extra),ge.slamBtn.classList.toggle("on",E.diving),y("slam",E.diveReady||E.diving?"Slam":E.diveCooldown?E.diveCooldown.toFixed(1)+"s":"Slam"),ge.fuel.style.transform="scaleX("+E.fuel/100+")"}function G(Y,oe="",Se="hoop",ct=1){const Ye=document.createElement("div");Ye.className="fr-pop "+Se,Ye.style.setProperty("--at",le++%2===0?"28%":"72%"),Ye.style.setProperty("--size",1+Math.min(ct-1,9)*.09);const Ct=document.createElement("b");if(Ct.textContent=Y,Ye.append(Ct),oe){const R=document.createElement("span");R.textContent=oe,Ye.append(R)}for(Ye.dataset.until=I+.87,_.append(Ye);_.children.length>1;)_.firstChild.remove()}function Ee(){for(;N<E.events.length;){const oe=E.events[N++],Se=oe.type==="box"?oe.extra:oe.type,ct=oe.points?"+"+Vn(oe.points):"";Se==="hoop"?oe.combo>=2&&G(oe.combo%5?"×"+oe.combo:oe.combo+" IN A ROW!",ct,"chain",oe.combo):Se==="gem"?G("GEM!","+1",Se):Se==="bounce"&&oe.extra&&oe.extra!=="fever"?G(oe.extra==="skip"?"SKIP SHOT!":"REBOUND!",ct,"slam"):Md[Se]&&Se!=="dive"&&G(Md[Se],ct,Se),["hoop","bomb","rocket","gate","gem","box","trampoline","rockets","charge","spring","fever","wild"].includes(oe.type)&&(ve=I+.17)}const Y=Ht(E.depth);if(Y!==ae){ae=Y;const oe=Y>Ht(qr(U));E.warp||G(an[Y].name,oe?"NEW LAND DISCOVERED!":"","zone"),oe&&(ve=I+.5)}else!E.warp&&!xe&&U>0&&E.distance>U&&(xe=!0,G("NEW BEST!",o(E.distance),"zone"));d.classList.toggle("fr-warping",!!E.warp),d.classList.toggle("fr-fever",E.fever>0&&!E.warp),d.classList.toggle("fr-hot",I<ve||E.boosting||!!E.gate)}function Re(Y){if(!(E.gate||E.warp)){if(Y==="fever"){E.fevers&&!E.fever&&(X=Y);return}if(E.powers[Y]){if(Y==="warp"){const oe=fl(E.jumps);if(E.gems<oe)return G("NOT ENOUGH GEMS",`${E.gems} of ${oe}`,"gem");if(!ul(E))return G("NOT YET","Fly a little farther","gem")}else if(!E.uses[Y])return G("ALL USED UP","","gem");X=Y}}}function Ue(){T.clear(),S.clear(),fe=H=!1,X=q=null,g.hidden=!0,se=0,ue=Ae=0,z=null,$=null}function be(Y=!0){Ue(),A="ready",Y&&(w=JM(),B=0,J=21),Q=.8,U=l.best.distance,E=cc({seed:w,...lc(t),angle:J,aim:B,power:Q,flick:me}),M=null,ae=N=C=le=ve=0,xe=!1,d.classList.remove("fr-hot","fr-warping","fr-fever"),_.replaceChildren(),ze()}const de=()=>"shown"in v.dataset;function Fe(Y){A!=="ready"||O||u.open||!de()||(A="charging",d.dataset.phase=A,W=performance.now(),z=Y,$e())}function Ke(){const Y=(performance.now()-W)/1e3;return Y<.56?.8+.2*Y/.56:Y<.8?1:.74+.26*Math.cos((Y-.8)*Math.PI*1.28)}function at(){A==="charging"&&(A="ready",d.dataset.phase=A,Q=.8,z=q=null,g.hidden=!0,$e())}function it(Y){if(!(A!=="charging"||Y!==z||O||u.open)){if(me=0,Y!=="swing")Q=Ke();else{const oe=Jm(q);if(!oe)return at();Q=Math.max(.35,oe.power),me=oe.releaseKind==="Flick"?pi((oe.spinFactor-.8)/.4,0,1):0,B=pi(B+oe.timing*9,-16,16)}E=cc({seed:w,...lc(t),angle:J,aim:B,power:Q,flick:me}),Ue(),A="flight",me>.85&&G("CLEAN FLICK!","","zone"),C=0,he=performance.now(),ze()}}function Rn(){A="over",M=Om(t,E),n(),Ue(),d.classList.remove("fr-hot","fr-warping","fr-fever"),_.replaceChildren(),ze()}function xn(){n(),A==="ready"&&(E=cc({seed:w,...lc(t),angle:J,aim:B,power:Q,flick:me})),ze()}function Aa(){const Y=A==="flight",oe=i.modal(Y?"Run paused":"How to play",`
     <div class="fr-info">
       <p><b>One throw. Go as far as you can.</b> Grab the disc, pull back for power and flick forward. A straight, fast flick adds speed. You can also hold Throw or Space and let go at full charge. Arrow keys set loft and aim.</p>
       <p>${ll}<span><b>Chain the hoops.</b> Steer with the arrows, A/D or a drag. Each hoop refills fuel. Miss one and the chain resets.</span></p>
       <p>${ft("Zap",36)}<span><b>Hold Boost</b> or Space to climb. Press <b>Slam</b> or S to dive for a rebound. Land on bounce pads and poppers, and fly through blue swooshes.</span></p>
       <p>${zr}<span><b>Coins</b> buy discs and upgrades. Rarer discs multiply every coin you earn.</span></p>
       <p>${Ws}<span><b>Gems</b> are very rare. They unlock styles and powers like wormholes. Some powers get a button in flight (E, Q or R).</span></p>
       <small>Gamepad · Left stick aims and steers. A throws and boosts. B slams. Y, X and RB use powers. Start pauses.</small>
     </div>
     <div class="dialog-footer">${Y?qt("exit","Give up","fr-light"):""}${qt("resume",Y?"Resume":"Got it","fr-gold")}</div>`);oe.querySelector("[data-fr=resume]").onclick=i.close;const Se=oe.querySelector("[data-fr=exit]");Se&&(Se.onclick=()=>{i.close(),be(!1)})}function ii(){const Y=(Ye,Ct)=>`<label>${Ct}<input type="range" min="0" max="100" step="5" data-set="${Ye}" value="${s[Ye]*100}"></label>`,oe=(Ye,Ct,R)=>`<label>${Ct}<select data-set="${Ye}">${R.map(([j,ie])=>`<option value="${j}" ${s[Ye]===j?"selected":""}>${ie}</option>`).join("")}</select></label>`,Se=(Ye,Ct)=>`<label>${Ct}<input type="checkbox" data-set="${Ye}" ${s[Ye]?"checked":""}></label>`,ct=i.modal("Settings",`<div class="fr-settings">
        ${Y("music","Music")}${Y("sfx","Sound effects")}
        ${oe("units","Distance",[["ft","Feet"],["m","Meters"]])}
        ${oe("quality","Graphics",[["high","High"],["low","Low"]])}
        ${Se("reduced","Reduce motion")}
        <small>Distance and graphics change the next time you open the game.</small>
      </div>
      <div class="dialog-footer">${qt("resume","Done","fr-gold")}</div>`);ct.querySelector("[data-fr=resume]").onclick=i.close;for(const Ye of ct.querySelectorAll("[data-set]"))Ye.onchange=()=>{const{set:Ct}=Ye.dataset;s[Ct]=Ye.type==="checkbox"?Ye.checked:Ye.type==="range"?Ye.value/100:Ye.value,i.applySettings(),n()}}function si(Y="help"){O||u.open||(at(),Ue(),O=!0,b.pause(),cu("pause"),Y==="garage"?Km(i,xn):Y==="settings"?ii():Aa())}h(u,"close",()=>{!O||u.open||F||(O=!1,Ue(),he=performance.now(),cu("arcade"))});function Ra(){s.muted=!s.muted,Kp(s),n();const Y=m("[data-fr=audio]");Y.innerHTML=ft(s.muted?"VolumeX":"Volume2",22),Y.title=s.muted?"Unmute":"Mute",Y.setAttribute("aria-label",Y.title)}function Ca(Y){switch(Y){case"help":case"pause":case"garage":case"settings":si(Y);break;case"audio":Ra();break;case"again":be(!1);break;case"new":be();break}}h(d,"click",Y=>{const oe=Y.target.closest("[data-fr]")?.dataset.fr;!oe||O||u.open||(oe==="launch"&&Y.detail===0?(Fe("assist"),it("assist")):oe==="slam"&&Y.detail===0?H=!0:oe.startsWith("use-")?Re(oe.slice(4)):oe==="lower"||oe==="higher"?Ce(B,J+(oe==="higher"?3:-3)):oe==="boost"&&Y.detail===0?se=E.time+.1:Ca(oe))}),h(d,"pointerdown",Y=>{if(Y.button!==0||O||u.open)return;const oe=Y.target.closest("[data-fr]")?.dataset.fr,Se=Y.pointerId;Y.target===v&&A==="ready"&&!q&&de()?(q=Ym(Y.clientX,Y.clientY,Y.timeStamp,v.clientHeight,.8),q.id=Se,v.setPointerCapture(Se),Fe("swing"),g.hidden=!1,xu(g,q)):Y.target===v&&!$&&A==="flight"?($={id:Se,x:Y.clientX,steer:0},v.setPointerCapture(Se)):["launch","left","right","boost","slam"].includes(oe)&&(Y.target.closest("button").setPointerCapture(Se),T.set(Se,oe),oe==="launch"&&Fe(Se),oe==="slam"&&(H=!0),oe==="boost"&&(se=E.time+.1))}),h(d,"pointermove",Y=>{if(q?.id===Y.pointerId){for(const oe of Y.getCoalescedEvents?.()??[Y])bu(q,oe.clientX,oe.clientY,oe.timeStamp);Q=Math.max(.35,q.power),xu(g,q)}$?.id===Y.pointerId&&($.steer=pi((Y.clientX-$.x)/Math.min(92,v.clientWidth*.16),-1,1))});for(const Y of["pointerup","pointercancel","lostpointercapture"])h(d,Y,oe=>{const Se=oe.pointerId;Se===$?.id&&($=null),Se===q?.id&&(Y==="pointerup"?(bu(q,oe.clientX,oe.clientY,oe.timeStamp),it("swing")):at(),g.hidden=!0,q=null),T.delete(Se),z===Se&&(Y==="pointerup"?it(Se):at())});const ms=new Set(["Space","Enter","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","KeyA","KeyD","KeyS","KeyW","KeyR","KeyG","KeyE","KeyF","KeyQ","Escape","ShiftLeft","ShiftRight"]);h(window,"keydown",Y=>{if(Y.altKey||Y.ctrlKey||Y.metaKey||u.open||O||!ms.has(Y.code)||Y.target.matches("button:focus-visible")&&Y.code==="Enter"||Y.target.matches("input")&&Y.code.startsWith("Arrow")||(Y.preventDefault(),Y.repeat))return;const oe=Y.code;if(S.add(oe),A==="flight"&&["Space","KeyW","ArrowUp"].includes(oe)&&(se=E.time+.1),oe==="Escape")A==="charging"?at():A==="flight"&&si();else if(A==="over"&&["Space","Enter","KeyR"].includes(oe))be(oe!=="KeyR");else if(A!=="flight"&&oe==="KeyG")si("garage");else if(oe==="Enter"||oe==="Space")Fe(oe);else if(A==="flight"&&["KeyS","ShiftLeft","ShiftRight","ArrowDown"].includes(oe))H=!0;else if(A==="flight"&&oe==="KeyF")Re("fever");else if(A==="flight"&&Ne.includes(oe)){const Se=ke()[Ne.indexOf(oe)];Se&&Re(Se.id)}}),h(window,"keyup",Y=>{S.delete(Y.code),it(Y.code)});function gs(){at(),Ue(),A==="flight"&&!O&&si()}h(window,"blur",gs),h(document,"visibilitychange",()=>{document.hidden&&gs()}),h(v,"webglcontextlost",Y=>{Y.preventDefault(),gs(),i.toast("Graphics interrupted. Reload to restart Frenzy.")});function vs(){try{D=Array.from(navigator.getGamepads?.()||[]).find(Ye=>Ye?.mapping==="standard")}catch{D=null}if(!D){z==="pad"&&at(),He=-1,ue=Ae=0,fe=!1;return}let Y=0;for(let Ye=0;Ye<16;Ye++)D.buttons[Ye]?.pressed&&(Y|=1<<Ye);const oe=D.index===He?Y&~Me:0,Se=Me&~Y;if(Me=Y,He=D.index,u.open||O){oe&514?i.close():oe&1&&u.querySelector("[data-fr=resume]")?.click();return}const ct=Ye=>Math.abs(Ye)>.19?Ye:0;if(ue=ct(D.axes[0])||+!!(Y&32768)-+!!(Y&16384),Ae=-ct(D.axes[1]),oe&512)return si();if(A==="over"&&oe&3){be(!!(oe&1));return}oe&1&&Fe("pad"),Se&1&&it("pad"),fe=!!(Y&1),A==="flight"&&oe&2&&(H=!0),A==="flight"&&oe&16&&Re("fever"),A==="flight"&&[8,4,32].forEach((Ye,Ct)=>{const R=oe&Ye&&ke()[Ct];R&&Re(R.id)})}const Ci=(...Y)=>Y.some(oe=>S.has(oe));function _r(Y){if(F)return;const oe=pi((Y-he)/1e3,0,.12);if(he=Y,vs(),!O&&!u.open){I+=oe;const Se=Array.from(T.values()),ct=Ci("KeyA","ArrowLeft")||Se.includes("left"),Ye=Ci("KeyD","ArrowRight")||Se.includes("right"),Ct=pi(Number(Ye)-Number(ct)+ue+($?.steer||0),-1,1);if(A==="flight"){const j=Ci("Space","KeyW","ArrowUp")||Se.includes("boost")||fe;for(C+=oe;C>=St&&!E.done;)Id(E,{steer:Ct,boost:j||E.time<se,dive:H,use:X}),H=!1,X=null,C-=St;Ee(),E.done&&Rn()}else if(A!=="over"){const j=Number(Ci("KeyW","ArrowUp"))-Number(Ci("KeyS","ArrowDown"))+Ae;(Ct||j)&&Ce(B+Ct*oe*22,J+j*oe*28),A==="charging"&&!q&&(Q=Ke())}for(;_.firstChild&&+_.firstChild.dataset.until<=I;)_.firstChild.remove();$e();const R={run:E,dt:oe,clock:I,phase:A,angle:J,aim:B,power:Q,...te,draw:q?q.draw:A==="charging"?pi((Q-.35)/.65,0,1):0,snap:q?.snap??0,objects:E.objects};b.update(R),x.draw(R)}L=requestAnimationFrame(_r)}return be(),L=requestAnimationFrame(_r),()=>{F=!0,f.abort(),cancelAnimationFrame(L),b.dispose(),x.dispose()}}export{QM as playArcade};
