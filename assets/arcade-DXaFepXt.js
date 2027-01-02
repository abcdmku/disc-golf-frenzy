import{i as ut,f as Cm,s as Uu,u as Pm}from"./index-BlJhvDuE.js";const ln=[{id:"course",name:"Home Course",feet:0},{id:"forest",name:"Deep Forest",feet:2e3},{id:"canyon",name:"Red Canyon",feet:1e4},{id:"glacier",name:"The Glacier",feet:5e4},{id:"volcano",name:"Fire Mountain",feet:25e4},{id:"storm",name:"Storm Coast",feet:1e6},{id:"clouds",name:"Above the Clouds",feet:5e6},{id:"orbit",name:"Leaving Earth",feet:25e6},{id:"belt",name:"Asteroid Run",feet:15e7},{id:"nebula",name:"The Nebula",feet:1e9},{id:"fourth",name:"The 4th Dimension",feet:1e10},{id:"singularity",name:"The Singularity",feet:2e11}],Fn=ln.length-1,ws=850,Jd=.3048,Nl=.9,Zd=.03125,nc=.3,oo=14,qf=i=>1+.21*(i-1),Xf=i=>i*(Nl+Zd*Math.max(0,i));function Qd(i){return 2*i/(Nl+Math.sqrt(Nl**2+4*Zd*Math.max(0,i)))}function cr(i,e=1,t=0){return Qd(i*e/ws+t)}function ep(i,e,t,n){return Xf(cr(i,e,t)+n)-i*e/ws}function ic(i,e){const t=Math.max(0,Math.min(i,oo));return e*i+nc*t*(i-.5*t)}function xc(i,e=1,t=0){return qf(e)+nc*Math.max(0,Math.min(i*e/ws+t,oo))}function fn(i,e=1,t=0){const n=qf(e),s=ws/e;return(ic(i/s+t,n)-ic(t,n))*s}function Fl(i,e=1,t=0){const n=qf(e),s=i*e/ws+ic(t,n),r=ic(oo,n),o=s>r?oo+(s-r)/(n+nc*oo):2*s/(n+Math.sqrt(n**2+2*nc*Math.max(0,s)));return Qd(o)}const Ht=i=>Math.min(Fn,Math.max(0,Math.floor(i)));function Lm(i){const e=Ht(i),t=ln[e].feet,n=i-e;if(!e)return ln[1].feet*n;const s=e===Fn?8:ln[e+1].feet/t;return t*s**n}const km=i=>Lm(i)*Jd;function ao(i){const e=Math.max(0,i/Jd);let t=Fn;for(;t&&ln[t].feet>e;)t--;if(!t)return e/ln[1].feet;const n=t===Fn?8:ln[t+1].feet/ln[t].feet;return t+Math.log(e/ln[t].feet)/Math.log(n)}const tp=[0,.16,.2,.24,.28,.32,.36,.4,.44],Dm=i=>Math.min(tp.length-1,Math.max(0,Math.trunc(i)||0)),np=(i,e=0)=>tp[Dm(i)]*.5**e,$f=i=>i>=.32&&i<=.73,Ol=i=>2**i,Im=180,Um=34,Nu=8,Kf=i=>Nu-i%Nu;function ip(i){return!!i.powers.warp&&!i.gate&&!i.warp&&!i.grounded&&!i.done&&i.time>.7&&i.vz>9&&i.z>=i.nextGate}function Nm(i){const e=Ol(i.jumps);if(!ip(i)||i.gems<e)return!1;i.gems-=e,i.gemsSpent+=e,i.gate={x:Math.max(-7,Math.min(7,i.x+i.vx*.3)),y:Math.max(6,Math.min(13,i.y+1)),z:i.z+Um,from:i.z,time:i.time},i.diving=i.boosting=!1;for(const t of i.objects)Math.abs(t.z-i.gate.z)<11&&(t.hit=!0);return e}function Fm(i){const e=i.gate,t=.026*i.vz+.0011*(i.vz*i.vz);i.vz=Math.max(i.vz-t/120,26);const n=Math.max(1/120,(e.z-i.z)/i.vz),s=Math.min(1,.05+((i.z-e.from)/(e.z-e.from))**2);i.vx+=((e.x-i.x)/n-i.vx)*s,i.vy+=((e.y-i.y)/n-i.vy)*s}function Om(i){const e=i.powers.warp,t=Kf(i.wormholes+i.jumps)===1?"supernova":"wormhole";return i.warp={progress:0,elapsed:0,duration:i.jumps===0?1.65:1.4,type:t,tier:e,skip:np(e,i.jumps)*(t==="supernova"?1.5:1),extra:0,boostAt:null},i.gate=null,i.jumps++,i.nextGate=i.z+Im,i.boosting=!1,t}const Fu=i=>i*i*(3-2*i);function zm(i,e,t){const n=i.warp;n.elapsed+=e;const s=Math.min(1,n.elapsed/n.duration);n.progress=s,t&&n.boostAt===null&&$f(s)&&(n.boostAt=s,n.extra=n.skip*.5,i.slingshots++);const r=n.boostAt===null?0:(s-n.boostAt)/(1-n.boostAt),o=cr(i.z,i.rate,i.warpDepth)+n.skip*Fu(s)+n.extra*Fu(r);if(s<1)return o;i.warpDepth=ep(i.z,i.rate,i.warpDepth,n.skip+n.extra),i.warp=null;const a=(1+n.tier*.15+(n.extra?1:0))/i.jumps;return i.vz=Math.min(i.speedLimit,i.vz+a),i.vx*=.3,i.vy=Math.max(2,9-i.y*.7)+3/i.jumps,i.grounded=!1,n.extra&&(i.fuel=Math.min(100,i.fuel+4/i.jumps)),o}function sc(i){const e=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296;for(let t=0;t<4;t++)e();return e}const Bm=[[[0,8],[4,11,-7,9],[7,12,-6,7],[3,8]],[[0,7],[4,6,-6,11],[3,5.5,-7,13],[-2,6]],[[0,7],[4,8,-5,15],[1,10,-6,17],[-3,9]],[[0,8],[2,12,-6,6],[3,16,-5,7],[1,12]],[[0,8],[-4,9,6,13],[0,8,8,15],[4,6]],[[0,8],[2,7,4,18],[5,7,6,21],[4,8]]],eo=i=>i()<.5?-1:1;function Ou(i,e){const t=Math.floor(e/4),n=e%4,s=sc(i^Math.imul(t,2654435761)),r=eo(s);if(!t)return[{x:0,y:9,r:4.3},{x:r*(1+s()),y:13,r:4.3},{x:r*(2.2+s()),y:11,r:4.2},{x:r*1.6,y:10,r:4.3}][n];const o=Math.floor(e*ir/300)%3,a=Math.floor(sc(i^Math.imul(Math.floor(t/3)+1,668265261))()*3),c=(t+a)%3+(s()<.5?0:3),[l,u,f,h]=Bm[c][n],d=o===2?1.4:0,g=(s()+n/2)%1<.42;return{x:r*l||0,y:u+d,r:u<=6?3.6:3.9+s()*.5,wing:f===void 0||!g?null:[r*f,h+d]}}const ir=36,Cc=17,Hm=5e-4,Gm=8e-4,Vm=.06,zu=["rockets","charge","wings","wingmen"],Bu={2:[13.5],3:[-8,6.5],4:[-15,-3.5,8]};function Wm(i,e,t,n){const s=sc(e^Math.imul(t+1,2246822507)),r=t*ir,o=Ou(e,t),a=t?Ou(e,t-1):{x:0,y:3.6},c=[],l=(f,h,d,g,b)=>c.push({type:f,x:h,y:d,z:r+g,r:b,row:t,hit:!1});if(l("hoop",o.x,o.y,Cc,o.r),o.wing&&l("hoop",...o.wing,Cc,3.7),Bu[t])for(const f of Bu[t])l("trampoline",eo(s)*.6,1.2,f,3.2);else if(t){const f=eo(s),h=-2+s()*4;if(t>5&&s()<Hm){const d=-Math.sign(o.x+a.x||f);l("gem",d*(4.5+s()*3.5),6.5+s()*4.5,h,2)}else if(t===1||s()<.56){const d=t===1||s()<.5,g=f*(t===1?1.5:1.8+s()*6.5);l(d?"trampoline":"bomb",g,d?1.2:2.1,h,d?2.9:2.5)}else{const d=s()<.6,g=d?(o.x+a.x)*.5:f*(5+s()*4),b=d?Math.max(8,(o.y+a.y)*.5+1):8+s()*7;l("rocket",g,b,h,2.3)}}if(t&&s()<.5){const[f,h]=o.wing&&s()<.5?o.wing:[o.x,o.y];for(const d of[4.5,7.5,10.5]){const g=(d+ir-Cc)/ir,b=a.x+(f-a.x)*g,m=a.y+(h-a.y)*g+Math.sin(Math.PI*g);c.some(p=>Math.hypot(b-p.x,m-p.y,d+r-p.z)<p.r+1.05)||l("coin",b,m,d,1)}}const u=sc(e^Math.imul(t+1,461845907));t>5&&u()<Gm?l("wild",eo(u)*(3+u()*4),7+u()*4,-9,2.2):n&&t>3&&u()<Vm&&(l("power",eo(u)*(3+u()*4),7+u()*4,-9,2.2),c.at(-1).gives=zu[Math.floor(u()*zu.length)]),c.sort((f,h)=>f.z-h.z),c.forEach((f,h)=>{f.id=t*16+h+1,i.push(f)})}function sp(i){const e=i.objects??=[],t=i.z-24;let n=Math.max(i.nextRow??0,Math.floor(t/ir));for(;n*ir<=i.z+195;)Wm(e,i.seed,n++,i.finds);i.nextRow=n;let s=0;for(;s<e.length&&e[s].z<t;)s++;return s&&e.splice(0,s),e}const si=[{id:"basic",name:"Basic",rarity:"Common",price:0,coins:1,stats:{speed:5,glide:5,bounce:5,steer:5},description:"Plain white plastic. Everyone starts here.",color:"#dfe8f5"},{id:"swirl",name:"Swirl",rarity:"Common",price:500,coins:1.1,stats:{speed:5,glide:5,bounce:8,steer:5},description:"Two plastics poured together. Lively off the deck.",color:"#ff6a2e"},{id:"dye",name:"Tie-Dye",rarity:"Uncommon",price:1500,coins:1.2,stats:{speed:5,glide:8,bounce:5,steer:6},description:"Hand-dyed and light, so it floats.",color:"#ff5fb0"},{id:"glow",name:"Glow",rarity:"Uncommon",price:5e3,coins:1.35,stats:{speed:6,glide:6,bounce:6,steer:8},description:"Soft glow plastic that answers quickly.",color:"#4dffa0"},{id:"carbon",name:"Carbon",rarity:"Rare",price:12e3,coins:1.5,stats:{speed:7,glide:4,bounce:10,steer:6},description:"Woven carbon. Stiff, quick and bouncy.",color:"#ff7a33"},{id:"ice",name:"Ice",rarity:"Rare",price:3e4,coins:1.75,stats:{speed:9,glide:5,bounce:6,steer:6},description:"Clear, cold and very fast.",color:"#8fe4ff"},{id:"chrome",name:"Chrome",rarity:"Epic",price:75e3,coins:2,stats:{speed:7,glide:9,bounce:5,steer:8},description:"A flying mirror with a long glide.",color:"#d5e6ff"},{id:"holo",name:"Hologram",rarity:"Epic",price:2e5,coins:2.5,stats:{speed:7,glide:7,bounce:8,steer:7},description:"Shifts colour as it turns.",color:"#b58cff"},{id:"gold",name:"Gold",rarity:"Legendary",price:5e5,coins:3,stats:{speed:8,glide:7,bounce:7,steer:10},description:"Solid gold, perfectly balanced.",color:"#ffc83d"},{id:"magma",name:"Magma",rarity:"Legendary",price:125e4,coins:3.5,stats:{speed:10,glide:5,bounce:10,steer:7},description:"A crust of rock over something molten.",color:"#ff5a1f"},{id:"galaxy",name:"Galaxy",rarity:"Mythic",price:3e6,coins:4.25,stats:{speed:9,glide:10,bounce:7,steer:8},description:"Stars turning deep inside the plate.",color:"#8a6bff"},{id:"eclipse",name:"Eclipse",rarity:"Secret",price:1e7,coins:5,stats:{speed:10,glide:10,bounce:10,steer:10},description:"A black sun with its edge on fire.",color:"#ff9a3d"}],jm={stock:"basic",donut:"swirl",vinyl:"dye",pizza:"glow",tire:"carbon",saw:"ice",ufo:"chrome",gold:"holo",shark:"gold",meteor:"magma",halo:"galaxy",void:"eclipse"},lr={Common:"#c3cad9",Uncommon:"#56dd6b",Rare:"#3ea6ff",Epic:"#b25cff",Legendary:"#ffb51f",Mythic:"#ff4d6d",Limited:"#27e0d0",Secret:"#ff7af6",Signature:"#7df9ff"},rp=i=>si.find(e=>e.id===i)??si[0],Tr=[{id:"warp",icon:"Orbit",name:"Warp Drive",rarity:"Signature",active:!0,prices:[5,15,30,60,100,160,240,350],description:"Open a wormhole for 1 gem. Each repeat costs double and skips half as far.",color:"#a04dff"},{id:"rockets",icon:"Flame",name:"Afterburn",rarity:"Rare",active:!0,prices:[25,50,100],description:"Burn hard for two seconds.",levels:["1 burn a run","2 burns a run","3 burns a run"],color:"#ff5a3c"},{id:"charge",icon:"Waves",name:"Shockwave",rarity:"Uncommon",active:!0,prices:[15,35,70],description:"A blast that kicks you back into the sky.",levels:["1 blast a run","2 blasts a run","3 blasts a run"],color:"#ffb02e"},{id:"wings",icon:"Feather",name:"Featherweight",rarity:"Common",prices:[10,25,50],description:"Fall slower and keep more speed as you descend.",levels:["12% slower fall","24% slower fall","36% slower fall"],color:"#4de3ff"},{id:"spring",icon:"ChevronsUp",name:"Second Wind",rarity:"Epic",prices:[40,80,140],description:"Springs you back up when you would have stopped.",levels:["1 rescue a run","1 big rescue","2 big rescues"],color:"#5dffa6"},{id:"wingmen",icon:"CircleDot",name:"Wingmen",rarity:"Rare",prices:[25,50,100],description:"Two small discs fly beside you and widen your reach.",levels:["Small reach","Medium reach","Huge reach"],color:"#ff86d3"},{id:"gyro",icon:"RefreshCw",name:"Steady Spin",rarity:"Uncommon",prices:[15,35,70],description:"Save your chain for 6 seconds and earn 200 points on the next hoop.",levels:["1 save a run","2 saves a run","3 saves a run"],color:"#7f9bff"},{id:"lucky",icon:"Coins",name:"Payday",rarity:"Legendary",prices:[60,120,200],description:"Every run pays extra coins.",levels:["+20% coins","+35% coins","+50% coins"],color:"#ffe14a"}],op=[{count:1,gems:40},{count:3,gems:100}],ap=[30,90],es=i=>Tr.find(e=>e.id===i),qm=[{gems:50,robux:49},{gems:160,robux:129},{gems:450,robux:299},{gems:1200,robux:699}],At=1/120,Zo=Math.PI/180,cp=.65,Hu=13,xo={time:4.5,hoop:.08,pace:8},Vt=(i,e,t)=>Math.max(e,Math.min(i,t)),Gt=i=>i*i,to={launch:40,bounce:10,boost:10,magnet:10},Xm=i=>1+.11*i,$m=(i,e)=>Vt(Math.trunc(i||0),0,e),Ir=i=>i<=At+1e-9?0:i-At,zl=i=>i.levels.bounce+(i.stats.bounce-5)*.8;function lp({levels:i,stats:e,flick:t},n,s,r){r=Vt(r,0,1),n=Vt(n,8,46),s=Vt(s,-16,16);const o=(44+i.launch*.14+(e.speed-5)*1.1)*(.65+.35*r)*(1+.06*Vt(t,0,1)),a=o*Math.cos(n*Zo)*(1+i.launch/160);return{power:r,angle:n,aim:s,x:0,y:3.6,z:0,vx:a*Math.sin(s*Zo),vy:o*Math.sin(n*Zo),vz:a*Math.cos(s*Zo)}}function Pc({seed:i=1,levels:e={},powers:t={},ride:n="basic",angle:s=21,aim:r=0,power:o=1,flick:a=0,gems:c=0,fevers:l=0,wormholes:u=0,finds:f=!1}={}){e=Object.fromEntries(Object.entries(to).map(([b,m])=>[b,$m(e[b],m)]));const{id:h,stats:d}=rp(n);t=Object.fromEntries(Tr.filter(b=>t[b.id]>0).map(b=>[b.id,Vt(Math.trunc(t[b.id]),1,b.prices.length)]));const g={seed:i>>>0,ride:h,stats:d,levels:e,finds:f,powers:t,uses:{rockets:t.rockets??0,charge:t.charge??0,spring:t.spring?Math.max(1,t.spring-1):0,gyro:t.gyro??0},fevers:l,feversFound:0,feversSpent:0,fever:0,useHeld:null,flick:a,...lp({levels:e,stats:d,flick:a},s,r,o),rate:Xm(e.launch),depth:0,warpDepth:0,speed:0,speedLimit:60+e.launch*.4+(d.speed-5),warp:null,jumps:0,slingshots:0,distance:0,peakSpeed:0,warpSpeed:0,gems:c,wormholes:u,gemsFound:0,gemsSpent:0,gate:null,nextGate:0,tick:0,time:0,done:!1,grounded:!1,score:0,bonus:0,hoops:0,combo:0,maxCombo:0,comboTime:0,recovering:!1,coins:0,peak:3.6,bounces:0,hot:!0,fuel:100,boosting:!1,diving:!1,diveReady:!0,diveHeld:!1,diveCooldown:0,rocket:0,boostSound:0,objects:[],events:[]};return sp(g),g}function Km(i,{angle:e=i.angle,aim:t=i.aim,power:n=i.power}={}){const s={...i,...lp(i,e,t,n),time:0,tick:0,events:[],objects:[],nextRow:1/0,warp:null,gate:null,done:!1,grounded:!1,diving:!1,rocket:0,fever:0},r=[];for(;s.z<26&&s.time<2&&(s.tick%5===0&&r.push({x:s.x,y:s.y,z:s.z}),fp(s),!(s.bounces>i.bounces)););return r}function Jt(i,e,t=0,n,s){i.bonus+=t,i.events.push({type:e,x:i.x,y:i.y,z:i.z,time:i.time,combo:i.combo,points:t,objectId:n?.id,extra:s})}function Ym(i,e){const{type:t}=e;Jt(i,t,125,e,e.gives);const n=(s,r)=>{i.hot=!1,i.diving=!1,i.grounded=!1,i.vy=Math.max(i.vy+2,s),i.vz=Math.max(i.vz,14)+r};switch(t){case"bomb":n(14+.6*zl(i),6);break;case"trampoline":n(15+.7*zl(i),4);break;case"rocket":i.rocket=Math.max(i.rocket,.9),i.fuel=Math.min(100,i.fuel+8),n(6,5);break;case"gem":i.gems++,i.gemsFound++,i.fuel=Math.min(100,i.fuel+20);break;case"wild":i.fevers++,i.feversFound++;break;case"power":i.powers[e.gives]=Math.min(3,(i.powers[e.gives]??0)+1),e.gives in i.uses&&i.uses[e.gives]++,i.fuel=Math.min(100,i.fuel+20);break}}function Jm(i,e){i.hoops++,i.combo++,i.maxCombo=Math.max(i.combo,i.maxCombo),i.comboTime=4,i.fever&&(i.fever+=xo.hoop),i.diveCooldown=0,i.fuel=Math.min(100,i.fuel+11),i.vz+=2.3,!i.diving&&!i.fever&&(i.vy+=Math.min(4,Math.max(0,3-i.vy*.16))),i.grounded&&(i.grounded=!1,i.vy=9),Jt(i,"hoop",200+100*Math.min(9,i.combo-1)+(i.recovering?200:0),e),i.recovering=!1}function Zm(i,e,t,n){const s=i.x-e,r=i.y-t,o=i.z-n,a=Gt(s)+Gt(r)+Gt(o);for(const c of i.objects){if(c.hit||c.z<n-12||c.z>i.z+12)continue;if(c.type==="hoop"){if(c.z<=n||c.z>i.z)continue;const g=(c.z-n)/o,b=e+g*s,m=t+g*r,p=x=>Gt(x.x-b)+Gt(x.y-m)<=Gt(x.r+.12+.34*(i.powers.wingmen??0));let y=p(c)?c:null;if(c.hit=!0,c.row!=null)for(const x of i.objects)x.hit||x.type!=="hoop"||x.row!==c.row||(x.hit=!0,!y&&p(x)&&(y=x));if(y)Jm(i,y);else{if(i.gate||i.fever)continue;i.combo>1&&i.uses.gyro>0?(i.uses.gyro--,i.comboTime=6,i.recovering=!0,Jt(i,"save",0,c)):(i.combo=i.comboTime=0,i.recovering=!1,Jt(i,"miss",0,c))}continue}const l=Vt(((c.x-e)*s+(c.y-t)*r+(c.z-n)*o)/(a||1),0,1),u=c.type==="coin",f=u||c.type==="gem",d=.8+(i.levels.magnet*(u?.325:f?.2:0)+(i.powers.wingmen??0)*(f?.35:.1))+(i.fever&&u?5:0);Gt(e+l*s-c.x)+Gt(t+l*r-c.y)+Gt(n+l*o-c.z)>Gt(c.r+d)||(c.hit=!0,u?(i.coins+=i.fever?3:1,Jt(i,"coin",20,c)):Ym(i,c))}}function Qm(i,e,t,n){const s=i.time<.8&&Math.abs(e)<.01,r=(16+(i.stats.steer-5)*.7+Vt((i.vz-30)*.2,0,6))*Vt(i.vz/13,0,1);i.vx+=(e*r-i.vx)*(s?.008:.058),n&&!i.diveHeld&&i.diveReady&&(i.diving=!0,i.diveReady=!1,i.diveCooldown=3.2,i.vy=-28,Jt(i,"dive")),i.diveHeld=!!n,i.boosting=!!t&&i.fuel>(i.grounded?6:0)&&!i.diving,i.boosting&&(i.boostSound||Jt(i,"boost"),i.boostSound=.32,i.fuel=Math.max(0,i.fuel-At*42/(1+i.levels.boost*.04)),i.vz+=At*(9+i.levels.boost*.2),i.grounded&&(i.grounded=!1,i.fuel-=5,i.vz=Math.max(8,i.vz),i.vy=4),i.vy+=At*(25+.55*i.levels.boost)*Vt((16-i.vy)/9,0,1))}function e0(i,e){if(i.grounded||i.diving||Math.abs(e)>.12||!i.levels.magnet)return;const t=.04*i.levels.magnet;let n,s=1/0;for(const r of i.objects){const o=r.z-i.z;if(r.hit||r.type!=="hoop"||o<=0||o>16)continue;const a=Gt(r.x-i.x)+Gt(r.y-i.y);a>Gt(r.r+1.5+t*4)||a+o*4>=s||(n=r,s=a+o*4)}n&&(i.vx+=Vt(n.x-i.x,-5,5)*t*At*24,i.boosting||(i.vy+=Vt(n.y-i.y,-4,4)*t*At*4.5))}function t0(i){let e,t;for(const r of i.objects)if(!(r.hit||r.type!=="hoop"||r.z<=i.z)){if(!e||r.row===e.row&&Math.abs(r.x-i.x)<Math.abs(e.x-i.x))e=r;else if(r.row!==e.row){t=r;break}}if(!e)return;const n=Math.max(.05,(e.z-i.z)/Math.max(i.vz,15)),s=(r,o,a,c)=>{const l=t?.5*(c-a)*i.vz/(t.z-e.z):0;return o+Vt(6*(a-r)/(n*n)-(4*o+2*(l+(a-r)/(2*n)))/n,-420,420)*At};i.vx=s(i.x,i.vx,e.x,t?.x),i.vy=s(i.y,i.vy,e.y,t?.y)}function n0(i,e){if(e==="warp"){const t=Nm(i);t&&Jt(i,"gate",0,void 0,t);return}if(!(i.gate||i.fever)){if(e==="fever"){if(!i.fevers||i.feversSpent)return;i.fevers--,i.feversSpent++,i.fever=xo.time,i.fuel=100,i.diving=i.grounded=i.boosting=!1,i.vy=Math.max(i.vy,8),i.vz=Math.max(i.vz,20)+10,Jt(i,"fever",1e3);return}!i.uses[e]||e!=="rockets"&&e!=="charge"||e==="rockets"&&i.rocket||(i.uses[e]--,i.diving=i.grounded=!1,e==="rockets"?(i.rocket=2,i.vy=Math.max(i.vy,4)):(i.vy=Math.max(i.vy+2,i.y<10?19:14),i.vz=Math.max(i.vz,20)+12),Jt(i,e,100))}}function i0(i){i.uses.spring--,i.grounded=!1,i.vy=11+1.5*i.powers.spring,i.vz=Math.max(i.vz,15+i.powers.spring),i.fuel=Math.min(100,i.fuel+8),Jt(i,"spring",100)}function s0(i){const e=zl(i);if(i.y=cp,i.grounded||i.vy>0)return;if(i.fever)return i.diving=!1,i.vy=15,i.bounces++,Jt(i,"bounce",0,void 0,"fever");const t=i.diving,n=-i.vy,s=i.hot&&i.vz>15;i.hot=i.diving=!1,t?(i.vy=14.5+e*.14,i.vz*=Math.min(1,.82+.016*e)):s?(i.vy=Math.max(n*.7,14+e*.7),i.vz+=2):(i.vy=n*(.53+.0125*e),i.vz*=Math.min(.96,.76+.0125*e)),i.vy<2.7||i.vz<7?(i.grounded=!0,i.vy=0):(i.bounces++,Jt(i,"bounce",t?75:s?50:0,void 0,t?"slam":s?"skip":void 0))}function Gu(i,e){i.depth=e,i.distance=km(e)}function fp(i,{steer:e=0,boost:t=!1,dive:n=!1,use:s=null}={}){if(i.done)return i;const{x:r,y:o,z:a}=i;if(i.time=++i.tick*At,i.warp)return i.speed=0,Gu(i,zm(i,At,t)),i;if(i.diveCooldown=Ir(i.diveCooldown),i.boostSound=Ir(i.boostSound),i.rocket=Ir(i.rocket),i.fever?(i.fever=Ir(i.fever),i.fever||Jt(i,"cool")):i.comboTime=Ir(i.comboTime),i.comboTime||(i.combo=0,i.recovering=!1),e=Vt(e,-1,1),s&&s!==i.useHeld&&n0(i,s),i.useHeld=s,i.gate?Fm(i):i.fever?(i.diveHeld=!!n,t0(i)):(Qm(i,e,t,n),e0(i,e)),i.fever&&!i.gate)i.vz+=At*40;else if(!i.gate)if(i.grounded)i.vz=Math.max(0,i.vz-At*16);else{const f=Vt(Gt(i.vz/32),0,1.5)*(1.35+(i.stats.glide-5)*.3),h=i.vy<0&&!i.diving?i.powers.wings??0:0,d=1-.12*h;i.vy-=(14-f)*d*At,i.rocket&&(i.vz+=At*14,i.diving||(i.vy+=At*13)),i.y>23&&(i.vy-=At*((i.y-23)*4.5+Math.max(i.vy,0)*1.9));const g=Math.max(0,i.z-80)/(170+3.4*i.levels.launch),b=Math.max(0,i.z-1300)/150,m=.026*i.vz+.0011*Gt(i.vz)+g+b;i.vz-=At*m*(1-.04*h)*Vt((i.vz-5)/8,0,1)}const c=i.speedLimit+xo.pace*Math.min(1,i.fever);i.vz=Vt(i.vz,0,c),i.vy=Vt(i.vy,-35,24),i.x+=i.vx*At,Math.abs(i.x)>Hu&&(i.x=Math.sign(i.x)*Hu,i.vx*=-.25),i.y+=i.vy*At,i.z+=i.vz*At,Zm(i,r,o,a),i.vz=Math.min(c,i.vz),i.vy=Math.min(24,i.vy),i.y<=cp&&s0(i);const l=fn(i.z,i.rate,i.warpDepth)-fn(a,i.rate,i.warpDepth);if(i.speed=Math.sqrt(Gt(i.x-r)+Gt(i.y-o)+Gt(l))/At,i.peakSpeed=Math.max(i.peakSpeed,i.speed),Gu(i,cr(i.z,i.rate,i.warpDepth)),i.gate&&i.z>=i.gate.z){const u=Om(i);Jt(i,"warp",Math.floor(100*i.powers.warp/i.jumps),void 0,u)}return i.peak=Math.max(i.peak,i.y),i.score=Math.floor(i.z)+i.bonus,i.diveReady=!i.diveCooldown&&!i.diving&&!i.grounded&&i.y>1.1&&i.vz>11,i.grounded&&i.vz<3&&i.uses.spring>0&&i0(i),i.grounded&&i.vz<=0?(i.done=!0,i.vx=i.vy=i.vz=0,i.speed=0,i.boosting=i.diveReady=!1,Jt(i,"finish")):sp(i),i}const fr={disc:[{id:"neon",name:"Neon Grid",rarity:"Rare",gems:40,color:"#2ff3ff",text:"Live wires under clear plastic."},{id:"lava",name:"Lava Lamp",rarity:"Rare",gems:60,color:"#ff7a3c",text:"Slow blobs that never stop rising."},{id:"clock",name:"Clockwork",rarity:"Epic",gems:110,color:"#f2c14e",text:"Brass gears turning under glass."},{id:"glass",name:"Cathedral",rarity:"Epic",gems:140,color:"#ff5fae",text:"Lit stained glass."},{id:"glitch",name:"Glitch",rarity:"Legendary",gems:220,color:"#7dff5a",text:"Not fully loaded. Never will be."},{id:"eye",name:"The Watcher",rarity:"Mythic",gems:400,color:"#c04bff",text:"It looks where you look."}],trail:[{id:"none",name:"No trail",rarity:"Common",gems:0,color:"#8a93ad",text:"Just air behind you."},{id:"pixel",name:"Pixel Dust",rarity:"Uncommon",gems:20,color:"#5dffa6",text:"Chunky blocks that pop."},{id:"bubble",name:"Bubbles",rarity:"Uncommon",gems:25,color:"#8fe4ff",text:"They wobble, then burst."},{id:"rainbow",name:"Rainbow",rarity:"Rare",gems:40,color:"#ff5fc8",text:"Every colour, all at once."},{id:"fire",name:"Burnout",rarity:"Rare",gems:50,color:"#ff7a1c",text:"Real heat behind you."},{id:"bolt",name:"Live Wire",rarity:"Epic",gems:90,color:"#7fb8ff",text:"Lightning that keeps missing."},{id:"ink",name:"Ink",rarity:"Epic",gems:120,color:"#5a3cff",text:"Colour bleeding through water."},{id:"prism",name:"Prism",rarity:"Legendary",gems:200,color:"#ff6ff0",text:"Splits light into every colour."},{id:"echo",name:"Time Echo",rarity:"Mythic",gems:350,color:"#ffffff",text:"The disc you were a moment ago."}],aura:[{id:"none",name:"No aura",rarity:"Common",gems:0,color:"#8a93ad",text:"Just the disc."},{id:"halo",name:"Halo Rings",rarity:"Uncommon",gems:25,color:"#ffe27a",text:"Three rings that never agree."},{id:"moons",name:"Pocket Moons",rarity:"Rare",gems:55,color:"#cfd8ea",text:"Your own tiny orbit."},{id:"static",name:"Static",rarity:"Epic",gems:100,color:"#6fc3ff",text:"Arcs that jump around the rim."},{id:"petals",name:"Blade Bloom",rarity:"Legendary",gems:190,color:"#ff5f8f",text:"Opens wider the faster you go."},{id:"gravity",name:"Event Horizon",rarity:"Mythic",gems:380,color:"#a44dff",text:"Light falls in and forgets to leave."}],impact:[{id:"none",name:"No impact",rarity:"Common",gems:0,color:"#8a93ad",text:"Clean hits."},{id:"confetti",name:"Confetti",rarity:"Uncommon",gems:15,color:"#ffe27a",text:"Stars, sparks and streamers."},{id:"paint",name:"Paint Bomb",rarity:"Uncommon",gems:25,color:"#ff4fa3",text:"Every hoop gets splattered."},{id:"blocks",name:"Brick Break",rarity:"Rare",gems:50,color:"#4dd3ff",text:"Shatters into cubes."},{id:"works",name:"Fireworks",rarity:"Epic",gems:100,color:"#ffb02e",text:"A finale at every hoop."},{id:"implode",name:"Collapse",rarity:"Legendary",gems:210,color:"#8a5cff",text:"Everything rushes in first."}]},up=Object.keys(fr),hp={disc:null,trail:"none",aura:"none",impact:"none"},Yf=(i,e)=>fr[i]?.find(t=>t.id===e),Qo=(i,e,t)=>Array.from({length:t},(n,s)=>{const r=i*e**s,o=10**Math.max(1,Math.floor(Math.log10(r))-1);return Math.round(r/o)*o}),dp={launch:Qo(150,1.45,to.launch),bounce:Qo(200,2.9,to.bounce),boost:Qo(200,2.9,to.boost),magnet:Qo(150,2.9,to.magnet)},ys=[{id:"launch",icon:"Gauge",name:"Throw Power",description:"Leave your hand faster and cover more ground."},{id:"bounce",icon:"MoveVertical",name:"Bounce",description:"Rebound higher and keep more speed."},{id:"boost",icon:"Zap",name:"Boost",description:"More thrust for less fuel."},{id:"magnet",icon:"Magnet",name:"Magnet",description:"Pull in loot and drift toward hoops."}].map(i=>({...i,maxLevel:dp[i.id].length})),Jf=ap.length+1,_t=i=>Number.isSafeInteger(i)&&i>=0,Ks=i=>!!i&&typeof i=="object"&&!Array.isArray(i),Bl=i=>Number.isFinite(i)&&i>=0;function r0(i){if(Ks(i.levels)){for(const{id:e}of ys)_t(i.levels[e])&&i.levels[e]<=5&&(i.levels[e]*=2);_t(i.levels.drive)&&i.levels.drive>0&&(i.powers={warp:i.levels.drive},i.attached=["warp"]),delete i.levels.drive}_t(i.bank)&&_t(i.bank*5)&&(i.bank*=5),_t(i.spent)&&_t(i.spent*5)&&(i.spent*=5),i.rev=2}function o0(i){const e=t=>jm[t]??t;Array.isArray(i.owned)&&(i.owned=i.owned.map(e)),i.skin=e(i.skin),_t(i.cores)&&(i.gems=i.cores),delete i.cores,i.club=gp(i.best?.distance),Ks(i.levels)&&_t(i.levels.launch)&&(i.levels.launch*=2),i.rev=3}function sn(i){Ks(i.arcade)||(i.arcade={});const e=i.arcade;e.rev||r0(e),e.rev===2&&o0(e);for(const a of["runs","bank","gems","spent","wormholes","club","fevers"])_t(e[a])||(e[a]=0);_t(e.bank+e.spent)||(e.spent=0),Ks(e.best)||(e.best={});for(const a of["score","hoops","combo"])_t(e.best[a])||(e.best[a]=0);Bl(e.best.distance)||(e.best.distance=0),Ks(e.levels)||(e.levels={});for(const{id:a,maxLevel:c}of ys)(!_t(e.levels[a])||e.levels[a]>c)&&(e.levels[a]=0);Ks(e.powers)||(e.powers={});for(const{id:a,prices:c}of Tr)(!_t(e.powers[a])||e.powers[a]>c.length)&&(e.powers[a]=0);(!_t(e.slots)||e.slots<1||e.slots>Jf)&&(e.slots=1);const t=(a,c)=>[...new Set(Array.isArray(a)?a.filter(c):[])],n=t(e.attached,a=>e.powers[a]>0&&!!es(a)).slice(0,e.slots);(!Array.isArray(e.attached)||n.join()!==e.attached.join())&&(e.attached=n);const s=t(["basic",...Array.isArray(e.owned)?e.owned:[]],a=>si.some(c=>c.id===a));(!Array.isArray(e.owned)||s.join()!==e.owned.join())&&(e.owned=s),e.owned.includes(e.skin)||(e.skin="basic");const{styles:r,worn:o}=e;e.styles={},e.worn={};for(const a of up){const c=Array.isArray(r?.[a])?r[a]:[],l=fr[a].filter(u=>!u.gems).map(u=>u.id);e.styles[a]=t([...l,...c],u=>!!Yf(a,u)),e.worn[a]=e.styles[a].includes(o?.[a])?o[a]:hp[a]}return e}function Lc(i){const e=sn(i);return{ride:e.skin,levels:{...e.levels},powers:Object.fromEntries(e.attached.map(t=>[t,e.powers[t]])),gems:e.gems,fevers:e.fevers,wormholes:e.wormholes}}const pp=(i,e)=>_t(e)?i[e]??null:null,rc=(i,e)=>ys.some(t=>t.id===i)?pp(dp[i],e):null,Zf=(i,e)=>{const t=es(i);return t?pp(t.prices,e):null},Qf=i=>ap[i-1]??null;function mp(i,e){return e===null||i.bank<e?!1:(i.bank-=e,i.spent+=e,!0)}function yc(i,e){return e===null||i.gems<e?!1:(i.gems-=e,!0)}function a0(i,e){const t=sn(i);return mp(t,rc(e,t.levels[e]))?(t.levels[e]++,!0):!1}function c0(i,e){const t=si.find(s=>s.id===e);if(!t)return!1;const n=sn(i);if(!n.owned.includes(e)){if(!mp(n,t.price))return!1;n.owned.push(e)}return n.skin=e,!0}function l0(i,e,t){if(!up.includes(e))return!1;const n=sn(i);if(t!==hp[e]&&!n.styles[e].includes(t)){const s=Yf(e,t);if(!s||!yc(n,s.gems))return!1;n.styles[e].push(t)}return n.worn[e]=t,!0}function f0(i){const{skin:e,worn:t}=sn(i),{disc:n,...s}=t;return{skin:n??e,flair:s}}function u0(i,e){const t=sn(i);return!es(e)||!yc(t,Zf(e,t.powers[e]))?!1:(t.powers[e]++,t.powers[e]===1&&t.attached.length<t.slots&&t.attached.push(e),!0)}function h0(i,e){const t=sn(i),n=op.find(s=>s.count===e);return!n||!_t(t.fevers+e)||!yc(t,n.gems)?!1:(t.fevers+=e,!0)}function d0(i,e){const t=sn(i);if(!es(e)||!t.powers[e])return!1;const n=t.attached.indexOf(e);return n>=0?t.attached.splice(n,1):(t.attached.length>=t.slots&&t.attached.shift(),t.attached.push(e)),!0}function p0(i){const e=sn(i);return yc(e,Qf(e.slots))?(e.slots++,!0):!1}function m0(i){const e=sn(i);for(const t of Object.keys(e))delete e[t];return e.rev=3,sn(i)}const g0=[0,1,3,4,5,6,8,10,12,15,20,50],gp=i=>Ht(ao(i||0));function v0(i,e){const t=sn(i);return!_t(e)||!_t(t.gems+e)?!1:(t.gems+=e,!0)}const b0=i=>1.7**ao(i),Vu=new WeakSet;function x0(i,e){const t={earned:0,gems:0,fevers:0,records:[]};if(e?.done!==!0||Vu.has(e)||!Bl(e.z)||e.z===0||e.z>Number.MAX_SAFE_INTEGER)return t;const{score:n,hoops:s,maxCombo:r,coins:o,jumps:a=0,gemsFound:c=0,gemsSpent:l=0}=e,{feversFound:u=0,feversSpent:f=0}=e,h=e.distance??e.z,d=e.powers?.lucky??0;if(!Bl(h)||![n,s,r,o,a,c,l,d,u,f].every(_t)||d>3)return t;const g=20+2*o+Math.floor(e.z/10)+6*s+2*r,b=(d?1.05+.15*d:1)*rp(e.ride).coins,m=Math.round(g*b0(h)*b),p=sn(i),y=Math.max(p.club,gp(h)),x=g0.slice(p.club+1,y+1).reduce((_,C)=>_+C,0),v=p.gems+(c-l)+x,w=p.fevers+(u-f);if(!_t(w)||!_t(p.bank+p.spent+m)||!_t(v)||!_t(c+x)||!_t(p.wormholes+a)||!_t(p.runs+1))return t;Vu.add(e),p.runs++,p.bank+=m,p.gems=v,p.fevers=w,p.club=y,p.wormholes+=a;const M=[];for(const[_,C]of Object.entries({score:n,distance:h,hoops:s,combo:r}))C>p.best[_]&&(p.best[_]=C,M.push(_));return{earned:m,gems:c+x,fevers:u,records:M}}const Qn=i=>Math.round(i).toLocaleString("en-US"),kc=["","K","M","B","T","Qa","Qi","Sx","Sp","Oc","No"];function Cn(i){if(i<1e4)return Qn(i);let e=1;for(;e<kc.length&&i>=1e3**(e+1);)e++;if(e===kc.length)return i.toExponential(2).replace("e+","e");const t=i/1e3**e,n=t<10?100:t<100?10:1;return Math.floor(t*n+1e-9)/n+kc[e]}const no='<svg class="fr-bolt" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="21" r="17" fill="#ef7d06" stroke="#2b144a" stroke-width="3"/><circle cx="20" cy="19" r="16" fill="#ffcb21" stroke="#fff285" stroke-width="2"/><path fill="#ff9305" d="M8 25A13 13 0 0 0 32 14Z"/><path d="M18 6h11l-7 10h7L13 33l4-11H10Z" stroke-width="2" stroke-linejoin="round" stroke="#8d4307" fill="#fff599"/></svg>',Ys='<svg class="fr-gem" viewBox="0 0 40 40" aria-hidden="true" stroke="#2b144a" stroke-width="2.600" stroke-linejoin="round"><path d="M10 7h20l8 11-18 17L2 18z" fill="#b83bff"/><path d="M10 7h20l-5 11H15z" fill="#f0b3ff" stroke="none"/><path d="M10 7L2 18h13z" fill="#d97bff" stroke="none"/><path d="M15 18h10l-5 17z" fill="#9320ea" stroke="none"/><path d="M10 7h20l8 11-18 17L2 18zM2 18h36" fill="none"/></svg>',oc=i=>`${no}${Cn(i)}<span class="sr-only"> coins</span>`,sr=i=>`${Ys}${Cn(i)}<span class="sr-only"> Gems</span>`,y0="./",Hl=i=>`<img src="${y0}arcade/${i}.webp" alt="" draggable="false" loading="lazy">`,vp=(i,e)=>`<div class="fg-pips" aria-hidden="true">${Array.from({length:e},(t,n)=>`<i class="${n<i?"on":""}"></i>`).join("")}</div>`,ac=i=>`<span class="fg-rarity" data-rarity="${i}" style="--tier:${lr[i]}">${i}</span>`,yo=(i,e,t,n="")=>`<button class="fg-buy ${t?"":"short"}" ${i} ${t?"":'aria-disabled="true"'} ${n}>${e}</button>`,_0=[["speed","Speed"],["glide","Glide"],["bounce","Bounce"],["steer","Steering"]];function w0(i,e){const t=r=>Hl("discs/"+r),n=i.owned.includes(e.id),s=i.skin===e.id?`<button class="fg-buy owned" disabled>${ut("Check",18)} In your hand</button>`:n?'<button class="fg-buy" data-throw>Throw this</button>':yo("data-throw",oc(e.price),i.bank>=e.price);return`<div class="fg-stage" style="--tier:${lr[e.rarity]}">
    <div class="fg-stage-art">${t(e.id)}</div>
    <div class="fg-stage-info">
      ${ac(e.rarity)}
      <h3>${e.name}</h3>
      <p>${e.description}</p>
      <strong class="fg-multiplier">×${e.coins} coins</strong>
      <dl>${_0.map(([r,o])=>`<div><dt>${o}</dt><dd aria-label="${e.stats[r]} out of 10"><i style="width:${e.stats[r]*10}%"></i></dd></div>`).join("")}</dl>
      ${s}
    </div>
  </div>
  <div class="fg-discs" role="group" aria-label="Discs">${si.map(r=>{const o=i.owned.includes(r.id);return`<button data-disc="${r.id}" aria-pressed="${r.id===e.id}" class="${o?"mine":""}" style="--tier:${lr[r.rarity]}" aria-label="${r.name}, ${r.rarity}, ${i.skin===r.id?"in your hand":o?"owned":Qn(r.price)+" coins"}">
      ${t(r.id)}<span>${i.skin===r.id?ut("Check",15):o?"Owned":oc(r.price)}</span>
    </button>`}).join("")}</div>`}function M0(i){return`<div class="fg-list">${ys.map(({id:e,name:t,description:n,maxLevel:s,icon:r})=>{const o=i.levels[e],a=rc(e,o);return`<article class="fg-row">
      <div class="fg-icon">${ut(r,34)}</div>
      <div class="fg-text"><h3>${t}</h3><p>${n}</p>${vp(o,s)}</div>
      ${a===null?`<button class="fg-buy owned" disabled>${ut("Check",16)} Max</button>`:yo(`data-upgrade="${e}"`,oc(a),i.bank>=a,`aria-label="Upgrade ${t}, ${Qn(a)} coins"`)}
    </article>`}).join("")}</div>`}function S0(i){const e=Qf(i.slots),t=Array.from({length:Jf},(r,o)=>{const a=es(i.attached[o]);return a?`<button class="fg-slot full" data-attach="${a.id}" aria-label="Remove ${a.name}">${ut(a.icon,26)}<span>${a.name}</span></button>`:o<i.slots?`<div class="fg-slot">${ut("Plus",22)}<span>Empty slot</span></div>`:o===i.slots?`<button class="fg-slot locked ${i.gems>=e?"":"short"}" data-slot ${i.gems>=e?"":'aria-disabled="true"'}>${ut("Lock",20)}<span>${sr(e)}</span></button>`:`<div class="fg-slot locked">${ut("Lock",20)}<span>Locked</span></div>`});function n(r,o){const a=o?[o]:[];return o<r.prices.length&&a.push(o+1),r.id==="warp"?`First jump · ${a.map(l=>Math.round(np(l)*100)+"%").join(" → ")} of a land`:a.map(c=>r.levels[c-1]).join(" → ")}return`<article class="fg-row fg-fever" style="--tier:${lr.Secret}">
    <div class="fg-icon">${ut("Rainbow",38)}</div>
    <div class="fg-text">
      <h3>Rainbow Fever <span class="fg-owned">×${Qn(i.fevers)}</span></h3>${ac("Secret")}
      <p>Use one charge per throw. Your disc steers through hoops for ${xo.time} seconds and each hoop adds ${xo.hoop} seconds. Coins count triple. Afterburn and Shockwave wait until Fever ends.</p>
    </div>
    <div class="fg-actions">${op.map(({count:r,gems:o})=>yo(`data-fever="${r}"`,`×${r} ${sr(o)}`,i.gems>=o,`aria-label="Buy ${r} Rainbow Fever, ${o} Gems"`)).join("")}</div>
  </article>`+`<div class="fg-slots" role="group" aria-label="Equipped powers">${t.join("")}</div>
  <div class="fg-list two">${Tr.map(r=>{const{id:o,name:a,rarity:c,description:l,prices:u,icon:f}=r,h=i.powers[o],d=Zf(o,h),g=i.attached.includes(o);return`<article class="fg-row ${h?"":"new"}" style="--tier:${lr[c]}">
      <div class="fg-icon">${ut(f,34)}</div>
      <div class="fg-text">
        <h3>${a}</h3>${ac(c)}
        <p>${l}${o==="warp"&&h?` Supernova in ${Kf(i.wormholes)}.`:""}</p>
        <p class="fg-effect">${n(r,h)}</p>
        ${vp(h,u.length)}
      </div>
      <div class="fg-actions">
        ${h?`<button class="fg-clip" data-attach="${o}" aria-pressed="${g}">${g?"Remove":"Equip"}</button>`:""}
        ${d===null?`<button class="fg-buy owned" disabled>${ut("Check",16)} Max</button>`:yo(`data-power="${o}"`,sr(d),i.gems>=d,`aria-label="${h?"Upgrade":"Unlock"} ${a}, ${d} Gems"`)}
      </div>
    </article>`}).join("")}</div>`}const Wu=[["disc","Discs"],["trail","Trails"],["aura","Auras"],["impact","Impacts"]],T0={id:null,name:"Your own disc",gems:0,color:"#c3cad9",text:"No look on top."},Gl={...fr,disc:[T0,...fr.disc]},Dc=(i,e)=>Gl[i].find(t=>t.id===e);function E0(i,e,t){const n=({id:a})=>e==="disc"?Hl("discs/"+(a??i.skin)):Hl(`styles/${e}-${a}`).replace("<img",'<img class="scene"'),s=({id:a})=>a===null||i.styles[e].includes(a),r=({rarity:a,color:c})=>`style="--tier:${lr[a]??c}"`,o=i.worn[e]===t.id?`<button class="fg-buy owned" disabled>${ut("Check",18)} Equipped</button>`:s(t)?`<button class="fg-buy" data-wear aria-label="Equip ${t.name}">Equip</button>`:yo("data-wear",sr(t.gems),i.gems>=t.gems,`aria-label="Buy ${t.name}, ${t.gems} gems"`);return`<div class="fg-kinds" role="group" aria-label="Kinds of style">${Wu.map(([a,c])=>`<button data-kind="${a}" aria-pressed="${a===e}">${c}</button>`).join("")}</div>
  <div class="fg-stage" ${r(t)}>
    <div class="fg-stage-art">${n(t)}</div>
    <div class="fg-stage-info">
      ${t.rarity?ac(t.rarity):""}
      <h3>${t.name}</h3>
      <p>${t.text}</p>
      ${o}
    </div>
  </div>
  <div class="fg-discs fg-styles" style="--count:${Gl[e].length}" role="group" aria-label="${Wu.find(([a])=>a===e)[1]}">${Gl[e].map(a=>{const c=i.worn[e]===a.id,l=c?"equipped":s(a)?"owned":Qn(a.gems)+" gems";return`<button data-style="${a.id??""}" aria-pressed="${a===t}" ${r(a)} aria-label="${[a.name,a.rarity,l].filter(Boolean).join(", ")}">
      ${n(a)}<span>${c?ut("Check",15):s(a)?"Owned":sr(a.gems)}</span>
    </button>`}).join("")}</div>`}function A0(){return`<p class="fg-test"><b>Test shop.</b> No real money. In the Roblox game these cost Robux. Here they're free, so you can try powers and styles.</p>
  <div class="fg-packs">${qm.map(({gems:i,robux:e})=>`<button data-pack="${i}" aria-label="Add ${i} gems for testing">
      <span class="fg-pile">${Ys}</span><strong>${Qn(i)}</strong><span class="fg-price">R$ ${e}</span>
    </button>`).join("")}</div>`}const R0=[["discs","Disc3","Discs"],["upgrades","Gauge","Upgrades"],["powers","Orbit","Powers"],["styles","Sparkles","Style"],["gems","Gem","Gems"]],C0={discs:"Rarer discs multiply every coin a run earns.",upgrades:"Upgrades work with every disc.",powers:"Gems are very rare on the track. Each new land you reach pays some too.",styles:"Styles only change how things look, never how far you throw.",gems:""};function P0(i,e,t="discs"){const n=sn(i.save),s=i.modal("Garage",'<section class="fg-garage"></section>'),r=s.querySelector(".fg-garage"),o=s.ownerDocument.createElement("span");o.className="fg-balance",s.querySelector(".dialog-header h2").after(o);const a=d=>i.save.settings.units==="m"?Cn(Math.round(d))+" m":Cn(Math.round(d/.3048))+" ft";let c=si.find(d=>d.id===n.skin),l="disc",u=Dc(l,n.worn[l]);function f(d,g=""){o.innerHTML=`<span>${oc(n.bank)}</span><span>${sr(n.gems)}</span>`;const b={discs:()=>w0(n,c),upgrades:()=>M0(n),powers:()=>S0(n),styles:()=>E0(n,l,u),gems:A0},{best:m}=n;if(r.innerHTML=`
      <div class="fg-tabs" role="group" aria-label="Garage sections">${R0.map(([y,x,v])=>`<button data-garage-tab="${y}" aria-pressed="${t===y}">${ut(x,20)} ${v}</button>`).join("")}</div>
      ${b[t]()}
      <p role="status" class="fg-caption ${g?"fg-success":""}">${g||C0[t]}</p>
      <p class="fg-totals">Best journey ${a(m.distance)} · ${Qn(m.hoops)} hoops · ×${Qn(m.combo)} chain · ${Qn(n.runs)} ${n.runs===1?"run":"runs"}
        ${n.runs?"<button data-garage-reset>Start over</button>":""}</p>`,!d)return;const p=r.querySelector(d)??r.querySelector("[aria-pressed=true]");p.focus({preventScroll:!0}),p.scrollIntoView({block:"nearest"})}function h(d,g,b){d&&(i.sound("xp"),e(),f(g,b))}return r.onclick=d=>{const g=d.target.closest("button");if(!g||g.disabled)return;const{garageTab:b,disc:m,upgrade:p,power:y,attach:x,pack:v,fever:w}=g.dataset,M=Yf("disc",n.worn.disc);if(b)t=b,f(`[data-garage-tab="${t}"]`);else if(m)c=si.find(_=>_.id===m),f(`[data-disc="${m}"]`);else if(g.dataset.kind)l=g.dataset.kind,u=Dc(l,n.worn[l]),f(`[data-kind="${l}"]`);else if("style"in g.dataset)u=Dc(l,g.dataset.style||null),f(`[data-style="${u.id??""}"]`);else if(g.getAttribute("aria-disabled"))f(null,t==="discs"||t==="upgrades"?"Not enough coins yet. Keep throwing!":"Not enough gems yet.");else if("wear"in g.dataset)h(l0(i.save,l,u.id),`[data-style="${u.id??""}"]`,`${u.name} equipped!`);else if("throw"in g.dataset)h(c0(i.save,c.id),`[data-disc="${c.id}"]`,`${c.name} is in your hand${M?`, with the ${M.name} look`:""}!`);else if(p){const{name:_}=ys.find(C=>C.id===p);h(a0(i.save,p),`[data-upgrade="${p}"]`,`${_} is now level ${n.levels[p]}!`)}else if(y){const{name:_}=es(y),C=u0(i.save,y),E=n.attached.includes(y);h(C,`[data-power="${y}"]`,n.powers[y]>1?`${_} is now level ${n.powers[y]}!`:`${_} unlocked${E?" and equipped!":". Equip it to use it."}`)}else w?h(h0(i.save,+w),`[data-fever="${w}"]`,`${w==="1"?"One charge":w+" charges"} ready. Press F or tap the rainbow once per throw.`):v?h(v0(i.save,+v),`[data-pack="${v}"]`,`Added ${Qn(+v)} gems.`):x?h(d0(i.save,x),`[data-attach="${x}"]`):"slot"in g.dataset?h(p0(i.save),".fg-slot","New slot open!"):"garageReset"in g.dataset&&i.confirm("Start over?","<p>This clears your coins, gems, discs, upgrades, power-ups, styles and records.</p>",()=>{m0(i.save),e(),i.toast("Fresh start. Good luck!")},"Start over")},f(),s}const ur=(i,e,t)=>Math.max(e,Math.min(t,i)),co=i=>ur(i,0,1);function L0(i,e,t,n,s){const r=ur(Math.min(n*.235,n-e-19),48,225);return{x:i,y:e,time:t,target:s,length:r,draw:0,snap:0,power:s,peak:{x:i,y:e,time:t},drift:0,samples:[{x:i,y:e,time:t}]}}function ju(i,e,t,n){if(n<i.samples.at(-1).time)return;const s={x:e,y:t,time:n},r=i.samples.at(-1);(r.x!==e||r.y!==t)&&i.samples.push(s),t>i.peak.y&&(i.peak=s);const o=i.peak.y-i.y,a=i.peak.y-t,c=o>Math.max(9,i.length*.085);i.draw=co(o/i.length),i.snap=co(a/(i.length*.82)),i.pulling=c,i.power=c?ur(i.draw,.05,1):i.target,i.drift=(e-i.peak.x)/Math.max(35,a),i.forward=a,i.current=s}function k0(i){const{samples:e,length:t,peak:n,forward:s=0,pulling:r,power:o}=i,a=s>Math.max(16,t*.18);if(!a&&!r)return null;let c=0,l=0,u=0,f=n,h=Math.max(e.indexOf(n),0);for(let y=h+1;y<e.length;y++){const x=e[y];for(;h<y-1&&e[h+1].time<=x.time-55;)h++;const v=e[h],w=(v.y-x.y)/Math.max(34,x.time-v.time);c=Math.max(c,w);const M=Math.hypot(x.x-f.x,x.y-f.y);l+=M,M>0&&(u+=Math.abs(x.x-f.x-i.drift*(f.y-x.y))),f=x}const d=co(c*135/t),g=co(u/Math.max(25,l)*1.6),b=a?i.drift:(i.x-n.x)/Math.max(30,n.y-i.y),m=ur(Math.sign(b)*Math.max(0,Math.abs(b)-.022)*2.45,-1,1),p=1-g*.41-Math.abs(m)*.16;return{power:o,timing:m,spinFactor:ur((.81+.4*d)*p,.68,1.24),launchWobble:co(.06+g*.72+Math.abs(m)*.4),releaseKind:a?"Flick":"Pull"}}function qu(i,e){const t=i.clientWidth,n=i.clientHeight,s=Math.min(devicePixelRatio||1,2);(i.width!==Math.round(t*s)||i.height!==Math.round(n*s))&&(i.width=Math.round(t*s),i.height=Math.round(n*s));const r=i.getContext("2d");r.setTransform(s,0,0,s,0,0),r.clearRect(0,0,t,n);const{x:o,y:a,length:c,peak:l}=e,u=o>t*.55?-1:1,f=ur(o+u*Math.min(t*.26,165),46,t-46),h="#ffd546",d="#76ffdc";r.lineCap="round",r.lineJoin="round";function g(x,v,w){r.beginPath();for(const[M,_]of x)r.lineTo(M,_);r.strokeStyle=v,r.lineWidth=w,r.stroke()}const b="#fffff4";r.shadowColor="#061a35aa",r.shadowBlur=5,g([[f,a],[f,a+c]],"#061c35dd",19);for(let x=0;x<=10;x++){const v=a+x*c/10;g([[f+8,v],[f+(x%5?12:17),v]],b,1.5)}e.draw>0&&g([[f,a],[f,a+c*e.draw]],h,10);const m=a+e.target*c;g([[f-14,m],[f+14,m]],d,3),r.fillStyle="#0a1e39ed",r.beginPath(),r.roundRect(f-39,a-49,78,37,13),r.fill(),r.font='23px "Lilita One", sans-serif',r.textAlign="center",r.fillStyle=h,r.fillText(Math.round(e.power*100)+"%",f,a-22);const p=l.y,y=Math.max(44,p-c*.85);r.setLineDash([4,9]),g([[l.x,p],[l.x,y]],b,2.4),r.setLineDash([]),g([[l.x-12,y+12],[l.x,y],[l.x+12,y+12]],b,4),g(e.samples.slice(-80).map(x=>[x.x,x.y]),e.snap>.15?d:h,4),r.beginPath(),r.arc(e.current?.x??o,e.current?.y??a,10,0,Math.PI*2),r.strokeStyle=b,r.lineWidth=3,r.stroke()}const Xu={charge:[.025,.14],launch:[.22,.88],hoop:[1.16,.63],coin:[1.85,.245],bomb:[2.16,1.09],rocket:[3.3,.73],trampoline:[4.09,.52],portal:[4.67,.87],magnet:[5.6,.59],box:[6.25,.51],balloon:[6.82,.45],bounce:[7.33,.28],dive:[7.67,.51],finish:[8.23,.98],miss:[9.27,.29],air:[9.63,1.98],engine:[11.69,1.23]},ea=new WeakMap,jn=i=>Math.max(0,Math.min(1,i||0));function D0(i){if(!ea.has(i)){const e={};ea.set(i,e),fetch(new URL("arcade/sound/blast.mp3",document.baseURI)).then(t=>t.ok?t.arrayBuffer():Promise.reject()).then(t=>i.decodeAudioData(t)).then(t=>{e.buffer=t}).catch(()=>ea.delete(i))}return ea.get(i)}function I0(i){let e,t,n,s,r,o,a,c,l,u=0,f=0,h=-1,d=0,g=-1,b=-1,m=!1;const p=new Set,y=(P,I,F=.035)=>P.setTargetAtTime(I,t.currentTime,F);function x(){e||typeof document>"u"||(e=Cm(),e&&(t=e.context,n=D0(t)))}x();function v(P,I,F=1,L=0,N=0,W=!1){const[Q,fe]=Xu[P],j=t.createBufferSource();j.buffer=n.buffer,j.playbackRate.value=F;const ie=t.createStereoPanner();ie.pan.value=L;const O=t.createGain();O.gain.value=I*(i.reduced?.58:1);const H={node:j,gain:O.gain,pan:ie.pan};p.add(H),j.onended=()=>{O.disconnect(),p.delete(H)},ie.connect(O).connect(e);const se=Q+(n.buffer.duration>13.02?1105/48e3:0);if(W){const X=t.createBiquadFilter();X.frequency.value=900,X.Q.value=.55,H.cutoff=X.frequency,j.connect(X).connect(ie),j.loop=!0,j.loopStart=se,j.loopEnd=se+fe,j.start(0,se)}else j.connect(ie),j.start(t.currentTime+N,se,fe);return H}function w(P){!P||!p.delete(P)||(y(P.gain,0,.005),P.node.stop(t.currentTime+.035))}function M(){for(const P of p)w(P);o=a=c=null}function _(P){const I=i.reduced?0:.46,F=v("portal",.44,P==="wormhole"?.48:.67,I);y(F.node.playbackRate,1.88,.37),y(F.pan,-I,.23),P==="supernova"?v("bomb",.57,.81):P==="wormhole"?v("dive",.32,.7,-I,.1):v("launch",.38,1.32,0,.06)}function C(P,I){const F=jn(P.progress),L=jn((P.tier-1)/7),N=P.type==="wormhole",W=P.boostAt==null?0:.52,Q=jn(F*4)*jn((1-F)*6),fe=Math.sin(F*Math.PI*(N?4:2)),j=i.reduced?0:fe*.54;a??=v("engine",0,.52,0,0,!0),y(o.gain,I*(.03+.39*Q)),y(o.cutoff,420+9e3*F*F),y(o.node.playbackRate,.58+2.46*F),y(o.pan,j),y(a.gain,I*(.31+.09*L)*Q),y(a.cutoff,550+4900*Q),y(a.node.playbackRate,.43+W+(2.6+L)*F*F+(N?.19*fe:0)),y(a.pan,-j)}function E(P){if(P==="supernova")v("launch",.66,.82),v("finish",.5,1.27,0,.11);else if(P==="wormhole"){const I=v("portal",.54,2.26);y(I.node.playbackRate,.58,.25),v("magnet",.37,1.35,0,.09)}else v("rocket",.57,1.08),v("hoop",.39,1.36,0,.08)}function T(P){const I=Math.tanh(P.x*.083)*.49,F=1+Math.sin(P.time*32)*.05;if(P.type==="warp")_(P.extra);else if(P.type==="hoop"){const L=Math.max(1,P.combo);v("hoop",.57,.86+.064*Math.min(L,10),I),L%5===0&&v("finish",.32,1.44,-I,.075)}else if(P.type==="coin"){if(P.time-h<.052)return;d=P.time-h<.32?Math.min(d+1,6):0,h=P.time,v("coin",.44-.025*d,.96+.063*d,I)}else if(P.type==="miss")f>=2&&v("miss",.22,.81,I);else if(P.type==="boost")v("rocket",.34,1.58,I);else if(P.type==="dive")v("dive",.45,1.18,I);else if(P.type==="bounce")if(P.extra)v("bomb",.39,1.53,I),v("trampoline",.56,1.29,I,.035);else{const L=jn(s.vy/13);v("bounce",.25+.43*L,1.32-.43*L,I)}else P.type==="finish"?v("finish",.65,1,0,.06):P.type==="rockets"?(v("rocket",.8,.82,I),v("launch",.34,1.3,-I,.04)):P.type==="fever"?(v("bomb",.6,1.2),v("portal",.5,1.5,0,.05),v("finish",.7,1.15,0,.1),[1,1.26,1.5,2].forEach((L,N)=>v("hoop",.42,L,N%2?.4:-.4,.07*N))):P.type==="wild"?(v("magnet",.5,1.5,I),[1,1.5,2].forEach((L,N)=>v("hoop",.4,L,-I,.08*N))):P.type==="cool"?v("dive",.35,.7,I):P.type==="charge"?v("bomb",.85,.9,I):P.type==="spring"?(v("trampoline",.8,.84,I),v("finish",.3,1.5,0,.1)):P.type==="save"?v("magnet",.5,1.3,I):P.type==="gate"?(v("portal",.52,.72,I),v("charge",.4,.7,-I,.1)):P.type==="gem"?(v("coin",.5,.72,I),v("magnet",.42,1.5,-I,.06),v("finish",.3,1.7,0,.12)):Object.hasOwn(Xu,P.type)&&v(P.type,.68,F,I)}const D=[1,1.26,1.5,1.89,2,1.89,1.5,1.26];function z(){const P=s.fever>0&&!s.warp?Math.floor(s.time*7):-1;P>=0&&P!==b&&v("coin",P%4?.17:.27,D[P%8],P%2?.35:-.35),b=P}function q(){const P=jn(1.08*s.speed/(s.speed+38)),I=Math.tanh(s.vx*.055),F=jn(-s.vy/28),L=i.reduced?.58:1;if(o??=v("air",0,.84,0,0,!0),s.warp)return c=s.warp.type,C(s.warp,L);if(c&&(E(c),c=null),y(o.gain,L*P*(.115+.08*P+.09*F)),y(o.node.playbackRate,.67+1.34*P+.48*F),y(o.pan,-I*.42,.09),y(o.cutoff,620+3100*P+1750*F),s.boosting||s.rocket>0||s.gate){a??=v("engine",0,1,0,0,!0);const N=!!s.gate,W=s.rocket>0;y(a.gain,L*(W?.34:N?.18:.26),.016),y(a.node.playbackRate,.8+P*.61+(N?.87:W?.28:0)),y(a.cutoff,N?1300:W?7500:4500),y(a.pan,I*.32)}else a&&(w(a),a=null)}function K({run:P,phase:I,power:F}){if(m)return;x();const L=n?.buffer&&!document.hidden&&!i.muted&&i.sfx!==0;s!==P&&((r==="over"||r==="flight")&&M(),s=P,f=u=d=0,h=-1,l=null);const N=I==="flight"&&r!=="flight";r=I;const W=s.warp,Q=W?.boostAt!=null?"hit":W&&$f(W.progress)?"open":null;if(L&&l!==Q&&(Q==="hit"?(v("trampoline",.43,1.42),v("coin",.38,1.18,0,.07)):Q==="open"&&v("charge",.42,1.24)),l=Q,!L){u=s.events.length,f=s.combo,M();return}if(I==="charging"){const fe=Math.floor(jn(F)*10);fe!==g&&(v("charge",.2+.14*jn(F),.71+.81*jn(F)),fe===10&&v("coin",.27,1.33),g=fe)}else g=-1;for(N&&(v("dive",.5+.2*s.power,1.35-.2*s.power),v("bounce",.24,1.9)),I==="flight"&&!s.done?(q(),z()):(o||a)&&(w(o),w(a),o=a=null);u<s.events.length;u++){const fe=s.events[u];T(fe),f=fe.combo}}function B(){m=!0,M()}return{update:K,pause:M,dispose:B}}const eu="180",U0=0,$u=1,N0=2,bp=1,xp=2,_i=3,ri=0,Xt=1,Rt=2,Ri=0,rr=1,_o=2,Ku=3,Yu=4,F0=5,vs=100,O0=101,z0=102,B0=103,H0=104,G0=200,V0=201,W0=202,j0=203,Vl=204,Wl=205,q0=206,X0=207,$0=208,K0=209,Y0=210,J0=211,Z0=212,Q0=213,eg=214,jl=0,ql=1,Xl=2,hr=3,$l=4,Kl=5,Yl=6,Jl=7,yp=0,tg=1,ng=2,Zi=0,ig=1,sg=2,rg=3,og=4,_p=5,ag=6,cg=7,Ju="attached",lg="detached",wp=300,dr=301,pr=302,Zl=303,Ql=304,_c=306,Li=1e3,Yi=1001,cc=1002,nn=1003,Mp=1004,io=1005,qt=1006,ja=1007,ei=1008,fg=1008,Gn=1009,Sp=1010,Tp=1011,wo=1012,tu=1013,ts=1014,Bn=1015,Hn=1016,nu=1017,iu=1018,Mo=1020,Ep=35902,Ap=35899,Rp=1021,Cp=1022,xn=1023,So=1026,To=1027,Oo=1028,su=1029,Pp=1030,ru=1031,ou=1033,qa=33776,Xa=33777,$a=33778,Ka=33779,ef=35840,tf=35841,nf=35842,sf=35843,rf=36196,of=37492,af=37496,cf=37808,lf=37809,ff=37810,uf=37811,hf=37812,df=37813,pf=37814,mf=37815,gf=37816,vf=37817,bf=37818,xf=37819,yf=37820,_f=37821,wf=36492,Mf=36494,Sf=36495,Tf=36283,Ef=36284,Af=36285,Rf=36286,Eo=2300,Ao=2301,Ic=2302,Zu=2400,Qu=2401,eh=2402,ug=2500,hg=0,Lp=1,Cf=2,dg=3200,pg=3201,kp=0,mg=1,Ei="",Lt="srgb",rn="srgb-linear",lc="linear",bt="srgb",Es=7680,th=519,gg=512,vg=513,bg=514,Dp=515,xg=516,yg=517,_g=518,wg=519,Pf=35044,Ro=35048,nh="300 es",ti=2e3,fc=2001;class Er{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const $t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ih=1234567;const lo=Math.PI/180,mr=180/Math.PI;function Ln(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function au(i,e){return(i%e+e)%e}function Mg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Sg(i,e,t){return i!==e?(t-i)/(e-i):0}function fo(i,e,t){return(1-t)*i+t*e}function Tg(i,e,t,n){return fo(i,e,1-Math.exp(-t*n))}function Eg(i,e=1){return e-Math.abs(au(i,e*2)-e)}function Ag(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Rg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Cg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Pg(i,e){return i+Math.random()*(e-i)}function Lg(i){return i*(.5-Math.random())}function kg(i){i!==void 0&&(ih=i);let e=ih+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Dg(i){return i*lo}function Ig(i){return i*mr}function Ug(i){return(i&i-1)===0&&i!==0}function Ng(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Og(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*f,c*h,a*l);break;case"YZY":i.set(c*h,a*u,c*f,a*l);break;case"ZXZ":i.set(c*f,c*h,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function On(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const hn={DEG2RAD:lo,RAD2DEG:mr,generateUUID:Ln,clamp:st,euclideanModulo:au,mapLinear:Mg,inverseLerp:Sg,lerp:fo,damp:Tg,pingpong:Eg,smoothstep:Ag,smootherstep:Rg,randInt:Cg,randFloat:Pg,randFloatSpread:Lg,seededRandom:kg,degToRad:Dg,radToDeg:Ig,isPowerOfTwo:Ug,ceilPowerOfTwo:Ng,floorPowerOfTwo:Fg,setQuaternionFromProperEuler:Og,normalize:mt,denormalize:On};class _e{constructor(e=0,t=0){_e.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3];const h=r[o+0],d=r[o+1],g=r[o+2],b=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=d,e[t+2]=g,e[t+3]=b;return}if(f!==b||c!==h||l!==d||u!==g){let m=1-a;const p=c*h+l*d+u*g+f*b,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const w=Math.sqrt(x),M=Math.atan2(w,p*y);m=Math.sin(m*M)/w,a=Math.sin(a*M)/w}const v=a*y;if(c=c*m+h*v,l=l*m+d*v,u=u*m+g*v,f=f*m+b*v,m===1-a){const w=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=w,l*=w,u*=w,f*=w}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*f+c*d-l*h,e[t+1]=c*g+u*h+l*f-a*d,e[t+2]=l*g+u*d+a*h-c*f,e[t+3]=u*g-a*f-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),h=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=h*u*f+l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f+h*d*g;break;case"YZX":this._x=h*u*f+l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f-h*d*g;break;case"XZY":this._x=h*u*f-l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){const d=2*Math.sqrt(1+n-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){const d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,n=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Uc.copy(this).projectOnVector(e),this.sub(Uc)}reflect(e){return this.sub(Uc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Uc=new U,sh=new Vn;class it{constructor(e,t,n,s,r,o,a,c,l){it.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],g=n[8],b=s[0],m=s[3],p=s[6],y=s[1],x=s[4],v=s[7],w=s[2],M=s[5],_=s[8];return r[0]=o*b+a*y+c*w,r[3]=o*m+a*x+c*M,r[6]=o*p+a*v+c*_,r[1]=l*b+u*y+f*w,r[4]=l*m+u*x+f*M,r[7]=l*p+u*v+f*_,r[2]=h*b+d*y+g*w,r[5]=h*m+d*x+g*M,r[8]=h*p+d*v+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=a*c-u*r,d=l*r-o*c,g=t*f+n*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/g;return e[0]=f*b,e[1]=(s*l-u*n)*b,e[2]=(a*n-s*o)*b,e[3]=h*b,e[4]=(u*t-s*c)*b,e[5]=(s*r-a*t)*b,e[6]=d*b,e[7]=(n*c-l*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Nc.makeScale(e,t)),this}rotate(e){return this.premultiply(Nc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Nc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Nc=new it;function Ip(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Co(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zg(){const i=Co("canvas");return i.style.display="block",i}const rh={};function Po(i){i in rh||(rh[i]=!0,console.warn(i))}function Bg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const oh=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ah=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hg(){const i={enabled:!0,workingColorSpace:rn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===bt&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?lc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Po("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Po("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rn]:{primaries:e,whitePoint:n,transfer:lc,toXYZ:oh,fromXYZ:ah,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:oh,fromXYZ:ah,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),i}const ct=Hg();function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let As;class Gg{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{As===void 0&&(As=Co("canvas")),As.width=e.width,As.height=e.height;const s=As.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=As}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Co("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ci(t[n]/255)*255):t[n]=Ci(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Vg=0;class cu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=Ln(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fc(s[o].image)):r.push(Fc(s[o]))}else r=Fc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Fc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gg.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Wg=0;const Oc=new U;class Ut extends Er{constructor(e=Ut.DEFAULT_IMAGE,t=Ut.DEFAULT_MAPPING,n=Yi,s=Yi,r=qt,o=ei,a=xn,c=Gn,l=Ut.DEFAULT_ANISOTROPY,u=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Ln(),this.name="",this.source=new cu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Oc).x}get height(){return this.source.getSize(Oc).y}get depth(){return this.source.getSize(Oc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Li:e.x=e.x-Math.floor(e.x);break;case Yi:e.x=e.x<0?0:1;break;case cc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Li:e.y=e.y-Math.floor(e.y);break;case Yi:e.y=e.y<0?0:1;break;case cc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=wp;Ut.DEFAULT_ANISOTROPY=1;class ot{constructor(e=0,t=0,n=0,s=1){ot.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],g=c[9],b=c[2],m=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,v=(d+1)/2,w=(p+1)/2,M=(u+h)/4,_=(f+b)/4,C=(g+m)/4;return x>v&&x>w?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=M/n,r=_/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=M/s,r=C/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=C/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(f-b)*(f-b)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-b)/y,this.z=(h-u)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jg extends Er{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Ut(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new cu(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yn extends jg{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class lu extends Ut{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class qg extends Ut{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ai{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,kn):kn.fromBufferAttribute(r,o),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ta.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(e.matrixWorld),this.union(ta)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ur),na.subVectors(this.max,Ur),Rs.subVectors(e.a,Ur),Cs.subVectors(e.b,Ur),Ps.subVectors(e.c,Ur),Ni.subVectors(Cs,Rs),Fi.subVectors(Ps,Cs),is.subVectors(Rs,Ps);let t=[0,-Ni.z,Ni.y,0,-Fi.z,Fi.y,0,-is.z,is.y,Ni.z,0,-Ni.x,Fi.z,0,-Fi.x,is.z,0,-is.x,-Ni.y,Ni.x,0,-Fi.y,Fi.x,0,-is.y,is.x,0];return!zc(t,Rs,Cs,Ps,na)||(t=[1,0,0,0,1,0,0,0,1],!zc(t,Rs,Cs,Ps,na))?!1:(ia.crossVectors(Ni,Fi),t=[ia.x,ia.y,ia.z],zc(t,Rs,Cs,Ps,na))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ui=[new U,new U,new U,new U,new U,new U,new U,new U],kn=new U,ta=new ai,Rs=new U,Cs=new U,Ps=new U,Ni=new U,Fi=new U,is=new U,Ur=new U,na=new U,ia=new U,ss=new U;function zc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ss.fromArray(i,r);const a=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),c=e.dot(ss),l=t.dot(ss),u=n.dot(ss);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Xg=new ai,Nr=new U,Bc=new U;class ci{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Xg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nr.subVectors(e,this.center);const t=Nr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Nr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nr.copy(e.center).add(Bc)),this.expandByPoint(Nr.copy(e.center).sub(Bc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const hi=new U,Hc=new U,sa=new U,Oi=new U,Gc=new U,ra=new U,Vc=new U;class wc{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Hc.copy(e).add(t).multiplyScalar(.5),sa.copy(t).sub(e).normalize(),Oi.copy(this.origin).sub(Hc);const r=e.distanceTo(t)*.5,o=-this.direction.dot(sa),a=Oi.dot(this.direction),c=-Oi.dot(sa),l=Oi.lengthSq(),u=Math.abs(1-o*o);let f,h,d,g;if(u>0)if(f=o*c-a,h=o*a-c,g=r*u,f>=0)if(h>=-g)if(h<=g){const b=1/u;f*=b,h*=b,d=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h<=-g?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l):h<=g?(f=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Hc).addScaledVector(sa,h),d}intersectSphere(e,t){hi.subVectors(e.center,this.origin);const n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,s,r){Gc.subVectors(t,e),ra.subVectors(n,e),Vc.crossVectors(Gc,ra);let o=this.direction.dot(Vc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Oi.subVectors(this.origin,e);const c=a*this.direction.dot(ra.crossVectors(Oi,ra));if(c<0)return null;const l=a*this.direction.dot(Gc.cross(Oi));if(l<0||c+l>o)return null;const u=-a*Oi.dot(Vc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qe{constructor(e,t,n,s,r,o,a,c,l,u,f,h,d,g,b,m){Qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,f,h,d,g,b,m)}set(e,t,n,s,r,o,a,c,l,u,f,h,d,g,b,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),o=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const h=o*u,d=o*f,g=a*u,b=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=d+g*l,t[5]=h-b*l,t[9]=-a*c,t[2]=b-h*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){const h=c*u,d=c*f,g=l*u,b=l*f;t[0]=h+b*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=b+h*a,t[10]=o*c}else if(e.order==="ZXY"){const h=c*u,d=c*f,g=l*u,b=l*f;t[0]=h-b*a,t[4]=-o*f,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=b-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const h=o*u,d=o*f,g=a*u,b=a*f;t[0]=c*u,t[4]=g*l-d,t[8]=h*l+b,t[1]=c*f,t[5]=b*l+h,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const h=o*c,d=o*l,g=a*c,b=a*l;t[0]=c*u,t[4]=b-h*f,t[8]=g*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*f+g,t[10]=h-b*f}else if(e.order==="XZY"){const h=o*c,d=o*l,g=a*c,b=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+b,t[5]=o*u,t[9]=d*f-g,t[2]=g*f-d,t[6]=a*u,t[10]=b*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($g,e,Kg)}lookAt(e,t,n){const s=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),zi.crossVectors(n,gn),zi.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),zi.crossVectors(n,gn)),zi.normalize(),oa.crossVectors(gn,zi),s[0]=zi.x,s[4]=oa.x,s[8]=gn.x,s[1]=zi.y,s[5]=oa.y,s[9]=gn.y,s[2]=zi.z,s[6]=oa.z,s[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],g=n[2],b=n[6],m=n[10],p=n[14],y=n[3],x=n[7],v=n[11],w=n[15],M=s[0],_=s[4],C=s[8],E=s[12],T=s[1],D=s[5],z=s[9],q=s[13],K=s[2],B=s[6],P=s[10],I=s[14],F=s[3],L=s[7],N=s[11],W=s[15];return r[0]=o*M+a*T+c*K+l*F,r[4]=o*_+a*D+c*B+l*L,r[8]=o*C+a*z+c*P+l*N,r[12]=o*E+a*q+c*I+l*W,r[1]=u*M+f*T+h*K+d*F,r[5]=u*_+f*D+h*B+d*L,r[9]=u*C+f*z+h*P+d*N,r[13]=u*E+f*q+h*I+d*W,r[2]=g*M+b*T+m*K+p*F,r[6]=g*_+b*D+m*B+p*L,r[10]=g*C+b*z+m*P+p*N,r[14]=g*E+b*q+m*I+p*W,r[3]=y*M+x*T+v*K+w*F,r[7]=y*_+x*D+v*B+w*L,r[11]=y*C+x*z+v*P+w*N,r[15]=y*E+x*q+v*I+w*W,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],d=e[14],g=e[3],b=e[7],m=e[11],p=e[15];return g*(+r*c*f-s*l*f-r*a*h+n*l*h+s*a*d-n*c*d)+b*(+t*c*d-t*l*h+r*o*h-s*o*d+s*l*u-r*c*u)+m*(+t*l*f-t*a*d-r*o*f+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-t*c*f+t*a*h+s*o*f-n*o*h+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],g=e[12],b=e[13],m=e[14],p=e[15],y=f*m*l-b*h*l+b*c*d-a*m*d-f*c*p+a*h*p,x=g*h*l-u*m*l-g*c*d+o*m*d+u*c*p-o*h*p,v=u*b*l-g*f*l+g*a*d-o*b*d-u*a*p+o*f*p,w=g*f*c-u*b*c-g*a*h+o*b*h+u*a*m-o*f*m,M=t*y+n*x+s*v+r*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const _=1/M;return e[0]=y*_,e[1]=(b*h*r-f*m*r-b*s*d+n*m*d+f*s*p-n*h*p)*_,e[2]=(a*m*r-b*c*r+b*s*l-n*m*l-a*s*p+n*c*p)*_,e[3]=(f*c*r-a*h*r-f*s*l+n*h*l+a*s*d-n*c*d)*_,e[4]=x*_,e[5]=(u*m*r-g*h*r+g*s*d-t*m*d-u*s*p+t*h*p)*_,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*_,e[7]=(o*h*r-u*c*r+u*s*l-t*h*l-o*s*d+t*c*d)*_,e[8]=v*_,e[9]=(g*f*r-u*b*r-g*n*d+t*b*d+u*n*p-t*f*p)*_,e[10]=(o*b*r-g*a*r+g*n*l-t*b*l-o*n*p+t*a*p)*_,e[11]=(u*a*r-o*f*r-u*n*l+t*f*l+o*n*d-t*a*d)*_,e[12]=w*_,e[13]=(u*b*s-g*f*s+g*n*h-t*b*h-u*n*m+t*f*m)*_,e[14]=(g*a*s-o*b*s-g*n*c+t*b*c+o*n*m-t*a*m)*_,e[15]=(o*f*s-u*a*s+u*n*c-t*f*c-o*n*h+t*a*h)*_,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,h=r*l,d=r*u,g=r*f,b=o*u,m=o*f,p=a*f,y=c*l,x=c*u,v=c*f,w=n.x,M=n.y,_=n.z;return s[0]=(1-(b+p))*w,s[1]=(d+v)*w,s[2]=(g-x)*w,s[3]=0,s[4]=(d-v)*M,s[5]=(1-(h+p))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(g+x)*_,s[9]=(m-y)*_,s[10]=(1-(h+b))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ls.set(s[0],s[1],s[2]).length();const o=Ls.set(s[4],s[5],s[6]).length(),a=Ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Dn.copy(this);const l=1/r,u=1/o,f=1/a;return Dn.elements[0]*=l,Dn.elements[1]*=l,Dn.elements[2]*=l,Dn.elements[4]*=u,Dn.elements[5]*=u,Dn.elements[6]*=u,Dn.elements[8]*=f,Dn.elements[9]*=f,Dn.elements[10]*=f,t.setFromRotationMatrix(Dn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ti,c=!1){const l=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s);let g,b;if(c)g=r/(o-r),b=o*r/(o-r);else if(a===ti)g=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===fc)g=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ti,c=!1){const l=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s);let g,b;if(c)g=1/(o-r),b=o/(o-r);else if(a===ti)g=-2/(o-r),b=-(o+r)/(o-r);else if(a===fc)g=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ls=new U,Dn=new Qe,$g=new U(0,0,0),Kg=new U(1,1,1),zi=new U,oa=new U,gn=new U,ch=new Qe,lh=new Vn;class oi{constructor(e=0,t=0,n=0,s=oi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ch.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ch,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lh.setFromEuler(this),this.setFromQuaternion(lh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}oi.DEFAULT_ORDER="XYZ";class Up{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Yg=0;const fh=new U,ks=new Vn,di=new Qe,aa=new U,Fr=new U,Jg=new U,Zg=new Vn,uh=new U(1,0,0),hh=new U(0,1,0),dh=new U(0,0,1),ph={type:"added"},Qg={type:"removed"},Ds={type:"childadded",child:null},Wc={type:"childremoved",child:null};class wt extends Er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wt.DEFAULT_UP.clone();const e=new U,t=new oi,n=new Vn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new it}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Up,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis(uh,e)}rotateY(e){return this.rotateOnAxis(hh,e)}rotateZ(e){return this.rotateOnAxis(dh,e)}translateOnAxis(e,t){return fh.copy(e).applyQuaternion(this.quaternion),this.position.add(fh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(uh,e)}translateY(e){return this.translateOnAxis(hh,e)}translateZ(e){return this.translateOnAxis(dh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?aa.copy(e):aa.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Fr,aa,this.up):di.lookAt(aa,Fr,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(di),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ph),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qg),Wc.child=e,this.dispatchEvent(Wc),Wc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ph),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,e,Jg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,Zg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}wt.DEFAULT_UP=new U(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const In=new U,pi=new U,jc=new U,mi=new U,Is=new U,Us=new U,mh=new U,qc=new U,Xc=new U,$c=new U,Kc=new ot,Yc=new ot,Jc=new ot;class zn{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),In.subVectors(e,t),s.cross(In);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){In.subVectors(s,t),pi.subVectors(n,t),jc.subVectors(e,t);const o=In.dot(In),a=In.dot(pi),c=In.dot(jc),l=pi.dot(pi),u=pi.dot(jc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const h=1/f,d=(l*c-a*u)*h,g=(o*u-a*c)*h;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,mi.x),c.addScaledVector(o,mi.y),c.addScaledVector(a,mi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Kc.setScalar(0),Yc.setScalar(0),Jc.setScalar(0),Kc.fromBufferAttribute(e,t),Yc.fromBufferAttribute(e,n),Jc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Kc,r.x),o.addScaledVector(Yc,r.y),o.addScaledVector(Jc,r.z),o}static isFrontFacing(e,t,n,s){return In.subVectors(n,t),pi.subVectors(e,t),In.cross(pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),In.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return zn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return zn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return zn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return zn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return zn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Is.subVectors(s,n),Us.subVectors(r,n),qc.subVectors(e,n);const c=Is.dot(qc),l=Us.dot(qc);if(c<=0&&l<=0)return t.copy(n);Xc.subVectors(e,s);const u=Is.dot(Xc),f=Us.dot(Xc);if(u>=0&&f<=u)return t.copy(s);const h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Is,o);$c.subVectors(e,r);const d=Is.dot($c),g=Us.dot($c);if(g>=0&&d<=g)return t.copy(r);const b=d*l-c*g;if(b<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Us,a);const m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return mh.subVectors(r,s),a=(f-u)/(f-u+(d-g)),t.copy(s).addScaledVector(mh,a);const p=1/(m+b+h);return o=b*p,a=h*p,t.copy(n).addScaledVector(Is,o).addScaledVector(Us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},ca={h:0,s:0,l:0};function Zc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Te{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=au(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Zc(o,r,e+1/3),this.g=Zc(o,r,e),this.b=Zc(o,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){const n=Np[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return ct.workingToColorSpace(Kt.copy(this),e),Math.round(st(Kt.r*255,0,255))*65536+Math.round(st(Kt.g*255,0,255))*256+Math.round(st(Kt.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(Kt.copy(this),t);const n=Kt.r,s=Kt.g,r=Kt.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=Lt){ct.workingToColorSpace(Kt.copy(this),e);const t=Kt.r,n=Kt.g,s=Kt.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(ca);const n=fo(Bi.h,ca.h,t),s=fo(Bi.s,ca.s,t),r=fo(Bi.l,ca.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Kt=new Te;Te.NAMES=Np;let ev=0;class ii extends Er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=Ln(),this.name="",this.type="Material",this.blending=rr,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vl,this.blendDst=Wl,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(n.blending=this.blending),this.side!==ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vl&&(n.blendSrc=this.blendSrc),this.blendDst!==Wl&&(n.blendDst=this.blendDst),this.blendEquation!==vs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==th&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class It extends ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=yp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const kt=new U,la=new _e;let tv=0;class Mt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pf,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)la.fromBufferAttribute(this,t),la.applyMatrix3(e),this.setXY(t,la.x,la.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=On(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=On(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=On(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=On(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pf&&(e.usage=this.usage),e}}class Fp extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Op extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class We extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let nv=0;const Tn=new Qe,Qc=new wt,Ns=new U,vn=new ai,Or=new ai,Ot=new U;class ht extends Er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nv++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ip(e)?Op:Fp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return Qc.lookAt(e),Qc.updateMatrix(),this.applyMatrix4(Qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Or.setFromBufferAttribute(a),this.morphTargetsRelative?(Ot.addVectors(vn.min,Or.min),vn.expandByPoint(Ot),Ot.addVectors(vn.max,Or.max),vn.expandByPoint(Ot)):(vn.expandByPoint(Or.min),vn.expandByPoint(Or.max))}vn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ot.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ot));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ot.fromBufferAttribute(a,l),c&&(Ns.fromBufferAttribute(e,l),Ot.add(Ns)),s=Math.max(s,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new U,c[C]=new U;const l=new U,u=new U,f=new U,h=new _e,d=new _e,g=new _e,b=new U,m=new U;function p(C,E,T){l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,T),h.fromBufferAttribute(r,C),d.fromBufferAttribute(r,E),g.fromBufferAttribute(r,T),u.sub(l),f.sub(l),d.sub(h),g.sub(h);const D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(b.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(D),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(D),a[C].add(b),a[E].add(b),a[T].add(b),c[C].add(m),c[E].add(m),c[T].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,E=y.length;C<E;++C){const T=y[C],D=T.start,z=T.count;for(let q=D,K=D+z;q<K;q+=3)p(e.getX(q+0),e.getX(q+1),e.getX(q+2))}const x=new U,v=new U,w=new U,M=new U;function _(C){w.fromBufferAttribute(s,C),M.copy(w);const E=a[C];x.copy(E),x.sub(w.multiplyScalar(w.dot(E))).normalize(),v.crossVectors(M,E);const D=v.dot(c[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,D)}for(let C=0,E=y.length;C<E;++C){const T=y[C],D=T.start,z=T.count;for(let q=D,K=D+z;q<K;q+=3)_(e.getX(q+0)),_(e.getX(q+1)),_(e.getX(q+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);const s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,u=new U,f=new U;if(e)for(let h=0,d=e.count;h<d;h+=3){const g=e.getX(h+0),b=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u);let d=0,g=0;for(let b=0,m=c.length;b<m;b++){a.isInterleavedBufferAttribute?d=c[b]*a.data.stride+a.offset:d=c[b]*u;for(let p=0;p<u;p++)h[g++]=l[d++]}return new Mt(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ht,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){const h=l[u],d=e(h,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){const d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],f=r[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gh=new Qe,rs=new wc,fa=new ci,vh=new U,ua=new U,ha=new U,da=new U,el=new U,pa=new U,bh=new U,ma=new U;class nt extends wt{constructor(e=new ht,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){pa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],f=r[c];u!==0&&(el.fromBufferAttribute(f,e),o?pa.addScaledVector(el,u):pa.addScaledVector(el.sub(t),u))}t.add(pa)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(r),rs.copy(e.ray).recast(e.near),!(fa.containsPoint(rs.origin)===!1&&(rs.intersectSphere(fa,vh)===null||rs.origin.distanceToSquared(vh)>(e.far-e.near)**2))&&(gh.copy(r).invert(),rs.copy(e.ray).applyMatrix4(gh),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,b=h.length;g<b;g++){const m=h[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,w=x;v<w;v+=3){const M=a.getX(v),_=a.getX(v+1),C=a.getX(v+2);s=ga(this,p,e,n,l,u,f,M,_,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),b=Math.min(a.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){const y=a.getX(m),x=a.getX(m+1),v=a.getX(m+2);s=ga(this,o,e,n,l,u,f,y,x,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,b=h.length;g<b;g++){const m=h[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,w=x;v<w;v+=3){const M=v,_=v+1,C=v+2;s=ga(this,p,e,n,l,u,f,M,_,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),b=Math.min(c.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){const y=m,x=m+1,v=m+2;s=ga(this,o,e,n,l,u,f,y,x,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function iv(i,e,t,n,s,r,o,a){let c;if(e.side===Xt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ri,a),c===null)return null;ma.copy(a),ma.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ma);return l<t.near||l>t.far?null:{distance:l,point:ma.clone(),object:i}}function ga(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,ua),i.getVertexPosition(c,ha),i.getVertexPosition(l,da);const u=iv(i,e,t,n,ua,ha,da,bh);if(u){const f=new U;zn.getBarycoord(bh,ua,ha,da,f),s&&(u.uv=zn.getInterpolatedAttribute(s,a,c,l,f,new _e)),r&&(u.uv1=zn.getInterpolatedAttribute(r,a,c,l,f,new _e)),o&&(u.normal=zn.getInterpolatedAttribute(o,a,c,l,f,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new U,materialIndex:0};zn.getNormal(ua,ha,da,h.normal),u.face=h,u.barycoord=f}return u}class zo extends ht{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],f=[];let h=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(f,2));function g(b,m,p,y,x,v,w,M,_,C,E){const T=v/_,D=w/C,z=v/2,q=w/2,K=M/2,B=_+1,P=C+1;let I=0,F=0;const L=new U;for(let N=0;N<P;N++){const W=N*D-q;for(let Q=0;Q<B;Q++){const fe=Q*T-z;L[b]=fe*y,L[m]=W*x,L[p]=K,l.push(L.x,L.y,L.z),L[b]=0,L[m]=0,L[p]=M>0?1:-1,u.push(L.x,L.y,L.z),f.push(Q/_),f.push(1-N/C),I+=1}}for(let N=0;N<C;N++)for(let W=0;W<_;W++){const Q=h+W+B*N,fe=h+W+B*(N+1),j=h+(W+1)+B*(N+1),ie=h+(W+1)+B*N;c.push(Q,fe,ie),c.push(fe,j,ie),F+=6}a.addGroup(d,F,E),d+=F,h+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function gr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function en(i){const e={};for(let t=0;t<i.length;t++){const n=gr(i[t]);for(const s in n)e[s]=n[s]}return e}function sv(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function zp(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const uc={clone:gr,merge:en};var rv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ov=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class dt extends ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rv,this.fragmentShader=ov,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gr(e.uniforms),this.uniformsGroups=sv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Bp extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Hi=new U,xh=new _e,yh=new _e;class tn extends Bp{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,xh,yh),t.subVectors(yh,xh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(lo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Fs=-90,Os=1;class av extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new tn(Fs,Os,e,t);s.layers=this.layers,this.add(s);const r=new tn(Fs,Os,e,t);r.layers=this.layers,this.add(r);const o=new tn(Fs,Os,e,t);o.layers=this.layers,this.add(o);const a=new tn(Fs,Os,e,t);a.layers=this.layers,this.add(a);const c=new tn(Fs,Os,e,t);c.layers=this.layers,this.add(c);const l=new tn(Fs,Os,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Hp extends Ut{constructor(e=[],t=dr,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class cv extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Hp(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zo(5,5,5),r=new dt({name:"CubemapFromEquirect",uniforms:gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:Ri});r.uniforms.tEquirect.value=t;const o=new nt(s,r),a=t.minFilter;return t.minFilter===ei&&(t.minFilter=qt),new av(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class Wt extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lv={type:"move"};class tl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const b of e.hand.values()){const m=t.getJointPose(b,n),p=this._getHandJoint(l,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&h>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class fu{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=n}clone(){return new fu(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Gp extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class fv{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pf,this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Qt=new U;class uu{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=On(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=On(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=On(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=On(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new uu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const _h=new U,wh=new ot,Mh=new ot,uv=new U,Sh=new Qe,va=new U,nl=new ci,Th=new Qe,il=new wc;class hv extends nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ju,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ai),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,va),this.boundingBox.expandByPoint(va)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ci),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,va),this.boundingSphere.expandByPoint(va)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nl.copy(this.boundingSphere),nl.applyMatrix4(s),e.ray.intersectsSphere(nl)!==!1&&(Th.copy(s).invert(),il.copy(e.ray).applyMatrix4(Th),!(this.boundingBox!==null&&il.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,il)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ju?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===lg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;wh.fromBufferAttribute(s.attributes.skinIndex,e),Mh.fromBufferAttribute(s.attributes.skinWeight,e),_h.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Mh.getComponent(r);if(o!==0){const a=wh.getComponent(r);Sh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(uv.copy(_h).applyMatrix4(Sh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Vp extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Mc extends Ut{constructor(e=null,t=1,n=1,s,r,o,a,c,l=nn,u=nn,f,h){super(null,o,a,c,l,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Eh=new Qe,dv=new Qe;class hu{constructor(e=[],t=[]){this.uuid=Ln(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:dv;Eh.multiplyMatrices(a,t[r]),Eh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new hu(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Mc(t,e,e,xn,Bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Vp),this.bones.push(o),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class ki extends Mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const zs=new Qe,Ah=new Qe,ba=[],Rh=new ai,pv=new Qe,zr=new nt,Br=new ci;class vr extends nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ki(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pv)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zs),Rh.copy(e.boundingBox).applyMatrix4(zs),this.boundingBox.union(Rh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zs),Br.copy(e.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(Br)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Br.copy(this.boundingSphere),Br.applyMatrix4(n),e.ray.intersectsSphere(Br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zs),Ah.multiplyMatrices(n,zs),zr.matrixWorld=Ah,zr.raycast(e,ba);for(let o=0,a=ba.length;o<a;o++){const c=ba[o];c.instanceId=r,c.object=this,t.push(c)}ba.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ki(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mc(new Float32Array(s*this.count),s,this.count,Oo,Bn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const sl=new U,mv=new U,gv=new it;class ms{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=sl.subVectors(n,t).cross(mv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(sl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||gv.getNormalMatrix(e),s=this.coplanarPoint(sl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const os=new ci,vv=new _e(.5,.5),xa=new U;class du{constructor(e=new ms,t=new ms,n=new ms,s=new ms,r=new ms,o=new ms){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],f=r[5],h=r[6],d=r[7],g=r[8],b=r[9],m=r[10],p=r[11],y=r[12],x=r[13],v=r[14],w=r[15];if(s[0].setComponents(l-o,d-u,p-g,w-y).normalize(),s[1].setComponents(l+o,d+u,p+g,w+y).normalize(),s[2].setComponents(l+a,d+f,p+b,w+x).normalize(),s[3].setComponents(l-a,d-f,p-b,w-x).normalize(),n)s[4].setComponents(c,h,m,v).normalize(),s[5].setComponents(l-c,d-h,p-m,w-v).normalize();else if(s[4].setComponents(l-c,d-h,p-m,w-v).normalize(),t===ti)s[5].setComponents(l+c,d+h,p+m,w+v).normalize();else if(t===fc)s[5].setComponents(c,h,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);const t=vv.distanceTo(e.center);return os.radius=.7071067811865476+t,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(xa.x=s.normal.x>0?e.max.x:e.min.x,xa.y=s.normal.y>0?e.max.y:e.min.y,xa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Wp extends ii{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const hc=new U,dc=new U,Ch=new Qe,Hr=new wc,ya=new ci,rl=new U,Ph=new U;class pu extends wt{constructor(e=new ht,t=new Wp){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)hc.fromBufferAttribute(t,s-1),dc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=hc.distanceTo(dc);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(s),ya.radius+=r,e.ray.intersectsSphere(ya)===!1)return;Ch.copy(s).invert(),Hr.copy(e.ray).applyMatrix4(Ch);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let b=d,m=g-1;b<m;b+=l){const p=u.getX(b),y=u.getX(b+1),x=_a(this,e,Hr,c,p,y,b);x&&t.push(x)}if(this.isLineLoop){const b=u.getX(g-1),m=u.getX(d),p=_a(this,e,Hr,c,b,m,g-1);p&&t.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let b=d,m=g-1;b<m;b+=l){const p=_a(this,e,Hr,c,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){const b=_a(this,e,Hr,c,g-1,d,g-1);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function _a(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(hc.fromBufferAttribute(a,s),dc.fromBufferAttribute(a,r),t.distanceSqToSegment(hc,dc,rl,Ph)>n)return;rl.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(rl);if(!(l<e.near||l>e.far))return{distance:l,point:Ph.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Lh=new U,kh=new U;class jp extends pu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Lh.fromBufferAttribute(t,s),kh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Lh.distanceTo(kh);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class bv extends pu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class qp extends ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Dh=new Qe,Lf=new wc,wa=new ci,Ma=new U;class Xp extends wt{constructor(e=new ht,t=new qp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,e.ray.intersectsSphere(wa)===!1)return;Dh.copy(s).invert(),Lf.copy(e.ray).applyMatrix4(Dh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const h=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=h,b=d;g<b;g++){const m=l.getX(g);Ma.fromBufferAttribute(f,m),Ih(Ma,m,c,s,e,t,this)}}else{const h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=h,b=d;g<b;g++)Ma.fromBufferAttribute(f,g),Ih(Ma,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ih(i,e,t,n,s,r,o){const a=Lf.distanceSqToPoint(i);if(a<t){const c=new U;Lf.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class mu extends Ut{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class gu extends Ut{constructor(e,t,n=ts,s,r,o,a=nn,c=nn,l,u=So,f=1){if(u!==So&&u!==To)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class $p extends Ut{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class vu extends ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new U,u=new _e;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const d=n+f/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vu(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Lo extends ht{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],h=[],d=[];let g=0;const b=[],m=n/2;let p=0;y(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(d,2));function y(){const v=new U,w=new U;let M=0;const _=(t-e)/n;for(let C=0;C<=r;C++){const E=[],T=C/r,D=T*(t-e)+e;for(let z=0;z<=s;z++){const q=z/s,K=q*c+a,B=Math.sin(K),P=Math.cos(K);w.x=D*B,w.y=-T*n+m,w.z=D*P,f.push(w.x,w.y,w.z),v.set(B,_,P).normalize(),h.push(v.x,v.y,v.z),d.push(q,1-T),E.push(g++)}b.push(E)}for(let C=0;C<s;C++)for(let E=0;E<r;E++){const T=b[E][C],D=b[E+1][C],z=b[E+1][C+1],q=b[E][C+1];(e>0||E!==0)&&(u.push(T,D,q),M+=3),(t>0||E!==r-1)&&(u.push(D,z,q),M+=3)}l.addGroup(p,M,0),p+=M}function x(v){const w=g,M=new _e,_=new U;let C=0;const E=v===!0?e:t,T=v===!0?1:-1;for(let z=1;z<=s;z++)f.push(0,m*T,0),h.push(0,T,0),d.push(.5,.5),g++;const D=g;for(let z=0;z<=s;z++){const K=z/s*c+a,B=Math.cos(K),P=Math.sin(K);_.x=E*P,_.y=m*T,_.z=E*B,f.push(_.x,_.y,_.z),h.push(0,T,0),M.x=B*.5+.5,M.y=P*.5*T+.5,d.push(M.x,M.y),g++}for(let z=0;z<s;z++){const q=w+z,K=D+z;v===!0?u.push(K,K+1,q):u.push(K+1,K,q),C+=3}l.addGroup(p,C,v===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bu extends ht{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(r.slice(),3)),this.setAttribute("uv",new We(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const x=new U,v=new U,w=new U;for(let M=0;M<t.length;M+=3)d(t[M+0],x),d(t[M+1],v),d(t[M+2],w),c(x,v,w,y)}function c(y,x,v,w){const M=w+1,_=[];for(let C=0;C<=M;C++){_[C]=[];const E=y.clone().lerp(v,C/M),T=x.clone().lerp(v,C/M),D=M-C;for(let z=0;z<=D;z++)z===0&&C===M?_[C][z]=E:_[C][z]=E.clone().lerp(T,z/D)}for(let C=0;C<M;C++)for(let E=0;E<2*(M-C)-1;E++){const T=Math.floor(E/2);E%2===0?(h(_[C][T+1]),h(_[C+1][T]),h(_[C][T])):(h(_[C][T+1]),h(_[C+1][T+1]),h(_[C+1][T]))}}function l(y){const x=new U;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(y),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function u(){const y=new U;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];const v=m(y)/2/Math.PI+.5,w=p(y)/Math.PI+.5;o.push(v,1-w)}g(),f()}function f(){for(let y=0;y<o.length;y+=6){const x=o[y+0],v=o[y+2],w=o[y+4],M=Math.max(x,v,w),_=Math.min(x,v,w);M>.9&&_<.1&&(x<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function d(y,x){const v=y*3;x.x=e[v+0],x.y=e[v+1],x.z=e[v+2]}function g(){const y=new U,x=new U,v=new U,w=new U,M=new _e,_=new _e,C=new _e;for(let E=0,T=0;E<r.length;E+=9,T+=6){y.set(r[E+0],r[E+1],r[E+2]),x.set(r[E+3],r[E+4],r[E+5]),v.set(r[E+6],r[E+7],r[E+8]),M.set(o[T+0],o[T+1]),_.set(o[T+2],o[T+3]),C.set(o[T+4],o[T+5]),w.copy(y).add(x).add(v).divideScalar(3);const D=m(w);b(M,T+0,y,D),b(_,T+2,x,D),b(C,T+4,v,D)}}function b(y,x,v,w){w<0&&y.x===1&&(o[x]=y.x-1),v.x===0&&v.z===0&&(o[x]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bu(e.vertices,e.indices,e.radius,e.details)}}class li{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const u=n[s],h=n[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new _e:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new U,s=[],r=[],o=[],a=new U,c=new Qe;for(let d=0;d<=e;d++){const g=d/e;s[d]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(st(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(st(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class xu extends li{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new _e){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class xv extends xu{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function yu(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Sa=new U,ol=new yu,al=new yu,cl=new yu;class _u extends li{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Sa.subVectors(s[0],s[1]).add(s[0]),l=Sa);const f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Sa.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Sa),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),d),b=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),ol.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,g,b,m),al.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,g,b,m),cl.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,g,b,m)}else this.curveType==="catmullrom"&&(ol.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),al.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),cl.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(ol.calc(c),al.calc(c),cl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Uh(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function yv(i,e){const t=1-i;return t*t*e}function _v(i,e){return 2*(1-i)*i*e}function wv(i,e){return i*i*e}function uo(i,e,t,n){return yv(i,e)+_v(i,t)+wv(i,n)}function Mv(i,e){const t=1-i;return t*t*t*e}function Sv(i,e){const t=1-i;return 3*t*t*i*e}function Tv(i,e){return 3*(1-i)*i*i*e}function Ev(i,e){return i*i*i*e}function ho(i,e,t,n,s){return Mv(i,e)+Sv(i,t)+Tv(i,n)+Ev(i,s)}class Kp extends li{constructor(e=new _e,t=new _e,n=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new _e){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ho(e,s.x,r.x,o.x,a.x),ho(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Av extends li{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ho(e,s.x,r.x,o.x,a.x),ho(e,s.y,r.y,o.y,a.y),ho(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Yp extends li{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Rv extends li{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jp extends li{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(uo(e,s.x,r.x,o.x),uo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zp extends li{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(uo(e,s.x,r.x,o.x),uo(e,s.y,r.y,o.y),uo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wu extends li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Uh(a,c.x,l.x,u.x,f.x),Uh(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new _e().fromArray(s))}return this}}var pc=Object.freeze({__proto__:null,ArcCurve:xv,CatmullRomCurve3:_u,CubicBezierCurve:Kp,CubicBezierCurve3:Av,EllipseCurve:xu,LineCurve:Yp,LineCurve3:Rv,QuadraticBezierCurve:Jp,QuadraticBezierCurve3:Zp,SplineCurve:wu});class Cv extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new pc[s.type]().fromJSON(s))}return this}}class Nh extends Cv{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Yp(this.currentPoint.clone(),new _e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Jp(this.currentPoint.clone(),new _e(e,t),new _e(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new Kp(this.currentPoint.clone(),new _e(e,t),new _e(n,s),new _e(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new wu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){const l=new xu(e,t,n,s,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Mu extends Nh{constructor(e){super(e),this.uuid=Ln(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Nh().fromJSON(s))}return this}}function Pv(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Qp(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Uv(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let u=-1/0,f=-1/0;for(let h=t;h<s;h+=t){const d=i[h],g=i[h+1];d<a&&(a=d),g<c&&(c=g),d>u&&(u=d),g>f&&(f=g)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return ko(r,o,t,a,c,l,0),o}function Qp(i,e,t,n,s){let r;if(s===qv(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Fh(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Fh(o/n|0,i[o],i[o+1],r);return r&&br(r,r.next)&&(Io(r),r=r.next),r}function _s(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(br(t,t.next)||Ct(t.prev,t,t.next)===0)){if(Io(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ko(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Bv(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?kv(i,n,s,r):Lv(i)){e.push(c.i,i.i,l.i),Io(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Dv(_s(i),e),ko(i,e,t,n,s,r,2)):o===2&&Iv(i,e,t,n,s,r):ko(_s(i),e,t,n,s,r,1);break}}}function Lv(i){const e=i.prev,t=i,n=i.next;if(Ct(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),f=Math.min(a,c,l),h=Math.max(s,r,o),d=Math.max(a,c,l);let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=d&&so(s,a,r,c,o,l,g.x,g.y)&&Ct(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function kv(i,e,t,n){const s=i.prev,r=i,o=i.next;if(Ct(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,u=s.y,f=r.y,h=o.y,d=Math.min(a,c,l),g=Math.min(u,f,h),b=Math.max(a,c,l),m=Math.max(u,f,h),p=kf(d,g,e,t,n),y=kf(b,m,e,t,n);let x=i.prevZ,v=i.nextZ;for(;x&&x.z>=p&&v&&v.z<=y;){if(x.x>=d&&x.x<=b&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&so(a,u,c,f,l,h,x.x,x.y)&&Ct(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=d&&v.x<=b&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&so(a,u,c,f,l,h,v.x,v.y)&&Ct(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=b&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&so(a,u,c,f,l,h,x.x,x.y)&&Ct(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=b&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&so(a,u,c,f,l,h,v.x,v.y)&&Ct(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Dv(i,e){let t=i;do{const n=t.prev,s=t.next.next;!br(n,s)&&tm(n,t,t.next,s)&&Do(n,s)&&Do(s,n)&&(e.push(n.i,t.i,s.i),Io(t),Io(t.next),t=i=s),t=t.next}while(t!==i);return _s(t)}function Iv(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Vv(o,a)){let c=nm(o,a);o=_s(o,o.next),c=_s(c,c.next),ko(o,e,t,n,s,r,0),ko(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Uv(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Qp(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Gv(l))}s.sort(Nv);for(let r=0;r<s.length;r++)t=Fv(s[r],t);return t}function Nv(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Fv(i,e){const t=Ov(i,e);if(!t)return e;const n=nm(t,i);return _s(n,n.next),_s(t,t.next)}function Ov(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(br(i,t))return t;do{if(br(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&em(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){const f=Math.abs(s-t.y)/(n-t.x);Do(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&zv(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function zv(i,e){return Ct(i.prev,i,e.prev)<0&&Ct(e.next,i,i.next)<0}function Bv(i,e,t,n){let s=i;do s.z===0&&(s.z=kf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Hv(s)}function Hv(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function kf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Gv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function em(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function so(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&em(i,e,t,n,s,r,o,a)}function Vv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Wv(i,e)&&(Do(i,e)&&Do(e,i)&&jv(i,e)&&(Ct(i.prev,i,e.prev)||Ct(i,e.prev,e))||br(i,e)&&Ct(i.prev,i,i.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function br(i,e){return i.x===e.x&&i.y===e.y}function tm(i,e,t,n){const s=Ea(Ct(i,e,t)),r=Ea(Ct(i,e,n)),o=Ea(Ct(t,n,i)),a=Ea(Ct(t,n,e));return!!(s!==r&&o!==a||s===0&&Ta(i,t,e)||r===0&&Ta(i,n,e)||o===0&&Ta(t,i,n)||a===0&&Ta(t,e,n))}function Ta(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ea(i){return i>0?1:i<0?-1:0}function Wv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&tm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Do(i,e){return Ct(i.prev,i,i.next)<0?Ct(i,e,i.next)>=0&&Ct(i,i.prev,e)>=0:Ct(i,e,i.prev)<0||Ct(i,i.next,e)<0}function jv(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function nm(i,e){const t=Df(i.i,i.x,i.y),n=Df(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Fh(i,e,t,n){const s=Df(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Io(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Df(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qv(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Xv{static triangulate(e,t,n=2){return Pv(e,t,n)}}class Js{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Js.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Oh(e),zh(n,e);let o=e.length;t.forEach(Oh);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,zh(n,t[c]);const a=Xv.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Oh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function zh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Sc extends ht{constructor(e=new Mu([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new We(s,3)),this.setAttribute("uv",new We(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:$v;let x,v=!1,w,M,_,C;p&&(x=p.getSpacedPoints(u),v=!0,h=!1,w=p.computeFrenetFrames(u,!1),M=new U,_=new U,C=new U),h||(m=0,d=0,g=0,b=0);const E=a.extractPoints(l);let T=E.shape;const D=E.holes;if(!Js.isClockWise(T)){T=T.reverse();for(let le=0,ae=D.length;le<ae;le++){const re=D[le];Js.isClockWise(re)&&(D[le]=re.reverse())}}function q(le){const re=10000000000000001e-36;let ce=le[0];for(let ee=1;ee<=le.length;ee++){const ne=ee%le.length,me=le[ne],xe=me.x-ce.x,pe=me.y-ce.y,R=xe*xe+pe*pe,S=Math.max(Math.abs(me.x),Math.abs(me.y),Math.abs(ce.x),Math.abs(ce.y)),V=re*S*S;if(R<=V){le.splice(ne,1),ee--;continue}ce=me}}q(T),D.forEach(q);const K=D.length,B=T;for(let le=0;le<K;le++){const ae=D[le];T=T.concat(ae)}function P(le,ae,re){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(ae,re)}const I=T.length;function F(le,ae,re){let ce,ee,ne;const me=le.x-ae.x,xe=le.y-ae.y,pe=re.x-le.x,R=re.y-le.y,S=me*me+xe*xe,V=me*R-xe*pe;if(Math.abs(V)>Number.EPSILON){const Y=Math.sqrt(S),ge=Math.sqrt(pe*pe+R*R),oe=ae.x-xe/Y,Ie=ae.y+me/Y,ye=re.x-R/ge,Re=re.y+pe/ge,ke=((ye-oe)*R-(Re-Ie)*pe)/(me*R-xe*pe);ce=oe+me*ke-le.x,ee=Ie+xe*ke-le.y;const we=ce*ce+ee*ee;if(we<=2)return new _e(ce,ee);ne=Math.sqrt(we/2)}else{let Y=!1;me>Number.EPSILON?pe>Number.EPSILON&&(Y=!0):me<-Number.EPSILON?pe<-Number.EPSILON&&(Y=!0):Math.sign(xe)===Math.sign(R)&&(Y=!0),Y?(ce=-xe,ee=me,ne=Math.sqrt(S)):(ce=me,ee=xe,ne=Math.sqrt(S/2))}return new _e(ce/ne,ee/ne)}const L=[];for(let le=0,ae=B.length,re=ae-1,ce=le+1;le<ae;le++,re++,ce++)re===ae&&(re=0),ce===ae&&(ce=0),L[le]=F(B[le],B[re],B[ce]);const N=[];let W,Q=L.concat();for(let le=0,ae=K;le<ae;le++){const re=D[le];W=[];for(let ce=0,ee=re.length,ne=ee-1,me=ce+1;ce<ee;ce++,ne++,me++)ne===ee&&(ne=0),me===ee&&(me=0),W[ce]=F(re[ce],re[ne],re[me]);N.push(W),Q=Q.concat(W)}let fe;if(m===0)fe=Js.triangulateShape(B,D);else{const le=[],ae=[];for(let re=0;re<m;re++){const ce=re/m,ee=d*Math.cos(ce*Math.PI/2),ne=g*Math.sin(ce*Math.PI/2)+b;for(let me=0,xe=B.length;me<xe;me++){const pe=P(B[me],L[me],ne);X(pe.x,pe.y,-ee),ce===0&&le.push(pe)}for(let me=0,xe=K;me<xe;me++){const pe=D[me];W=N[me];const R=[];for(let S=0,V=pe.length;S<V;S++){const Y=P(pe[S],W[S],ne);X(Y.x,Y.y,-ee),ce===0&&R.push(Y)}ce===0&&ae.push(R)}}fe=Js.triangulateShape(le,ae)}const j=fe.length,ie=g+b;for(let le=0;le<I;le++){const ae=h?P(T[le],Q[le],ie):T[le];v?(_.copy(w.normals[0]).multiplyScalar(ae.x),M.copy(w.binormals[0]).multiplyScalar(ae.y),C.copy(x[0]).add(_).add(M),X(C.x,C.y,C.z)):X(ae.x,ae.y,0)}for(let le=1;le<=u;le++)for(let ae=0;ae<I;ae++){const re=h?P(T[ae],Q[ae],ie):T[ae];v?(_.copy(w.normals[le]).multiplyScalar(re.x),M.copy(w.binormals[le]).multiplyScalar(re.y),C.copy(x[le]).add(_).add(M),X(C.x,C.y,C.z)):X(re.x,re.y,f/u*le)}for(let le=m-1;le>=0;le--){const ae=le/m,re=d*Math.cos(ae*Math.PI/2),ce=g*Math.sin(ae*Math.PI/2)+b;for(let ee=0,ne=B.length;ee<ne;ee++){const me=P(B[ee],L[ee],ce);X(me.x,me.y,f+re)}for(let ee=0,ne=D.length;ee<ne;ee++){const me=D[ee];W=N[ee];for(let xe=0,pe=me.length;xe<pe;xe++){const R=P(me[xe],W[xe],ce);v?X(R.x,R.y+x[u-1].y,x[u-1].x+re):X(R.x,R.y,f+re)}}}O(),H();function O(){const le=s.length/3;if(h){let ae=0,re=I*ae;for(let ce=0;ce<j;ce++){const ee=fe[ce];Z(ee[2]+re,ee[1]+re,ee[0]+re)}ae=u+m*2,re=I*ae;for(let ce=0;ce<j;ce++){const ee=fe[ce];Z(ee[0]+re,ee[1]+re,ee[2]+re)}}else{for(let ae=0;ae<j;ae++){const re=fe[ae];Z(re[2],re[1],re[0])}for(let ae=0;ae<j;ae++){const re=fe[ae];Z(re[0]+I*u,re[1]+I*u,re[2]+I*u)}}n.addGroup(le,s.length/3-le,0)}function H(){const le=s.length/3;let ae=0;se(B,ae),ae+=B.length;for(let re=0,ce=D.length;re<ce;re++){const ee=D[re];se(ee,ae),ae+=ee.length}n.addGroup(le,s.length/3-le,1)}function se(le,ae){let re=le.length;for(;--re>=0;){const ce=re;let ee=re-1;ee<0&&(ee=le.length-1);for(let ne=0,me=u+m*2;ne<me;ne++){const xe=I*ne,pe=I*(ne+1),R=ae+ce+xe,S=ae+ee+xe,V=ae+ee+pe,Y=ae+ce+pe;de(R,S,V,Y)}}}function X(le,ae,re){c.push(le),c.push(ae),c.push(re)}function Z(le,ae,re){Ce(le),Ce(ae),Ce(re);const ce=s.length/3,ee=y.generateTopUV(n,s,ce-3,ce-2,ce-1);k(ee[0]),k(ee[1]),k(ee[2])}function de(le,ae,re,ce){Ce(le),Ce(ae),Ce(ce),Ce(ae),Ce(re),Ce(ce);const ee=s.length/3,ne=y.generateSideWallUV(n,s,ee-6,ee-3,ee-2,ee-1);k(ne[0]),k(ne[1]),k(ne[3]),k(ne[1]),k(ne[2]),k(ne[3])}function Ce(le){s.push(c[le*3+0]),s.push(c[le*3+1]),s.push(c[le*3+2])}function k(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Kv(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new pc[s.type]().fromJSON(s)),new Sc(n,e.options)}}const $v={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new _e(r,o),new _e(a,c),new _e(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],d=e[s*3+1],g=e[s*3+2],b=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new _e(o,1-c),new _e(l,1-f),new _e(h,1-g),new _e(b,1-p)]:[new _e(a,1-c),new _e(u,1-f),new _e(d,1-g),new _e(m,1-p)]}};function Kv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Bo extends bu{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Bo(e.radius,e.detail)}}class Ho extends ht{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=st(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/t,f=new U,h=new _e,d=new U,g=new U,b=new U;let m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,b.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(b.x,b.y,b.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=b.x,d.y+=b.y,d.z+=b.z,d.normalize(),c.push(d.x,d.y,d.z),b.copy(g)}for(let y=0;y<=t;y++){const x=n+y*u*s,v=Math.sin(x),w=Math.cos(x);for(let M=0;M<=e.length-1;M++){f.x=e[M].x*v,f.y=e[M].y,f.z=e[M].x*w,o.push(f.x,f.y,f.z),h.x=y/t,h.y=M/(e.length-1),a.push(h.x,h.y);const _=c[3*M+0]*v,C=c[3*M+1],E=c[3*M+0]*w;l.push(_,C,E)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){const v=x+y*e.length,w=v,M=v+e.length,_=v+e.length+1,C=v+1;r.push(w,M,C),r.push(_,C,M)}this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("uv",new We(a,2)),this.setAttribute("normal",new We(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ho(e.points,e.segments,e.phiStart,e.phiLength)}}class Pn extends ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,f=e/a,h=t/c,d=[],g=[],b=[],m=[];for(let p=0;p<u;p++){const y=p*h-o;for(let x=0;x<l;x++){const v=x*f-r;g.push(v,-y,0),b.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const x=y+l*p,v=y+l*(p+1),w=y+1+l*(p+1),M=y+1+l*p;d.push(x,v,M),d.push(v,w,M)}this.setIndex(d),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(b,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Su extends ht{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],u=[];let f=e;const h=(t-e)/s,d=new U,g=new _e;for(let b=0;b<=s;b++){for(let m=0;m<=n;m++){const p=r+m/n*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}f+=h}for(let b=0;b<s;b++){const m=b*(n+1);for(let p=0;p<n;p++){const y=p+m,x=y,v=y+n+1,w=y+n+2,M=y+1;a.push(x,v,M),a.push(v,w,M)}}this.setIndex(a),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Su(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class xs extends ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],f=new U,h=new U,d=[],g=[],b=[],m=[];for(let p=0;p<=n;p++){const y=[],x=p/n;let v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){const M=w/t;f.x=-e*Math.cos(s+M*r)*Math.sin(o+x*a),f.y=e*Math.cos(o+x*a),f.z=e*Math.sin(s+M*r)*Math.sin(o+x*a),g.push(f.x,f.y,f.z),h.copy(f).normalize(),b.push(h.x,h.y,h.z),m.push(M+v,1-x),y.push(l++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const x=u[p][y+1],v=u[p][y],w=u[p+1][y],M=u[p+1][y+1];(p!==0||o>0)&&d.push(x,v,M),(p!==n-1||c<Math.PI)&&d.push(v,w,M)}this.setIndex(d),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(b,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Go extends ht{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],u=new U,f=new U,h=new U;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const b=g/s*r,m=d/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(b),f.y=(e+t*Math.cos(m))*Math.sin(b),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),u.x=e*Math.cos(b),u.y=e*Math.sin(b),h.subVectors(f,u).normalize(),c.push(h.x,h.y,h.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const b=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,y=(s+1)*d+g;o.push(b,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Go(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Tu extends ht{constructor(e=1,t=.4,n=64,s=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:s,p:r,q:o},n=Math.floor(n),s=Math.floor(s);const a=[],c=[],l=[],u=[],f=new U,h=new U,d=new U,g=new U,b=new U,m=new U,p=new U;for(let x=0;x<=n;++x){const v=x/n*r*Math.PI*2;y(v,r,o,e,d),y(v+.01,r,o,e,g),m.subVectors(g,d),p.addVectors(g,d),b.crossVectors(m,p),p.crossVectors(b,m),b.normalize(),p.normalize();for(let w=0;w<=s;++w){const M=w/s*Math.PI*2,_=-t*Math.cos(M),C=t*Math.sin(M);f.x=d.x+(_*p.x+C*b.x),f.y=d.y+(_*p.y+C*b.y),f.z=d.z+(_*p.z+C*b.z),c.push(f.x,f.y,f.z),h.subVectors(f,d).normalize(),l.push(h.x,h.y,h.z),u.push(x/n),u.push(w/s)}}for(let x=1;x<=n;x++)for(let v=1;v<=s;v++){const w=(s+1)*(x-1)+(v-1),M=(s+1)*x+(v-1),_=(s+1)*x+v,C=(s+1)*(x-1)+v;a.push(w,M,C),a.push(M,_,C)}this.setIndex(a),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(u,2));function y(x,v,w,M,_){const C=Math.cos(x),E=Math.sin(x),T=w/v*x,D=Math.cos(T);_.x=M*(2+D)*.5*C,_.y=M*(2+D)*E*.5,_.z=M*Math.sin(T)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tu(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class Eu extends ht{constructor(e=new Zp(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new U,c=new U,l=new _e;let u=new U;const f=[],h=[],d=[],g=[];b(),this.setIndex(g),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(d,2));function b(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),y(),p()}function m(x){u=e.getPointAt(x/t,u);const v=o.normals[x],w=o.binormals[x];for(let M=0;M<=s;M++){const _=M/s*Math.PI*2,C=Math.sin(_),E=-Math.cos(_);c.x=E*v.x+C*w.x,c.y=E*v.y+C*w.y,c.z=E*v.z+C*w.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let v=1;v<=s;v++){const w=(s+1)*(x-1)+(v-1),M=(s+1)*x+(v-1),_=(s+1)*x+v,C=(s+1)*(x-1)+v;g.push(w,M,C),g.push(M,_,C)}}function y(){for(let x=0;x<=t;x++)for(let v=0;v<=s;v++)l.x=x/t,l.y=v/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Eu(new pc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class _n extends ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kp,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class dn extends _n{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Yv extends ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Jv extends ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Aa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Zv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qv(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Bh(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function im(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}class Vo{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class eb extends Vo{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zu,endingEnd:Zu}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qu:r=e,a=2*t-n;break;case eh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Qu:o=e,c=2*n-t;break;case eh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),b=g*g,m=b*g,p=-h*m+2*h*b-h*g,y=(1+h)*m+(-1.5-2*h)*b+(-.5+h)*g+1,x=(-1-d)*m+(1.5+d)*b+.5*g,v=d*m-d*b;for(let w=0;w!==a;++w)r[w]=p*o[u+w]+y*o[l+w]+x*o[c+w]+v*o[f+w];return r}}class tb extends Vo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*u;return r}}class nb extends Vo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Wn{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Aa(t,this.TimeBufferType),this.values=Aa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Aa(e.times,Array),values:Aa(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nb(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tb(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new eb(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Eo:t=this.InterpolantFactoryMethodDiscrete;break;case Ao:t=this.InterpolantFactoryMethodLinear;break;case Ic:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Eo;case this.InterpolantFactoryMethodLinear:return Ao;case this.InterpolantFactoryMethodSmooth:return Ic}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Zv(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ic,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{const f=a*n,h=f-n,d=f+n;for(let g=0;g!==n;++g){const b=t[f+g];if(b!==t[h+g]||b!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Ao;class Ar extends Wn{constructor(e,t,n){super(e,t,n)}}Ar.prototype.ValueTypeName="bool";Ar.prototype.ValueBufferType=Array;Ar.prototype.DefaultInterpolation=Eo;Ar.prototype.InterpolantFactoryMethodLinear=void 0;Ar.prototype.InterpolantFactoryMethodSmooth=void 0;class sm extends Wn{constructor(e,t,n,s){super(e,t,n,s)}}sm.prototype.ValueTypeName="color";class xr extends Wn{constructor(e,t,n,s){super(e,t,n,s)}}xr.prototype.ValueTypeName="number";class ib extends Vo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t);let l=e*a;for(let u=l+a;l!==u;l+=4)Vn.slerpFlat(r,0,o,l-a,o,l,c);return r}}class yr extends Wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ib(this.times,this.values,this.getValueSize(),e)}}yr.prototype.ValueTypeName="quaternion";yr.prototype.InterpolantFactoryMethodSmooth=void 0;class Rr extends Wn{constructor(e,t,n){super(e,t,n)}}Rr.prototype.ValueTypeName="string";Rr.prototype.ValueBufferType=Array;Rr.prototype.DefaultInterpolation=Eo;Rr.prototype.InterpolantFactoryMethodLinear=void 0;Rr.prototype.InterpolantFactoryMethodSmooth=void 0;class _r extends Wn{constructor(e,t,n,s){super(e,t,n,s)}}_r.prototype.ValueTypeName="vector";class sb{constructor(e="",t=-1,n=[],s=ug){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ln(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(ob(n[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Wn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=Qv(c);c=Bh(c,1,u),l=Bh(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new xr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const f=u[1];let h=s[f];h||(s[f]=h=[]),h.push(l)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(f,h,d,g,b){if(d.length!==0){const m=[],p=[];im(d,m,p,g),m.length!==0&&b.push(new f(h,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let f=0;f<l.length;f++){const h=l[f].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const d={};let g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let b=0;b<h[g].morphTargets.length;b++)d[h[g].morphTargets[b]]=-1;for(const b in d){const m=[],p=[];for(let y=0;y!==h[g].morphTargets.length;++y){const x=h[g];m.push(x.time),p.push(x.morphTarget===b?1:0)}s.push(new xr(".morphTargetInfluence["+b+"]",m,p))}c=d.length*o}else{const d=".bones["+t[f].name+"]";n(_r,d+".position",h,"pos",s),n(yr,d+".quaternion",h,"rot",s),n(_r,d+".scale",h,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function rb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return xr;case"vector":case"vector2":case"vector3":case"vector4":return _r;case"color":return sm;case"quaternion":return yr;case"bool":case"boolean":return Ar;case"string":return Rr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function ob(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=rb(i.type);if(i.times===void 0){const t=[],n=[];im(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Ai={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class ab{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){const f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){const d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const cb=new ab;class Cr{constructor(e){this.manager=e!==void 0?e:cb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Cr.DEFAULT_MATERIAL_NAME="__DEFAULT";const gi={};class lb extends Error{constructor(e,t){super(e),this.response=t}}class rm extends Cr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Ai.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(gi[e]!==void 0){gi[e].push({onLoad:t,onProgress:n,onError:s});return}gi[e]=[],gi[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=gi[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=h?parseInt(h):0,g=d!==0;let b=0;const m=new ReadableStream({start(p){y();function y(){f.read().then(({done:x,value:v})=>{if(x)p.close();else{b+=v.byteLength;const w=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:d});for(let M=0,_=u.length;M<_;M++){const C=u[M];C.onProgress&&C.onProgress(w)}p.enqueue(v),y()}},x=>{p.error(x)})}}});return new Response(m)}else throw new lb(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Ai.add(`file:${e}`,l);const u=gi[e];delete gi[e];for(let f=0,h=u.length;f<h;f++){const d=u[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{const u=gi[e];if(u===void 0)throw this.manager.itemError(e),l;delete gi[e];for(let f=0,h=u.length;f<h;f++){const d=u[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Bs=new WeakMap;class fb extends Cr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Ai.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=Bs.get(o);f===void 0&&(f=[],Bs.set(o,f)),f.push({onLoad:t,onError:s})}return o}const a=Co("img");function c(){u(),t&&t(this);const f=Bs.get(this)||[];for(let h=0;h<f.length;h++){const d=f[h];d.onLoad&&d.onLoad(this)}Bs.delete(this),r.manager.itemEnd(e)}function l(f){u(),s&&s(f),Ai.remove(`image:${e}`);const h=Bs.get(this)||[];for(let d=0;d<h.length;d++){const g=h[d];g.onError&&g.onError(f)}Bs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ai.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}}class Tc extends Cr{constructor(e){super(e)}load(e,t,n,s){const r=new Ut,o=new fb(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Au extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const ll=new Qe,Hh=new U,Gh=new U;class Ru{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new du,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Hh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hh),Gh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gh),t.updateMatrixWorld(),ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ll,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ll)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class ub extends Ru{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=mr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class hb extends Au{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ub}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Vh=new Qe,Gr=new U,fl=new U;class db extends Ru{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _e(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Gr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Gr),fl.copy(n.position),fl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(fl),n.updateMatrixWorld(),s.makeTranslation(-Gr.x,-Gr.y,-Gr.z),Vh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vh,n.coordinateSystem,n.reversedDepth)}}class pb extends Au{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new db}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Ec extends Bp{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class mb extends Ru{constructor(){super(new Ec(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class om extends Au{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new mb}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class po{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Wo extends ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const ul=new WeakMap;class gb extends Cr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Ai.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(ul.has(o)===!0)s&&s(ul.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ai.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),ul.set(c,l),Ai.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ai.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class vb extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class bb{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Cu="\\[\\]\\.:\\/",xb=new RegExp("["+Cu+"]","g"),Pu="[^"+Cu+"]",yb="[^"+Cu.replace("\\.","")+"]",_b=/((?:WC+[\/:])*)/.source.replace("WC",Pu),wb=/(WCOD+)?/.source.replace("WCOD",yb),Mb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pu),Sb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pu),Tb=new RegExp("^"+_b+wb+Mb+Sb+"$"),Eb=["material","materials","bones","map"];class Ab{constructor(e,t,n){const s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class gt{constructor(e,t,n){this.path=t,this.parsedPath=n||gt.parseTrackName(t),this.node=gt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new gt.Composite(e,t,n):new gt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xb,"")}static parseTrackName(e){const t=Tb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Eb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=gt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[s];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}gt.Composite=Ab;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Wh(i,e,t,n){const s=Rb(n);switch(t){case Rp:return i*e;case Oo:return i*e/s.components*s.byteLength;case su:return i*e/s.components*s.byteLength;case Pp:return i*e*2/s.components*s.byteLength;case ru:return i*e*2/s.components*s.byteLength;case Cp:return i*e*3/s.components*s.byteLength;case xn:return i*e*4/s.components*s.byteLength;case ou:return i*e*4/s.components*s.byteLength;case qa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $a:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tf:case sf:return Math.max(i,16)*Math.max(e,8)/4;case ef:case nf:return Math.max(i,8)*Math.max(e,8)/2;case rf:case of:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case af:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lf:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ff:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case uf:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case hf:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case df:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pf:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case mf:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case gf:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vf:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bf:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xf:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case yf:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _f:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wf:case Mf:case Sf:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Tf:case Ef:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Af:case Rf:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rb(i){switch(i){case Gn:case Sp:return{byteLength:1,components:1};case wo:case Tp:case Hn:return{byteLength:2,components:1};case nu:case iu:return{byteLength:2,components:4};case ts:case tu:case Bn:return{byteLength:4,components:1};case Ep:case Ap:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:eu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=eu);function am(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Cb(i){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const u=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<f.length;d++){const g=f[h],b=f[d];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++h,f[h]=b)}f.length=h+1;for(let d=0,g=f.length;d<g;d++){const b=f[d];i.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Pb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lb=`#ifdef USE_ALPHAHASH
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
#endif`,kb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Db=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ib=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ub=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nb=`#ifdef USE_AOMAP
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
#endif`,Fb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ob=`#ifdef USE_BATCHING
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
#endif`,zb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vb=`#ifdef USE_IRIDESCENCE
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
#endif`,Wb=`#ifdef USE_BUMPMAP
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
#endif`,jb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$b=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qb=`#define PI 3.141592653589793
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
} // validated`,ex=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tx=`vec3 transformedNormal = objectNormal;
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
#endif`,nx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ox="gl_FragColor = linearToOutputTexel( gl_FragColor );",ax=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cx=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hx=`#ifdef USE_ENVMAP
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
#endif`,dx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,px=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vx=`#ifdef USE_GRADIENTMAP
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
}`,bx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_x=`uniform bool receiveShadow;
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
#endif`,wx=`#ifdef USE_ENVMAP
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
#endif`,Mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ax=`PhysicalMaterial material;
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
#endif`,Rx=`struct PhysicalMaterial {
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
}`,Cx=`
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
#endif`,Px=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zx=`#if defined( USE_POINTS_UV )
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
#endif`,Bx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jx=`#ifdef USE_MORPHTARGETS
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
#endif`,qx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$x=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zx=`#ifdef USE_NORMALMAP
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
#endif`,Qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p1=`float getShadowMask() {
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
}`,m1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g1=`#ifdef USE_SKINNING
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
#endif`,v1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b1=`#ifdef USE_SKINNING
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
#endif`,x1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,M1=`#ifdef USE_TRANSMISSION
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
#endif`,S1=`#ifdef USE_TRANSMISSION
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const C1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P1=`uniform sampler2D t2D;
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U1=`#include <common>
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
}`,N1=`#if DEPTH_PACKING == 3200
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
}`,F1=`#define DISTANCE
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
}`,O1=`#define DISTANCE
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
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`uniform float scale;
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
}`,G1=`uniform vec3 diffuse;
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
}`,V1=`#include <common>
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
}`,W1=`uniform vec3 diffuse;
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
}`,j1=`#define LAMBERT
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
}`,q1=`#define LAMBERT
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
}`,X1=`#define MATCAP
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
}`,$1=`#define MATCAP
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
}`,K1=`#define NORMAL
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
}`,Y1=`#define NORMAL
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
}`,J1=`#define PHONG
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
}`,Z1=`#define PHONG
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
}`,Q1=`#define STANDARD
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
}`,ey=`#define STANDARD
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
}`,ty=`#define TOON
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
}`,ny=`#define TOON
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
}`,iy=`uniform float size;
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
}`,sy=`uniform vec3 diffuse;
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
}`,ry=`#include <common>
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
}`,oy=`uniform vec3 color;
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
}`,ay=`uniform float rotation;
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
}`,cy=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Pb,alphahash_pars_fragment:Lb,alphamap_fragment:kb,alphamap_pars_fragment:Db,alphatest_fragment:Ib,alphatest_pars_fragment:Ub,aomap_fragment:Nb,aomap_pars_fragment:Fb,batching_pars_vertex:Ob,batching_vertex:zb,begin_vertex:Bb,beginnormal_vertex:Hb,bsdfs:Gb,iridescence_fragment:Vb,bumpmap_pars_fragment:Wb,clipping_planes_fragment:jb,clipping_planes_pars_fragment:qb,clipping_planes_pars_vertex:Xb,clipping_planes_vertex:$b,color_fragment:Kb,color_pars_fragment:Yb,color_pars_vertex:Jb,color_vertex:Zb,common:Qb,cube_uv_reflection_fragment:ex,defaultnormal_vertex:tx,displacementmap_pars_vertex:nx,displacementmap_vertex:ix,emissivemap_fragment:sx,emissivemap_pars_fragment:rx,colorspace_fragment:ox,colorspace_pars_fragment:ax,envmap_fragment:cx,envmap_common_pars_fragment:lx,envmap_pars_fragment:fx,envmap_pars_vertex:ux,envmap_physical_pars_fragment:wx,envmap_vertex:hx,fog_vertex:dx,fog_pars_vertex:px,fog_fragment:mx,fog_pars_fragment:gx,gradientmap_pars_fragment:vx,lightmap_pars_fragment:bx,lights_lambert_fragment:xx,lights_lambert_pars_fragment:yx,lights_pars_begin:_x,lights_toon_fragment:Mx,lights_toon_pars_fragment:Sx,lights_phong_fragment:Tx,lights_phong_pars_fragment:Ex,lights_physical_fragment:Ax,lights_physical_pars_fragment:Rx,lights_fragment_begin:Cx,lights_fragment_maps:Px,lights_fragment_end:Lx,logdepthbuf_fragment:kx,logdepthbuf_pars_fragment:Dx,logdepthbuf_pars_vertex:Ix,logdepthbuf_vertex:Ux,map_fragment:Nx,map_pars_fragment:Fx,map_particle_fragment:Ox,map_particle_pars_fragment:zx,metalnessmap_fragment:Bx,metalnessmap_pars_fragment:Hx,morphinstance_vertex:Gx,morphcolor_vertex:Vx,morphnormal_vertex:Wx,morphtarget_pars_vertex:jx,morphtarget_vertex:qx,normal_fragment_begin:Xx,normal_fragment_maps:$x,normal_pars_fragment:Kx,normal_pars_vertex:Yx,normal_vertex:Jx,normalmap_pars_fragment:Zx,clearcoat_normal_fragment_begin:Qx,clearcoat_normal_fragment_maps:e1,clearcoat_pars_fragment:t1,iridescence_pars_fragment:n1,opaque_fragment:i1,packing:s1,premultiplied_alpha_fragment:r1,project_vertex:o1,dithering_fragment:a1,dithering_pars_fragment:c1,roughnessmap_fragment:l1,roughnessmap_pars_fragment:f1,shadowmap_pars_fragment:u1,shadowmap_pars_vertex:h1,shadowmap_vertex:d1,shadowmask_pars_fragment:p1,skinbase_vertex:m1,skinning_pars_vertex:g1,skinning_vertex:v1,skinnormal_vertex:b1,specularmap_fragment:x1,specularmap_pars_fragment:y1,tonemapping_fragment:_1,tonemapping_pars_fragment:w1,transmission_fragment:M1,transmission_pars_fragment:S1,uv_pars_fragment:T1,uv_pars_vertex:E1,uv_vertex:A1,worldpos_vertex:R1,background_vert:C1,background_frag:P1,backgroundCube_vert:L1,backgroundCube_frag:k1,cube_vert:D1,cube_frag:I1,depth_vert:U1,depth_frag:N1,distanceRGBA_vert:F1,distanceRGBA_frag:O1,equirect_vert:z1,equirect_frag:B1,linedashed_vert:H1,linedashed_frag:G1,meshbasic_vert:V1,meshbasic_frag:W1,meshlambert_vert:j1,meshlambert_frag:q1,meshmatcap_vert:X1,meshmatcap_frag:$1,meshnormal_vert:K1,meshnormal_frag:Y1,meshphong_vert:J1,meshphong_frag:Z1,meshphysical_vert:Q1,meshphysical_frag:ey,meshtoon_vert:ty,meshtoon_frag:ny,points_vert:iy,points_frag:sy,shadow_vert:ry,shadow_frag:oy,sprite_vert:ay,sprite_frag:cy},Ne={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Jn={basic:{uniforms:en([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:en([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Te(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:en([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:en([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:en([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Te(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:en([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:en([Ne.points,Ne.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:en([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:en([Ne.common,Ne.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:en([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:en([Ne.sprite,Ne.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:en([Ne.common,Ne.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:en([Ne.lights,Ne.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Jn.physical={uniforms:en([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const Ra={r:0,b:0,g:0},as=new oi,ly=new Qe;function fy(i,e,t,n,s,r,o){const a=new Te(0);let c=r===!0?0:1,l,u,f=null,h=0,d=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function b(x){let v=!1;const w=g(x);w===null?p(a,c):w&&w.isColor&&(p(w,1),v=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,v){const w=g(v);w&&(w.isCubeTexture||w.mapping===_c)?(u===void 0&&(u=new nt(new zo(1,1,1),new dt({name:"BackgroundCubeMaterial",uniforms:gr(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,_,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),as.copy(v.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ly.makeRotationFromEuler(as)),u.material.toneMapped=ct.getTransfer(w.colorSpace)!==bt,(f!==w||h!==w.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=w,h=w.version,d=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new nt(new Pn(2,2),new dt({name:"BackgroundMaterial",uniforms:gr(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ct.getTransfer(w.colorSpace)!==bt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||h!==w.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=w,h=w.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,v){x.getRGB(Ra,zp(i)),n.buffers.color.setClear(Ra.r,Ra.g,Ra.b,v,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(a,c)},render:b,addToRenderList:m,dispose:y}}function uy(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,o=!1;function a(T,D,z,q,K){let B=!1;const P=f(q,z,D);r!==P&&(r=P,l(r.object)),B=d(T,q,z,K),B&&g(T,q,z,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(T,D,z,q),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function c(){return i.createVertexArray()}function l(T){return i.bindVertexArray(T)}function u(T){return i.deleteVertexArray(T)}function f(T,D,z){const q=z.wireframe===!0;let K=n[T.id];K===void 0&&(K={},n[T.id]=K);let B=K[D.id];B===void 0&&(B={},K[D.id]=B);let P=B[q];return P===void 0&&(P=h(c()),B[q]=P),P}function h(T){const D=[],z=[],q=[];for(let K=0;K<t;K++)D[K]=0,z[K]=0,q[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:q,object:T,attributes:{},index:null}}function d(T,D,z,q){const K=r.attributes,B=D.attributes;let P=0;const I=z.getAttributes();for(const F in I)if(I[F].location>=0){const N=K[F];let W=B[F];if(W===void 0&&(F==="instanceMatrix"&&T.instanceMatrix&&(W=T.instanceMatrix),F==="instanceColor"&&T.instanceColor&&(W=T.instanceColor)),N===void 0||N.attribute!==W||W&&N.data!==W.data)return!0;P++}return r.attributesNum!==P||r.index!==q}function g(T,D,z,q){const K={},B=D.attributes;let P=0;const I=z.getAttributes();for(const F in I)if(I[F].location>=0){let N=B[F];N===void 0&&(F==="instanceMatrix"&&T.instanceMatrix&&(N=T.instanceMatrix),F==="instanceColor"&&T.instanceColor&&(N=T.instanceColor));const W={};W.attribute=N,N&&N.data&&(W.data=N.data),K[F]=W,P++}r.attributes=K,r.attributesNum=P,r.index=q}function b(){const T=r.newAttributes;for(let D=0,z=T.length;D<z;D++)T[D]=0}function m(T){p(T,0)}function p(T,D){const z=r.newAttributes,q=r.enabledAttributes,K=r.attributeDivisors;z[T]=1,q[T]===0&&(i.enableVertexAttribArray(T),q[T]=1),K[T]!==D&&(i.vertexAttribDivisor(T,D),K[T]=D)}function y(){const T=r.newAttributes,D=r.enabledAttributes;for(let z=0,q=D.length;z<q;z++)D[z]!==T[z]&&(i.disableVertexAttribArray(z),D[z]=0)}function x(T,D,z,q,K,B,P){P===!0?i.vertexAttribIPointer(T,D,z,K,B):i.vertexAttribPointer(T,D,z,q,K,B)}function v(T,D,z,q){b();const K=q.attributes,B=z.getAttributes(),P=D.defaultAttributeValues;for(const I in B){const F=B[I];if(F.location>=0){let L=K[I];if(L===void 0&&(I==="instanceMatrix"&&T.instanceMatrix&&(L=T.instanceMatrix),I==="instanceColor"&&T.instanceColor&&(L=T.instanceColor)),L!==void 0){const N=L.normalized,W=L.itemSize,Q=e.get(L);if(Q===void 0)continue;const fe=Q.buffer,j=Q.type,ie=Q.bytesPerElement,O=j===i.INT||j===i.UNSIGNED_INT||L.gpuType===tu;if(L.isInterleavedBufferAttribute){const H=L.data,se=H.stride,X=L.offset;if(H.isInstancedInterleavedBuffer){for(let Z=0;Z<F.locationSize;Z++)p(F.location+Z,H.meshPerAttribute);T.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Z=0;Z<F.locationSize;Z++)m(F.location+Z);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let Z=0;Z<F.locationSize;Z++)x(F.location+Z,W/F.locationSize,j,N,se*ie,(X+W/F.locationSize*Z)*ie,O)}else{if(L.isInstancedBufferAttribute){for(let H=0;H<F.locationSize;H++)p(F.location+H,L.meshPerAttribute);T.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let H=0;H<F.locationSize;H++)m(F.location+H);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let H=0;H<F.locationSize;H++)x(F.location+H,W/F.locationSize,j,N,W*ie,W/F.locationSize*H*ie,O)}}else if(P!==void 0){const N=P[I];if(N!==void 0)switch(N.length){case 2:i.vertexAttrib2fv(F.location,N);break;case 3:i.vertexAttrib3fv(F.location,N);break;case 4:i.vertexAttrib4fv(F.location,N);break;default:i.vertexAttrib1fv(F.location,N)}}}}y()}function w(){C();for(const T in n){const D=n[T];for(const z in D){const q=D[z];for(const K in q)u(q[K].object),delete q[K];delete D[z]}delete n[T]}}function M(T){if(n[T.id]===void 0)return;const D=n[T.id];for(const z in D){const q=D[z];for(const K in q)u(q[K].object),delete q[K];delete D[z]}delete n[T.id]}function _(T){for(const D in n){const z=n[D];if(z[T.id]===void 0)continue;const q=z[T.id];for(const K in q)u(q[K].object),delete q[K];delete z[T.id]}}function C(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfProgram:_,initAttributes:b,enableAttribute:m,disableUnusedAttributes:y}}function hy(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let d=0;for(let g=0;g<f;g++)d+=u[g];t.update(d,n,1)}function c(l,u,f,h){if(f===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let g=0;for(let b=0;b<f;b++)g+=u[b]*h[b];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function dy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==xn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const C=_===Hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Gn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==Bn&&!C)}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:w,maxSamples:M}}function py(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new ms,a=new it,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){const g=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{const y=r?0:n,x=y*4;let v=p.clippingState||null;c.value=v,v=u(g,h,x,d);for(let w=0;w!==x;++w)v[w]=t[w];p.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,g){const b=f!==null?f.length:0;let m=null;if(b!==0){if(m=c.value,g!==!0||m===null){const p=d+b*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=d;x!==b;++x,v+=4)o.copy(f[x]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function my(i){let e=new WeakMap;function t(o,a){return a===Zl?o.mapping=dr:a===Ql&&(o.mapping=pr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Zl||a===Ql)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new cv(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Zs=4,jh=[.125,.215,.35,.446,.526,.582],bs=20,hl=new Ec,qh=new Te;let dl=null,pl=0,ml=0,gl=!1;const gs=(1+Math.sqrt(5))/2,Hs=1/gs,Xh=[new U(-gs,Hs,0),new U(gs,Hs,0),new U(-Hs,0,gs),new U(Hs,0,gs),new U(0,gs,-Hs),new U(0,gs,Hs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],gy=new U;class If{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=gy}=r;dl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(dl,pl,ml),this._renderer.xr.enabled=gl,e.scissorTest=!1,Ca(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===dr||e.mapping===pr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),dl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:Hn,format:xn,colorSpace:rn,depthBuffer:!1},s=$h(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$h(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vy(r)),this._blurMaterial=by(r,e,t)}return s}_compileMaterial(e){const t=new nt(this._lodPlanes[0],e);this._renderer.compile(t,hl)}_sceneToCubeUV(e,t,n,s,r){const c=new tn(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(qh),f.toneMapping=Zi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const b=new It({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),m=new nt(new zo,b);let p=!1;const y=e.background;y?y.isColor&&(b.color.copy(y),e.background=null,p=!0):(b.color.copy(qh),p=!0);for(let x=0;x<6;x++){const v=x%3;v===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[x],r.y,r.z)):v===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[x]));const w=this._cubeSize;Ca(s,v*w,x>2?w:0,w,w),f.setRenderTarget(s),p&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=h,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===dr||e.mapping===pr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new nt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Ca(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,hl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Xh[(s-r-1)%Xh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new nt(this._lodPlanes[s],l),h=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*bs-1),b=r/g,m=isFinite(r)?1+Math.floor(u*b):bs;m>bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bs}`);const p=[];let y=0;for(let _=0;_<bs;++_){const C=_/b,E=Math.exp(-C*C/2);p.push(E),_===0?y+=E:_<m&&(y+=2*E)}for(let _=0;_<p.length;_++)p[_]=p[_]/y;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:x}=this;h.dTheta.value=g,h.mipInt.value=x-n;const v=this._sizeLods[s],w=3*v*(s>x-Zs?s-x+Zs:0),M=4*(this._cubeSize-v);Ca(t,w,M,3*v,2*v),c.setRenderTarget(t),c.render(f,hl)}}function vy(i){const e=[],t=[],n=[];let s=i;const r=i-Zs+1+jh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Zs?c=jh[o-i+Zs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,g=6,b=3,m=2,p=1,y=new Float32Array(b*g*d),x=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let M=0;M<d;M++){const _=M%3*2/3-1,C=M>2?0:-1,E=[_,C,0,_+2/3,C,0,_+2/3,C+1,0,_,C,0,_+2/3,C+1,0,_,C+1,0];y.set(E,b*g*M),x.set(h,m*g*M);const T=[M,M,M,M,M,M];v.set(T,p*g*M)}const w=new ht;w.setAttribute("position",new Mt(y,b)),w.setAttribute("uv",new Mt(x,m)),w.setAttribute("faceIndex",new Mt(v,p)),e.push(w),s>Zs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function $h(i,e,t){const n=new yn(i,e,t);return n.texture.mapping=_c,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ca(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function by(i,e,t){const n=new Float32Array(bs),s=new U(0,1,0);return new dt({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Kh(){return new dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Yh(){return new dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Lu(){return`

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
	`}function xy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Zl||c===Ql,u=c===dr||c===pr;if(l||u){let f=e.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new If(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new If(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function yy(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Po("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function _y(i,e,t,n){const s={},r=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete s[h.id];const d=r.get(h);d&&(e.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function c(f){const h=f.attributes;for(const d in h)e.update(h[d],i.ARRAY_BUFFER)}function l(f){const h=[],d=f.index,g=f.attributes.position;let b=0;if(d!==null){const y=d.array;b=d.version;for(let x=0,v=y.length;x<v;x+=3){const w=y[x+0],M=y[x+1],_=y[x+2];h.push(w,M,M,_,_,w)}}else if(g!==void 0){const y=g.array;b=g.version;for(let x=0,v=y.length/3-1;x<v;x+=3){const w=x+0,M=x+1,_=x+2;h.push(w,M,M,_,_,w)}}else return;const m=new(Ip(h)?Op:Fp)(h,1);m.version=b;const p=r.get(f);p&&e.remove(p),r.set(f,m)}function u(f){const h=r.get(f);if(h){const d=f.index;d!==null&&h.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function wy(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function l(h,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,h*o,g),t.update(d,n,g))}function u(h,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function f(h,d,g,b){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)l(h[p]/o,d[p],b[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,h,0,b,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*b[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function My(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Sy(i,e,t){const n=new WeakMap,s=new ot;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==f){let E=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;d===!0&&(x=1),g===!0&&(x=2),b===!0&&(x=3);let v=a.attributes.position.count*x,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const M=new Float32Array(v*w*4*f),_=new lu(M,v,w,f);_.type=Bn,_.needsUpdate=!0;const C=x*4;for(let T=0;T<f;T++){const D=m[T],z=p[T],q=y[T],K=v*w*4*T;for(let B=0;B<D.count;B++){const P=B*C;d===!0&&(s.fromBufferAttribute(D,B),M[K+P+0]=s.x,M[K+P+1]=s.y,M[K+P+2]=s.z,M[K+P+3]=0),g===!0&&(s.fromBufferAttribute(z,B),M[K+P+4]=s.x,M[K+P+5]=s.y,M[K+P+6]=s.z,M[K+P+7]=0),b===!0&&(s.fromBufferAttribute(q,B),M[K+P+8]=s.x,M[K+P+9]=s.y,M[K+P+10]=s.z,M[K+P+11]=q.itemSize===4?s.w:1)}}h={count:f,texture:_,size:new _e(v,w)},n.set(a,h),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let b=0;b<l.length;b++)d+=l[b];const g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Ty(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,f=e.get(c,u);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return f}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const cm=new Ut,Jh=new gu(1,1),lm=new lu,fm=new qg,um=new Hp,Zh=[],Qh=[],ed=new Float32Array(16),td=new Float32Array(9),nd=new Float32Array(4);function Pr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Zh[s];if(r===void 0&&(r=new Float32Array(s),Zh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ac(i,e){let t=Qh[e];t===void 0&&(t=new Int32Array(e),Qh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ey(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ay(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function Ry(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function Cy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function Py(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;nd.set(n),i.uniformMatrix2fv(this.addr,!1,nd),Ft(t,n)}}function Ly(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;td.set(n),i.uniformMatrix3fv(this.addr,!1,td),Ft(t,n)}}function ky(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;ed.set(n),i.uniformMatrix4fv(this.addr,!1,ed),Ft(t,n)}}function Dy(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Iy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function Uy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function Ny(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function Fy(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Oy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function zy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function By(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function Hy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Jh.compareFunction=Dp,r=Jh):r=cm,t.setTexture2D(e||r,s)}function Gy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||fm,s)}function Vy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||um,s)}function Wy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||lm,s)}function jy(i){switch(i){case 5126:return Ey;case 35664:return Ay;case 35665:return Ry;case 35666:return Cy;case 35674:return Py;case 35675:return Ly;case 35676:return ky;case 5124:case 35670:return Dy;case 35667:case 35671:return Iy;case 35668:case 35672:return Uy;case 35669:case 35673:return Ny;case 5125:return Fy;case 36294:return Oy;case 36295:return zy;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return Hy;case 35679:case 36299:case 36307:return Gy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Wy}}function qy(i,e){i.uniform1fv(this.addr,e)}function Xy(i,e){const t=Pr(e,this.size,2);i.uniform2fv(this.addr,t)}function $y(i,e){const t=Pr(e,this.size,3);i.uniform3fv(this.addr,t)}function Ky(i,e){const t=Pr(e,this.size,4);i.uniform4fv(this.addr,t)}function Yy(i,e){const t=Pr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jy(i,e){const t=Pr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Zy(i,e){const t=Pr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Qy(i,e){i.uniform1iv(this.addr,e)}function e_(i,e){i.uniform2iv(this.addr,e)}function t_(i,e){i.uniform3iv(this.addr,e)}function n_(i,e){i.uniform4iv(this.addr,e)}function i_(i,e){i.uniform1uiv(this.addr,e)}function s_(i,e){i.uniform2uiv(this.addr,e)}function r_(i,e){i.uniform3uiv(this.addr,e)}function o_(i,e){i.uniform4uiv(this.addr,e)}function a_(i,e,t){const n=this.cache,s=e.length,r=Ac(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||cm,r[o])}function c_(i,e,t){const n=this.cache,s=e.length,r=Ac(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||fm,r[o])}function l_(i,e,t){const n=this.cache,s=e.length,r=Ac(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||um,r[o])}function f_(i,e,t){const n=this.cache,s=e.length,r=Ac(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||lm,r[o])}function u_(i){switch(i){case 5126:return qy;case 35664:return Xy;case 35665:return $y;case 35666:return Ky;case 35674:return Yy;case 35675:return Jy;case 35676:return Zy;case 5124:case 35670:return Qy;case 35667:case 35671:return e_;case 35668:case 35672:return t_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return f_}}class h_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jy(t.type)}}class d_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=u_(t.type)}}class p_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const vl=/(\w+)(\])?(\[|\.)?/g;function id(i,e){i.seq.push(e),i.map[e.id]=e}function m_(i,e,t){const n=i.name,s=n.length;for(vl.lastIndex=0;;){const r=vl.exec(n),o=vl.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){id(t,l===void 0?new h_(a,i,e):new d_(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new p_(a),id(t,f)),t=f}}}class Ya{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);m_(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function sd(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const g_=37297;let v_=0;function b_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const rd=new it;function x_(i){ct._getMatrix(rd,ct.workingColorSpace,i);const e=`mat3( ${rd.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case lc:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function od(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+b_(i.getShaderSource(e),a)}else return r}function y_(i,e){const t=x_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function __(i,e){let t;switch(e){case ig:t="Linear";break;case sg:t="Reinhard";break;case rg:t="Cineon";break;case og:t="ACESFilmic";break;case ag:t="AgX";break;case cg:t="Neutral";break;case _p:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Pa=new U;function w_(){ct.getLuminanceCoefficients(Pa);const i=Pa.x.toFixed(4),e=Pa.y.toFixed(4),t=Pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function S_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function T_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ro(i){return i!==""}function ad(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function cd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const E_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uf(i){return i.replace(E_,R_)}const A_=new Map;function R_(i,e){let t=Ze[e];if(t===void 0){const n=A_.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Uf(t)}const C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ld(i){return i.replace(C_,P_)}function P_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function L_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bp?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===xp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function k_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case dr:case pr:e="ENVMAP_TYPE_CUBE";break;case _c:e="ENVMAP_TYPE_CUBE_UV";break}return e}function D_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===pr&&(e="ENVMAP_MODE_REFRACTION"),e}function I_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case yp:e="ENVMAP_BLENDING_MULTIPLY";break;case tg:e="ENVMAP_BLENDING_MIX";break;case ng:e="ENVMAP_BLENDING_ADD";break}return e}function U_(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function N_(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=L_(t),l=k_(t),u=D_(t),f=I_(t),h=U_(t),d=M_(t),g=S_(r),b=s.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ro).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ro).join(`
`),p.length>0&&(p+=`
`)):(m=[fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),p=[fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Zi?__("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,y_("linearToOutputTexel",t.outputColorSpace),w_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),o=Uf(o),o=ad(o,t),o=cd(o,t),a=Uf(a),a=ad(a,t),a=cd(a,t),o=ld(o),a=ld(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+m+o,v=y+p+a,w=sd(s,s.VERTEX_SHADER,x),M=sd(s,s.FRAGMENT_SHADER,v);s.attachShader(b,w),s.attachShader(b,M),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function _(D){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(b)||"",q=s.getShaderInfoLog(w)||"",K=s.getShaderInfoLog(M)||"",B=z.trim(),P=q.trim(),I=K.trim();let F=!0,L=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,w,M);else{const N=od(s,w,"vertex"),W=od(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+B+`
`+N+`
`+W)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(P===""||I==="")&&(L=!1);L&&(D.diagnostics={runnable:F,programLog:B,vertexShader:{log:P,prefix:m},fragmentShader:{log:I,prefix:p}})}s.deleteShader(w),s.deleteShader(M),C=new Ya(s,b),E=T_(s,b)}let C;this.getUniforms=function(){return C===void 0&&_(this),C};let E;this.getAttributes=function(){return E===void 0&&_(this),E};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(b,g_)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=v_++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=w,this.fragmentShader=M,this}let F_=0;class O_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new z_(e),t.set(e,n)),n}}class z_{constructor(e){this.id=F_++,this.code=e,this.usedTimes=0}}function B_(i,e,t,n,s,r,o){const a=new Up,c=new O_,l=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,T,D,z,q){const K=z.fog,B=q.geometry,P=E.isMeshStandardMaterial?z.environment:null,I=(E.isMeshStandardMaterial?t:e).get(E.envMap||P),F=I&&I.mapping===_c?I.image.height:null,L=g[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const N=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,W=N!==void 0?N.length:0;let Q=0;B.morphAttributes.position!==void 0&&(Q=1),B.morphAttributes.normal!==void 0&&(Q=2),B.morphAttributes.color!==void 0&&(Q=3);let fe,j,ie,O;if(L){const et=Jn[L];fe=et.vertexShader,j=et.fragmentShader}else fe=E.vertexShader,j=E.fragmentShader,c.update(E),ie=c.getVertexShaderID(E),O=c.getFragmentShaderID(E);const H=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),X=q.isInstancedMesh===!0,Z=q.isBatchedMesh===!0,de=!!E.map,Ce=!!E.matcap,k=!!I,le=!!E.aoMap,ae=!!E.lightMap,re=!!E.bumpMap,ce=!!E.normalMap,ee=!!E.displacementMap,ne=!!E.emissiveMap,me=!!E.metalnessMap,xe=!!E.roughnessMap,pe=E.anisotropy>0,R=E.clearcoat>0,S=E.dispersion>0,V=E.iridescence>0,Y=E.sheen>0,ge=E.transmission>0,oe=pe&&!!E.anisotropyMap,Ie=R&&!!E.clearcoatMap,ye=R&&!!E.clearcoatNormalMap,Re=R&&!!E.clearcoatRoughnessMap,ke=V&&!!E.iridescenceMap,we=V&&!!E.iridescenceThicknessMap,Ee=Y&&!!E.sheenColorMap,He=Y&&!!E.sheenRoughnessMap,Be=!!E.specularMap,De=!!E.specularColorMap,Ye=!!E.specularIntensityMap,G=ge&&!!E.transmissionMap,Se=ge&&!!E.thicknessMap,Pe=!!E.gradientMap,Ue=!!E.alphaMap,Me=E.alphaTest>0,be=!!E.alphaHash,Oe=!!E.extensions;let qe=Zi;E.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(qe=i.toneMapping);const lt={shaderID:L,shaderType:E.type,shaderName:E.name,vertexShader:fe,fragmentShader:j,defines:E.defines,customVertexShaderID:ie,customFragmentShaderID:O,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Z,batchingColor:Z&&q._colorsTexture!==null,instancing:X,instancingColor:X&&q.instanceColor!==null,instancingMorph:X&&q.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:rn,alphaToCoverage:!!E.alphaToCoverage,map:de,matcap:Ce,envMap:k,envMapMode:k&&I.mapping,envMapCubeUVHeight:F,aoMap:le,lightMap:ae,bumpMap:re,normalMap:ce,displacementMap:h&&ee,emissiveMap:ne,normalMapObjectSpace:ce&&E.normalMapType===mg,normalMapTangentSpace:ce&&E.normalMapType===kp,metalnessMap:me,roughnessMap:xe,anisotropy:pe,anisotropyMap:oe,clearcoat:R,clearcoatMap:Ie,clearcoatNormalMap:ye,clearcoatRoughnessMap:Re,dispersion:S,iridescence:V,iridescenceMap:ke,iridescenceThicknessMap:we,sheen:Y,sheenColorMap:Ee,sheenRoughnessMap:He,specularMap:Be,specularColorMap:De,specularIntensityMap:Ye,transmission:ge,transmissionMap:G,thicknessMap:Se,gradientMap:Pe,opaque:E.transparent===!1&&E.blending===rr&&E.alphaToCoverage===!1,alphaMap:Ue,alphaTest:Me,alphaHash:be,combine:E.combine,mapUv:de&&b(E.map.channel),aoMapUv:le&&b(E.aoMap.channel),lightMapUv:ae&&b(E.lightMap.channel),bumpMapUv:re&&b(E.bumpMap.channel),normalMapUv:ce&&b(E.normalMap.channel),displacementMapUv:ee&&b(E.displacementMap.channel),emissiveMapUv:ne&&b(E.emissiveMap.channel),metalnessMapUv:me&&b(E.metalnessMap.channel),roughnessMapUv:xe&&b(E.roughnessMap.channel),anisotropyMapUv:oe&&b(E.anisotropyMap.channel),clearcoatMapUv:Ie&&b(E.clearcoatMap.channel),clearcoatNormalMapUv:ye&&b(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&b(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&b(E.iridescenceMap.channel),iridescenceThicknessMapUv:we&&b(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&b(E.sheenColorMap.channel),sheenRoughnessMapUv:He&&b(E.sheenRoughnessMap.channel),specularMapUv:Be&&b(E.specularMap.channel),specularColorMapUv:De&&b(E.specularColorMap.channel),specularIntensityMapUv:Ye&&b(E.specularIntensityMap.channel),transmissionMapUv:G&&b(E.transmissionMap.channel),thicknessMapUv:Se&&b(E.thicknessMap.channel),alphaMapUv:Ue&&b(E.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ce||pe),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!B.attributes.uv&&(de||Ue),fog:!!K,useFog:E.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:se,skinning:q.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:Q,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:qe,decodeVideoTexture:de&&E.map.isVideoTexture===!0&&ct.getTransfer(E.map.colorSpace)===bt,decodeVideoTextureEmissive:ne&&E.emissiveMap.isVideoTexture===!0&&ct.getTransfer(E.emissiveMap.colorSpace)===bt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Rt,flipSided:E.side===Xt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Oe&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&E.extensions.multiDraw===!0||Z)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function p(E){const T=[];if(E.shaderID?T.push(E.shaderID):(T.push(E.customVertexShaderID),T.push(E.customFragmentShaderID)),E.defines!==void 0)for(const D in E.defines)T.push(D),T.push(E.defines[D]);return E.isRawShaderMaterial===!1&&(y(T,E),x(T,E),T.push(i.outputColorSpace)),T.push(E.customProgramCacheKey),T.join()}function y(E,T){E.push(T.precision),E.push(T.outputColorSpace),E.push(T.envMapMode),E.push(T.envMapCubeUVHeight),E.push(T.mapUv),E.push(T.alphaMapUv),E.push(T.lightMapUv),E.push(T.aoMapUv),E.push(T.bumpMapUv),E.push(T.normalMapUv),E.push(T.displacementMapUv),E.push(T.emissiveMapUv),E.push(T.metalnessMapUv),E.push(T.roughnessMapUv),E.push(T.anisotropyMapUv),E.push(T.clearcoatMapUv),E.push(T.clearcoatNormalMapUv),E.push(T.clearcoatRoughnessMapUv),E.push(T.iridescenceMapUv),E.push(T.iridescenceThicknessMapUv),E.push(T.sheenColorMapUv),E.push(T.sheenRoughnessMapUv),E.push(T.specularMapUv),E.push(T.specularColorMapUv),E.push(T.specularIntensityMapUv),E.push(T.transmissionMapUv),E.push(T.thicknessMapUv),E.push(T.combine),E.push(T.fogExp2),E.push(T.sizeAttenuation),E.push(T.morphTargetsCount),E.push(T.morphAttributeCount),E.push(T.numDirLights),E.push(T.numPointLights),E.push(T.numSpotLights),E.push(T.numSpotLightMaps),E.push(T.numHemiLights),E.push(T.numRectAreaLights),E.push(T.numDirLightShadows),E.push(T.numPointLightShadows),E.push(T.numSpotLightShadows),E.push(T.numSpotLightShadowsWithMaps),E.push(T.numLightProbes),E.push(T.shadowMapType),E.push(T.toneMapping),E.push(T.numClippingPlanes),E.push(T.numClipIntersection),E.push(T.depthPacking)}function x(E,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),E.push(a.mask)}function v(E){const T=g[E.type];let D;if(T){const z=Jn[T];D=uc.clone(z.uniforms)}else D=E.uniforms;return D}function w(E,T){let D;for(let z=0,q=u.length;z<q;z++){const K=u[z];if(K.cacheKey===T){D=K,++D.usedTimes;break}}return D===void 0&&(D=new N_(i,T,E,r),u.push(D)),D}function M(E){if(--E.usedTimes===0){const T=u.indexOf(E);u[T]=u[u.length-1],u.pop(),E.destroy()}}function _(E){c.remove(E)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:w,releaseProgram:M,releaseShaderCache:_,programs:u,dispose:C}}function H_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function G_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ud(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hd(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,h,d,g,b,m){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:h,material:d,groupOrder:g,renderOrder:f.renderOrder,z:b,group:m},i[e]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=b,p.group=m),e++,p}function a(f,h,d,g,b,m){const p=o(f,h,d,g,b,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(f,h,d,g,b,m){const p=o(f,h,d,g,b,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(f,h){t.length>1&&t.sort(f||G_),n.length>1&&n.sort(h||ud),s.length>1&&s.sort(h||ud)}function u(){for(let f=e,h=i.length;f<h;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function V_(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new hd,i.set(n,[o])):s>=r.length?(o=new hd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function W_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Te};break;case"SpotLight":t={position:new U,direction:new U,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function j_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let q_=0;function X_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $_(i){const e=new W_,t=j_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const s=new U,r=new Qe,o=new Qe;function a(l){let u=0,f=0,h=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,g=0,b=0,m=0,p=0,y=0,x=0,v=0,w=0,M=0,_=0;l.sort(X_);for(let E=0,T=l.length;E<T;E++){const D=l[E],z=D.color,q=D.intensity,K=D.distance,B=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=z.r*q,f+=z.g*q,h+=z.b*q;else if(D.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(D.sh.coefficients[P],q);_++}else if(D.isDirectionalLight){const P=e.get(D);if(P.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const I=D.shadow,F=t.get(D);F.shadowIntensity=I.intensity,F.shadowBias=I.bias,F.shadowNormalBias=I.normalBias,F.shadowRadius=I.radius,F.shadowMapSize=I.mapSize,n.directionalShadow[d]=F,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=D.shadow.matrix,y++}n.directional[d]=P,d++}else if(D.isSpotLight){const P=e.get(D);P.position.setFromMatrixPosition(D.matrixWorld),P.color.copy(z).multiplyScalar(q),P.distance=K,P.coneCos=Math.cos(D.angle),P.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),P.decay=D.decay,n.spot[b]=P;const I=D.shadow;if(D.map&&(n.spotLightMap[w]=D.map,w++,I.updateMatrices(D),D.castShadow&&M++),n.spotLightMatrix[b]=I.matrix,D.castShadow){const F=t.get(D);F.shadowIntensity=I.intensity,F.shadowBias=I.bias,F.shadowNormalBias=I.normalBias,F.shadowRadius=I.radius,F.shadowMapSize=I.mapSize,n.spotShadow[b]=F,n.spotShadowMap[b]=B,v++}b++}else if(D.isRectAreaLight){const P=e.get(D);P.color.copy(z).multiplyScalar(q),P.halfWidth.set(D.width*.5,0,0),P.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=P,m++}else if(D.isPointLight){const P=e.get(D);if(P.color.copy(D.color).multiplyScalar(D.intensity),P.distance=D.distance,P.decay=D.decay,D.castShadow){const I=D.shadow,F=t.get(D);F.shadowIntensity=I.intensity,F.shadowBias=I.bias,F.shadowNormalBias=I.normalBias,F.shadowRadius=I.radius,F.shadowMapSize=I.mapSize,F.shadowCameraNear=I.camera.near,F.shadowCameraFar=I.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=D.shadow.matrix,x++}n.point[g]=P,g++}else if(D.isHemisphereLight){const P=e.get(D);P.skyColor.copy(D.color).multiplyScalar(q),P.groundColor.copy(D.groundColor).multiplyScalar(q),n.hemi[p]=P,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==b||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==x||C.numSpotShadows!==v||C.numSpotMaps!==w||C.numLightProbes!==_)&&(n.directional.length=d,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+w-M,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=_,C.directionalLength=d,C.pointLength=g,C.spotLength=b,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=x,C.numSpotShadows=v,C.numSpotMaps=w,C.numLightProbes=_,n.version=q_++)}function c(l,u){let f=0,h=0,d=0,g=0,b=0;const m=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const x=l[p];if(x.isDirectionalLight){const v=n.directional[f];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(x.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(x.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const v=n.point[h];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),h++}else if(x.isHemisphereLight){const v=n.hemi[b];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),b++}}}return{setup:a,setupView:c,state:n}}function dd(i){const e=new $_(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function K_(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new dd(i),e.set(s,[a])):r>=o.length?(a=new dd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J_=`uniform sampler2D shadow_pass;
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
}`;function Z_(i,e,t){let n=new du;const s=new _e,r=new _e,o=new ot,a=new Yv({depthPacking:pg}),c=new Jv,l={},u=t.maxTextureSize,f={[ri]:Xt,[Xt]:ri,[Rt]:Rt},h=new dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:Y_,fragmentShader:J_}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const g=new ht;g.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new nt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bp;let p=this.type;this.render=function(M,_,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const E=i.getRenderTarget(),T=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Ri),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const q=p!==_i&&this.type===_i,K=p===_i&&this.type!==_i;for(let B=0,P=M.length;B<P;B++){const I=M[B],F=I.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const L=F.getFrameExtents();if(s.multiply(L),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/L.x),s.x=r.x*L.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/L.y),s.y=r.y*L.y,F.mapSize.y=r.y)),F.map===null||q===!0||K===!0){const W=this.type!==_i?{minFilter:nn,magFilter:nn}:{};F.map!==null&&F.map.dispose(),F.map=new yn(s.x,s.y,W),F.map.texture.name=I.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();const N=F.getViewportCount();for(let W=0;W<N;W++){const Q=F.getViewport(W);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),z.viewport(o),F.updateMatrices(I,W),n=F.getFrustum(),v(_,C,F.camera,I,this.type)}F.isPointLightShadow!==!0&&this.type===_i&&y(F,C),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,T,D)};function y(M,_){const C=e.update(b);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new yn(s.x,s.y)),h.uniforms.shadow_pass.value=M.map.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(_,null,C,h,b,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(_,null,C,d,b,null)}function x(M,_,C,E){let T=null;const D=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)T=D;else if(T=C.isPointLight===!0?c:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const z=T.uuid,q=_.uuid;let K=l[z];K===void 0&&(K={},l[z]=K);let B=K[q];B===void 0&&(B=T.clone(),K[q]=B,_.addEventListener("dispose",w)),T=B}if(T.visible=_.visible,T.wireframe=_.wireframe,E===_i?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:f[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,C.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const z=i.properties.get(T);z.light=C}return T}function v(M,_,C,E,T){if(M.visible===!1)return;if(M.layers.test(_.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&T===_i)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);const q=e.update(M),K=M.material;if(Array.isArray(K)){const B=q.groups;for(let P=0,I=B.length;P<I;P++){const F=B[P],L=K[F.materialIndex];if(L&&L.visible){const N=x(M,L,E,T);M.onBeforeShadow(i,M,_,C,q,N,F),i.renderBufferDirect(C,null,q,N,M,F),M.onAfterShadow(i,M,_,C,q,N,F)}}}else if(K.visible){const B=x(M,K,E,T);M.onBeforeShadow(i,M,_,C,q,B,null),i.renderBufferDirect(C,null,q,B,M,null),M.onAfterShadow(i,M,_,C,q,B,null)}}const z=M.children;for(let q=0,K=z.length;q<K;q++)v(z[q],_,C,E,T)}function w(M){M.target.removeEventListener("dispose",w);for(const C in l){const E=l[C],T=M.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}const Q_={[jl]:ql,[Xl]:Yl,[$l]:Jl,[hr]:Kl,[ql]:jl,[Yl]:Xl,[Jl]:$l,[Kl]:hr};function e2(i,e){function t(){let G=!1;const Se=new ot;let Pe=null;const Ue=new ot(0,0,0,0);return{setMask:function(Me){Pe!==Me&&!G&&(i.colorMask(Me,Me,Me,Me),Pe=Me)},setLocked:function(Me){G=Me},setClear:function(Me,be,Oe,qe,lt){lt===!0&&(Me*=qe,be*=qe,Oe*=qe),Se.set(Me,be,Oe,qe),Ue.equals(Se)===!1&&(i.clearColor(Me,be,Oe,qe),Ue.copy(Se))},reset:function(){G=!1,Pe=null,Ue.set(-1,0,0,0)}}}function n(){let G=!1,Se=!1,Pe=null,Ue=null,Me=null;return{setReversed:function(be){if(Se!==be){const Oe=e.get("EXT_clip_control");be?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),Se=be;const qe=Me;Me=null,this.setClear(qe)}},getReversed:function(){return Se},setTest:function(be){be?H(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function(be){Pe!==be&&!G&&(i.depthMask(be),Pe=be)},setFunc:function(be){if(Se&&(be=Q_[be]),Ue!==be){switch(be){case jl:i.depthFunc(i.NEVER);break;case ql:i.depthFunc(i.ALWAYS);break;case Xl:i.depthFunc(i.LESS);break;case hr:i.depthFunc(i.LEQUAL);break;case $l:i.depthFunc(i.EQUAL);break;case Kl:i.depthFunc(i.GEQUAL);break;case Yl:i.depthFunc(i.GREATER);break;case Jl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=be}},setLocked:function(be){G=be},setClear:function(be){Me!==be&&(Se&&(be=1-be),i.clearDepth(be),Me=be)},reset:function(){G=!1,Pe=null,Ue=null,Me=null,Se=!1}}}function s(){let G=!1,Se=null,Pe=null,Ue=null,Me=null,be=null,Oe=null,qe=null,lt=null;return{setTest:function(et){G||(et?H(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function(et){Se!==et&&!G&&(i.stencilMask(et),Se=et)},setFunc:function(et,tt,pt){(Pe!==et||Ue!==tt||Me!==pt)&&(i.stencilFunc(et,tt,pt),Pe=et,Ue=tt,Me=pt)},setOp:function(et,tt,pt){(be!==et||Oe!==tt||qe!==pt)&&(i.stencilOp(et,tt,pt),be=et,Oe=tt,qe=pt)},setLocked:function(et){G=et},setClear:function(et){lt!==et&&(i.clearStencil(et),lt=et)},reset:function(){G=!1,Se=null,Pe=null,Ue=null,Me=null,be=null,Oe=null,qe=null,lt=null}}}const r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},f={},h=new WeakMap,d=[],g=null,b=!1,m=null,p=null,y=null,x=null,v=null,w=null,M=null,_=new Te(0,0,0),C=0,E=!1,T=null,D=null,z=null,q=null,K=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,I=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(F)[1]),P=I>=1):F.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),P=I>=2);let L=null,N={};const W=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),fe=new ot().fromArray(W),j=new ot().fromArray(Q);function ie(G,Se,Pe,Ue){const Me=new Uint8Array(4),be=i.createTexture();i.bindTexture(G,be),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<Pe;Oe++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Se,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(Se+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return be}const O={};O[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),O[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),O[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(i.DEPTH_TEST),o.setFunc(hr),re(!1),ce($u),H(i.CULL_FACE),le(Ri);function H(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function se(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function X(G,Se){return f[G]!==Se?(i.bindFramebuffer(G,Se),f[G]=Se,G===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Se),G===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Se),!0):!1}function Z(G,Se){let Pe=d,Ue=!1;if(G){Pe=h.get(Se),Pe===void 0&&(Pe=[],h.set(Se,Pe));const Me=G.textures;if(Pe.length!==Me.length||Pe[0]!==i.COLOR_ATTACHMENT0){for(let be=0,Oe=Me.length;be<Oe;be++)Pe[be]=i.COLOR_ATTACHMENT0+be;Pe.length=Me.length,Ue=!0}}else Pe[0]!==i.BACK&&(Pe[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(Pe)}function de(G){return g!==G?(i.useProgram(G),g=G,!0):!1}const Ce={[vs]:i.FUNC_ADD,[O0]:i.FUNC_SUBTRACT,[z0]:i.FUNC_REVERSE_SUBTRACT};Ce[B0]=i.MIN,Ce[H0]=i.MAX;const k={[G0]:i.ZERO,[V0]:i.ONE,[W0]:i.SRC_COLOR,[Vl]:i.SRC_ALPHA,[Y0]:i.SRC_ALPHA_SATURATE,[$0]:i.DST_COLOR,[q0]:i.DST_ALPHA,[j0]:i.ONE_MINUS_SRC_COLOR,[Wl]:i.ONE_MINUS_SRC_ALPHA,[K0]:i.ONE_MINUS_DST_COLOR,[X0]:i.ONE_MINUS_DST_ALPHA,[J0]:i.CONSTANT_COLOR,[Z0]:i.ONE_MINUS_CONSTANT_COLOR,[Q0]:i.CONSTANT_ALPHA,[eg]:i.ONE_MINUS_CONSTANT_ALPHA};function le(G,Se,Pe,Ue,Me,be,Oe,qe,lt,et){if(G===Ri){b===!0&&(se(i.BLEND),b=!1);return}if(b===!1&&(H(i.BLEND),b=!0),G!==F0){if(G!==m||et!==E){if((p!==vs||v!==vs)&&(i.blendEquation(i.FUNC_ADD),p=vs,v=vs),et)switch(G){case rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _o:i.blendFunc(i.ONE,i.ONE);break;case Ku:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ku:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}y=null,x=null,w=null,M=null,_.set(0,0,0),C=0,m=G,E=et}return}Me=Me||Se,be=be||Pe,Oe=Oe||Ue,(Se!==p||Me!==v)&&(i.blendEquationSeparate(Ce[Se],Ce[Me]),p=Se,v=Me),(Pe!==y||Ue!==x||be!==w||Oe!==M)&&(i.blendFuncSeparate(k[Pe],k[Ue],k[be],k[Oe]),y=Pe,x=Ue,w=be,M=Oe),(qe.equals(_)===!1||lt!==C)&&(i.blendColor(qe.r,qe.g,qe.b,lt),_.copy(qe),C=lt),m=G,E=!1}function ae(G,Se){G.side===Rt?se(i.CULL_FACE):H(i.CULL_FACE);let Pe=G.side===Xt;Se&&(Pe=!Pe),re(Pe),G.blending===rr&&G.transparent===!1?le(Ri):le(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);const Ue=G.stencilWrite;a.setTest(Ue),Ue&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ne(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(G){T!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),T=G)}function ce(G){G!==U0?(H(i.CULL_FACE),G!==D&&(G===$u?i.cullFace(i.BACK):G===N0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),D=G}function ee(G){G!==z&&(P&&i.lineWidth(G),z=G)}function ne(G,Se,Pe){G?(H(i.POLYGON_OFFSET_FILL),(q!==Se||K!==Pe)&&(i.polygonOffset(Se,Pe),q=Se,K=Pe)):se(i.POLYGON_OFFSET_FILL)}function me(G){G?H(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function xe(G){G===void 0&&(G=i.TEXTURE0+B-1),L!==G&&(i.activeTexture(G),L=G)}function pe(G,Se,Pe){Pe===void 0&&(L===null?Pe=i.TEXTURE0+B-1:Pe=L);let Ue=N[Pe];Ue===void 0&&(Ue={type:void 0,texture:void 0},N[Pe]=Ue),(Ue.type!==G||Ue.texture!==Se)&&(L!==Pe&&(i.activeTexture(Pe),L=Pe),i.bindTexture(G,Se||O[G]),Ue.type=G,Ue.texture=Se)}function R(){const G=N[L];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Y(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ge(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function oe(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ye(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Re(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ke(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function we(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ee(G){fe.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),fe.copy(G))}function He(G){j.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),j.copy(G))}function Be(G,Se){let Pe=l.get(Se);Pe===void 0&&(Pe=new WeakMap,l.set(Se,Pe));let Ue=Pe.get(G);Ue===void 0&&(Ue=i.getUniformBlockIndex(Se,G.name),Pe.set(G,Ue))}function De(G,Se){const Ue=l.get(Se).get(G);c.get(Se)!==Ue&&(i.uniformBlockBinding(Se,Ue,G.__bindingPointIndex),c.set(Se,Ue))}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},L=null,N={},f={},h=new WeakMap,d=[],g=null,b=!1,m=null,p=null,y=null,x=null,v=null,w=null,M=null,_=new Te(0,0,0),C=0,E=!1,T=null,D=null,z=null,q=null,K=null,fe.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:se,bindFramebuffer:X,drawBuffers:Z,useProgram:de,setBlending:le,setMaterial:ae,setFlipSided:re,setCullFace:ce,setLineWidth:ee,setPolygonOffset:ne,setScissorTest:me,activeTexture:xe,bindTexture:pe,unbindTexture:R,compressedTexImage2D:S,compressedTexImage3D:V,texImage2D:ke,texImage3D:we,updateUBOMapping:Be,uniformBlockBinding:De,texStorage2D:ye,texStorage3D:Re,texSubImage2D:Y,texSubImage3D:ge,compressedTexSubImage2D:oe,compressedTexSubImage3D:Ie,scissor:Ee,viewport:He,reset:Ye}}function t2(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _e,u=new WeakMap;let f;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return d?new OffscreenCanvas(R,S):Co("canvas")}function b(R,S,V){let Y=1;const ge=pe(R);if((ge.width>V||ge.height>V)&&(Y=V/Math.max(ge.width,ge.height)),Y<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const oe=Math.floor(Y*ge.width),Ie=Math.floor(Y*ge.height);f===void 0&&(f=g(oe,Ie));const ye=S?g(oe,Ie):f;return ye.width=oe,ye.height=Ie,ye.getContext("2d").drawImage(R,0,0,oe,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+oe+"x"+Ie+")."),ye}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(R,S,V,Y,ge=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let oe=S;if(S===i.RED&&(V===i.FLOAT&&(oe=i.R32F),V===i.HALF_FLOAT&&(oe=i.R16F),V===i.UNSIGNED_BYTE&&(oe=i.R8)),S===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(oe=i.R8UI),V===i.UNSIGNED_SHORT&&(oe=i.R16UI),V===i.UNSIGNED_INT&&(oe=i.R32UI),V===i.BYTE&&(oe=i.R8I),V===i.SHORT&&(oe=i.R16I),V===i.INT&&(oe=i.R32I)),S===i.RG&&(V===i.FLOAT&&(oe=i.RG32F),V===i.HALF_FLOAT&&(oe=i.RG16F),V===i.UNSIGNED_BYTE&&(oe=i.RG8)),S===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(oe=i.RG8UI),V===i.UNSIGNED_SHORT&&(oe=i.RG16UI),V===i.UNSIGNED_INT&&(oe=i.RG32UI),V===i.BYTE&&(oe=i.RG8I),V===i.SHORT&&(oe=i.RG16I),V===i.INT&&(oe=i.RG32I)),S===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),V===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),V===i.UNSIGNED_INT&&(oe=i.RGB32UI),V===i.BYTE&&(oe=i.RGB8I),V===i.SHORT&&(oe=i.RGB16I),V===i.INT&&(oe=i.RGB32I)),S===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),V===i.UNSIGNED_INT&&(oe=i.RGBA32UI),V===i.BYTE&&(oe=i.RGBA8I),V===i.SHORT&&(oe=i.RGBA16I),V===i.INT&&(oe=i.RGBA32I)),S===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),S===i.RGBA){const Ie=ge?lc:ct.getTransfer(Y);V===i.FLOAT&&(oe=i.RGBA32F),V===i.HALF_FLOAT&&(oe=i.RGBA16F),V===i.UNSIGNED_BYTE&&(oe=Ie===bt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function v(R,S){let V;return R?S===null||S===ts||S===Mo?V=i.DEPTH24_STENCIL8:S===Bn?V=i.DEPTH32F_STENCIL8:S===wo&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ts||S===Mo?V=i.DEPTH_COMPONENT24:S===Bn?V=i.DEPTH_COMPONENT32F:S===wo&&(V=i.DEPTH_COMPONENT16),V}function w(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==nn&&R.minFilter!==qt?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function M(R){const S=R.target;S.removeEventListener("dispose",M),C(S),S.isVideoTexture&&u.delete(S)}function _(R){const S=R.target;S.removeEventListener("dispose",_),T(S)}function C(R){const S=n.get(R);if(S.__webglInit===void 0)return;const V=R.source,Y=h.get(V);if(Y){const ge=Y[S.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&E(R),Object.keys(Y).length===0&&h.delete(V)}n.remove(R)}function E(R){const S=n.get(R);i.deleteTexture(S.__webglTexture);const V=R.source,Y=h.get(V);delete Y[S.__cacheKey],o.memory.textures--}function T(R){const S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(S.__webglFramebuffer[Y]))for(let ge=0;ge<S.__webglFramebuffer[Y].length;ge++)i.deleteFramebuffer(S.__webglFramebuffer[Y][ge]);else i.deleteFramebuffer(S.__webglFramebuffer[Y]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Y])}else{if(Array.isArray(S.__webglFramebuffer))for(let Y=0;Y<S.__webglFramebuffer.length;Y++)i.deleteFramebuffer(S.__webglFramebuffer[Y]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Y=0;Y<S.__webglColorRenderbuffer.length;Y++)S.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Y]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const V=R.textures;for(let Y=0,ge=V.length;Y<ge;Y++){const oe=n.get(V[Y]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),o.memory.textures--),n.remove(V[Y])}n.remove(R)}let D=0;function z(){D=0}function q(){const R=D;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),D+=1,R}function K(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function B(R,S){const V=n.get(R);if(R.isVideoTexture&&me(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){const Y=R.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(V,R,S);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+S)}function P(R,S){const V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){O(V,R,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+S)}function I(R,S){const V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){O(V,R,S);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+S)}function F(R,S){const V=n.get(R);if(R.version>0&&V.__version!==R.version){H(V,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+S)}const L={[Li]:i.REPEAT,[Yi]:i.CLAMP_TO_EDGE,[cc]:i.MIRRORED_REPEAT},N={[nn]:i.NEAREST,[Mp]:i.NEAREST_MIPMAP_NEAREST,[io]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[ja]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},W={[gg]:i.NEVER,[wg]:i.ALWAYS,[vg]:i.LESS,[Dp]:i.LEQUAL,[bg]:i.EQUAL,[_g]:i.GEQUAL,[xg]:i.GREATER,[yg]:i.NOTEQUAL};function Q(R,S){if(S.type===Bn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===qt||S.magFilter===ja||S.magFilter===io||S.magFilter===ei||S.minFilter===qt||S.minFilter===ja||S.minFilter===io||S.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,L[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,L[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,L[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,N[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,N[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,W[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===nn||S.minFilter!==io&&S.minFilter!==ei||S.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function fe(R,S){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",M));const Y=S.source;let ge=h.get(Y);ge===void 0&&(ge={},h.set(Y,ge));const oe=K(S);if(oe!==R.__cacheKey){ge[oe]===void 0&&(ge[oe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ge[oe].usedTimes++;const Ie=ge[R.__cacheKey];Ie!==void 0&&(ge[R.__cacheKey].usedTimes--,Ie.usedTimes===0&&E(S)),R.__cacheKey=oe,R.__webglTexture=ge[oe].texture}return V}function j(R,S,V){return Math.floor(Math.floor(R/V)/S)}function ie(R,S,V,Y){const oe=R.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,V,Y,S.data);else{oe.sort((we,Ee)=>we.start-Ee.start);let Ie=0;for(let we=1;we<oe.length;we++){const Ee=oe[Ie],He=oe[we],Be=Ee.start+Ee.count,De=j(He.start,S.width,4),Ye=j(Ee.start,S.width,4);He.start<=Be+1&&De===Ye&&j(He.start+He.count-1,S.width,4)===De?Ee.count=Math.max(Ee.count,He.start+He.count-Ee.start):(++Ie,oe[Ie]=He)}oe.length=Ie+1;const ye=i.getParameter(i.UNPACK_ROW_LENGTH),Re=i.getParameter(i.UNPACK_SKIP_PIXELS),ke=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let we=0,Ee=oe.length;we<Ee;we++){const He=oe[we],Be=Math.floor(He.start/4),De=Math.ceil(He.count/4),Ye=Be%S.width,G=Math.floor(Be/S.width),Se=De,Pe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,G),t.texSubImage2D(i.TEXTURE_2D,0,Ye,G,Se,Pe,V,Y,S.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ye),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),i.pixelStorei(i.UNPACK_SKIP_ROWS,ke)}}function O(R,S,V){let Y=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Y=i.TEXTURE_3D);const ge=fe(R,S),oe=S.source;t.bindTexture(Y,R.__webglTexture,i.TEXTURE0+V);const Ie=n.get(oe);if(oe.version!==Ie.__version||ge===!0){t.activeTexture(i.TEXTURE0+V);const ye=ct.getPrimaries(ct.workingColorSpace),Re=S.colorSpace===Ei?null:ct.getPrimaries(S.colorSpace),ke=S.colorSpace===Ei||ye===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let we=b(S.image,!1,s.maxTextureSize);we=xe(S,we);const Ee=r.convert(S.format,S.colorSpace),He=r.convert(S.type);let Be=x(S.internalFormat,Ee,He,S.colorSpace,S.isVideoTexture);Q(Y,S);let De;const Ye=S.mipmaps,G=S.isVideoTexture!==!0,Se=Ie.__version===void 0||ge===!0,Pe=oe.dataReady,Ue=w(S,we);if(S.isDepthTexture)Be=v(S.format===To,S.type),Se&&(G?t.texStorage2D(i.TEXTURE_2D,1,Be,we.width,we.height):t.texImage2D(i.TEXTURE_2D,0,Be,we.width,we.height,0,Ee,He,null));else if(S.isDataTexture)if(Ye.length>0){G&&Se&&t.texStorage2D(i.TEXTURE_2D,Ue,Be,Ye[0].width,Ye[0].height);for(let Me=0,be=Ye.length;Me<be;Me++)De=Ye[Me],G?Pe&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,De.width,De.height,Ee,He,De.data):t.texImage2D(i.TEXTURE_2D,Me,Be,De.width,De.height,0,Ee,He,De.data);S.generateMipmaps=!1}else G?(Se&&t.texStorage2D(i.TEXTURE_2D,Ue,Be,we.width,we.height),Pe&&ie(S,we,Ee,He)):t.texImage2D(i.TEXTURE_2D,0,Be,we.width,we.height,0,Ee,He,we.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){G&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,Be,Ye[0].width,Ye[0].height,we.depth);for(let Me=0,be=Ye.length;Me<be;Me++)if(De=Ye[Me],S.format!==xn)if(Ee!==null)if(G){if(Pe)if(S.layerUpdates.size>0){const Oe=Wh(De.width,De.height,S.format,S.type);for(const qe of S.layerUpdates){const lt=De.data.subarray(qe*Oe/De.data.BYTES_PER_ELEMENT,(qe+1)*Oe/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,qe,De.width,De.height,1,Ee,lt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,De.width,De.height,we.depth,Ee,De.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,Be,De.width,De.height,we.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,De.width,De.height,we.depth,Ee,He,De.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,Be,De.width,De.height,we.depth,0,Ee,He,De.data)}else{G&&Se&&t.texStorage2D(i.TEXTURE_2D,Ue,Be,Ye[0].width,Ye[0].height);for(let Me=0,be=Ye.length;Me<be;Me++)De=Ye[Me],S.format!==xn?Ee!==null?G?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,De.width,De.height,Ee,De.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,Be,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Pe&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,De.width,De.height,Ee,He,De.data):t.texImage2D(i.TEXTURE_2D,Me,Be,De.width,De.height,0,Ee,He,De.data)}else if(S.isDataArrayTexture)if(G){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,Be,we.width,we.height,we.depth),Pe)if(S.layerUpdates.size>0){const Me=Wh(we.width,we.height,S.format,S.type);for(const be of S.layerUpdates){const Oe=we.data.subarray(be*Me/we.data.BYTES_PER_ELEMENT,(be+1)*Me/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,be,we.width,we.height,1,Ee,He,Oe)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,Ee,He,we.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Be,we.width,we.height,we.depth,0,Ee,He,we.data);else if(S.isData3DTexture)G?(Se&&t.texStorage3D(i.TEXTURE_3D,Ue,Be,we.width,we.height,we.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,Ee,He,we.data)):t.texImage3D(i.TEXTURE_3D,0,Be,we.width,we.height,we.depth,0,Ee,He,we.data);else if(S.isFramebufferTexture){if(Se)if(G)t.texStorage2D(i.TEXTURE_2D,Ue,Be,we.width,we.height);else{let Me=we.width,be=we.height;for(let Oe=0;Oe<Ue;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,Be,Me,be,0,Ee,He,null),Me>>=1,be>>=1}}else if(Ye.length>0){if(G&&Se){const Me=pe(Ye[0]);t.texStorage2D(i.TEXTURE_2D,Ue,Be,Me.width,Me.height)}for(let Me=0,be=Ye.length;Me<be;Me++)De=Ye[Me],G?Pe&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ee,He,De):t.texImage2D(i.TEXTURE_2D,Me,Be,Ee,He,De);S.generateMipmaps=!1}else if(G){if(Se){const Me=pe(we);t.texStorage2D(i.TEXTURE_2D,Ue,Be,Me.width,Me.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,He,we)}else t.texImage2D(i.TEXTURE_2D,0,Be,Ee,He,we);m(S)&&p(Y),Ie.__version=oe.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function H(R,S,V){if(S.image.length!==6)return;const Y=fe(R,S),ge=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);const oe=n.get(ge);if(ge.version!==oe.__version||Y===!0){t.activeTexture(i.TEXTURE0+V);const Ie=ct.getPrimaries(ct.workingColorSpace),ye=S.colorSpace===Ei?null:ct.getPrimaries(S.colorSpace),Re=S.colorSpace===Ei||Ie===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const ke=S.isCompressedTexture||S.image[0].isCompressedTexture,we=S.image[0]&&S.image[0].isDataTexture,Ee=[];for(let be=0;be<6;be++)!ke&&!we?Ee[be]=b(S.image[be],!0,s.maxCubemapSize):Ee[be]=we?S.image[be].image:S.image[be],Ee[be]=xe(S,Ee[be]);const He=Ee[0],Be=r.convert(S.format,S.colorSpace),De=r.convert(S.type),Ye=x(S.internalFormat,Be,De,S.colorSpace),G=S.isVideoTexture!==!0,Se=oe.__version===void 0||Y===!0,Pe=ge.dataReady;let Ue=w(S,He);Q(i.TEXTURE_CUBE_MAP,S);let Me;if(ke){G&&Se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Ye,He.width,He.height);for(let be=0;be<6;be++){Me=Ee[be].mipmaps;for(let Oe=0;Oe<Me.length;Oe++){const qe=Me[Oe];S.format!==xn?Be!==null?G?Pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Oe,0,0,qe.width,qe.height,Be,qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Oe,Ye,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Oe,0,0,qe.width,qe.height,Be,De,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Oe,Ye,qe.width,qe.height,0,Be,De,qe.data)}}}else{if(Me=S.mipmaps,G&&Se){Me.length>0&&Ue++;const be=pe(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Ye,be.width,be.height)}for(let be=0;be<6;be++)if(we){G?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Ee[be].width,Ee[be].height,Be,De,Ee[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ye,Ee[be].width,Ee[be].height,0,Be,De,Ee[be].data);for(let Oe=0;Oe<Me.length;Oe++){const lt=Me[Oe].image[be].image;G?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Oe+1,0,0,lt.width,lt.height,Be,De,lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Oe+1,Ye,lt.width,lt.height,0,Be,De,lt.data)}}else{G?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Be,De,Ee[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ye,Be,De,Ee[be]);for(let Oe=0;Oe<Me.length;Oe++){const qe=Me[Oe];G?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Oe+1,0,0,Be,De,qe.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Oe+1,Ye,Be,De,qe.image[be])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),oe.__version=ge.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function se(R,S,V,Y,ge,oe){const Ie=r.convert(V.format,V.colorSpace),ye=r.convert(V.type),Re=x(V.internalFormat,Ie,ye,V.colorSpace),ke=n.get(S),we=n.get(V);if(we.__renderTarget=S,!ke.__hasExternalTextures){const Ee=Math.max(1,S.width>>oe),He=Math.max(1,S.height>>oe);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,oe,Re,Ee,He,S.depth,0,Ie,ye,null):t.texImage2D(ge,oe,Re,Ee,He,0,Ie,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ne(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,ge,we.__webglTexture,0,ee(S)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,ge,we.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function X(R,S,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){const Y=S.depthTexture,ge=Y&&Y.isDepthTexture?Y.type:null,oe=v(S.stencilBuffer,ge),Ie=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=ee(S);ne(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,oe,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,oe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,oe,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,R)}else{const Y=S.textures;for(let ge=0;ge<Y.length;ge++){const oe=Y[ge],Ie=r.convert(oe.format,oe.colorSpace),ye=r.convert(oe.type),Re=x(oe.internalFormat,Ie,ye,oe.colorSpace),ke=ee(S);V&&ne(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Re,S.width,S.height):ne(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke,Re,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Re,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Z(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(S.depthTexture);Y.__renderTarget=S,(!Y.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),B(S.depthTexture,0);const ge=Y.__webglTexture,oe=ee(S);if(S.depthTexture.format===So)ne(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0);else if(S.depthTexture.format===To)ne(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function de(R){const S=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const Y=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Y){const ge=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Y.removeEventListener("dispose",ge)};Y.addEventListener("dispose",ge),S.__depthDisposeCallback=ge}S.__boundDepthTexture=Y}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const Y=R.texture.mipmaps;Y&&Y.length>0?Z(S.__webglFramebuffer[0],R):Z(S.__webglFramebuffer,R)}else if(V){S.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Y]),S.__webglDepthbuffer[Y]===void 0)S.__webglDepthbuffer[Y]=i.createRenderbuffer(),X(S.__webglDepthbuffer[Y],R,!1);else{const ge=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=S.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,oe)}}else{const Y=R.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),X(S.__webglDepthbuffer,R,!1);else{const ge=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,oe)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(R,S,V){const Y=n.get(R);S!==void 0&&se(Y.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&de(R)}function k(R){const S=R.texture,V=n.get(R),Y=n.get(S);R.addEventListener("dispose",_);const ge=R.textures,oe=R.isWebGLCubeRenderTarget===!0,Ie=ge.length>1;if(Ie||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=S.version,o.memory.textures++),oe){V.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[ye]=[];for(let Re=0;Re<S.mipmaps.length;Re++)V.__webglFramebuffer[ye][Re]=i.createFramebuffer()}else V.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let ye=0;ye<S.mipmaps.length;ye++)V.__webglFramebuffer[ye]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let ye=0,Re=ge.length;ye<Re;ye++){const ke=n.get(ge[ye]);ke.__webglTexture===void 0&&(ke.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ne(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ye=0;ye<ge.length;ye++){const Re=ge[ye];V.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ye]);const ke=r.convert(Re.format,Re.colorSpace),we=r.convert(Re.type),Ee=x(Re.internalFormat,ke,we,Re.colorSpace,R.isXRRenderTarget===!0),He=ee(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,Ee,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,V.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),X(V.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Q(i.TEXTURE_CUBE_MAP,S);for(let ye=0;ye<6;ye++)if(S.mipmaps&&S.mipmaps.length>0)for(let Re=0;Re<S.mipmaps.length;Re++)se(V.__webglFramebuffer[ye][Re],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Re);else se(V.__webglFramebuffer[ye],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);m(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let ye=0,Re=ge.length;ye<Re;ye++){const ke=ge[ye],we=n.get(ke);let Ee=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ee=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,we.__webglTexture),Q(Ee,ke),se(V.__webglFramebuffer,R,ke,i.COLOR_ATTACHMENT0+ye,Ee,0),m(ke)&&p(Ee)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ye=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,Y.__webglTexture),Q(ye,S),S.mipmaps&&S.mipmaps.length>0)for(let Re=0;Re<S.mipmaps.length;Re++)se(V.__webglFramebuffer[Re],R,S,i.COLOR_ATTACHMENT0,ye,Re);else se(V.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,ye,0);m(S)&&p(ye),t.unbindTexture()}R.depthBuffer&&de(R)}function le(R){const S=R.textures;for(let V=0,Y=S.length;V<Y;V++){const ge=S[V];if(m(ge)){const oe=y(R),Ie=n.get(ge).__webglTexture;t.bindTexture(oe,Ie),p(oe),t.unbindTexture()}}}const ae=[],re=[];function ce(R){if(R.samples>0){if(ne(R)===!1){const S=R.textures,V=R.width,Y=R.height;let ge=i.COLOR_BUFFER_BIT;const oe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(R),ye=S.length>1;if(ye)for(let ke=0;ke<S.length;ke++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);const Re=R.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let ke=0;ke<S.length;ke++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),ye){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[ke]);const we=n.get(S[ke]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,V,Y,0,0,V,Y,ge,i.NEAREST),c===!0&&(ae.length=0,re.length=0,ae.push(i.COLOR_ATTACHMENT0+ke),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ae.push(oe),re.push(oe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,re)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let ke=0;ke<S.length;ke++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[ke]);const we=n.get(S[ke]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ee(R){return Math.min(s.maxSamples,R.samples)}function ne(R){const S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function me(R){const S=o.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function xe(R,S){const V=R.colorSpace,Y=R.format,ge=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==rn&&V!==Ei&&(ct.getTransfer(V)===bt?(Y!==xn||ge!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),S}function pe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=q,this.resetTextureUnits=z,this.setTexture2D=B,this.setTexture2DArray=P,this.setTexture3D=I,this.setTextureCube=F,this.rebindTextures=Ce,this.setupRenderTarget=k,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=se,this.useMultisampledRTT=ne}function n2(i,e){function t(n,s=Ei){let r;const o=ct.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===nu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===iu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ep)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ap)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sp)return i.BYTE;if(n===Tp)return i.SHORT;if(n===wo)return i.UNSIGNED_SHORT;if(n===tu)return i.INT;if(n===ts)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===Hn)return i.HALF_FLOAT;if(n===Rp)return i.ALPHA;if(n===Cp)return i.RGB;if(n===xn)return i.RGBA;if(n===So)return i.DEPTH_COMPONENT;if(n===To)return i.DEPTH_STENCIL;if(n===Oo)return i.RED;if(n===su)return i.RED_INTEGER;if(n===Pp)return i.RG;if(n===ru)return i.RG_INTEGER;if(n===ou)return i.RGBA_INTEGER;if(n===qa||n===Xa||n===$a||n===Ka)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ef||n===tf||n===nf||n===sf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ef)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rf||n===of||n===af)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rf||n===of)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===af)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===cf||n===lf||n===ff||n===uf||n===hf||n===df||n===pf||n===mf||n===gf||n===vf||n===bf||n===xf||n===yf||n===_f)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cf)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lf)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ff)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uf)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hf)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===df)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pf)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mf)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gf)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vf)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bf)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xf)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yf)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_f)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wf||n===Mf||n===Sf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wf)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tf||n===Ef||n===Af||n===Rf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tf)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ef)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Af)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const i2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s2=`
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

}`;class r2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new $p(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new dt({vertexShader:i2,fragmentShader:s2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new Pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class o2 extends Er{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,g=null;const b=typeof XRWebGLBinding<"u",m=new r2,p={},y=t.getContextAttributes();let x=null,v=null;const w=[],M=[],_=new _e;let C=null;const E=new tn;E.viewport=new ot;const T=new tn;T.viewport=new ot;const D=[E,T],z=new vb;let q=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let H=w[O];return H===void 0&&(H=new tl,w[O]=H),H.getTargetRaySpace()},this.getControllerGrip=function(O){let H=w[O];return H===void 0&&(H=new tl,w[O]=H),H.getGripSpace()},this.getHand=function(O){let H=w[O];return H===void 0&&(H=new tl,w[O]=H),H.getHandSpace()};function B(O){const H=M.indexOf(O.inputSource);if(H===-1)return;const se=w[H];se!==void 0&&(se.update(O.inputSource,O.frame,l||o),se.dispatchEvent({type:O.type,data:O.inputSource}))}function P(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",I);for(let O=0;O<w.length;O++){const H=M[O];H!==null&&(M[O]=null,w[O].disconnect(H))}q=null,K=null,m.reset();for(const O in p)delete p[O];e.setRenderTarget(x),d=null,h=null,f=null,s=null,v=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",P),s.addEventListener("inputsourceschange",I),y.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(_),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,X=null,Z=null;y.depth&&(Z=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=y.stencil?To:So,X=y.stencil?Mo:ts);const de={colorFormat:t.RGBA8,depthFormat:Z,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(de),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new yn(h.textureWidth,h.textureHeight,{format:xn,type:Gn,depthTexture:new gu(h.textureWidth,h.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const se={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new yn(d.framebufferWidth,d.framebufferHeight,{format:xn,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ie.setContext(s),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function I(O){for(let H=0;H<O.removed.length;H++){const se=O.removed[H],X=M.indexOf(se);X>=0&&(M[X]=null,w[X].disconnect(se))}for(let H=0;H<O.added.length;H++){const se=O.added[H];let X=M.indexOf(se);if(X===-1){for(let de=0;de<w.length;de++)if(de>=M.length){M.push(se),X=de;break}else if(M[de]===null){M[de]=se,X=de;break}if(X===-1)break}const Z=w[X];Z&&Z.connect(se)}}const F=new U,L=new U;function N(O,H,se){F.setFromMatrixPosition(H.matrixWorld),L.setFromMatrixPosition(se.matrixWorld);const X=F.distanceTo(L),Z=H.projectionMatrix.elements,de=se.projectionMatrix.elements,Ce=Z[14]/(Z[10]-1),k=Z[14]/(Z[10]+1),le=(Z[9]+1)/Z[5],ae=(Z[9]-1)/Z[5],re=(Z[8]-1)/Z[0],ce=(de[8]+1)/de[0],ee=Ce*re,ne=Ce*ce,me=X/(-re+ce),xe=me*-re;if(H.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(xe),O.translateZ(me),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),Z[10]===-1)O.projectionMatrix.copy(H.projectionMatrix),O.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{const pe=Ce+me,R=k+me,S=ee-xe,V=ne+(X-xe),Y=le*k/R*pe,ge=ae*k/R*pe;O.projectionMatrix.makePerspective(S,V,Y,ge,pe,R),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function W(O,H){H===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(H.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let H=O.near,se=O.far;m.texture!==null&&(m.depthNear>0&&(H=m.depthNear),m.depthFar>0&&(se=m.depthFar)),z.near=T.near=E.near=H,z.far=T.far=E.far=se,(q!==z.near||K!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),q=z.near,K=z.far),z.layers.mask=O.layers.mask|6,E.layers.mask=z.layers.mask&3,T.layers.mask=z.layers.mask&5;const X=O.parent,Z=z.cameras;W(z,X);for(let de=0;de<Z.length;de++)W(Z[de],X);Z.length===2?N(z,E,T):z.projectionMatrix.copy(E.projectionMatrix),Q(O,z,X)};function Q(O,H,se){se===null?O.matrix.copy(H.matrixWorld):(O.matrix.copy(se.matrixWorld),O.matrix.invert(),O.matrix.multiply(H.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(H.projectionMatrix),O.projectionMatrixInverse.copy(H.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=mr*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(O){c=O,h!==null&&(h.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(O){return p[O]};let fe=null;function j(O,H){if(u=H.getViewerPose(l||o),g=H,u!==null){const se=u.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let X=!1;se.length!==z.cameras.length&&(z.cameras.length=0,X=!0);for(let k=0;k<se.length;k++){const le=se[k];let ae=null;if(d!==null)ae=d.getViewport(le);else{const ce=f.getViewSubImage(h,le);ae=ce.viewport,k===0&&(e.setRenderTargetTextures(v,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(v))}let re=D[k];re===void 0&&(re=new tn,re.layers.enable(k),re.viewport=new ot,D[k]=re),re.matrix.fromArray(le.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(le.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(ae.x,ae.y,ae.width,ae.height),k===0&&(z.matrix.copy(re.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),X===!0&&z.cameras.push(re)}const Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();const k=f.getDepthInformation(se[0]);k&&k.isValid&&k.texture&&m.init(k,s.renderState)}if(Z&&Z.includes("camera-access")&&b){e.state.unbindTexture(),f=n.getBinding();for(let k=0;k<se.length;k++){const le=se[k].camera;if(le){let ae=p[le];ae||(ae=new $p,p[le]=ae);const re=f.getCameraImage(le);ae.sourceTexture=re}}}}for(let se=0;se<w.length;se++){const X=M[se],Z=w[se];X!==null&&Z!==void 0&&Z.update(X,H,l||o)}fe&&fe(O,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),g=null}const ie=new am;ie.setAnimationLoop(j),this.setAnimationLoop=function(O){fe=O},this.dispose=function(){}}}const cs=new oi,a2=new Qe;function c2(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,zp(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),x=y.envMap,v=y.envMapRotation;x&&(m.envMap.value=x,cs.copy(v),cs.x*=-1,cs.y*=-1,cs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),m.envMapRotation.value.setFromMatrix4(a2.makeRotationFromEuler(cs)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function l2(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){const v=x.program;n.uniformBlockBinding(y,v)}function l(y,x){let v=s[y.id];v===void 0&&(g(y),v=u(y),s[y.id]=v,y.addEventListener("dispose",m));const w=x.program;n.updateUBOMapping(y,w);const M=e.render.frame;r[y.id]!==M&&(h(y),r[y.id]=M)}function u(y){const x=f();y.__bindingPointIndex=x;const v=i.createBuffer(),w=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,w,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const x=s[y.id],v=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let M=0,_=v.length;M<_;M++){const C=Array.isArray(v[M])?v[M]:[v[M]];for(let E=0,T=C.length;E<T;E++){const D=C[E];if(d(D,M,E,w)===!0){const z=D.__offset,q=Array.isArray(D.value)?D.value:[D.value];let K=0;for(let B=0;B<q.length;B++){const P=q[B],I=b(P);typeof P=="number"||typeof P=="boolean"?(D.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,z+K,D.__data)):P.isMatrix3?(D.__data[0]=P.elements[0],D.__data[1]=P.elements[1],D.__data[2]=P.elements[2],D.__data[3]=0,D.__data[4]=P.elements[3],D.__data[5]=P.elements[4],D.__data[6]=P.elements[5],D.__data[7]=0,D.__data[8]=P.elements[6],D.__data[9]=P.elements[7],D.__data[10]=P.elements[8],D.__data[11]=0):(P.toArray(D.__data,K),K+=I.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,x,v,w){const M=y.value,_=x+"_"+v;if(w[_]===void 0)return typeof M=="number"||typeof M=="boolean"?w[_]=M:w[_]=M.clone(),!0;{const C=w[_];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return w[_]=M,!0}else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function g(y){const x=y.uniforms;let v=0;const w=16;for(let _=0,C=x.length;_<C;_++){const E=Array.isArray(x[_])?x[_]:[x[_]];for(let T=0,D=E.length;T<D;T++){const z=E[T],q=Array.isArray(z.value)?z.value:[z.value];for(let K=0,B=q.length;K<B;K++){const P=q[K],I=b(P),F=v%w,L=F%I.boundary,N=F+L;v+=L,N!==0&&w-N<I.storage&&(v+=w-N),z.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=I.storage}}}const M=v%w;return M>0&&(v+=w-M),y.__size=v,y.__cache={},this}function b(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class f2{constructor(e={}){const{canvas:t=zg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),b=new Int32Array(4);let m=null,p=null;const y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let w=!1;this._outputColorSpace=Lt;let M=0,_=0,C=null,E=-1,T=null;const D=new ot,z=new ot;let q=null;const K=new Te(0);let B=0,P=t.width,I=t.height,F=1,L=null,N=null;const W=new ot(0,0,P,I),Q=new ot(0,0,P,I);let fe=!1;const j=new du;let ie=!1,O=!1;const H=new Qe,se=new U,X=new ot,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let de=!1;function Ce(){return C===null?F:1}let k=n;function le(A,$){return t.getContext(A,$)}try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${eu}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Me,!1),k===null){const $="webgl2";if(k=le($,A),k===null)throw le($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ae,re,ce,ee,ne,me,xe,pe,R,S,V,Y,ge,oe,Ie,ye,Re,ke,we,Ee,He,Be,De,Ye;function G(){ae=new yy(k),ae.init(),Be=new n2(k,ae),re=new dy(k,ae,e,Be),ce=new e2(k,ae),re.reversedDepthBuffer&&h&&ce.buffers.depth.setReversed(!0),ee=new My(k),ne=new H_,me=new t2(k,ae,ce,ne,re,Be,ee),xe=new my(v),pe=new xy(v),R=new Cb(k),De=new uy(k,R),S=new _y(k,R,ee,De),V=new Ty(k,S,R,ee),we=new Sy(k,re,me),ye=new py(ne),Y=new B_(v,xe,pe,ae,re,De,ye),ge=new c2(v,ne),oe=new V_,Ie=new K_(ae),ke=new fy(v,xe,pe,ce,V,d,c),Re=new Z_(v,V,re),Ye=new l2(k,ee,re,ce),Ee=new hy(k,ae,ee),He=new wy(k,ae,ee),ee.programs=Y.programs,v.capabilities=re,v.extensions=ae,v.properties=ne,v.renderLists=oe,v.shadowMap=Re,v.state=ce,v.info=ee}G();const Se=new o2(v,k);this.xr=Se,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const A=ae.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ae.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(A){A!==void 0&&(F=A,this.setSize(P,I,!1))},this.getSize=function(A){return A.set(P,I)},this.setSize=function(A,$,ue=!0){if(Se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=A,I=$,t.width=Math.floor(A*F),t.height=Math.floor($*F),ue===!0&&(t.style.width=A+"px",t.style.height=$+"px"),this.setViewport(0,0,A,$)},this.getDrawingBufferSize=function(A){return A.set(P*F,I*F).floor()},this.setDrawingBufferSize=function(A,$,ue){P=A,I=$,F=ue,t.width=Math.floor(A*ue),t.height=Math.floor($*ue),this.setViewport(0,0,A,$)},this.getCurrentViewport=function(A){return A.copy(D)},this.getViewport=function(A){return A.copy(W)},this.setViewport=function(A,$,ue,he){A.isVector4?W.set(A.x,A.y,A.z,A.w):W.set(A,$,ue,he),ce.viewport(D.copy(W).multiplyScalar(F).round())},this.getScissor=function(A){return A.copy(Q)},this.setScissor=function(A,$,ue,he){A.isVector4?Q.set(A.x,A.y,A.z,A.w):Q.set(A,$,ue,he),ce.scissor(z.copy(Q).multiplyScalar(F).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(A){ce.setScissorTest(fe=A)},this.setOpaqueSort=function(A){L=A},this.setTransparentSort=function(A){N=A},this.getClearColor=function(A){return A.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(A=!0,$=!0,ue=!0){let he=0;if(A){let te=!1;if(C!==null){const Ae=C.texture.format;te=Ae===ou||Ae===ru||Ae===su}if(te){const Ae=C.texture.type,Fe=Ae===Gn||Ae===ts||Ae===wo||Ae===Mo||Ae===nu||Ae===iu,Ge=ke.getClearColor(),ze=ke.getClearAlpha(),Ke=Ge.r,Je=Ge.g,je=Ge.b;Fe?(g[0]=Ke,g[1]=Je,g[2]=je,g[3]=ze,k.clearBufferuiv(k.COLOR,0,g)):(b[0]=Ke,b[1]=Je,b[2]=je,b[3]=ze,k.clearBufferiv(k.COLOR,0,b))}else he|=k.COLOR_BUFFER_BIT}$&&(he|=k.DEPTH_BUFFER_BIT),ue&&(he|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),ke.dispose(),oe.dispose(),Ie.dispose(),ne.dispose(),xe.dispose(),pe.dispose(),V.dispose(),De.dispose(),Ye.dispose(),Y.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",pt),Se.removeEventListener("sessionend",fi),wn.stop()};function Pe(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const A=ee.autoReset,$=Re.enabled,ue=Re.autoUpdate,he=Re.needsUpdate,te=Re.type;G(),ee.autoReset=A,Re.enabled=$,Re.autoUpdate=ue,Re.needsUpdate=he,Re.type=te}function Me(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function be(A){const $=A.target;$.removeEventListener("dispose",be),Oe($)}function Oe(A){qe(A),ne.remove(A)}function qe(A){const $=ne.get(A).programs;$!==void 0&&($.forEach(function(ue){Y.releaseProgram(ue)}),A.isShaderMaterial&&Y.releaseShaderCache(A))}this.renderBufferDirect=function(A,$,ue,he,te,Ae){$===null&&($=Z);const Fe=te.isMesh&&te.matrixWorld.determinant()<0,Ge=Jo(A,$,ue,he,te);ce.setMaterial(he,Fe);let ze=ue.index,Ke=1;if(he.wireframe===!0){if(ze=S.getWireframeAttribute(ue),ze===void 0)return;Ke=2}const Je=ue.drawRange,je=ue.attributes.position;let at=Je.start*Ke,vt=(Je.start+Je.count)*Ke;Ae!==null&&(at=Math.max(at,Ae.start*Ke),vt=Math.min(vt,(Ae.start+Ae.count)*Ke)),ze!==null?(at=Math.max(at,0),vt=Math.min(vt,ze.count)):je!=null&&(at=Math.max(at,0),vt=Math.min(vt,je.count));const Pt=vt-at;if(Pt<0||Pt===1/0)return;De.setup(te,he,Ge,ue,ze);let yt,xt=Ee;if(ze!==null&&(yt=R.get(ze),xt=He,xt.setIndex(yt)),te.isMesh)he.wireframe===!0?(ce.setLineWidth(he.wireframeLinewidth*Ce()),xt.setMode(k.LINES)):xt.setMode(k.TRIANGLES);else if(te.isLine){let Xe=he.linewidth;Xe===void 0&&(Xe=1),ce.setLineWidth(Xe*Ce()),te.isLineSegments?xt.setMode(k.LINES):te.isLineLoop?xt.setMode(k.LINE_LOOP):xt.setMode(k.LINE_STRIP)}else te.isPoints?xt.setMode(k.POINTS):te.isSprite&&xt.setMode(k.TRIANGLES);if(te.isBatchedMesh)if(te._multiDrawInstances!==null)Po("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount,te._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))xt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{const Xe=te._multiDrawStarts,St=te._multiDrawCounts,ft=te._multiDrawCount,pn=ze?R.get(ze).bytesPerElement:1,Ts=ne.get(he).currentProgram.getUniforms();for(let mn=0;mn<ft;mn++)Ts.setValue(k,"_gl_DrawID",mn),xt.render(Xe[mn]/pn,St[mn])}else if(te.isInstancedMesh)xt.renderInstances(at,Pt,te.count);else if(ue.isInstancedBufferGeometry){const Xe=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,St=Math.min(ue.instanceCount,Xe);xt.renderInstances(at,Pt,St)}else xt.render(at,Pt)};function lt(A,$,ue){A.transparent===!0&&A.side===Rt&&A.forceSinglePass===!1?(A.side=Xt,A.needsUpdate=!0,Ii(A,$,ue),A.side=ri,A.needsUpdate=!0,Ii(A,$,ue),A.side=Rt):Ii(A,$,ue)}this.compile=function(A,$,ue=null){ue===null&&(ue=A),p=Ie.get(ue),p.init($),x.push(p),ue.traverseVisible(function(te){te.isLight&&te.layers.test($.layers)&&(p.pushLight(te),te.castShadow&&p.pushShadow(te))}),A!==ue&&A.traverseVisible(function(te){te.isLight&&te.layers.test($.layers)&&(p.pushLight(te),te.castShadow&&p.pushShadow(te))}),p.setupLights();const he=new Set;return A.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;const Ae=te.material;if(Ae)if(Array.isArray(Ae))for(let Fe=0;Fe<Ae.length;Fe++){const Ge=Ae[Fe];lt(Ge,ue,te),he.add(Ge)}else lt(Ae,ue,te),he.add(Ae)}),p=x.pop(),he},this.compileAsync=function(A,$,ue=null){const he=this.compile(A,$,ue);return new Promise(te=>{function Ae(){if(he.forEach(function(Fe){ne.get(Fe).currentProgram.isReady()&&he.delete(Fe)}),he.size===0){te(A);return}setTimeout(Ae,10)}ae.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let et=null;function tt(A){et&&et(A)}function pt(){wn.stop()}function fi(){wn.start()}const wn=new am;wn.setAnimationLoop(tt),typeof self<"u"&&wn.setContext(self),this.setAnimationLoop=function(A){et=A,Se.setAnimationLoop(A),A===null?wn.stop():wn.start()},Se.addEventListener("sessionstart",pt),Se.addEventListener("sessionend",fi),this.render=function(A,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(Se.cameraAutoUpdate===!0&&Se.updateCamera($),$=Se.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,$,C),p=Ie.get(A,x.length),p.init($),x.push(p),H.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),j.setFromProjectionMatrix(H,ti,$.reversedDepth),O=this.localClippingEnabled,ie=ye.init(this.clippingPlanes,O),m=oe.get(A,y.length),m.init(),y.push(m),Se.enabled===!0&&Se.isPresenting===!0){const Ae=v.xr.getDepthSensingMesh();Ae!==null&&kr(Ae,$,-1/0,v.sortObjects)}kr(A,$,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(L,N),de=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,de&&ke.addToRenderList(m,A),this.info.render.frame++,ie===!0&&ye.beginShadows();const ue=p.state.shadowsArray;Re.render(ue,A,$),ie===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();const he=m.opaque,te=m.transmissive;if(p.setupLights(),$.isArrayCamera){const Ae=$.cameras;if(te.length>0)for(let Fe=0,Ge=Ae.length;Fe<Ge;Fe++){const ze=Ae[Fe];$o(he,te,A,ze)}de&&ke.render(A);for(let Fe=0,Ge=Ae.length;Fe<Ge;Fe++){const ze=Ae[Fe];Di(m,A,ze,ze.viewport)}}else te.length>0&&$o(he,te,A,$),de&&ke.render(A),Di(m,A,$);C!==null&&_===0&&(me.updateMultisampleRenderTarget(C),me.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(v,A,$),De.resetDefaultState(),E=-1,T=null,x.pop(),x.length>0?(p=x[x.length-1],ie===!0&&ye.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function kr(A,$,ue,he){if(A.visible===!1)return;if(A.layers.test($.layers)){if(A.isGroup)ue=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update($);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||j.intersectsSprite(A)){he&&X.setFromMatrixPosition(A.matrixWorld).applyMatrix4(H);const Fe=V.update(A),Ge=A.material;Ge.visible&&m.push(A,Fe,Ge,ue,X.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||j.intersectsObject(A))){const Fe=V.update(A),Ge=A.material;if(he&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),X.copy(A.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),X.copy(Fe.boundingSphere.center)),X.applyMatrix4(A.matrixWorld).applyMatrix4(H)),Array.isArray(Ge)){const ze=Fe.groups;for(let Ke=0,Je=ze.length;Ke<Je;Ke++){const je=ze[Ke],at=Ge[je.materialIndex];at&&at.visible&&m.push(A,Fe,at,ue,X.z,je)}}else Ge.visible&&m.push(A,Fe,Ge,ue,X.z,null)}}const Ae=A.children;for(let Fe=0,Ge=Ae.length;Fe<Ge;Fe++)kr(Ae[Fe],$,ue,he)}function Di(A,$,ue,he){const te=A.opaque,Ae=A.transmissive,Fe=A.transparent;p.setupLightsView(ue),ie===!0&&ye.setGlobalState(v.clippingPlanes,ue),he&&ce.viewport(D.copy(he)),te.length>0&&Ss(te,$,ue),Ae.length>0&&Ss(Ae,$,ue),Fe.length>0&&Ss(Fe,$,ue),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function $o(A,$,ue,he){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[he.id]===void 0&&(p.state.transmissionRenderTarget[he.id]=new yn(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?Hn:Gn,minFilter:ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));const Ae=p.state.transmissionRenderTarget[he.id],Fe=he.viewport||D;Ae.setSize(Fe.z*v.transmissionResolutionScale,Fe.w*v.transmissionResolutionScale);const Ge=v.getRenderTarget(),ze=v.getActiveCubeFace(),Ke=v.getActiveMipmapLevel();v.setRenderTarget(Ae),v.getClearColor(K),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),de&&ke.render(ue);const Je=v.toneMapping;v.toneMapping=Zi;const je=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),p.setupLightsView(he),ie===!0&&ye.setGlobalState(v.clippingPlanes,he),Ss(A,ue,he),me.updateMultisampleRenderTarget(Ae),me.updateRenderTargetMipmap(Ae),ae.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let vt=0,Pt=$.length;vt<Pt;vt++){const yt=$[vt],xt=yt.object,Xe=yt.geometry,St=yt.material,ft=yt.group;if(St.side===Rt&&xt.layers.test(he.layers)){const pn=St.side;St.side=Xt,St.needsUpdate=!0,Ko(xt,ue,he,Xe,St,ft),St.side=pn,St.needsUpdate=!0,at=!0}}at===!0&&(me.updateMultisampleRenderTarget(Ae),me.updateRenderTargetMipmap(Ae))}v.setRenderTarget(Ge,ze,Ke),v.setClearColor(K,B),je!==void 0&&(he.viewport=je),v.toneMapping=Je}function Ss(A,$,ue){const he=$.isScene===!0?$.overrideMaterial:null;for(let te=0,Ae=A.length;te<Ae;te++){const Fe=A[te],Ge=Fe.object,ze=Fe.geometry,Ke=Fe.group;let Je=Fe.material;Je.allowOverride===!0&&he!==null&&(Je=he),Ge.layers.test(ue.layers)&&Ko(Ge,$,ue,ze,Je,Ke)}}function Ko(A,$,ue,he,te,Ae){A.onBeforeRender(v,$,ue,he,te,Ae),A.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),te.onBeforeRender(v,$,ue,he,A,Ae),te.transparent===!0&&te.side===Rt&&te.forceSinglePass===!1?(te.side=Xt,te.needsUpdate=!0,v.renderBufferDirect(ue,$,he,te,A,Ae),te.side=ri,te.needsUpdate=!0,v.renderBufferDirect(ue,$,he,te,A,Ae),te.side=Rt):v.renderBufferDirect(ue,$,he,te,A,Ae),A.onAfterRender(v,$,ue,he,te,Ae)}function Ii(A,$,ue){$.isScene!==!0&&($=Z);const he=ne.get(A),te=p.state.lights,Ae=p.state.shadowsArray,Fe=te.state.version,Ge=Y.getParameters(A,te.state,Ae,$,ue),ze=Y.getProgramCacheKey(Ge);let Ke=he.programs;he.environment=A.isMeshStandardMaterial?$.environment:null,he.fog=$.fog,he.envMap=(A.isMeshStandardMaterial?pe:xe).get(A.envMap||he.environment),he.envMapRotation=he.environment!==null&&A.envMap===null?$.environmentRotation:A.envMapRotation,Ke===void 0&&(A.addEventListener("dispose",be),Ke=new Map,he.programs=Ke);let Je=Ke.get(ze);if(Je!==void 0){if(he.currentProgram===Je&&he.lightsStateVersion===Fe)return Ui(A,Ge),Je}else Ge.uniforms=Y.getUniforms(A),A.onBeforeCompile(Ge,v),Je=Y.acquireProgram(Ge,ze),Ke.set(ze,Je),he.uniforms=Ge.uniforms;const je=he.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(je.clippingPlanes=ye.uniform),Ui(A,Ge),he.needsLights=ve(A),he.lightsStateVersion=Fe,he.needsLights&&(je.ambientLightColor.value=te.state.ambient,je.lightProbe.value=te.state.probe,je.directionalLights.value=te.state.directional,je.directionalLightShadows.value=te.state.directionalShadow,je.spotLights.value=te.state.spot,je.spotLightShadows.value=te.state.spotShadow,je.rectAreaLights.value=te.state.rectArea,je.ltc_1.value=te.state.rectAreaLTC1,je.ltc_2.value=te.state.rectAreaLTC2,je.pointLights.value=te.state.point,je.pointLightShadows.value=te.state.pointShadow,je.hemisphereLights.value=te.state.hemi,je.directionalShadowMap.value=te.state.directionalShadowMap,je.directionalShadowMatrix.value=te.state.directionalShadowMatrix,je.spotShadowMap.value=te.state.spotShadowMap,je.spotLightMatrix.value=te.state.spotLightMatrix,je.spotLightMap.value=te.state.spotLightMap,je.pointShadowMap.value=te.state.pointShadowMap,je.pointShadowMatrix.value=te.state.pointShadowMatrix),he.currentProgram=Je,he.uniformsList=null,Je}function Yo(A){if(A.uniformsList===null){const $=A.currentProgram.getUniforms();A.uniformsList=Ya.seqWithValue($.seq,A.uniforms)}return A.uniformsList}function Ui(A,$){const ue=ne.get(A);ue.outputColorSpace=$.outputColorSpace,ue.batching=$.batching,ue.batchingColor=$.batchingColor,ue.instancing=$.instancing,ue.instancingColor=$.instancingColor,ue.instancingMorph=$.instancingMorph,ue.skinning=$.skinning,ue.morphTargets=$.morphTargets,ue.morphNormals=$.morphNormals,ue.morphColors=$.morphColors,ue.morphTargetsCount=$.morphTargetsCount,ue.numClippingPlanes=$.numClippingPlanes,ue.numIntersection=$.numClipIntersection,ue.vertexAlphas=$.vertexAlphas,ue.vertexTangents=$.vertexTangents,ue.toneMapping=$.toneMapping}function Jo(A,$,ue,he,te){$.isScene!==!0&&($=Z),me.resetTextureUnits();const Ae=$.fog,Fe=he.isMeshStandardMaterial?$.environment:null,Ge=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:rn,ze=(he.isMeshStandardMaterial?pe:xe).get(he.envMap||Fe),Ke=he.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,Je=!!ue.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),je=!!ue.morphAttributes.position,at=!!ue.morphAttributes.normal,vt=!!ue.morphAttributes.color;let Pt=Zi;he.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Pt=v.toneMapping);const yt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,xt=yt!==void 0?yt.length:0,Xe=ne.get(he),St=p.state.lights;if(ie===!0&&(O===!0||A!==T)){const Zt=A===T&&he.id===E;ye.setState(he,A,Zt)}let ft=!1;he.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==St.state.version||Xe.outputColorSpace!==Ge||te.isBatchedMesh&&Xe.batching===!1||!te.isBatchedMesh&&Xe.batching===!0||te.isBatchedMesh&&Xe.batchingColor===!0&&te.colorTexture===null||te.isBatchedMesh&&Xe.batchingColor===!1&&te.colorTexture!==null||te.isInstancedMesh&&Xe.instancing===!1||!te.isInstancedMesh&&Xe.instancing===!0||te.isSkinnedMesh&&Xe.skinning===!1||!te.isSkinnedMesh&&Xe.skinning===!0||te.isInstancedMesh&&Xe.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Xe.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Xe.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Xe.instancingMorph===!1&&te.morphTexture!==null||Xe.envMap!==ze||he.fog===!0&&Xe.fog!==Ae||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==ye.numPlanes||Xe.numIntersection!==ye.numIntersection)||Xe.vertexAlphas!==Ke||Xe.vertexTangents!==Je||Xe.morphTargets!==je||Xe.morphNormals!==at||Xe.morphColors!==vt||Xe.toneMapping!==Pt||Xe.morphTargetsCount!==xt)&&(ft=!0):(ft=!0,Xe.__version=he.version);let pn=Xe.currentProgram;ft===!0&&(pn=Ii(he,$,te));let Ts=!1,mn=!1,Dr=!1;const Tt=pn.getUniforms(),Mn=Xe.uniforms;if(ce.useProgram(pn.program)&&(Ts=!0,mn=!0,Dr=!0),he.id!==E&&(E=he.id,mn=!0),Ts||T!==A){ce.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Tt.setValue(k,"projectionMatrix",A.projectionMatrix),Tt.setValue(k,"viewMatrix",A.matrixWorldInverse);const on=Tt.map.cameraPosition;on!==void 0&&on.setValue(k,se.setFromMatrixPosition(A.matrixWorld)),re.logarithmicDepthBuffer&&Tt.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&Tt.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),T!==A&&(T=A,mn=!0,Dr=!0)}if(te.isSkinnedMesh){Tt.setOptional(k,te,"bindMatrix"),Tt.setOptional(k,te,"bindMatrixInverse");const Zt=te.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),Tt.setValue(k,"boneTexture",Zt.boneTexture,me))}te.isBatchedMesh&&(Tt.setOptional(k,te,"batchingTexture"),Tt.setValue(k,"batchingTexture",te._matricesTexture,me),Tt.setOptional(k,te,"batchingIdTexture"),Tt.setValue(k,"batchingIdTexture",te._indirectTexture,me),Tt.setOptional(k,te,"batchingColorTexture"),te._colorsTexture!==null&&Tt.setValue(k,"batchingColorTexture",te._colorsTexture,me));const Sn=ue.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&we.update(te,ue,pn),(mn||Xe.receiveShadow!==te.receiveShadow)&&(Xe.receiveShadow=te.receiveShadow,Tt.setValue(k,"receiveShadow",te.receiveShadow)),he.isMeshGouraudMaterial&&he.envMap!==null&&(Mn.envMap.value=ze,Mn.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),he.isMeshStandardMaterial&&he.envMap===null&&$.environment!==null&&(Mn.envMapIntensity.value=$.environmentIntensity),mn&&(Tt.setValue(k,"toneMappingExposure",v.toneMappingExposure),Xe.needsLights&&J(Mn,Dr),Ae&&he.fog===!0&&ge.refreshFogUniforms(Mn,Ae),ge.refreshMaterialUniforms(Mn,he,F,I,p.state.transmissionRenderTarget[A.id]),Ya.upload(k,Yo(Xe),Mn,me)),he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(Ya.upload(k,Yo(Xe),Mn,me),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&Tt.setValue(k,"center",te.center),Tt.setValue(k,"modelViewMatrix",te.modelViewMatrix),Tt.setValue(k,"normalMatrix",te.normalMatrix),Tt.setValue(k,"modelMatrix",te.matrixWorld),he.isShaderMaterial||he.isRawShaderMaterial){const Zt=he.uniformsGroups;for(let on=0,Rc=Zt.length;on<Rc;on++){const ns=Zt[on];Ye.update(ns,pn),Ye.bind(ns,pn)}}return pn}function J(A,$){A.ambientLightColor.needsUpdate=$,A.lightProbe.needsUpdate=$,A.directionalLights.needsUpdate=$,A.directionalLightShadows.needsUpdate=$,A.pointLights.needsUpdate=$,A.pointLightShadows.needsUpdate=$,A.spotLights.needsUpdate=$,A.spotLightShadows.needsUpdate=$,A.rectAreaLights.needsUpdate=$,A.hemisphereLights.needsUpdate=$}function ve(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,$,ue){const he=ne.get(A);he.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),ne.get(A.texture).__webglTexture=$,ne.get(A.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:ue,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,$){const ue=ne.get(A);ue.__webglFramebuffer=$,ue.__useDefaultFramebuffer=$===void 0};const Le=k.createFramebuffer();this.setRenderTarget=function(A,$=0,ue=0){C=A,M=$,_=ue;let he=!0,te=null,Ae=!1,Fe=!1;if(A){const ze=ne.get(A);if(ze.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(k.FRAMEBUFFER,null),he=!1;else if(ze.__webglFramebuffer===void 0)me.setupRenderTarget(A);else if(ze.__hasExternalTextures)me.rebindTextures(A,ne.get(A.texture).__webglTexture,ne.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const je=A.depthTexture;if(ze.__boundDepthTexture!==je){if(je!==null&&ne.has(je)&&(A.width!==je.image.width||A.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(A)}}const Ke=A.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Fe=!0);const Je=ne.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Je[$])?te=Je[$][ue]:te=Je[$],Ae=!0):A.samples>0&&me.useMultisampledRTT(A)===!1?te=ne.get(A).__webglMultisampledFramebuffer:Array.isArray(Je)?te=Je[ue]:te=Je,D.copy(A.viewport),z.copy(A.scissor),q=A.scissorTest}else D.copy(W).multiplyScalar(F).floor(),z.copy(Q).multiplyScalar(F).floor(),q=fe;if(ue!==0&&(te=Le),ce.bindFramebuffer(k.FRAMEBUFFER,te)&&he&&ce.drawBuffers(A,te),ce.viewport(D),ce.scissor(z),ce.setScissorTest(q),Ae){const ze=ne.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+$,ze.__webglTexture,ue)}else if(Fe){const ze=$;for(let Ke=0;Ke<A.textures.length;Ke++){const Je=ne.get(A.textures[Ke]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ke,Je.__webglTexture,ue,ze)}}else if(A!==null&&ue!==0){const ze=ne.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ze.__webglTexture,ue)}E=-1},this.readRenderTargetPixels=function(A,$,ue,he,te,Ae,Fe,Ge=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=ne.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(ze=ze[Fe]),ze){ce.bindFramebuffer(k.FRAMEBUFFER,ze);try{const Ke=A.textures[Ge],Je=Ke.format,je=Ke.type;if(!re.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=A.width-he&&ue>=0&&ue<=A.height-te&&(A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ge),k.readPixels($,ue,he,te,Be.convert(Je),Be.convert(je),Ae))}finally{const Ke=C!==null?ne.get(C).__webglFramebuffer:null;ce.bindFramebuffer(k.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(A,$,ue,he,te,Ae,Fe,Ge=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=ne.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(ze=ze[Fe]),ze)if($>=0&&$<=A.width-he&&ue>=0&&ue<=A.height-te){ce.bindFramebuffer(k.FRAMEBUFFER,ze);const Ke=A.textures[Ge],Je=Ke.format,je=Ke.type;if(!re.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const at=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,at),k.bufferData(k.PIXEL_PACK_BUFFER,Ae.byteLength,k.STREAM_READ),A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ge),k.readPixels($,ue,he,te,Be.convert(Je),Be.convert(je),0);const vt=C!==null?ne.get(C).__webglFramebuffer:null;ce.bindFramebuffer(k.FRAMEBUFFER,vt);const Pt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Bg(k,Pt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,at),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ae),k.deleteBuffer(at),k.deleteSync(Pt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,$=null,ue=0){const he=Math.pow(2,-ue),te=Math.floor(A.image.width*he),Ae=Math.floor(A.image.height*he),Fe=$!==null?$.x:0,Ge=$!==null?$.y:0;me.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,ue,0,0,Fe,Ge,te,Ae),ce.unbindTexture()};const $e=k.createFramebuffer(),Ve=k.createFramebuffer();this.copyTextureToTexture=function(A,$,ue=null,he=null,te=0,Ae=null){Ae===null&&(te!==0?(Po("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ae=te,te=0):Ae=0);let Fe,Ge,ze,Ke,Je,je,at,vt,Pt;const yt=A.isCompressedTexture?A.mipmaps[Ae]:A.image;if(ue!==null)Fe=ue.max.x-ue.min.x,Ge=ue.max.y-ue.min.y,ze=ue.isBox3?ue.max.z-ue.min.z:1,Ke=ue.min.x,Je=ue.min.y,je=ue.isBox3?ue.min.z:0;else{const Sn=Math.pow(2,-te);Fe=Math.floor(yt.width*Sn),Ge=Math.floor(yt.height*Sn),A.isDataArrayTexture?ze=yt.depth:A.isData3DTexture?ze=Math.floor(yt.depth*Sn):ze=1,Ke=0,Je=0,je=0}he!==null?(at=he.x,vt=he.y,Pt=he.z):(at=0,vt=0,Pt=0);const xt=Be.convert($.format),Xe=Be.convert($.type);let St;$.isData3DTexture?(me.setTexture3D($,0),St=k.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(me.setTexture2DArray($,0),St=k.TEXTURE_2D_ARRAY):(me.setTexture2D($,0),St=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,$.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,$.unpackAlignment);const ft=k.getParameter(k.UNPACK_ROW_LENGTH),pn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Ts=k.getParameter(k.UNPACK_SKIP_PIXELS),mn=k.getParameter(k.UNPACK_SKIP_ROWS),Dr=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,yt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,yt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ke),k.pixelStorei(k.UNPACK_SKIP_ROWS,Je),k.pixelStorei(k.UNPACK_SKIP_IMAGES,je);const Tt=A.isDataArrayTexture||A.isData3DTexture,Mn=$.isDataArrayTexture||$.isData3DTexture;if(A.isDepthTexture){const Sn=ne.get(A),Zt=ne.get($),on=ne.get(Sn.__renderTarget),Rc=ne.get(Zt.__renderTarget);ce.bindFramebuffer(k.READ_FRAMEBUFFER,on.__webglFramebuffer),ce.bindFramebuffer(k.DRAW_FRAMEBUFFER,Rc.__webglFramebuffer);for(let ns=0;ns<ze;ns++)Tt&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ne.get(A).__webglTexture,te,je+ns),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ne.get($).__webglTexture,Ae,Pt+ns)),k.blitFramebuffer(Ke,Je,Fe,Ge,at,vt,Fe,Ge,k.DEPTH_BUFFER_BIT,k.NEAREST);ce.bindFramebuffer(k.READ_FRAMEBUFFER,null),ce.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(te!==0||A.isRenderTargetTexture||ne.has(A)){const Sn=ne.get(A),Zt=ne.get($);ce.bindFramebuffer(k.READ_FRAMEBUFFER,$e),ce.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ve);for(let on=0;on<ze;on++)Tt?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Sn.__webglTexture,te,je+on):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Sn.__webglTexture,te),Mn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Zt.__webglTexture,Ae,Pt+on):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Zt.__webglTexture,Ae),te!==0?k.blitFramebuffer(Ke,Je,Fe,Ge,at,vt,Fe,Ge,k.COLOR_BUFFER_BIT,k.NEAREST):Mn?k.copyTexSubImage3D(St,Ae,at,vt,Pt+on,Ke,Je,Fe,Ge):k.copyTexSubImage2D(St,Ae,at,vt,Ke,Je,Fe,Ge);ce.bindFramebuffer(k.READ_FRAMEBUFFER,null),ce.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Mn?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(St,Ae,at,vt,Pt,Fe,Ge,ze,xt,Xe,yt.data):$.isCompressedArrayTexture?k.compressedTexSubImage3D(St,Ae,at,vt,Pt,Fe,Ge,ze,xt,yt.data):k.texSubImage3D(St,Ae,at,vt,Pt,Fe,Ge,ze,xt,Xe,yt):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ae,at,vt,Fe,Ge,xt,Xe,yt.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ae,at,vt,yt.width,yt.height,xt,yt.data):k.texSubImage2D(k.TEXTURE_2D,Ae,at,vt,Fe,Ge,xt,Xe,yt);k.pixelStorei(k.UNPACK_ROW_LENGTH,ft),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,pn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ts),k.pixelStorei(k.UNPACK_SKIP_ROWS,mn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Dr),Ae===0&&$.generateMipmaps&&k.generateMipmap(St),ce.unbindTexture()},this.initRenderTarget=function(A){ne.get(A).__webglFramebuffer===void 0&&me.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?me.setTextureCube(A,0):A.isData3DTexture?me.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?me.setTexture2DArray(A,0):me.setTexture2D(A,0),ce.unbindTexture()},this.resetState=function(){M=0,_=0,C=null,ce.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}const Ja={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ms{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const u2=new Ec(-1,1,1,-1,0,1);class h2 extends ht{constructor(){super(),this.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new We([0,2,0,0,2,0],2))}}const d2=new h2;class jo{constructor(e){this._mesh=new nt(d2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,u2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class p2 extends Ms{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof dt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=uc.clone(e.uniforms),this.material=new dt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new jo(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class pd extends Ms{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class m2 extends Ms{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class g2{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new _e);this._width=n.width,this._height=n.height,t=new yn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Hn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new p2(Ja),this.copyPass.material.blending=Ri,this.clock=new bb}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}pd!==void 0&&(o instanceof pd?n=!0:o instanceof m2&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new _e);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class v2 extends Ms{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Te}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const b2={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Te(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class wr extends Ms{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new _e(e.x,e.y):new _e(256,256),this.clearColor=new Te(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new yn(r,o,{type:Hn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new yn(r,o,{type:Hn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const h=new yn(r,o,{type:Hn});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),o=Math.round(o/2)}const a=b2;this.highPassUniforms=uc.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new dt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new _e(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=uc.clone(Ja.uniforms),this.blendMaterial=new dt({uniforms:this.copyUniforms,vertexShader:Ja.vertexShader,fragmentShader:Ja.fragmentShader,blending:_o,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Te,this._oldClearAlpha=1,this._basic=new It,this._fsQuad=new jo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new _e(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=wr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=wr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new dt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new _e(.5,.5)},direction:{value:new _e(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new dt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}wr.BlurDirectionX=new _e(1,0);wr.BlurDirectionY=new _e(0,1);const hm=`
  vec3 candy(vec3 c) {
    c *= 1.2; c = max(vec3(0.), mix(vec3(dot(c, vec3(.25, .6, .15))), c, 1.48));
    float peak = max(c.r, max(c.g, c.b)), to = peak < .72 ? peak : .72 + .28 * (1. - exp(-(peak - .72) / .6));
    c *= to / max(peak, 1e-4); return mix(c, c * c * (3. - 2. * c), .26);
  }
`;Ze.tonemapping_pars_fragment=Ze.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",hm+"vec3 CustomToneMapping( vec3 color ) { return candy( color * toneMappingExposure ); }");class x2 extends Ms{constructor(){super(),this.surge=this.fever=0,this.material=new dt({toneMapped:!1,depthTest:!1,depthWrite:!1,uniforms:{map:{value:null},aspect:{value:1},surge:{value:0},fever:{value:0}},vertexShader:"varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`varying vec2 at; uniform sampler2D map; uniform float aspect, surge, fever; ${hm}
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
        }`}),this.quad=new jo(this.material)}setSize(e,t){this.material.uniforms.aspect.value=e/t}render(e,t,n){const s=this.material.uniforms;s.map.value=n.texture,s.surge.value=this.surge,s.fever.value=this.fever,e.setRenderTarget(this.renderToScreen?null:t),this.quad.render(e)}dispose(){this.material.dispose(),this.quad.dispose()}}const md="varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0., 1.); }",gd=`
  varying vec2 at; uniform highp sampler2D depth; uniform vec2 range, lens;
  float away(vec2 p) { float z = textureLod(depth, p, 0.).r; return range.x * range.y / (range.y - z * (range.y - range.x)); }
  vec3 spot(vec2 p, float z) { return vec3((p * 2. - 1.) * lens * z, z); }
`;class y2 extends Ms{constructor(){super(),this.needsSwap=!0,this.camera=null;const e={depth:{value:null},range:{value:new _e(.1,1e3)},lens:{value:new _e(1,1)},pixel:{value:new _e},forest:{value:new U},viewToWorld:{value:new Qe}};this.target=new yn(1,1,{depthBuffer:!1,type:Hn}),this.find=new dt({uniforms:e,vertexShader:md,fragmentShader:`${gd} uniform vec2 pixel; uniform vec3 forest; uniform mat4 viewToWorld;
        float leaf(vec2 p) {
          p = fract(p * vec2(.1631, .1523));
          p += dot(p, p + 33.33);
          return fract(p.x * p.y);
        }
        float grove(vec2 p) {
          vec2 g = floor(p), f = smoothstep(0., 1., fract(p));
          return mix(mix(leaf(g), leaf(g+vec2(1.,0.)), f.x),
                     mix(leaf(g+vec2(0.,1.)), leaf(g+1.), f.x), f.y);
        }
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
          float shadow = 0.;
          if (forest.z > 0.) {
            // Project overhead branches down the sun vector onto the deck,
            // trunks and forest floor. The pattern stays put as we fly.
            vec3 world = (viewToWorld * vec4(p.xy, -z, 1.)).xyz;
            vec2 q = (world.xz - world.y * forest.xy) * .108;
            float gaps = .56*grove(q) + .3*grove(q*3.2) + .14*grove(q*11.4);
            shadow = smoothstep(.39, .63, gaps) * forest.z * (1.-smoothstep(17., 30., world.y));
            shadow *= smoothstep(4.,10.,z) * (1.-smoothstep(48.,135.,z));
          }
          gl_FragColor = vec4(mix(shade, 1., smoothstep(90., 170., z)), z, shadow, 1.);
        }`}),this.apply=new dt({uniforms:{...e,picture:{value:null},shade:{value:this.target.texture}},vertexShader:md,fragmentShader:`${gd} uniform sampler2D picture, shade; uniform vec2 pixel;
        void main() {
          vec4 c = texture2D(picture, at); float z = away(at), sum = 0., all = 0., leaves = 0.;
          for (int y = -2; y <= 1; y++) for (int x = -2; x <= 1; x++) {
            vec3 s = texture2D(shade, at + (vec2(x, y) + .5) * pixel).rgb; float w = exp(-abs(s.g - z) / (.04 * z + .05));
            sum += s.r * w; leaves += s.b * w; all += w; }
          float k = all > .01 ? sum / all : 1.;
          // Creases keep a little of their own colour instead of going grey.
          c.rgb *= mix(vec3(.16, .13, .2) + .25 * c.rgb / max(.2, max(c.r, max(c.g, c.b))), vec3(1.), k);
          // Leave luminous hoops and trails lit through the shade.
          float matte = 1. - smoothstep(.65, 1.25, max(c.r, max(c.g,c.b)));
          c.rgb *= 1. - vec3(.64,.48,.21) * matte * leaves / max(.01, all);
          gl_FragColor = c;
        }`}),this.quad=new jo}canopy(e,t){const n=Math.max(.1,e.y);this.find.uniforms.forest.value.set(e.x/n,e.z/n,t)}setSize(e,t){const n=Math.max(1,Math.round(e/2)),s=Math.max(1,Math.round(t/2));this.target.setSize(n,s),this.find.uniforms.pixel.value.set(1/n,1/s)}render(e,t,n){const{find:s,apply:r,camera:o,quad:a}=this;s.uniforms.depth.value=n.depthTexture,s.uniforms.viewToWorld.value.copy(o.matrixWorld),s.uniforms.range.value.set(o.near,o.far);const c=Math.tan(o.fov*Math.PI/360);s.uniforms.lens.value.set(c*o.aspect,c),r.uniforms.picture.value=n.texture,a.material=s,e.setRenderTarget(this.target),a.render(e),a.material=r,e.setRenderTarget(this.renderToScreen?null:t),a.render(e)}dispose(){this.target.dispose(),this.find.dispose(),this.apply.dispose(),this.quad.dispose()}}function _2(i,e,t){const n=t.quality==="low",s=new f2({canvas:i,context:e});s.toneMapping=_p,s.info.autoReset=!1;const r=new Gp;r.background=new Te(8445695),r.fog=new fu(12380671,110,430);const o=new om(16773324,2.5);o.castShadow=s.shadowMap.enabled=!n,s.shadowMap.type=xp,o.shadow.mapSize.setScalar(2048),Object.assign(o.shadow.camera,{left:-26,right:26,top:30,bottom:-26,near:.4,far:118}),o.shadow.camera.updateProjectionMatrix(),o.shadow.normalBias=.03,o.shadow.bias=-2e-4,o.shadow.intensity=.72,r.add(o,o.target);let a,c,l,u,f;n||(a=new g2(s,new yn(1,1,{type:Hn,samples:4,depthTexture:new gu(1,1,ts)})),c=new v2(r,null),l=new wr(new _e(1,1),.36,.55,.95),u=new y2,a.addPass(c),a.addPass(u),a.addPass(l),f=new x2,a.addPass(f));const h=[];function d(x){const v=performance.now()+4;for(;h.length&&performance.now()<v;){const w=h[0];if(w.maps.length)s.initTexture(w.maps.pop());else if(w.crew)if(w.ready)h.shift(),w.done();else return;else{w.crew=new Wt().add(...w.meshes);const M=s.getRenderTarget();s.setRenderTarget(a?.readBuffer??null),s.compileAsync(w.crew,x,r).then(()=>w.ready=!0),s.setRenderTarget(M);return}}}let g="new";function b(x){if(g==="new"){g="busy";const v=s.getRenderTarget();s.setRenderTarget(a?.readBuffer??null),s.compileAsync(r,x).then(()=>g="ready",()=>g="ready"),s.setRenderTarget(v)}return g==="ready"}let m;const p=new jo(new dt({uniforms:{before:{value:null},after:{value:null},amount:{value:0}},vertexShader:"void main() { gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`uniform sampler2D before, after; uniform float amount;
        void main() {
          ivec2 p = ivec2(gl_FragCoord.xy);
          gl_FragColor = mix(texelFetch(before, p, 0), texelFetch(after, p, 0), amount);
        }`,depthTest:!1,depthWrite:!1,toneMapped:!1}));let y;return{prepared:b,admit(x,v){const w=new Set;for(const{material:M}of x)for(const _ of[M.map,M.normalMap,M.aoMap,M.roughnessMap,M.metalnessMap])_&&w.add(_);h.push({meshes:x,maps:[...w],done:v})},gpu:s,scene:r,reflections(x,v,w){if(m&&w<=0)return x.texture;if(w>=1)return v.texture;m||(m=x.clone(),m.depthBuffer=!1);const M=p.material.uniforms;M.before.value=x.texture,M.after.value=v.texture,M.amount.value=w;const _=s.getRenderTarget();return s.setRenderTarget(m),p.render(s),s.setRenderTarget(_),m.texture},light(x,v,w,M,_=0){const C=Math.round((x+9)/2)*2;o.target.position.set(0,0,-C),o.position.copy(o.target.position).addScaledVector(v,62),o.color.copy(w),o.intensity=M,u?.canopy(v,_)},resize(x,v,w){const M=[x,v,w].join();y!==M&&(y=M,s.setPixelRatio(w),s.setSize(x,v,!1),a?.setPixelRatio(w),a?.setSize(x,v))},warm(x){const v=[];r.traverse(w=>{v.push([w,w.visible,w.count,w.frustumCulled]),w.visible=!0,w.isInstancedMesh&&!w.count&&(w.count=1),w.isMesh&&(w.frustumCulled=!1)}),this.render(x);for(const[w,M,_,C]of v)w.visible=M,w.isInstancedMesh&&(w.count=_),w.frustumCulled=C},render(x,v=0,w=0){if(s.info.reset(),d(x),!a)return s.render(r,x);c.camera=u.camera=x,f.surge=v,f.fever=w,a.render()},dispose(){h.length=0,p.material.dispose(),p.dispose(),m?.dispose(),o.shadow.dispose(),l?.dispose(),u?.dispose(),f?.dispose(),a?.dispose(),s.dispose()}}}const Nn=[{id:"course",ground:["grass",5.5,"grass",9],path:["grass",4.2],sky:[3112934,7780599,14216956],sun:16774872,light:16773592,power:3,fill:.85,fog:[150,520],floor:[5216821,7321668,3964716],road:[8177227,6927679,16777215],rail:16777215,hoops:[16762911,15220783],wild:.5,clouds:1},{id:"forest",ground:["moss",6.5,"moss",8],path:["deck",7],kerb:["bark",2.6,.34,1.15],sky:[4169648,10476724,15332560],sun:16774064,light:16772792,power:2.5,fill:.6,fog:[45,250],floor:[3100450,5009456,5981479],road:[9067832,7095593,13081187],rail:8015661,hoops:[16751918,4182410],wild:1.15,clouds:.25},{id:"canyon",ground:["sand",8,"cliff",15],path:["slab",11],kerb:["cliff",5,.95,1.9],sky:[2066136,8177898,16768942],sun:16773312,light:16767392,power:3.3,fill:.7,fog:[110,420],floor:[13129772,15305285,10238754],road:[14852706,13205574,16507056],rail:11029032,hoops:[1685705,16765499],wild:1.5,clouds:.45},{id:"glacier",ground:["snow",11,"ice",17],path:["ice",13],kerb:["snow",6,.8,2],sky:[863334,4165577,12577525],sun:16777215,light:15004927,power:2.6,fill:.95,fog:[80,360],floor:[14676987,10475246,4166598],road:[9428212,13169403,16777215],rail:6079722,hoops:[16734858,4021247],wild:1.5,aurora:1,stars:.35},{id:"volcano",ground:["basalt",12,"basalt",15],path:["tiles",8],kerb:["basalt",5,.95,1.9],sky:[1708070,7021622,16747077],sun:16747068,light:16768458,power:2.9,fill:.8,fog:[90,380],floor:[2826788,4864569,16742940],road:[3813168,5522239,16747052],rail:16742940,railGlow:1.1,hoops:[16761375,14688314],wild:1.8,clouds:.8},{id:"storm",ground:["pier",8,"pier",8],path:["pier",7],kerb:["bark",3,.16,1],sky:[1318448,4610160,10008508],sun:16379343,light:12966886,power:1.9,fill:.89,fog:[70,340],floor:[801356,1730680,14152434],road:[5785660,4536367,15262418],rail:3878953,hoops:[16769354,4973567],wild:2.1,clouds:1.4,bolts:1},{id:"clouds",ground:["snow",8,"snow",8],path:["snow",15],kerb:["snow",9,1.5,2.6],sky:[1586020,6659278,15979197],sun:16770755,light:16771787,power:2.05,fill:.72,fog:[140,520],floor:[16777215,14478335,16767424],road:[16777215,14150911,16758861],rail:16758861,railGlow:.6,hoops:[16736158,3112447],wild:2.2,clouds:.34,cirrus:1,bare:1},{id:"orbit",ground:["plate",8,"plate",8],path:["plate",9],kerb:["plate",5,0,1],sky:[132109,594209,1056828],sun:14740479,light:15134463,power:3.15,fill:.6,fog:[260,900],floor:[0,0,0],road:[2304568,3423826,6280959],rail:6280959,railGlow:2,hoops:[3520767,16738859],wild:1.5,stars:1,bare:1},{id:"belt",ground:["plate",8,"plate",8],path:["plate",9],kerb:["plate",5,0,1],sky:[591378,1839389,3743783],sun:16769712,light:16768174,power:3.1,fill:.42,fog:[220,800],floor:[0,0,0],road:[2827568,3813952,16751165],rail:16751165,railGlow:2,hoops:[16747051,3130546],wild:2.3,stars:1,dust:1,bare:1},{id:"nebula",ground:["plate",8,"plate",8],path:["plate",9],kerb:["plate",5,0,1],sky:[1117740,2561601,2045011],sun:16044287,light:15258879,power:2.35,fill:.76,fog:[200,720],floor:[0,0,0],road:[1903933,3216732,16740336],rail:16740336,railGlow:2.2,hoops:[5832672,16740336],wild:2.4,stars:1,nebula:1,bare:1},{id:"fourth",ground:["ice",8,"ice",8],path:["ice",12],kerb:["ice",5,.07,.82],sky:[590625,2820702,1050408],sun:16777215,light:16777215,power:2.2,fill:1,fog:[240,800],floor:[0,0,0],road:[1445945,4794742,2156799],rail:2156799,railGlow:2.2,hoops:[6958079,16769070],wild:2.2,twist:1,fold:1,bare:1},{id:"singularity",ground:["basalt",8,"basalt",8],path:["basalt",12],kerb:["basalt",5,0,1],sky:[131851,330017,65795],sun:0,light:12176639,power:1.45,fill:.34,fog:[120,480],floor:[0,0,0],road:[0,0,1844275],rail:2568778,railGlow:.5,hoops:[12570864,12570864],wild:.6,stars:.78,hole:1,bare:1}];function Lr(i){const e=i.warp;return e&&e.progress>.35?ep(i.z,i.rate,i.warpDepth,e.skip+e.extra):i.warpDepth}const un={curve:{value:new U},from:{value:0}},Uo=`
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
`;Ze.common+=`
#ifdef BENDS
  ${Uo}
#endif
`;Ze.project_vertex=`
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
`;const vd=new WeakSet;function ni(i){if(vd.has(i)||i.isShaderMaterial)return i;vd.add(i);const e=i.onBeforeCompile,t=i.customProgramCacheKey.call(i)+"bends";return i.defines={...i.defines,BENDS:""},i.onBeforeCompile=(n,s)=>{n.uniforms.bendCurve=un.curve,n.uniforms.bendFrom=un.from,e.call(i,n,s)},i.customProgramCacheKey=()=>t,i}function ku(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ht;let l=0;for(let u=0;u<i.length;++u){const f=i[u];let h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0;const f=[];for(let h=0;h<i.length;++h){const d=i[h].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+u);u+=i[h].attributes.position.count}c.setIndex(f)}for(const u in r){const f=bd(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){const d=[];for(let b=0;b<o[u].length;++b)d.push(o[u][b][h]);const g=bd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function bd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new Mt(o,t,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const f=c/t;for(let h=0,d=u.count;h<d;h++)for(let g=0;g<t;g++){const b=u.getComponent(h,g);a.setComponent(h+f,g,b)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function xd(i,e){if(e===hg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Cf||e===Lp){let t=i.getIndex();if(t===null){const o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Cf)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}const{sin:Vr,cos:La,PI:Nf,abs:w2,floor:bl}=Math,yd=Nf*2,Za=U,_d=(i,e,t)=>{let n=Math.imul(i,374761393)^Math.imul(e,668265263)^Math.imul(t,873357470);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295};function ls(i,e,t){const n=bl(i),s=bl(e),r=bl(t),o=h=>h*h*(3-2*h),a=o(i-n),c=o(e-s),l=o(t-r),u=(h,d,g)=>h+(d-h)*g,f=(h,d)=>u(_d(n,s+h,r+d),_d(n+1,s+h,r+d),a);return u(u(f(0,0),f(1,0),c),u(f(0,1),f(1,1),c),l)*2-1}const wd=(i,e,t=8,n=40,s=!1)=>new Eu(new _u(i.map(r=>new Za(...r)),s),n,e,t,s),Md=i=>ku(i.map(e=>e.index?e.toNonIndexed():e)),M2={value:0};function S2(){const i=new dn({color:16760331,roughness:.34,clearcoat:.6,side:Rt});return i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 onBasket;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 onBasket = position;`),e.fragmentShader=`varying vec3 onBasket;
`+e.fragmentShader.replace("#include <color_fragment>",`float high = (onBasket.y - 6.75) / .42, turn = atan(onBasket.z, onBasket.x) / 6.28318;
          if (abs(high) < .94) {
            float v = abs(fract(turn * 14. + abs(high) * .3) - .5), w = clamp(fwidth(v), .001, .2);
            diffuseColor.rgb = mix(vec3(.9, .05, .1), vec3(1., .96, .86), smoothstep(.25 - w, .25 + w, v));
            float edge = smoothstep(.72, .76, abs(high)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.06, .04, .22), edge);
          }`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += diffuseColor.rgb * .16;")},i.customProgramCacheKey=()=>"basket",i}const T2={basket(){const i=[new Lo(.16,.18,7.2,16).translate(0,3.6,0)],e=[],t=(n,s,r)=>new Go(n,r,8,40).rotateX(Nf/2).translate(0,s,0);for(let n=0;n<24;n++){const s=n/24*yd,r=n%2===0,o=[];for(let a=0;a<=8;a++){const c=a/8,l=(r?1.55:1.05)*(1-c)**.62+.24;o.push([La(s)*l,6.55-c*3.1-.2*Vr(c*Nf),Vr(s)*l])}i.push(wd(o,.045,5,14))}e.push(new Lo(1.95,1.95,.85,40,1,!0).translate(0,6.75,0)),e.push(t(1.95,7.17,.08),t(1.95,6.33,.08),t(2.1,3.3,.09),t(2.05,2.75,.06),t(1.9,2.2,.07),t(1,2.15,.05));for(let n=0;n<20;n++){const s=n/20*yd;e.push(wd([[La(s)*2.1,3.3,Vr(s)*2.1],[La(s)*1.9,2.2,Vr(s)*1.9],[La(s)*.2,2.1,Vr(s)*.2]],.045,5,10))}return[{geometry:Md(i),material:new _n({color:13621471,metalness:.9,roughness:.28})},{geometry:Md(e),material:S2()}]},breaker(){const i=new _u([[30,-12],[35,4],[32,20],[21,33],[4,39],[-12,36],[-21,27],[-22,21]].map(([a,c])=>new Za(a,c,0))),e=new Pn(1,1,150,110),t=e.attributes.position,n=e.attributes.uv,s=new Za,r=new Za;for(let a=0;a<t.count;a++){const c=t.getX(a)*2,l=t.getY(a)+.5,u=1-w2(c)**5,f=.86+.14*ls(c*9,3,7)+.07*ls(c*31,5,2),h=Math.min(1,l*(.35+.65*u)*(l>.7?1+(f-1)*(l-.7)*3.3:1));i.getPoint(h,s),i.getTangent(h,r);const d=1.5*ls(c*5,l*4,1)+.7*ls(c*13,l*11,4),g=.34*ls(c*30+l*3,l*3,9)+.16*ls(c*62,l*9,5),b=d+g*(.4+l);t.setXYZ(a,s.x-r.y*b,s.y+r.x*b,c*46+9*l*l+1.4*ls(c*8,l*6,13)),n.setXY(a,c*46,l)}e.computeVertexNormals();const o=new _n({side:Rt});return o.onBeforeCompile=a=>{a.uniforms.waveTime=M2,a.vertexShader=`varying vec2 waveUv;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 waveUv = uv;`),a.fragmentShader=`uniform float waveTime; varying vec2 waveUv;
        float gh(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
        float gv(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); return mix(mix(gh(i), gh(i + vec2(1, 0)), f.x), mix(gh(i + vec2(0, 1)), gh(i + vec2(1, 1)), f.x), f.y); }
        float gf(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * gv(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= .5; } return s; }
        // Water drawn up the face: long warped filaments that fray into lace.
        float face(vec2 w, float flow) { vec2 q = vec2(w.x * .32 + w.y * 3., w.y * 7. - flow); vec2 warp = vec2(gf(q * .7), gf(q * .7 + 9.)); return gf(q * vec2(1.5, .55) + warp * 2.2); }
        `+a.fragmentShader.replace("#include <color_fragment>",`float flow = waveTime * 1.25, up = waveUv.y, h = face(waveUv, flow), e = .03;
            float hx = face(waveUv + vec2(e * 6., 0.), flow) - h, hy = face(waveUv + vec2(0., e * .25), flow) - h;
            vec2 lp = vec2(waveUv.x * .9, up * 26. - flow * 3.); float web = 1. - abs(gf(lp + gf(lp * .6) * 2.5) * 2. - 1.);
            float lace = smoothstep(.72, .97, web) * smoothstep(.3, .62, h + up * .18);
            float crown = smoothstep(.74, 1.02, up + (h - .5) * .55); float foam = clamp(lace * .85 + crown, 0., 1.);
            vec3 water = mix(vec3(.004, .07, .12), vec3(.02, .42, .46), smoothstep(.0, .85, up + (h - .5) * .5));
            diffuseColor.rgb = mix(water, vec3(.86, .97, 1.) * (.72 + .4 * h), foam);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(.12, .85, foam);").replace("#include <normal_fragment_maps>","normal = normalize(normal + vec3(hx, hy, 0.) * (2.2 + 2. * foam));").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += (1. - foam) * vec3(.0, .42, .42) * pow(smoothstep(.15, 1., up), 2.) * (.35 + .9 * h);")},o.customProgramCacheKey=()=>"breaker",[{geometry:e,material:o}]},star(){const i=new It({color:new Te(16770815).multiplyScalar(3.2)});return[{geometry:new Bo(1,4),material:i}]}},E2=i=>T2[i]();class dm extends Cr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new L2(t)}),this.register(function(t){return new k2(t)}),this.register(function(t){return new H2(t)}),this.register(function(t){return new G2(t)}),this.register(function(t){return new V2(t)}),this.register(function(t){return new I2(t)}),this.register(function(t){return new U2(t)}),this.register(function(t){return new N2(t)}),this.register(function(t){return new F2(t)}),this.register(function(t){return new P2(t)}),this.register(function(t){return new O2(t)}),this.register(function(t){return new D2(t)}),this.register(function(t){return new B2(t)}),this.register(function(t){return new z2(t)}),this.register(function(t){return new R2(t)}),this.register(function(t){return new W2(t)}),this.register(function(t){return new j2(t)})}load(e,t,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=po.extractUrlBase(e);o=po.resolveURL(l,this.path)}else o=po.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new rm(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===pm){try{o[rt.KHR_BINARY_GLTF]=new q2(e)}catch(f){s&&s(f);return}r=JSON.parse(o[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new rw(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case rt.KHR_MATERIALS_UNLIT:o[f]=new C2;break;case rt.KHR_DRACO_MESH_COMPRESSION:o[f]=new X2(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:o[f]=new $2;break;case rt.KHR_MESH_QUANTIZATION:o[f]=new K2;break;default:h.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function A2(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class R2{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new Te(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],rn);const f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new om(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new pb(u),l.distance=f;break;case"spot":l=new hb(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Yn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class C2{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return It}extendParams(e,t,n){const s=[];e.color=new Te(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],rn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Lt))}return Promise.all(s)}}class P2{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class L2{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new _e(a,a)}return Promise.all(r)}}class k2{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class D2{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class I2{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],rn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Lt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class U2{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class N2{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(a[0],a[1],a[2],rn),Promise.all(r)}}class F2{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class O2{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(a[0],a[1],a[2],rn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Lt)),Promise.all(r)}}class z2{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class B2{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class H2{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class G2{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class V2{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class W2{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=s.byteOffset||0,l=s.byteLength||0,u=s.count,f=s.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,h,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(d),u,f,h,s.mode,s.filter),d})})}else return null}}class j2{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==Rn.TRIANGLES&&l.mode!==Rn.TRIANGLE_STRIP&&l.mode!==Rn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),f=u.isGroup?u.children:[u],h=l[0].count,d=[];for(const g of f){const b=new Qe,m=new U,p=new Vn,y=new U(1,1,1),x=new vr(g.geometry,g.material,h);for(let v=0;v<h;v++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&y.fromBufferAttribute(c.SCALE,v),x.setMatrixAt(v,b.compose(m,p,y));for(const v in c)if(v==="_COLOR_0"){const w=c[v];x.instanceColor=new ki(w.array,w.itemSize,w.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,c[v]);wt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),d.push(x)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}}const pm="glTF",Wr=12,Sd={JSON:1313821514,BIN:5130562};class q2{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Wr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==pm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Wr,r=new DataView(e,Wr);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Sd.JSON){const l=new Uint8Array(e,Wr+o,a);this.content=n.decode(l)}else if(c===Sd.BIN){const l=Wr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class X2{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const f=Ff[u]||u.toLowerCase();a[f]=o[u]}for(const u in e.attributes){const f=Ff[u]||u.toLowerCase();if(o[u]!==void 0){const h=n.accessors[e.attributes[u]],d=ar[h.componentType];l[f]=d.name,c[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){s.decodeDracoFile(u,function(d){for(const g in d.attributes){const b=d.attributes[g],m=c[g];m!==void 0&&(b.normalized=m)}f(d)},a,l,rn,h)})})}}class $2{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class K2{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}}class mm extends Vo{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,f=(n-t)/u,h=f*f,d=h*f,g=e*l,b=g-l,m=-2*d+3*h,p=d-h,y=1-m,x=p-h+f;for(let v=0;v!==a;v++){const w=o[b+v+a],M=o[b+v+c]*u,_=o[g+v+a],C=o[g+v]*u;r[v]=y*w+x*M+m*_+p*C}return r}}const Y2=new Vn;class J2 extends mm{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return Y2.fromArray(r).normalize().toArray(r),r}}const Rn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ar={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Td={9728:nn,9729:qt,9984:Mp,9985:ja,9986:io,9987:ei},Ed={33071:Yi,33648:cc,10497:Li},xl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ff={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Gi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Z2={CUBICSPLINE:void 0,LINEAR:Ao,STEP:Eo},yl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Q2(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new _n({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ri})),i.DefaultMaterial}function fs(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Yn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ew(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const f=e[l];if(n){const h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;o.push(h)}if(s){const h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;a.push(h)}if(r){const h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],f=l[1],h=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function tw(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function nw(i){let e;const t=i.extensions&&i.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+_l(t.attributes):e=i.indices+":"+_l(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+_l(i.targets[n]);return e}function _l(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Of(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function iw(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const sw=new Qe;class rw{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new A2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Tc(this.options.manager):this.textureLoader=new gb(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new rm(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return fs(r,a,s),Yn(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(po.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=xl[s.type],a=ar[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Mt(l,o,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=xl[s.type],l=ar[s.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,h=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let b,m;if(d&&d!==f){const p=Math.floor(h/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let x=t.cache.get(y);x||(b=new l(a,p*d,s.count*d/u),x=new fv(b,d/u),t.cache.add(y,x)),m=new uu(x,c,h%d/u,g)}else a===null?b=new l(s.count*c):b=new l(a,h,s.count*c),m=new Mt(b,c,g);if(s.sparse!==void 0){const p=xl.SCALAR,y=ar[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,w=new y(o[1],x,s.sparse.count*p),M=new l(o[2],v,s.sparse.count*c);a!==null&&(m=new Mt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let _=0,C=w.length;_<C;_++){const E=w[_];if(m.setX(E,M[_*c]),c>=2&&m.setY(E,M[_*c+1]),c>=3&&m.setZ(E,M[_*c+2]),c>=4&&m.setW(E,M[_*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const h=(r.samplers||{})[o.sampler]||{};return u.magFilter=Td[h.magFilter]||qt,u.minFilter=Td[h.minFilter]||ei,u.wrapS=Ed[h.wrapS]||Li,u.wrapT=Ed[h.wrapT]||Li,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==nn&&u.minFilter!==qt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const o=s.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;const h=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(h),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(f){return new Promise(function(h,d){let g=h;t.isImageBitmapLoader===!0&&(g=function(b){const m=new Ut(b);m.needsUpdate=!0,h(m)}),t.load(po.resolveURL(f,r.path),g,void 0,d)})}).then(function(f){return l===!0&&a.revokeObjectURL(c),Yn(f,o),f.userData.mimeType=o.mimeType||iw(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new qp,ii.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Wp,ii.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return _n}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[rt.KHR_MATERIALS_UNLIT]){const f=s[rt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,r,t))}else{const f=r.pbrMetallicRoughness||{};if(a.color=new Te(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){const h=f.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],rn),a.opacity=h[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",f.baseColorTexture,Lt)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Rt);const u=r.alphaMode||yl.OPAQUE;if(u===yl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===yl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==It&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new _e(1,1),r.normalTexture.scale!==void 0)){const f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==It&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==It){const f=r.emissiveFactor;a.emissive=new Te().setRGB(f[0],f[1],f[2],rn)}return r.emissiveTexture!==void 0&&o!==It&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Lt)),Promise.all(l).then(function(){const f=new o(a);return r.name&&(f.name=r.name),Yn(f,r),t.associations.set(f,{materials:e}),r.extensions&&fs(s,f,r),f})}createUniqueName(e){const t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Ad(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=nw(l),f=s[u];if(f)o.push(f.promise);else{let h;l.extensions&&l.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=Ad(new ht,l,t),s[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?Q2(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let d=0,g=u.length;d<g;d++){const b=u[d],m=o[d];let p;const y=l[d];if(m.mode===Rn.TRIANGLES||m.mode===Rn.TRIANGLE_STRIP||m.mode===Rn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new hv(b,y):new nt(b,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Rn.TRIANGLE_STRIP?p.geometry=xd(p.geometry,Lp):m.mode===Rn.TRIANGLE_FAN&&(p.geometry=xd(p.geometry,Cf));else if(m.mode===Rn.LINES)p=new jp(b,y);else if(m.mode===Rn.LINE_STRIP)p=new pu(b,y);else if(m.mode===Rn.LINE_LOOP)p=new bv(b,y);else if(m.mode===Rn.POINTS)p=new Xp(b,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&tw(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Yn(p,r),m.extensions&&fs(s,p,m),t.assignFinalMaterial(p),f.push(p)}for(let d=0,g=f.length;d<g;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&fs(s,f[0],r),f[0];const h=new Wt;r.extensions&&fs(s,h,r),t.associations.set(h,{meshes:e});for(let d=0,g=f.length;d<g;d++)h.add(f[d]);return h})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new tn(hn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ec(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Yn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const f=o[l];if(f){a.push(f);const h=new Qe;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new hu(a,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let f=0,h=s.channels.length;f<h;f++){const d=s.channels[f],g=s.samplers[d.sampler],b=d.target,m=b.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;b.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(g),u.push(b))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){const h=f[0],d=f[1],g=f[2],b=f[3],m=f[4],p=[];for(let x=0,v=h.length;x<v;x++){const w=h[x],M=d[x],_=g[x],C=b[x],E=m[x];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();const T=n._createAnimationTracks(w,M,_,C,E);if(T)for(let D=0;D<T.length;D++)p.push(T[D])}const y=new sb(r,void 0,p);return Yn(y,s),y})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],f=l[1],h=l[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,sw)});for(let d=0,g=f.length;d<g;d++)u.add(f[d]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Vp:l.length>1?u=new Wt:l.length===1?u=l[0]:u=new wt,u!==l[0])for(let f=0,h=l.length;f<h;f++)u.add(l[f]);if(r.name&&(u.userData.name=r.name,u.name=o),Yn(u,r),r.extensions&&fs(n,u,r),r.matrix!==void 0){const f=new Qe;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Wt;n.name&&(r.name=s.createUniqueName(n.name)),Yn(r,n),n.extensions&&fs(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,f=c.length;u<f;u++)r.add(c[u]);const l=u=>{const f=new Map;for(const[h,d]of s.associations)(h instanceof ii||h instanceof Ut)&&f.set(h,d);return u.traverse(h=>{const d=s.associations.get(h);d!=null&&f.set(h,d)}),f};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const o=[],a=e.name?e.name:e.uuid,c=[];Gi[r.path]===Gi.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(a);let l;switch(Gi[r.path]){case Gi.weights:l=xr;break;case Gi.rotation:l=yr;break;case Gi.translation:case Gi.scale:l=_r;break;default:n.itemSize===1?l=xr:l=_r;break}const u=s.interpolation!==void 0?Z2[s.interpolation]:Ao,f=this._getArrayFromAccessor(n);for(let h=0,d=c.length;h<d;h++){const g=new l(c[h]+"."+Gi[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Of(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof yr?J2:mm;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function ow(i,e,t){const n=e.attributes,s=new ai;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new U(c[0],c[1],c[2]),new U(l[0],l[1],l[2])),a.normalized){const u=Of(ar[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new U,c=new U;for(let l=0,u=r.length;l<u;l++){const f=r[l];if(f.POSITION!==void 0){const h=t.json.accessors[f.POSITION],d=h.min,g=h.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),h.normalized){const b=Of(ar[h.componentType]);c.multiplyScalar(b)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new ci;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Ad(i,e,t){const n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(const o in n){const a=Ff[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ct.workingColorSpace!==rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),Yn(i,e),ow(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ew(i,e.targets,t):i})}const Du=["grass","moss","sand","cliff","slab","snow","ice","basalt","tiles","deck","pier","plate","bark"],Wi=i=>Du.indexOf(i),zf={coat:{value:null},form:{value:null}};function Rd(i,e,t){const n=new lu(null,i,i,Du.length);return n.format=xn,n.type=Gn,n.colorSpace=t?Lt:Ei,n.wrapS=n.wrapT=Li,n.magFilter=qt,n.minFilter=ei,n.generateMipmaps=!0,n.anisotropy=Math.min(i>512?8:2,e.capabilities.getMaxAnisotropy()),n.source.dataReady=!1,n.needsUpdate=!0,n}function aw(i,{low:e}){const t=e?512:1024,n=Rd(t,i,!0),s=Rd(t,i,!1);zf.coat.value=n,zf.form.value=s;const r=new AbortController,o=new U;async function a(l,u,f){const h=new URL(`./world/ground/${u}.webp`,document.baseURI),d=await fetch(h,{signal:r.signal});if(!d.ok)throw new Error(`${u} ${d.status}`);const g=await createImageBitmap(await d.blob(),{resizeWidth:t,resizeHeight:t,resizeQuality:"high",premultiplyAlpha:"none",colorSpaceConversion:"none"});if(r.signal.aborted)return;const b=new Ut(g);b.colorSpace=l.colorSpace,b.flipY=!1,b.generateMipmaps=!1,b.minFilter=qt,b.needsUpdate=!0,i.copyTextureToTexture(b,l,null,o.set(0,0,f)),b.dispose(),g.close()}const c=Promise.all(Du.flatMap((l,u)=>[a(n,l,u),a(s,`${l}-form`,u)])).catch(l=>{r.signal.aborted||console.warn("Ground texture unavailable",l.message)});return{coat:{value:n},form:{value:s},ready:c,dispose(){r.abort(),n.dispose(),s.dispose()}}}var cw=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?a(e):a(i),r,o=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function a(p){for(var y=new Uint8Array(p.length),x=0;x<p.length;++x){var v=p.charCodeAt(x);y[x]=v>96?v-97:v>64?v-39:v+4}for(var w=0,x=0;x<p.length;++x)y[w++]=y[x]<60?n[y[x]]:(y[x]-60)*64+y[++x];return y.buffer.slice(0,w)}function c(p,y,x,v,w,M,_){var C=p.exports.sbrk,E=v+3&-4,T=C(E*w),D=C(M.length),z=new Uint8Array(p.exports.memory.buffer);z.set(M,D);var q=y(T,v,w,D,M.length);if(q==0&&_&&_(T,E,w),x.set(z.subarray(T,T+v*w)),C(T-C(0)),q!=0)throw new Error("Malformed buffer data: "+q)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],h=0;function d(p){var y={object:new Worker(p),pending:0,requests:{}};return y.object.onmessage=function(x){var v=x.data;y.pending-=v.count,y.requests[v.id][v.action](v.value),delete y.requests[v.id]},y}function g(p){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),x=new Blob([y],{type:"text/javascript"}),v=URL.createObjectURL(x),w=f.length;w<p;++w)f[w]=d(v);for(var w=p;w<f.length;++w)f[w].object.postMessage({});f.length=p,URL.revokeObjectURL(v)}function b(p,y,x,v,w){for(var M=f[0],_=1;_<f.length;++_)f[_].pending<M.pending&&(M=f[_]);return new Promise(function(C,E){var T=new Uint8Array(x),D=++h;M.pending+=p,M.requests[D]={resolve:C,reject:E},M.object.postMessage({id:D,count:p,size:y,source:T,mode:v,filter:w},[T.buffer])})}function m(p){var y=p.data;if(!y.id)return self.close();self.ready.then(function(x){try{var v=new Uint8Array(y.count*y.size);c(x,x.exports[y.mode],v,y.count,y.size,y.source,x.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:v},[v.buffer])}catch(w){self.postMessage({id:y.id,count:y.count,action:"reject",value:w})}})}return{ready:o,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,y,x,v,w){c(r,r.exports.meshopt_decodeVertexBuffer,p,y,x,v,r.exports[l[w]])},decodeIndexBuffer:function(p,y,x,v){c(r,r.exports.meshopt_decodeIndexBuffer,p,y,x,v)},decodeIndexSequence:function(p,y,x,v){c(r,r.exports.meshopt_decodeIndexSequence,p,y,x,v)},decodeGltfBuffer:function(p,y,x,v,w,M){c(r,r.exports[u[w]],p,y,x,v,r.exports[l[M]])},decodeGltfBufferAsync:function(p,y,x,v,w){return f.length>0?b(p,y,x,u[v],l[w]):o.then(function(){var M=new Uint8Array(p*y);return c(r,r.exports[u[v]],M,p,y,x,r.exports[l[w]]),M})}}})();const gm={time:{value:0}},lw=gm.time,wl={plain:{keep:1,lift:1.15},mossy:{grit:["moss",2.4],keep:.9,lift:1.25,cap:7311148,from:[.5,.95]},stone:{low:4937328,mid:10727362,high:16185596,keep:.12,lift:1.3,cap:8176188,from:[.45,.8]},leaf:{low:1458702,mid:6136620,high:14873212,keep:.12,lift:1.55,glow:.3,sway:1},deepleaf:{low:799506,mid:4033072,high:12838506,keep:.12,lift:1.5,glow:.28,sway:1},needle:{low:668448,mid:3113032,high:11066494,keep:.1,lift:1.5,glow:.24,sway:.5},blossom:{low:7356518,mid:14984634,high:16774120,keep:.04,lift:1.84,glow:.16,sway:1},flower:{keep:1,lift:1.7,glow:.3,sway:1.4},blade:{low:2054674,mid:5609770,high:10933586,keep:.05,lift:1.5,glow:.3,sway:2},red:{grit:["cliff",5],low:5183244,mid:12867371,high:16761220,keep:.35,lift:1.1},ice:{grit:["ice",4.5],low:739974,mid:5220824,high:15399679,keep:.02,lift:1.25,gloss:.2,cap:15857919,from:[.42,.72],rim:3120096,deep:405583},basalt:{grit:["basalt",5],low:854285,mid:4207162,high:10190194,keep:.2,lift:1,hot:1},wet:{grit:["basalt",5],low:529176,mid:3953242,high:10730939,keep:.25,lift:1,gloss:.42,cap:5271599,from:[.72,1.02]},moon:{grit:["slab",5],low:2364959,mid:9069136,high:15781282,keep:.1,lift:1.15},slate:{grit:["basalt",5],low:1053215,mid:5068403,high:12175078,keep:.1,lift:1.1},geode:{grit:["ice",4],low:1772093,mid:6960560,high:16757742,keep:.05,lift:1.1,gloss:.35,rim:16736224},sea:{low:467002,mid:2846623,high:15333631,keep:.12,lift:1.5,gloss:.45,rim:6273279},chrome:{keep:0,low:7829367,mid:16777215,high:16777215,lift:1,oil:1},lost:{keep:.6,low:658968,mid:5596556,high:14082815,lift:1.25,rim:9416959,edge:1}};function fw(i,e,t=0){const n=wl[e]??wl.plain,s=!!n.oil,r=new _n({map:s?null:i.map,normalMap:i.normalMap,aoMap:i.aoMap,roughnessMap:n.gloss||s?null:i.roughnessMap,metalnessMap:n.gloss||s?null:i.metalnessMap,roughness:s?.07:n.gloss??i.roughness,metalness:s?1:n.gloss?0:i.metalness,color:i.color,side:i.side,alphaTest:n.sway?.34:i.alphaTest||(i.transparent?.5:0)});r.normalScale.copy(i.normalScale),n.sway&&(r.side=Rt,r.aoMap=r.roughnessMap=r.metalnessMap=r.normalMap=null,r.roughness=.85,r.metalness=0),i.map||r.color.setHex(s?16777215:9278630);const o=l=>({value:new Te(l??0)}),a={low3:o(n.low),mid3:o(n.mid),high3:o(n.high),cap3:o(n.cap),rim3:o(n.rim),deep3:o(n.deep),capFrom:{value:new _e(...n.from??[2,3])},keep:{value:n.keep},lift:{value:n.lift},time:gm.time,...zf},c=n.keep===1||!wl[e];return r.onBeforeCompile=l=>{Object.assign(l.uniforms,a),l.vertexShader=`varying float tall; varying vec3 own, face; uniform float time;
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
          ${n.grit?`vec3 blend = pow(abs(normalize(face)), vec3(4.)); blend /= blend.x + blend.y + blend.z; vec3 g3 = own / ${n.grit[1].toFixed(2)}; const float gk = ${Wi(n.grit[0])}.;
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
#include <opaque_fragment>`))},r.customProgramCacheKey=()=>["scan",c,n.cap,n.gloss,n.rim,n.edge,n.deep,n.hot,n.oil].map(Boolean).join()+n.grit+t+[n.sway,n.glow],r}function uw(i){const e=new ht;for(const t of["position","normal","uv"]){const n=i.geometry.attributes[t];if(!n)continue;const s=n.itemSize,r=new Float32Array(n.count*s);for(let o=0;o<n.count;o++)for(let a=0;a<s;a++)r[o*s+a]=n.getComponent(o,a);e.setAttribute(t,new Mt(r,s))}return e.setIndex(i.geometry.index),e.applyMatrix4(i.matrixWorld)}async function hw(i,e){const t=await fetch(new URL(`./world/scans/${i}.glb`,document.baseURI),{signal:e});if(!t.ok)throw new Error(`${i} ${t.status}`);const n=new dm().setMeshoptDecoder(cw),{scene:s}=await n.parseAsync(await t.arrayBuffer(),"");s.updateMatrixWorld(!0);const r={near:[],far:[]};return s.traverse(o=>{if(!o.isMesh)return;for(const c of[o.material.map,o.material.normalMap,o.material.aoMap])c&&(c.anisotropy=4);const a=o.name.startsWith("far")||o.parent?.name.startsWith("far");r[a?"far":"near"].push({geometry:uw(o),source:o.material})}),r.far.length||(r.far=r.near),r}const{sin:us,cos:jr,PI:vm,floor:Qs,abs:qr,max:Xi,min:mo,hypot:Cd,ceil:er}=Math,Xr=vm*2,vi=24,Pd=.75,dw=(i,e,t)=>{let n=Math.imul(i+7,374761393)^Math.imul(e+13,668265263)^Math.imul(t+29,1103515245);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},tr={model:"giant",dress:"mossy",band:[6,0],x:[26,53],s:[1.1,1.34],tall:[1.2,1.5]},Bf=["ash","oak"].map(i=>({model:i,dress:"mossy",leaf:"leaf",only:!0,tint:[6855056,15129232],band:tr.band})),Xs={model:"log",dress:"mossy",over:18,s:[1.04,1.13],lift:32.5},ka=[[{model:"oak",dress:"mossy",leaf:"leaf",n:1.1,grove:!0,near:46,sink:.028,x:[26,94],s:[15,27],tint:[8296583,16308622]},{model:"ash",dress:"mossy",leaf:"leaf",n:1.15,grove:!0,near:46,sink:.03,x:[24,76],s:[12,19],tint:[7445925,14996137]},{model:"spread",dress:"mossy",leaf:"blossom",n:.36,grove:!0,sink:.025,x:[23,41],s:[10,16],tint:[10858184,16575452]},{model:"fir",dress:"mossy",leaf:"needle",n:.96,x:[48,128],s:[22,41],sink:.025,tall:[.77,1.04],tint:[7443605,13030587]},{model:"grass",dress:"plain",leaf:"blade",near:20,far:100,n:26,x:[14.4,34],s:[1.5,3],tint:[10070669,16773052]},{model:"gazania",dress:"plain",leaf:"flower",near:34,far:140,n:5,grove:!0,x:[15,25],s:[1.5,2.9]},{model:"periwinkle",dress:"plain",leaf:"flower",near:34,far:140,n:5,grove:!0,x:[15,28],s:[1.5,3]},{model:"fern",dress:"plain",leaf:"leaf",near:34,far:130,n:1.6,x:[17,34],s:[2,3.4]},{model:"basket",site:-.21,x:[20,23],s:[1.05,1.2]},{model:"basket",site:.72,x:[21,24],s:[1.05,1.2]},{model:"mossrock_1",dress:"stone",n:.45,x:[18.5,46],s:[2,5],sink:.12},{model:"mossrock_4",dress:"stone",n:.35,x:[18,60],s:[2,4.5],sink:.12},{model:"tree_stump_01",dress:"mossy",n:.15,x:[20,32],s:[4,6],sink:.08}],[tr,...Bf,{model:"periwinkle",dress:"plain",leaf:"flower",n:1,x:[16,27],s:[1.2,2.1],far:78},{model:"oak",dress:"mossy",leaf:"deepleaf",n:1.05,grove:!0,near:46,sink:.028,x:[23,71],s:[16,29],tint:[7444108,14929284]},{model:"spread",dress:"mossy",leaf:"deepleaf",n:.85,grove:!0,near:46,sink:.025,x:[21,46],s:[11,21],tint:[7576969,15652757]},{model:"fir",dress:"mossy",leaf:"needle",n:1,x:[32,79],s:[30,48],sink:.025,tall:[.85,1.15],tint:[5869193,11255466]},{model:"fern",dress:"plain",leaf:"deepleaf",near:36,far:120,n:6,grove:!0,x:[15.2,30],s:[2,4]},{model:"grass",dress:"plain",leaf:"blade",near:18,far:70,n:10,x:[15,26],s:[.7,1.4],tint:[9416832,14217392]},{model:"root_cluster_01",dress:"mossy",n:.35,x:[22,32],s:[9,15],face:!0,sink:.1},{model:"mossrock_2",dress:"stone",n:.9,x:[18,40],s:[2.5,7],sink:.12},{model:"mossrock_4",dress:"stone",n:.5,x:[18,40],s:[2.5,6],sink:.12},{model:"tree_stump_01",dress:"mossy",n:.4,x:[19,30],s:[5,9],sink:.08},{model:"dead_tree_trunk_02",dress:"mossy",n:.4,x:[20,32],s:[9,16],sink:.03},{model:"fir",dress:"mossy",leaf:"needle",n:.9,x:[19,46],s:[5,10],far:150},Xs],[{model:"namaqualand_cliff_02",dress:"red",band:[12,0],x:[49,72],s:[58,78],face:!0,sink:.1},{model:"mountainside",dress:"red",band:[12,2],x:[70,96],s:[67,87],face:!0,sink:.1},{model:"namaqualand_cliff_01",dress:"red",n:.2,x:[27,45],s:[16,28],face:!0,sink:.08},{model:"hoodoo",dress:"red",band:[10,4],x:[34,51],s:[1.1,1.55],sink:1.3},{model:"hoodoo",dress:"red",band:[10,5],x:[27,35],s:[.53,.96],sink:.8},{model:"namaqualand_boulder_02",dress:"red",n:.4,x:[18.5,30],s:[5,10],sink:.12},{model:"namaqualand_boulder_04",dress:"red",n:.6,x:[17.5,40],s:[2,7],sink:.2},{model:"namaqualand_boulder_06",dress:"red",n:.6,x:[17.5,40],s:[2,7],sink:.2},{model:"quiver_tree_02",dress:"plain",n:.5,x:[18.5,36],s:[5,9],sink:.08},{model:"quiver_tree_01",dress:"plain",n:.35,x:[20,44],s:[8,13],sink:.08},{model:"redArch",dress:"red",over:21,s:[1.65,1.75],tall:[1.13,1.2]}],[{model:"namaqualand_cliff_02",dress:"ice",band:[16,0],x:[53,78],s:[65,89],face:!0,sink:.1,tall:[1,1.6]},{model:"mountainside",dress:"ice",band:[16,3],x:[72,95],s:[78,96],face:!0,sink:.1,tall:[1,1.4]},{model:"namaqualand_boulder_03",dress:"ice",band:[8,1],x:[32,44],s:[12,16],sink:.27,tall:[1.9,2.7]},{model:"namaqualand_boulder_04",dress:"ice",n:.65,grove:!0,x:[18,48],s:[3,9],sink:.23,tall:[1,2]},{model:"boulder_01",dress:"ice",n:.5,x:[18,40],s:[3,9],sink:.1,tall:[1,1.8]},{model:"iceArch",dress:"ice",over:25,s:[1.6,1.7],tall:[1.1,1.15]}],[{model:"namaqualand_cliff_02",dress:"basalt",band:[20,0],x:[54,78],s:[72,94],face:!0,sink:.1,tall:[1,1.5]},{model:"mountainside",dress:"basalt",band:[20,3],x:[73,96],s:[82,101],face:!0,sink:.1,tall:[1,1.5]},{model:"seaStack",dress:"basalt",band:[20,16],x:[42,82],s:[.97,1.52]},{model:"boulder_01",dress:"basalt",n:.8,x:[18,44],s:[3,10],sink:.12},{model:"namaqualand_boulder_02",dress:"basalt",n:.4,x:[19,32],s:[6,11],sink:.06},{model:"lavaArch",dress:"basalt",over:29,s:[1.6,1.7],tall:[1.26,1.3],shift:-4.1}],[Ld(-.15,0,72,2.18),Gs(-.15,-18,56,56),{model:"coastal_cliff_02",dress:"wet",site:.49,x:[131,137],s:[168,180],tall:[1.23,1.34],face:!0,sink:.13},Ld(.49,19,99,2.55),Gs(.49,-43,74,69),Gs(.49,40,65,55),Gs(-.83,-30,82,81),Gs(-.83,7,52,42),Gs(-.83,46,40,22)],[{model:"whale",dress:"sea",site:-.37,x:[94,101],s:[87,98],y:[21,30],swim:1},{model:"ray",dress:"sea",site:-.37,along:-31,x:[44,49],s:[20,23],y:[5,9],swim:1.6},{model:"ray",dress:"sea",site:-.37,along:-59,x:[29,34],s:[12,15],y:[-8,-4],swim:1.6},{model:"ray",dress:"sea",site:.78,x:[58,64],s:[26,31],y:[12,17],swim:1.6},{model:"ray",dress:"sea",site:.78,along:39,x:[99,106],s:[19,23],y:[35,39],swim:1.6}],[{model:"shuttle",dress:"plain",glow:.4,site:-.47,x:[104,112],s:[87,94],y:[7,17]},{model:"cassini",dress:"plain",glow:.3,site:.83,x:[64,72],s:[33,38],y:[17,23]}],[zt(1,-.13,0,139,-46,131),zt(4,-.13,58,68,-17,36),zt(3,-.13,83,41,-6,12),zt(4,.36,-27,38,0,10),zt(1,.36,12,62,19,27),zt(6,.36,0,146,49,143),zt(3,.36,96,206,71,49),zt(3,-.61,-49,186,62,51),zt(1,-.61,0,111,34,111),zt(6,-.61,64,57,20,26),zt(3,-.61,80,39,9,9),zt(6,.84,68,39,6,12),zt(4,.84,35,65,-8,29),zt(3,.84,-14,137,-46,111)],[Vi(1,.23,126,-45,150,75),Vi(6,.23,126,-45,99,111),Vi(1,.23,126,-45,53,139),Vi(6,-.55,130,70,123,-104),Vi(1,-.55,130,70,96,-79),Vi(1,-.55,130,70,57,-47),Vi(1,.84,97,-33,102,61),Vi(6,.84,97,-33,59,102)],[],[zt(4,-.11,0,85,22,49,"slate"),zt(3,-.11,49,56,16,21,"slate"),zt(1,.36,0,56,-6,18,"slate"),zt(6,.36,30,39,-11,7,"slate")]];function Ld(i,e,t,n){return{model:"seaStack",dress:"wet",site:i,along:e,x:[t,t+5],s:[n*.95,n*1.05],y:-3}}function Gs(i,e,t,n){return{model:"coast_rocks_05",dress:"wet",site:i,along:e,x:[t,t+4],s:[n*.9,n*1.1],y:-3}}function zt(i,e,t,n,s,r,o="moon"){return{model:"moon_rock_0"+i,dress:o,site:e,along:t,x:[n,n+6],y:[s-3,s+3],s:[r*.9,r*1.1],spin:r>32?.08:.21}}function Vi(i,e,t,n,s,r){return{model:"moon_rock_0"+i,dress:"geode",site:e,x:[t,t],y:[n,n],s:[s*.96,s*1.04],tilt:hn.degToRad(r),facet:i===1?[.55,.54]:[.34,.32],tint:s>80?[11248127,16760059]:[8515583,12905983]}}function pw(i){const e=i.onBeforeCompile,t=i.customProgramCacheKey()+":glide";i.customProgramCacheKey=()=>t,i.onBeforeCompile=(n,s)=>{e.call(i,n,s),n.vertexShader=n.vertexShader.replace("#include <project_vertex>",`mat4 frame = modelMatrix * instanceMatrix;
       vec3 point = bent(frame[3].xyz) + mat3(frame) * transformed;
       vec4 mvPosition = viewMatrix * vec4(point, 1.);
       gl_Position = projectionMatrix * mvPosition;`)}}function mw(){const t=new Uint8Array(24576),n=new Mc(t,128,192,Oo);n.magFilter=n.minFilter=qt,n.needsUpdate=!0;const s=new ot(128/2,0,1/128,1/192);return{uniforms:{shadeMap:{value:n},shadeRect:{value:s}},begin(r){s.y=32+r,t.fill(0),n.needsUpdate=!0},add(r,o,a){const c=r+s.x-.5,l=o+s.y-.5;if(l>192+a||c<-a||c>128+a)return;const u=1/(a*a),f=mo(127,Qs(c+a)),h=mo(191,Qs(l+a));for(let d=Xi(0,er(l-a));d<=h;d++){const g=1-(d-l)**2*u;for(let b=Xi(0,er(c-a));b<=f;b++){const m=g-(b-c)**2*u,p=d*128+b;m>0&&(t[p]=Xi(t[p],255*m*m))}}},dispose:()=>n.dispose()}}function gw(i,e,t){const n=e.quality==="low",s=n?290:430,r=n?420:760,o=5,a=er(r/vi),c=new Map,l=mw(),u=new AbortController,f=new wt,h=new Te,d=new Te;let g=!0,b=!1;const m={};for(const L of ka)for(const N of L){const W=er(mo(r,N.far??r)/vi)+o+2;N.key=[N.model,N.dress,N.leaf,N.only&&"crown"].filter(Boolean).join(":");const Q=N.over||N.band&&N.band[0]/2,fe=N.grove?N.n*(1+Pd):N.n,j=N.site?1:Q?er(W/Q):er(fe)*2*W;m[N.key]=(m[N.key]??0)+j}m[tr.key]+=m[Xs.key]*2;for(const L of Bf)m[L.key]+=m[Xs.key]*2;function p(L,N,W=N){if(b)return;const Q=new ai,fe=[N,W].flatMap((H,se)=>H.map(({geometry:X,material:Z,leaf:de})=>{X.boundingBox||X.computeBoundingBox(),Q.union(X.boundingBox);const Ce=new vr(X,ni(Z),m[L]),k=!Z.isMeshBasicMaterial;return Ce.count=0,Ce.frustumCulled=!1,Ce.castShadow=!se&&k&&!n,Ce.receiveShadow=k,de&&Ce.setColorAt(0,h.set(16777215)),Object.assign(Ce.userData,{leaf:de,near:!se}),Ce})),j=Q.min.clone().multiplyScalar(-1).max(Q.max),ie=Cd(j.x,j.z),O=j.length();t.admit(fe,()=>{b||(i.add(...fe),c.set(L,{meshes:fe,extents:j,footprint:ie,radius:O}),g=!0)})}const y=new Map,x=new Set,v=[],w=new Set;let M=0;function _(L){for(const{model:N,dress:W,key:Q,glow:fe,leaf:j,only:ie}of ka[L]??[]){if(x.has(Q))continue;x.add(Q);const O=H=>{w.add(Q),b||console.warn("Scenery unavailable",H.message)};W?(y.has(N)||(M++,y.set(N,hw(N,u.signal).finally(()=>M--))),y.get(N).then(({near:H,far:se})=>{const X=new Map,Z=({geometry:k,source:le})=>{const ae=j&&le.name.startsWith("leaves");if(!X.has(le)){const re=fw(le,ae?j:W,fe);(L===6||L===7)&&pw(re),X.set(le,re)}return{geometry:k,material:X.get(le),leaf:!j||ae?"all":"bark"}},de=k=>k.map(Z).filter(le=>!ie||le.leaf==="all"),Ce=de(H);p(Q,Ce,N==="shuttle"?Ce:de(se))}).catch(O)):v.push(N)}}let C="",E=0;const T=[],D=[];function z(L,N,W){for(;W>0&&N<D[W-1];)W--;for(;W<5&&N>=D[W];)W++;const Q=Od(W,L,-N);if(W===5||N<=D[W]-46)return Q;const fe=hn.smoothstep(N,D[W]-46,D[W]);return Q+(Od(W+1,L,-N)-Q)*fe}function q(L,N,W,Q,fe,j){for(const[ie,O]of Bf.entries()){const H=c.get(O.key);H&&(f.position.set(L,N+Q*(ie?.66:.56),-W),f.rotation.set(0,fe+ie*2.4,0),f.scale.setScalar(Q*(ie?.56:.62)),F(H.meshes,O,j))}}function K(L,N,W,Q){const fe=N.s[0]+(N.s[1]-N.s[0])*Q(1),j=N===Xs?.48*(Q(5)-.5):0,ie=N===Xs?(Q(6)<.5?1:-1)*(.075+.04*Q(7)):0;if(N===Xs){const O=c.get(tr.key);if(!O)return;for(const H of[-1,1]){const se=H*20*fe,X=se*jr(ie)*jr(j),Z=W+se*jr(ie)*us(j),de=z(X,Z,1)-.6,Ce=(.49+.08*Q(H+9))*fe,k=(1.09+H*.095)*46.8*fe;l.add(X,Z,7),f.position.set(X,de,-Z),f.rotation.set(0,0,0),f.scale.set(Ce,k/45.6,Ce),F(O.meshes,tr,Q(H+3)),q(X,de,Z,k,H*.52,Q(H+3))}}f.position.set((N.shift??0)*fe,N.lift??0,-W),f.rotation.set(0,j,ie,"XYZ"),f.scale.setScalar(fe),N.tall&&(f.scale.y*=N.tall[0]+(N.tall[1]-N.tall[0])*Q(2)),F(L.meshes,N,Q(3))}function B(L,N,W,Q,fe,j,ie=0){const O=L.s[0]+(L.s[1]-L.s[0])*j(3),H=L.model==="coastal_cliff_02",se=L.face?-Q*(vm/2-(H?.21:L.band?.12+.25*j(6):.1+.7*j(6))):j(6)*Xr,X=N.extents,Z=L.face?qr(jr(se))*X.x+qr(us(se))*X.z:Array.isArray(L.y)?N.radius:N.footprint;if(-fe>E+18+Z*O&&!L.face&&!L.band)return;const de=j(1)**1.35,Ce=L.grove?de*(1-.46*qr(ie))+.46*Xi(0,-ie):de,k=Q*Xi(15.5+Z*O,L.x[0]+(L.x[1]-L.x[0])*Ce);let le=Array.isArray(L.y)?L.y[0]+(L.y[1]-L.y[0])*j(4):z(k,fe,W)+(L.y??0);if(L.face&&L.band&&W<5){const ae=k-Q*O*.12;le=mo(le,z(ae,fe-.29*O,W),z(ae,fe+.29*O,W))}if(L.sink&&(le-=L.sink*O),W<4&&L.leaf!=="blade"&&L.leaf!=="flower"){const ae=mo(13,Xi(1.6,Z*O*(L.leaf?.7:1.35)));l.add(k,fe,ae)}if(L.spin||L.swim){T.push({pool:N,r:L,x:k,y:le,z:fe,s:O,a:j(6)*Xr,b:j(8)*Xr,c:j(9)*Xr,shade:j(10)}),N.moving=!0;return}f.position.set(k,le,-fe),f.scale.setScalar(O),L.model==="shuttle"?f.rotation.set(-.29,.33,.5,"YXZ"):L.model==="cassini"?f.rotation.set(.9,-.41,-.45,"YXZ"):H?f.rotation.set(0,se,-.19,"YXZ"):L.facet?(f.rotation.set(se,(j(8)-.5)*.55,L.tilt,"ZYX"),f.translateX(.35*O),f.scale.set(O,O*L.facet[0],O*L.facet[1])):f.rotation.set(0,se,0,"XYZ"),L.tall&&(f.scale.y*=L.tall[0]+(L.tall[1]-L.tall[0])*j(8)),F(N.meshes,L,j(10)),L===tr&&q(k,le,fe,f.scale.y*45.6,se,j(10))}function P(L,N,W,Q){T.length=0,Fl(L*vi,N,W)<4.5&&l.begin(E);const fe=j=>fn((Xf(j)-W)*ws/N,N,W);for(let j=0;j<5;j++)D[j]=fe(j+1);for(let j=Xi(0,L-o);j<=L+a;j++){const ie=(j+.5)*vi,O=Ht(Fl(ie,N,W)),H=(j-L)*vi;if(O<6&&H>s)continue;const se=O<4?.74*us(j*.68+Q)+.26*us(j*1.58+Q*.34):0;ka[O].forEach((X,Z)=>{const de=c.get(X.key);if(!de||X.only||X.far&&H>X.far)return;const Ce=k=>dw(j,Z*37+k,O+Q);if(X.over){j>=3&&j%X.over===2&&K(de,X,ie,Ce);return}if(X.site){const k=fe(O+qr(X.site))+(X.along??0);Qs(k/vi)===j&&B(X,de,O,Math.sign(X.site),k,Ce);return}if(X.band){const[k,le]=X.band,ae=(j+Q+k-le)%k;(ae===0||ae===k/2)&&B(X,de,O,ae?1:-1,ie+(Ce(2)-.5)*9,Ce);return}if(!(H<-48))for(const k of[-1,1]){const le=X.n*(n?.48:1)*(X.grove?1+Pd*k*se:1),ae=Qs(le)+(Ce(k*3+11)<le%1?1:0);for(let re=0;re<ae;re++){const ce=ee=>Ce(50+(k>0?400:0)+re*11+ee);B(X,de,O,k,(j+ce(2))*vi,ce,k*se)}}})}}function I({run:L,clock:N},{z:W,rate:Q,warp:fe,land:j}){if(_(j),M<4&&_(j+1),M<2&&_(j+2),v.length){const Z=v.shift();p(Z,E2(Z))}const ie=lw.value=e.reduced?0:N,O=Qs(W/vi),H=Qs(L.seed)&65535,se=[O,Q,fe,H].join(),X=g||se!==C;if(!(!X&&(!T.length||e.reduced))){g=!1,C=se,E=-O*vi;for(const Z of c.values()){if(X||Z.moving)for(const de of Z.meshes)de.count=0;X&&(Z.moving=!1)}X&&P(O,Q,fe,H);for(const{pool:Z,r:de,x:Ce,y:k,z:le,s:ae,a:re,b:ce,c:ee,shade:ne}of T){if(f.position.set(Ce,k,-le),de.spin)f.rotation.set(re+ie*de.spin*(ce/Xr-.3),ce+ie*de.spin*.7,ee,"XYZ");else{const me=ie*.5*de.swim+re,xe=Math.sign(Ce);f.position.y+=ae*.12*us(me),f.rotation.set(.16*us(me+1.4)-xe*.13,xe*(.58+.08*jr(me)),xe*.17+.14*us(1.8*me+ee),"XYZ")}f.scale.setScalar(ae),F(Z.meshes,de,ne)}for(const Z of c.values())if(!(!X&&!Z.moving))for(const de of Z.meshes)de.visible=de.count>0,de.visible&&(de.instanceMatrix.needsUpdate=!0,de.instanceColor&&(de.instanceColor.needsUpdate=!0))}}function F(L,N,W){f.updateMatrix();const Q=N.over?75:n?28:N.near??62,fe=Cd(Xi(0,qr(f.position.x)-16),f.position.z-E)<Q;for(const j of L)j.userData.near!==fe||j.count>=j.instanceMatrix.count||(j.userData.leaf&&j.setColorAt(j.count,N.tint&&j.userData.leaf!=="bark"?h.set(N.tint[0]).lerp(d.set(N.tint[1]),W):h.setScalar(N.dress?.82+.34*W:1)),j.setMatrixAt(j.count++,f.matrix))}return{update:I,shade:l.uniforms,settled:L=>(ka[L]??[]).every(({key:N})=>c.has(N)||w.has(N)),dispose(){b=!0,l.dispose(),u.abort()}}}const{floor:$s,sin:Qa}=Math,Da=30,vw=[],bw=0,xw=1,Vs=2,kd=3,yw={1:[{bank:Vs,n:.55,x:[24,86],y:[1,7],s:[40,74],lit:15990738,shade:9420938,thick:.24,flat:.28}],2:[{bank:Vs,n:.65,x:[35,70],y:[6,21],s:[45,88],lit:16765844,shade:10571842,thick:.34,flat:.19}],3:[{bank:Vs,n:.84,x:[26,65],y:[4,16],s:[42,78],lit:13429503,shade:6710443,thick:.41,flat:.17}],4:[{bank:Vs,n:.7,x:[64,128],y:[20,62],s:[78,142],lit:13993335,shade:2168107,thick:.9,flat:.55},{bank:Vs,n:.44,x:[30,65],y:[22,55],s:[46,78],lit:12017739,shade:1905445,thick:.6,flat:.6}],5:[{bank:bw,n:.56,x:[57,145],y:[63,85],s:[168,242],lit:12508398,shade:1189436,thick:.94,flat:.32},{bank:xw,n:1.26,x:[30,84],y:[0,0],s:[24,49],lit:15794175,shade:8632520,thick:.94,flat:.29}],6:[{n:1.56,x:[0,108],y:[-67,-56],s:[97,132],lit:16772316,shade:6916027,thick:.94,flat:.55},{n:.87,x:[54,101],y:[-24,-11],s:[60,98],lit:16773088,shade:8689857,thick:.95,flat:.67},{n:.38,x:[85,146],y:[8,36],s:[62,109],lit:16772049,shade:7900087,thick:.9,flat:1.12}],8:[{bank:Vs,n:.31,x:[78,148],y:[-16,16],s:[72,158],lit:12153407,shade:1838356,thick:.28,flat:.24}],9:[{bank:kd,n:.39,x:[117,163],y:[-25,24],s:[137,209],lit:16747965,shade:4266107,thick:.81,glow:1.56,flat:.76},{bank:kd,n:.32,x:[66,137],y:[-18,22],s:[93,147],lit:9894143,shade:2109837,thick:.76,glow:1.4,flat:.59}]},Dd=(i,e,t)=>{const n=Qa(i*127.1+e*311.7+t*74.7)*43758.5453;return n-$s(n)};function _w(i,e){const t=e.quality==="low",n=t?60:190,s=t?360:590,r=new Wo;r.setAttribute("position",new We([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);const o=v=>{const w=new ki(new Float32Array(n*v),v);return w.setUsage(Ro),w},a=o(4),c=o(4),l=o(3),u=o(3);for(const[v,w]of Object.entries({at:a,form:c,lit:l,shade:u}))r.setAttribute(v,w);const f=new Tc,h="./world/sky/",d=f.load(h+"clouds.webp"),g=f.load(h+"air_banks.webp");d.colorSpace=Lt,d.anisotropy=2;const b=new dt({transparent:!0,depthWrite:!1,uniforms:{map:{value:d},banks:{value:g},time:{value:0},mist:{value:new Te},haze:{value:new _e},flash:{value:0},bendCurve:un.curve,bendFrom:un.from},vertexShader:`attribute vec4 at, form; attribute vec3 lit, shade; uniform float time;
      varying vec2 uv2, own; varying vec3 bright, dark; varying vec4 body; varying float away, bank;
      ${Uo}
      void main() {
        vec3 center = at.xyz;
        float pic = abs(at.w) - 1.;
        bank = step(6., pic);
        body = form;
        if (pic >= 8. && pic < 10.) {
          // Foam trails off in the troughs, then lifts and fans downwind
          // as the actual wave below it crests (see groundAt in arcade-world).
          float x = center.x, z = center.z;
          float swell = 3.2 * sin(z * .07 + time * 1.3 + x * .03) + 2.4 * sin(x * .09 - time * 1.1 + z * .04) + 1.2 * sin((x + z) * .19 + time * 2.);
          float crest = smoothstep(-2., 3.8, swell);
          body.y *= .51 + .87 * crest;
          body.z *= .3 + .7 * crest;
          center.y = -7. + swell + body.y * .18;
        } else {
          center.xy += vec2(2. * sin(time * .1 + at.z), .8 * sin(time * .23 + at.x));
        }
        vec3 c = bent(center); vec4 v = viewMatrix * vec4(c, 1.); away = -v.z;
        v.xy += position.xy * body.xy * .5; gl_Position = projectionMatrix * v;
        own = position.xy; vec2 q = vec2(position.x * sign(at.w), -position.y) * .5 + .5;
        vec2 grid = mix(vec2(3., 2.), vec2(2., 4.), bank);
        pic -= bank * 6.;
        uv2 = (vec2(mod(pic, grid.x), floor(pic / grid.x)) + q) / grid; uv2.y = 1. - uv2.y;
        bright = lit; dark = shade;
        if (bank < .5) {
          // Warm upper rim, cool shadow below. Keep the direction of
          // sunlight fixed even on mirrored atlas tiles.
          float sun = .5 + .34 * position.y - .16 * position.x;
          bright *= mix(vec3(.42,.52,.75), vec3(1.1,1.,.91), sun);
          dark *= .63 + .54 * sun;
        }
      }`,fragmentShader:`uniform sampler2D map, banks; uniform vec3 mist; uniform vec2 haze; uniform float time, flash; varying vec2 uv2, own; varying vec3 bright, dark; varying vec4 body; varying float away, bank;
      float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float value(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
      void main() {
        // Torn, drifting edges around the solid heart of the cloud.
        vec2 p = own * vec2(body.x, body.y) * .09; float n = value(p + time * .12) * .6 + value(p * 2.7 - time * .1) * .4;
        vec2 push = (vec2(n, value(p + 31.)) - .5) * .035;
        vec4 c = bank > .5 ? texture2D(banks, uv2 + push * vec2(.19, .1)) : texture2D(map, uv2 + push * vec2(.33, .5));
        float a = mix(smoothstep(.06 + .5 * n, .95, c.a), c.a, bank) * body.z;
        a *= 1. - smoothstep(.93, 1., max(abs(own.x), abs(own.y)));
        a *= smoothstep(6., 34., away) * (1. - smoothstep(${(s*.72).toFixed(1)}, ${s.toFixed(1)}, away));
        if (a < .01) discard;
        float light = c.r;
        if (bank < .5) {
          // The atlas stores straight colour. Recover the middle greys
          // without blowing out wisps by dividing them by their alpha.
          float cloud = dot(c.rgb, vec3(.3, .55, .15));
          float fleck = n - .5;
          light = (.63 * cloud + .24 * sqrt(cloud)) * (.83 + .17 * own.y)
                + .22 * fleck + .09 * (1. - c.a);
          a *= clamp(.91 + .14 * n + .15 * own.y, .6, 1.);
        }
        vec3 tone = mix(dark, bright, light) * body.w + flash * vec3(.5, .6, .8) * light;
        tone = mix(tone, mist, smoothstep(haze.x, haze.y * 1.35, away) * .8);
        gl_FragColor = vec4(tone, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),m=new nt(r,b);m.frustumCulled=!1,m.renderOrder=1,i.add(m);const p=new Te,y=[];let x="";return{update({run:v,clock:w},{z:M,rate:_,warp:C},E,T){const D=b.uniforms;D.time.value=e.reduced?0:w,D.mist.value.copy(E.color),D.haze.value.set(E.near,E.far),D.flash.value=T;const z=$s(M/Da),q=[z,_,C,v.seed].join();if(q===x)return;x=q,y.length=0;for(let B=z+Math.ceil(s/Da);B>=z-1;B--){const P=Fl((B+.5)*Da,_,C),I=Ht(P),F=P-I;for(const[L,N]of(yw[I]??vw).entries()){const W=$s(N.n*(t?.5:1)+Dd(B,L,1+I));for(let Q=0;Q<W;Q++){const fe=H=>Dd(B*3+v.seed*.01,L*17+Q,H+I*5),j=(B+fe(1))*Da;let ie=fe(2)>.5?1:-1,O=0;I===6?(L>0&&F<.41?ie=1:L>0&&F>.51&&F<.83&&(ie=-1),O=9*Qa(j*.021+ie)+5*Qa(j*.034)):I===8?O=ie*34*(1-2*hn.smoothstep(F,.37,.61)):I===9&&(ie=L?-1:1,O=ie*48*Qa(F*9.5-1.2)),y.push({r:N,q:fe,z:j,side:ie,rise:O})}}}y.sort((B,P)=>P.z-B.z);const K=Math.min(n,y.length);for(let B=0;B<K;B++){const{r:P,q:I,z:F,side:L,rise:N}=y[y.length-K+B],W=(X,Z)=>X[0]+(X[1]-X[0])*I(Z),Q=W(P.s,3),fe=P.bank!==void 0,j=fe?6+P.bank*2+$s(I(4)*2):P.flat>1?4+$s(I(4)*2):$s(I(4)*4),ie=Q*P.flat,O=Q*(!fe&&j>3?.75:1),H=W(P.y,7)+N,se=H-ie/2>28||H+ie/2<-4?0:O/2+17;a.setXYZW(B,L*Math.max(se,W(P.x,5)),H,-F,(j+1)*(I(9)>.5?1:-1)),c.setXYZW(B,O,ie,P.thick,P.glow??1),p.setHex(P.lit).toArray(l.array,B*3),p.setHex(P.shade).toArray(u.array,B*3)}r.instanceCount=K,m.visible=K>0;for(const B of[a,c,l,u])B.needsUpdate=!0},dispose(){d.dispose(),g.dispose()}}}const Id=[{color:16774856,size:.05,vel:[.6,.15,0],long:0,amount:.3},{color:15324266,size:.11,vel:[.9,-.9,.3],long:0,amount:.5,flutter:1},{color:16767392,size:.06,vel:[5,.3,1],long:.05,amount:.5},{color:16777215,size:.09,vel:[2.2,-4,1],long:0,amount:1,flutter:.6},{color:16747052,size:.1,vel:[1.2,4.2,0],long:.06,amount:.9,flutter:1,glow:3},{color:12574962,size:.035,vel:[9,-46,4],long:.045,amount:1},{color:16777215,size:.16,vel:[3,.4,0],long:.25,amount:.35},{color:13626111,size:.05,vel:[0,0,0],long:.02,amount:.4,glow:1.5},{color:16763024,size:.07,vel:[.8,.4,0],long:.02,amount:.8,glow:1.2},{color:16751861,size:.08,vel:[.3,.6,0],long:.03,amount:.8,flutter:.5,glow:2.4},{color:16777215,size:.1,vel:[0,3,0],long:.03,amount:.7,flutter:2,glow:2},{color:9348304,size:.035,vel:[0,.1,0],long:0,amount:.25}];function ww(i,e){const t=Math.round((e.quality==="low"?220:700)*(e.particles??1)),n=new Wo;n.setAttribute("position",new We([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);const s=new Float32Array(t*4);for(let l=0;l<s.length;l++)s[l]=Math.random();n.setAttribute("seed",new ki(s,4));const r={time:{value:0},drift:{value:new U},wind:{value:new U},tint:{value:new Te},shape:{value:new ot},rush:{value:0}},o=new nt(n,new dt({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 seed; uniform float time, rush; uniform vec3 drift, wind; uniform vec4 shape; varying vec2 p; varying float fade;
        void main() {
          p = position.xy; vec3 room = vec3(90., 52., 120.);
          vec3 at = seed.xyz * room + drift;
          at += shape.z * vec3(sin(time * 1.3 + seed.w * 40.), sin(time * .9 + seed.w * 70.) * .6, cos(time * 1.1 + seed.w * 55.));
          vec3 middle = cameraPosition + vec3(0., 4., -46.);
          at = mod(at - middle + room * .5, room) - room * .5 + middle;
          vec3 go = wind * shape.y + vec3(0., 0., rush);
          vec4 a = viewMatrix * vec4(at, 1.), b = viewMatrix * vec4(at - go, 1.);
          vec2 along = a.xy / max(.5, -a.z) - b.xy / max(.5, -b.z); float l = length(along);
          vec2 dir = l > 1e-5 ? along / l : vec2(0., 1.); vec2 side = vec2(-dir.y, dir.x);
          float size = shape.x * (.6 + .8 * seed.w);
          vec4 view = mix(b, a, .5 + .5 * position.y);
          view.xy += (side * position.x + dir * position.y) * size;
          gl_Position = projectionMatrix * view;
          float d = -a.z; fade = smoothstep(1.5, 6., d) * (1. - smoothstep(60., 104., d)) * step(seed.w, shape.w);
          if (d < .5 || -b.z < .5) gl_Position = vec4(2., 2., 2., 1.);
        }`,fragmentShader:`uniform vec3 tint; varying vec2 p; varying float fade;
        void main() { float a = (1. - smoothstep(.25, 1., length(p))) * fade; if (a < .01) discard; gl_FragColor = vec4(tint, a * .85);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));o.frustumCulled=!1,o.renderOrder=4,i.add(o);const a=new Te,c=new U;return{update({run:l,clock:u,dt:f},h,d,g){const b=Id[h],m=Id[d],p=(M=0,_=0)=>M+(_-M)*g,y=e.reduced;c.set(p(b.vel[0],m.vel[0]),p(b.vel[1],m.vel[1]),p(b.vel[2],m.vel[2])),y||r.drift.value.addScaledVector(c,f),r.time.value=y?0:u,r.wind.value.copy(c);const x=p(b.long,m.long),w=l.time>0&&!l.done&&!l.warp&&!y?l.vz*xc(l.z,l.rate,l.warpDepth):0;r.rush.value=Math.min(10,w*x),r.tint.value.set(b.color).multiplyScalar(b.glow??1).lerp(a.set(m.color).multiplyScalar(m.glow??1),g),r.shape.value.set(p(b.size,m.size),x,p(b.flutter,m.flutter),p(b.amount,m.amount)*(y?.3:1))}}}function Iu(i,e){const t=i<0?0:3.1;return 32+5*Math.sin(e*.036+t)+2*Math.sin(e*.081+2*t)}function bm(i,e){const t=i<0?0:3.1,n=5.2+4.8*Math.sin(e*.026+t)+1.7*Math.sin(e*.068+t)+1.5*Math.sin(e*.012+t*.6);return Math.min(Iu(i,e)-19,n)}function Mw(i,e){return Math.abs(Math.abs(i)-Iu(i,e))-bm(i,e)}const xm=`
  float channel(float x, float d) {
    float p = x < 0. ? 0. : 3.1;
    float c = 32. + 5.*sin(d*.036+p) + 2.*sin(d*.081+2.*p);
    float w = 5.2 + 4.8*sin(d*.026+p) + 1.7*sin(d*.068+p) + 1.5*sin(d*.012+p*.6);
    return abs(abs(x)-c) - min(c-19.,w);
  }
`,Sw=`
  float bank = channel(p.x,-p.y) + 4.*(n-.5);
  float bed = (1.-smoothstep(-1.4,1.2,bank)) * smoothstep(15.,18.,abs(p.x));
  float crack = cracks(p*.093 + .75*n) + (pit-.75)*.22;
  float fire = 1.-smoothstep(.025,.14,crack);
  float rim = exp(-max(0.,bank)*.18);
  float warmth = 1.-smoothstep(0.,15.,spot.y);
  shine = (vec3(.68,.076,.011)*rim + c3*fire*(.2 + .4*wide)) * warmth;
  tone *= .68 + .54*n;
  if (bed > .001) {
    float t = time * (p.x<0. ? .09 : .14);
    vec2 at = vec2(-p.y/37.-t, p.x/22.+.12*wide);
    vec3 crust = texture(magma, at + .014*n).rgb;
    vec3 hot = texture(magma, at*vec2(.64,.72)-vec2(t*.34,.04*n)).rgb;
    vec3 current = crust*(1.55+.56*hot.g) + hot*hot*.58;
    shine = mix(shine,current,bed);
    tone *= 1.-.88*bed;
    bump *= 1.-.9*bed;
    gloss = mix(gloss,.42,bed);
  }
`;function Tw(i,e,t,n){const s=e.quality==="low"?82:218,r=[new U,new U,new U],o=new ht,a=new Float32Array(s*3*3);for(let f=0;f<s*3;f++)a[f*3]=f/s|0,a[f*3+1]=f*.61803399%1,a[f*3+2]=f*.75487767%1;o.setAttribute("position",new Mt(a,3));const c=new Xp(o,new dt({uniforms:{origins:{value:r},time:n,bendCurve:un.curve,bendFrom:un.from},transparent:!0,blending:_o,depthWrite:!1,vertexShader:`
      ${Uo}
      uniform float time;
      uniform vec3 origins[3];
      varying float age, brightness;
      void main() {
        int i = int(position.x);
        float seed = position.z, a = seed * 111.;
        float speed = (.32+.68*seed) * (i==1 ? 43. : (i==0 ? 31. : 36.));
        float life = 2.*speed/36.7;
        float f = fract(position.y + time/life);
        age = f;
        float t = f*life;
        vec3 at = origins[i] + vec3(cos(a)*(.9+t*4.), t*(speed-18.35*t), sin(a)*(.9+t*6.));
        float range = abs(at.z-bendFrom);
        brightness = (1.-smoothstep(140.,285.,range)) * (.52+.48*seed);
        vec4 view = viewMatrix * vec4(bent(at),1.);
        gl_Position = projectionMatrix * view;
        gl_PointSize = clamp((1080.-760.*f)*projectionMatrix[1][1]/max(1.,-view.z),1.,92.);
      }`,fragmentShader:`
      varying float age, brightness;
      void main() {
        vec2 p = gl_PointCoord-.5;
        float r = dot(p,p);
        float k = exp(-r*43.)*.7 + exp(-r*154.) + .13*exp(-r*14.);
        vec3 heat = mix(vec3(1.,.72,.21),vec3(1.,.055,.004),smoothstep(.01,.55,age));
        gl_FragColor = vec4(heat, k*brightness*(1.-smoothstep(.58,1.,age)));
      }`}));c.frustumCulled=!1,i.add(c);let l,u;return f=>{if(c.visible=!e.reduced&&f>t[4]-300&&f<t[5],!(!c.visible||l===t[4]&&u===t[5])){l=t[4],u=t[5];for(const[h,d]of[-.18,.49,-.78].entries()){const g=l+Math.abs(d)*(u-l);r[h].set(0,-2e3,-g);for(let b=0;b<26;b++){const m=b%13,p=g+(m%2?1:-1)*8*Math.ceil(m/2),y=b<13?Math.sign(d):-Math.sign(d);if(bm(y,p)>=3&&p>l+12&&p<u-115){r[h].set(y*Iu(y,p),-1.65,-p);break}}}}}}const{lerp:ji,smoothstep:qn}=hn,{sin:cn,cos:Ud,floor:Ew,max:ym,min:_m,abs:nr}=Math,jt=Nn.length,Nd=14,Fd=(i,e)=>.5*cn(i*.031+e*.021)+.3*cn(e*.047-i*.02+1.7)+.2*cn(i*.083+e*.061),En=(i,e,t)=>{const n=_m(1,ym(0,(t-i)/(e-i)));return n*n*(3-2*n)};function Od(i,e,t){const n=nr(e),s=Fd(e,t);if(i===0){const r=17+11*cn(.021*t-.033*e);return En(17,59+13*s,n)*(9+10*s)+En(69,136,n)*r-.35}if(i===1)return En(16,48+16*s,n)*(14+14*s)+En(58,112,n)*14-.35;if(i===2){const r=cn(e*.079-t*.058+2*s),o=ym(18,30+12*s+7*r),a=En(15,44,n)*(5+3*r-2*s),c=En(o,o+29+14*s,n)*(32+23*s+5*r);return a+c+En(76,130,n)*(24-14*s)-.5}if(i===3){const r=1-nr(cn(.043*e-.026*t+s));return En(16,43,n)*(5+5*s)+En(27,88+20*s,n)*(20+28*nr(s)+32*r*r)-.5}if(i===4){const r=En(18,90,n)*(16+30*nr(Fd(t,e)))-.9;return ji(r,-1.7,En(4,-1,Mw(e,-t))*En(16,20,n))}return-12}const Aw=`
  ${xm}
  float roll(float x, float z) { return .5 * sin(x * .031 + z * .021) + .3 * sin(z * .047 - x * .02 + 1.7) + .2 * sin(x * .083 + z * .061); }
  float groundAt(int land, float x, float z, float time) {
    float side = abs(x), r = roll(x, z);
    if (land == 0) {
      float ridge = 17. + 11. * sin(.021*z - .033*x);
      return smoothstep(17., 59. + 13.*r, side) * (9. + 10.*r) + smoothstep(69., 136., side) * ridge - .35;
    }
    if (land == 1) return smoothstep(16., 48. + 16.*r, side) * (14. + 14.*r) + smoothstep(58., 112., side) * 14. - .35;
    if (land == 2) {
      float cut = sin(x * .079 - z * .058 + 2.*r), toe = max(18.,30. + 12.*r + 7.*cut);
      float apron = smoothstep(15., 44., side) * (5. + 3.*cut - 2.*r);
      float bluff = smoothstep(toe, toe + 29. + 14.*r, side) * (32. + 23.*r + 5.*cut);
      return apron + bluff + smoothstep(76., 130., side) * (24. - 14.*r) - .5;
    }
    if (land == 3) {
      float crest = 1. - abs(sin(.043*x - .026*z + r));
      float drift = smoothstep(16., 43., side) * (5. + 5.*r);
      return drift + smoothstep(27., 88. + 20.*r, side) * (20. + 28.*abs(r) + 32.*crest*crest) - .5;
    }
    if (land == 4) {
      float h = smoothstep(18., 90., side) * (16. + 30. * abs(roll(z, x))) - .9;
      return mix(h, -1.7, (1.-smoothstep(-1.,4.,channel(x,-z)))*smoothstep(16.,20.,side));
    }
    if (land == 5) return -7. + 3.2 * sin(z * .07 + time * 1.3 + x * .03) + 2.4 * sin(x * .09 - time * 1.1 + z * .04) + 1.2 * sin((x + z) * .19 + time * 2.);
    return -60.;
  }
`,$r=`
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float value(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
  float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * value(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= .5; } return s; }
  float cracks(vec2 p) { vec2 i = floor(p), f = fract(p); float a = 8., b = 8.;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y);
      vec2 o = vec2(hash(i + g), hash(i + g + 19.7)); float d = length(g + o - f);
      if (d < a) { b = a; a = d; } else b = min(b, d); } return b - a; }
`,Ml=i=>`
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
`,Rw={bomb:16734748,trampoline:3538880,rocket:3135231,charge:16760878,bounce:16767050,spring:6160294,rockets:16738859,gem:13921279,fever:16732120,wild:16732120},hs=(i,e)=>Nn.map(t=>new Te(e===void 0?t[i]:t[i][e])),zd=i=>Nn.map(e=>e[i]??0);function Cw(i,e={}){const{scene:t,gpu:n}=i,s=e.quality==="low",r=new Wt;r.name="World",t.add(r);const o=ee=>{const ne=new URL(`./world/sky/${ee}.webp`,document.baseURI),me=new Tc().load(ne.href);return me.colorSpace=Lt,me},a=o("horizon"),c=o("photon_ring"),l=o("plasma_stream"),u=o("magma");u.wrapS=u.wrapT=Li;const f=new Float32Array(jt),h={z:0,rate:0,warp:0,land:0},d={time:{value:0},along:{value:0},borders:{value:f},disk:{value:a},photon:{value:c},streams:{value:l},aperture:{value:1},aspect:{value:1},chevrons:{value:0},depth:{value:0},top:{value:new Te},middle:{value:new Te},horizon:{value:new Te},sunColor:{value:new Te},sunAt:{value:new U(-.72,.42,-.62).normalize()},clouds:{value:0},cirrus:{value:0},stars:{value:0},dust:{value:0},limb:{value:new ot},planet:{value:0},aurora:{value:0},storm:{value:0},nebula:{value:0},fold:{value:0},hole:{value:0},flash:{value:0},surge:{value:0},fever:{value:0},waves:{value:[0,1,2].map(()=>new ot(0,0,1,0))},waveColor:{value:[0,1,2].map(()=>new Te)},accent:{value:new Te},bendCurve:un.curve,bendFrom:un.from},g={magma:{value:u},floorA:{value:hs("floor",0)},floorB:{value:hs("floor",1)},floorC:{value:hs("floor",2)},roadA:{value:hs("road",0)},roadB:{value:hs("road",1)},roadC:{value:hs("road",2)},railA:{value:hs("rail")},railGlow:{value:zd("railGlow")},bare:{value:zd("bare")},flatSkin:{value:Nn.map(({ground:ee})=>new _e(Wi(ee[0]),ee[1]))},steepSkin:{value:Nn.map(({ground:ee})=>new _e(Wi(ee[2]),ee[3]))},pathSkin:{value:Nn.map(({path:ee})=>new _e(Wi(ee[0]),ee[1]))},kerbSkin:{value:Nn.map(({kerb:ee=["bark",3,0,1]})=>new ot(Wi(ee[0]),...ee.slice(1)))}},b=aw(n,{low:s});g.coat=b.coat,g.form=b.form;const m=`
    uniform float along, time, borders[${jt}];
    int region(float z) {
      int i = 0;
      for (int stepSize = ${2**Math.floor(Math.log2(Fn))}; stepSize > 0; stepSize /= 2) {
        int k = min(i + stepSize, ${Fn});
        if (-z >= borders[k]) i = k;
      }
      return i;
    }
  `,p=`
    uniform vec4 waves[3]; uniform vec3 waveColor[3]; uniform float fever;
    vec3 hue(float h) { return .5 + .5 * cos(6.28318 * (h + vec3(0., .33, .67))); }
    vec3 shock(vec2 at2) { vec3 sum = vec3(0.); for (int i = 0; i < 3; i++) { vec4 w = waves[i]; float d = length(at2 - w.xy), edge = w.z * 62.;
      sum += waveColor[i] * w.w * (1. - w.z) * (exp(-pow((d - edge) / (1. + w.z * 3.), 2.)) * 2.4 + smoothstep(edge, edge * .4, d) * .16); } return sum; }
    // Measured from the disc, so the bands glide past instead of flickering.
    vec3 flow(vec2 at2) { vec3 c = hue(length(vec2(at2.x, at2.y + along)) * .012 - time * .55); return c * c; }
  `,y={course:{sky:[2254776,7320287,16772564],light:16772046,power:2.44,fill:.63,clouds:.62,fog:[66,420]},forest:{sky:[2185601,8306360,14214083],light:16772552,power:2.25,fill:.45,canopy:1,fog:[22,217]},canyon:{sky:[2185621,7323612,16436646],light:16769473,power:2.6,fill:.6,clouds:.24,fog:[40,352]},glacier:{sky:[1119282,2373730,10787004],sun:15461887,light:14605055,power:1.21,fill:.82,fog:[40,335],stars:.64},volcano:{sky:[2364975,5714766,10707298],ash:1,light:16762815,power:2.1,fill:.67,fog:[48,352]}},x=Nn.map(ee=>y[ee.id]?{...ee,...y[ee.id],day:1}:ee);d.ash={value:0},d.day={value:0};const v=new nt(new xs(1,48,32),new dt({side:Xt,depthTest:!1,depthWrite:!1,uniforms:d,vertexShader:"varying vec3 ray, sight; void main() { ray = position; sight = mat3(viewMatrix) * position; gl_Position = projectionMatrix * vec4(sight * 10., 1.); }",fragmentShader:`varying vec3 ray, sight;
        uniform vec3 top, middle, horizon, sunColor, sunAt, accent; uniform float surge, fever;
        uniform float time, clouds, stars, aurora, nebula, fold, hole, storm, flash, depth, aperture, aspect, ash, day;
        uniform vec4 limb;
        uniform float planet, dust, cirrus;
        uniform sampler2D disk, photon, streams;
        mat2 spin(float angle) {
          float s = sin(angle), c = cos(angle);
          return mat2(c,s,-s,c);
        }
        ${$r}
        // Preserve the energy of unresolved stars as the camera turns.
        vec3 star(vec2 p, float size) {
          vec2 cell = floor(p);
          float seed = hash(cell);
          vec2 offset = vec2(hash(cell + 3.1), hash(cell + 7.7));
          vec2 q = fract(p) - (.2 + .6 * offset);
          float width = max(size, .72 * length(fwidth(p)));
          float dots = 1. - smoothstep(0., width, length(q));
          float light = step(.87, seed) * dots * (size * size) / (width * width);
          vec3 tint = mix(vec3(.5,.7,1.), vec3(1.,.8,.57), smoothstep(.34, .96, offset.x));
          return tint * light * (.78 + .22 * sin(time * .83 + seed * 370.));
        }
        // The belt looks down the plane of the galaxy. Flying beyond it
        // reveals a much larger, backlit wall of gas cut by dark lanes.
        vec3 galaxy(vec2 uv) {
          vec2 p = spin(-.32) * uv - vec2(.04 * depth, .085);
          float swirl = fbm(p * 3.4 + 12.6);
          vec2 q = p + vec2(.36,-.24) * (swirl - .5);
          float field = fbm(q * vec2(4.8, 8.) + swirl);
          float strands = ${s?"value(q * 35. + field * 2.)":"fbm(q * 18. + field * 2.)"};
          float veil = field + .34 * (strands - .5);
          float band = abs(q.y + .065 * (field - .5));
          float centre = smoothstep(.06, .54, length(uv * vec2(.85,1.3)));
          float core = exp(-5. * band);
          vec3 silk = mix(vec3(.16,.13,.23), vec3(.96,.52,.2), core);
          float dark = smoothstep(.38, .62, veil + .13 * core);
          vec3 belt = silk * (.14 + .85 * core) * exp(-2.4 * band) * (1. - .94 * dark);
          vec3 gas = mix(vec3(.035,.55,.76), vec3(.9,.125,.38), smoothstep(-.52,.46,uv.x+field-.5));
          float shell = exp(-9. * abs(veil - .47));
          float cavity = smoothstep(.32, .67, swirl);
          vec3 cloud = gas * shell * (.24 + .71 * cavity) + vec3(.27,.1,.66) * (1. - dark) * .34;
          cloud += vec3(1.,.72,.51) * (shell * shell) * cavity * smoothstep(.54,.84,strands);
          cloud *= 1. - .84 * smoothstep(.48,.68,veil);
          return (.15 + .85 * centre) * (dust * belt + nebula * cloud);
        }
        // Soft glass, a narrow edge and a bright core. As a filament gets
        // narrower than a pixel, spread its light to suppress shimmer.
        float filament(float x) {
          float p = abs(x);
          vec3 k = vec3(5., 18., 65.);
          vec3 width = 1. + .42 * fwidth(x) * k;
          return dot(vec3(.3, .45, .56), exp(-p * k / width) / width);
        }
        // Same refracting panes as the six sky faces in Roblox. Opposing
        // arcs turn slowly around a dark opening behind the next gate.
        vec3 prism(vec3 d, inout vec2 starlight) {
          float r = acos(clamp(-d.z, -1., 1.));
          float a = atan(d.y, d.x) + time * .027;
          float theta = a + .86 * r + .15 * sin(r * 5. + time * .09);
          float lobe = cos(8. * theta), sweep = cos(8. * (a - .65 * r) - time * .31);
          float pane = 4.6 * r + 1.64 * lobe + .17 * sin(24. * theta + r);
          float ripple = sin(6.7 * r + 1.23 * sweep + .64 * cos(pane));
          float glass = .5 + .5 * cos(pane * 1.35 + .8 * ripple);
          float fire = filament(sin(pane)) * (.4 + .72 * glass);
          float frost = filament(ripple) * (.85 - .62 * glass);
          float facet = max(0., sin(pane)) * max(0., ripple);
          float halo = .36 * glass + .55 * facet;
          float fine = .2 * filament(sin(pane * 4. + ripple * 1.2)) * (frost + glass);
          float violet = (.42 + .3 * sin(r * 3.)) * filament(sin(3.6 * r + lobe - sweep));
          float flare = .8 * frost * fire + .1 * facet;
          float gold = filament(sin(pane * 1.48 + 1.6 * ripple)) * smoothstep(.63, .99, glass);
          vec3 caustic = vec3(.75, .0, .8) * fire + vec3(.15, 1.15, 1.4) * frost
            + vec3(.23, .12, .65) * halo + vec3(.47, .14, 1.) * violet
            + vec3(.0, 1., 1.) * fine + vec3(1.6, 1.1, .42) * flare + vec3(.72, .41, .055) * gold;
          // Let the stars bend through each pane. The centre stays clear
          // for the disc even during the full turn of this road.
          float outside = smoothstep(.085, .55, sin(r));
          starlight += .026 * fold * outside * (d.xy * ripple + vec2(-d.y,d.x) * lobe);
          vec3 light = 1. - exp(-caustic * outside);
          return vec3(.005, .002, .024) + light * light * .78;
        }
        // A narrow green lower edge with longer blue and violet rays
        // above it. The two folds move at different rates across the pass.
        vec3 curtain(float a, float h, float drift) {
          float bend = .077 * sin(4.8*a + drift) + .036 * sin(9.2*a + .3*drift);
          float rise = h - .18 - bend - .017 * sin(19.*a - 1.7*drift);
          float phase = a + .24*rise + .04*sin(8.*a + drift) + drift*.22;
          float ray = value(vec2(phase * 132., drift));
          float strength = .17 + .83 * value(vec2(phase * 8., 2. + drift));
          float edge = smoothstep(-.025, .009, rise);
          float tail = exp(-max(0., rise) * (5. + 6.*ray));
          vec3 colour = mix(vec3(.09,.83,.52), vec3(.38,.14,.89), smoothstep(.0,.21,rise));
          return strength * colour * (edge * tail * (.65 + .8*ray) + .13*exp(-abs(rise)*12.));
        }
        void main() {
          vec3 d = normalize(ray);
          float seam = atan(d.x, -d.z);
          vec3 c = mix(horizon, middle, smoothstep(-.02, .26, d.y));
          c = mix(c, top, smoothstep(.18, .8, d.y));
          vec2 flat2 = d.xz / max(.06, abs(d.y) + .12);
          vec2 uv = vec2(seam, 0.);
          if (stars + fold + cirrus > 0.) uv.y = asin(clamp(d.y,-1.,1.));
          if (dust + nebula > 0.) c += galaxy(uv);
          // Work in units of the apparent diameter of the accretion disk.
          // Both images share a single shadow as the camera turns into it.
          float rise = smoothstep(10.7, 10.98, depth);
          float plunge = smoothstep(10.94, 11.48, depth);
          float enter = smoothstep(11.01, 11.4, depth);
          vec2 orbit = vec2(0.);
          if (rise > 0.) {
            vec2 centre = mix(vec2(.51*aspect, .26), vec2(.045*sin(time*.26), .11+.042*cos(time*.28)), plunge);
            float size = mix(.34 + .7*rise, 3.04 + .4*smoothstep(11.4, 13.8, depth), plunge);
            size *= mix(.65, 1., smoothstep(.45, 1.4, aspect));
            orbit = (sight.xy / max(.001,-sight.z * aperture) - centre) / size;
            // Rays turn sharply near the photon sphere. The warped star
            // field is fixed to the world outside this small lens.
            uv -= orbit * (.051 * size * rise / max(.047, dot(orbit, orbit)));
          }
          if (stars > 0. || fold > 0.) {
            if (fold > 0.) c = mix(c, prism(d, uv), fold);
            vec2 g = uv * 34.;
            vec3 s = star(g, .105) + star(g * 2.3 + 9., .125) * .63 + star(g * .6 + 4., .058) * 2.2;
            c += s * (stars * smoothstep(-.3, .15, d.y + stars * .6 - .3) * 1.6 + .45 * fold);
          }
          if (planet > 0.) {
            // Difference between the ray and the cone tangent to Earth.
            // Using the real centre and radius keeps the twilight halo
            // on the surface as the planet shrinks and falls away.
            float height = abs(limb.w - dot(d, limb.xyz));
            float lit = smoothstep(-.65,.4, dot(normalize(d - limb.xyz * limb.w), sunAt));
            c += planet * (.15 + .85 * lit) * (vec3(.11,.46,1.) * exp(-height * 138.)
               + vec3(.034,.12,.32) * exp(-height * 26.));
          }
          if (aurora > 0. && d.y > 0.) {
            c += aurora * (curtain(seam, d.y, time * .052)
                       + .48 * curtain(.79 * seam + 3.1, d.y - .078, -time * .034));
          }
          float away = acos(clamp(dot(d, sunAt), -1., 1.));
          float disc = 1.-smoothstep(.05 - .021*day, .062 - .028*day, away);
          float halo = exp(-away * 7.) * .38 + exp(-away * 2.2) * .12;
          c += sunColor * (disc * 2.6 + halo) * (1. - fold) * (1.-.88*aurora) * (1.-.93*storm);
          if (cirrus > 0.) {
            float height = max(d.y, 0.);
            float ice = value(vec2(uv.x * 2., uv.y * 25. + uv.x * 4. + depth));
            float ribbon = smoothstep(.25,.9,ice) * smoothstep(.12,.42,height);
            c += cirrus * (vec3(.095,.076,.079) * ribbon
               + vec3(.47,.22,.12) * exp(-away * 3.6)
               + vec3(.19,.095,.034) * exp(-abs(d.y-.041)*19.));
            c = mix(c, vec3(.14,.23,.49), cirrus * (1. - smoothstep(-.6, -.06, d.y)));
          }
          if (clouds > 0. && d.y > -.02) {
            vec2 p = flat2 * .75 + vec2(time * .004, -depth * 1.5);
            float n = fbm(p * 1.25 + fbm(p * 2.5) * .5); float lit = fbm(p * 1.25 + sunAt.xz * .16);
            float cover = smoothstep(.6 - .2 * clouds, .74 - .12 * clouds, n) * smoothstep(0., .14, d.y);
            vec3 puff = mix(mix(middle, vec3(1.), .55) * .86, vec3(1.) * (.75 + .25 * sunColor), smoothstep(.12, -.1, lit - n));
            puff = mix(puff, mix(horizon, top, .55), clamp(clouds - .7, 0., .75));
            if (ash > 0.) {
              float smoke = smoothstep(.26, .77, n + .15*lit);
              vec3 soot = mix(vec3(.49,.16,.09), vec3(.036,.019,.05), smoke);
              soot += vec3(.53,.115,.023) * exp(-6.*d.y) * (1.-smoke);
              puff = mix(puff, soot, ash);
            }
            if (storm > 0.) {
              float heavy = smoothstep(.28, .66, n + .12 * lit);
              vec3 steel = mix(vec3(.24, .32, .41), vec3(.012, .023, .054), heavy);
              steel += vec3(.075, .12, .16) * (1. - smoothstep(.025, .18, d.y));
              steel += vec3(.48,.37,.25) * exp(-away * 3.4) * (1. - heavy);
              puff = mix(puff, steel, storm * .93);
            }
            c = mix(c, puff, cover * .94);
          }
          if (storm + cirrus > 0.) {
            // Between the rain shafts a low sun breaks under the shelf.
            vec2 gap = d.xy - sunAt.xy;
            float shaft = atan(gap.x, -gap.y) * 18. + time * .025;
            float rays = value(vec2(shaft, 4.1)) * (.36 + .64 * value(vec2(shaft * 3., 1.8)));
            c += (storm + .72 * cirrus) * vec3(.62,.47,.28) * (.16 + rays)
                * exp(-away * 2.8) * smoothstep(0.,.13,-gap.y) * smoothstep(-.04,.035,d.y);
          }
          if (d.z < 0. && day > 0.) {
            // A sunburst turning slowly behind the end of the road.
            vec2 v = d.xy / max(.05, -d.z) - vec2(0., .06); float r = length(v), a = atan(v.y, v.x) / 6.28318;
            float ray = pow(.5 + .5 * cos(6.28318 * (a * 11. + time * .05)), 1.6) * smoothstep(.02, .5, r);
            c += (mix(sunColor, accent, .55) * ray * (.17 + .3 * surge) + mix(vec3(1.), accent, .5) * exp(-r * 7.) * (.04 + .12 * surge)) * .07 * day;
          }
          if (fever > 0.) {
            vec2 v = d.xy / max(.05, abs(d.z)) - vec2(0., .06); float r = length(v), a = atan(v.y, v.x) / 6.28318;
            vec3 glow = .5 + .5 * cos(6.28318 * (a * 2. + r * .35 - time * .3 + vec3(0., .33, .67))); float w = fract(a * 14. - time * .12);
            c = mix(c, glow * glow * (.34 + .42 * smoothstep(.0, .04, w) * smoothstep(.54, .5, w)), fever * .9 * (1. - .92 * (fold + hole)));
          }
          if (flash > 0.) c += vec3(.75, .85, 1.) * flash * (.35 + .5 * fbm(flat2 * 2.));
          if (rise > 0.) {
            // The shadow sweeps over the camera. The accretion disk goes
            // edge-on, then fills the periphery with orbiting material.
            float r = length(orbit);
            float radius = mix(.245,.19,enter);
            if (enter < 1.) {
              vec2 at = .5 + spin(.245 - .36*plunge) * orbit * (.125 / radius);
              vec4 plasma = texture2D(disk, at);
              float edge = smoothstep(0.,.12,min(at.x,1.-at.x));
              c = mix(c, plasma.rgb * 1.26, plasma.a * edge * rise * (1.-enter));
            }
            if (enter > 0.) {
              float shear = exp(-12. * abs(r - radius));
              float turn = .061*time + .22*plunge + .24*shear*sin(14.*r - .4*time);
              vec4 rim = texture2D(photon, .5 + spin(-turn) * orbit * (.19 / radius));
              vec4 gas = texture2D(streams, .5 + spin(.135*time - .3*plunge + .23*sin(11.*r - time*.8))
                                  * orbit / (1.02+.04*sin(time*.48)));
              // The approaching side is hot and white. The opposite side
              // trails out into copper streamers. Preserve the dark centre.
              float nearSide = smoothstep(-.32,.32,orbit.x + .38*orbit.y);
              vec3 shift = mix(vec3(.88,.69,.6),vec3(1.03,1.1,1.24),nearSide);
              float wall = smoothstep(radius-.05, radius-.006, r);
              c *= mix(1., .15 * wall, enter);
              c = mix(c, rim.rgb * shift, enter * rim.a * wall);
              c += (gas.rgb * gas.a * .82 + vec3(.31,.19,.11) * shear * shear * shear) * enter * wall;
            }
          }
          gl_FragColor = vec4(c, 1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));v.frustumCulled=!1,v.renderOrder=-10,r.add(v);const w=new Pn(1,1,s?70:170,s?70:170);{const ee=w.attributes.position;for(let ne=0;ne<ee.count;ne++){const me=ee.getX(ne)*2,xe=ee.getY(ne)+.5;ee.setXYZ(ne,Math.sign(me)*(9*nr(me)+211*nr(me)**2.1),0,40-500*xe**1.35)}w.computeVertexNormals()}const M=new _n({roughness:.92,side:Rt});M.onBeforeCompile=ee=>{Object.assign(ee.uniforms,d,g,O.shade),ee.vertexShader=`varying vec3 spot, hill;
      ${m} ${Aw}
      float shape(float x, float z) {
        int i = region(z), j = min(i + 1, ${Fn});
        float t = smoothstep(-46., 0., -z - borders[j]);
        float h = groundAt(i, x, z, time);
        return t > 0. ? mix(h, groundAt(j, x, z, time), t) : h; }
      `+ee.vertexShader.replace("#include <beginnormal_vertex>",`vec3 base = (modelMatrix * vec4(position, 1.)).xyz; float e = 1.6;
          float h0 = shape(base.x, base.z);
          vec3 objectNormal = normalize(vec3(h0 - shape(base.x + e, base.z), e, h0 - shape(base.x, base.z + e)));
          hill = objectNormal;`).replace("#include <begin_vertex>","vec3 transformed = position; transformed.y += h0; spot = vec3(base.x, h0, base.z);"),ee.fragmentShader=`varying vec3 spot, hill;
      ${m} ${$r} ${Ml(!s)} ${p}
      uniform sampler2D magma;
      ${xm}
      uniform vec3 floorA[${jt}], floorB[${jt}], floorC[${jt}]; uniform float bare[${jt}];
      uniform vec2 flatSkin[${jt}], steepSkin[${jt}];
      uniform sampler2D shadeMap;
      uniform vec4 shadeRect;
      const vec3 X = vec3(1., 0., 0.), Y = vec3(0., 1., 0.), Z = vec3(0., 0., 1.);
      `+ee.fragmentShader.replace("#include <color_fragment>",`int id = region(spot.z + (fbm(spot.xz * .09) - .5) * 26.);
          if (bare[id] > .5 || spot.y < -45.) discard;
          vec3 tone, shine = vec3(0.), c3 = floorC[id]; float gloss = .92;
          vec2 p = spot.xz; float n = fbm(p * .07), wide = fbm(p * .021 + 7.);
          vec3 eye = cameraPosition - spot, up = normalize(hill);
          if (id == 5) { // Open sea: deep troughs, lit crests, torn foam.
            // Wind shears the small ripples along the face of the swell.
            vec2 q = p * vec2(.17, .32) + vec2(.18, .79) * time;
            float detail = 1. - smoothstep(18., 82., length(eye));
            float wave = fbm(q);
            bump.xz = (wave - vec2(fbm(q + vec2(.21, 0.)), fbm(q + vec2(0., .21)))) * (.24 + 1.38 * detail);
            float crest = smoothstep(-9.8, -1.5, spot.y);
            float face = smoothstep(-.36, .4, dot(up.xz, vec2(.42, .9)));
            float lace = fbm(p * vec2(.15, .24) + vec2(.13, .41) * time + n);
            float web = cracks(q * .62 + vec2(lace, n) * 2.);
            float breakage = crest + (lace - .52) * .6 + (face - .5) * .21;
            float foam = smoothstep(.84, 1.13, breakage);
            foam += (1. - foam) * smoothstep(.49, .89, breakage) * (1. - smoothstep(.03, .26, web)) * detail;
            // Peacock-green light comes through the backlit lip. Lower,
            // darker faces pick up long blue reflections at grazing angles.
            vec3 seaNormal = normalize(up + bump);
            float rim = 1. - clamp(dot(seaNormal, normalize(eye)), 0., 1.);
            tone = mix(floorA[5] * vec3(.46,.57,.76), floorB[5], crest * (.56 + .54 * face));
            tone += vec3(.01,.27,.19) * crest * crest * face * (.54 + wave);
            shine = vec3(.067,.135,.2) * rim * rim * (.46 + wide) * (1. - foam);
            tone = mix(tone, c3, foam); gloss = mix(.22, .78, foam);
            bump *= 1. - .7 * foam;
          } else {
            vec2 a = flatSkin[id], b = steepSkin[id]; vec2 uv = p / a.y;
            float s = smoothstep(.1, .34, 1. - up.y + (n - .5) * .2);
            tone = lay(relief(uv, eye, int(a.x), .45 / a.y), int(a.x), 1. - s, X, -Z);
            // A larger, turned copy hides the repeat in the distance.
            tone = mix(tone, texture(coat, vec3(mat2(.8, .6, -.6, .8) * uv * .23, a.x)).rgb, .42);
            if (s > .01) tone = mix(tone, mix(lay(vec2(spot.z, -spot.y) / b.y, int(b.x), s, Z, Y), texture(coat, vec3(vec2(spot.z, -spot.y) / b.y * .31, b.x)).rgb, .3), s);
            if (id < 2) {
              // Cool shade in the gullies, sun-dried grass on the shoulders.
              float sun = smoothstep(.28, .85, .52 * wide + .48 * n + .17 * up.x + .12 * smoothstep(2., 15., spot.y));
              tone = mix(tone, vec3(dot(tone, vec3(.3,.6,.1))), .16);
              if (id == 0) tone *= mix(vec3(.36,.63,.71), vec3(1.22,1.,.52), sun);
              else tone *= mix(vec3(.28,.49,.56), vec3(1.01,.97,.68), sun);
            }
            else if (id == 2) {
              // The beds sweep unbroken across the cliff faces.
              float layer = spot.y * .071 + .34 * wide + .1 * n + .002 * p.y;
              float stripe = abs(fract(layer) - .5);
              float chalk = 1. - smoothstep(.035, .085 + fwidth(layer), stripe);
              vec3 red = mix(vec3(.61,.44,.49), vec3(1.19,.98,.78), smoothstep(.1,.47,stripe));
              vec3 sand = mix(vec3(.51,.62,.93),vec3(1.15,1.37,1.36),smoothstep(.2,.78,wide));
              tone = mix(tone, vec3(dot(tone, vec3(.3,.6,.1))), .22);
              tone *= mix(sand, red + vec3(.76,.92,.73)*chalk, max(s,smoothstep(5.,17.,spot.y))) * (.81 + .32*n);
            }
            else if (id == 3) {
              // Deep blue breaks through where the snow thins at the ridge.
              float ice = smoothstep(.09,.38, 1. - up.y + .39 * (wide - .42) + .26 * (n - .5));
              shine = vec3(.01,.105,.16) * ice;
              gloss = mix(.76,.24,ice);
              tone *= mix(vec3(.95,.96,1.), vec3(.19,.54,.89), ice) * (.79 + .31*n);
            }
            else if (id == 4) { ${Sw} }
          }
          if (id < 4) {
            vec2 uv = (vec2(spot.x, -spot.z) + shadeRect.xy) * shadeRect.zw;
            vec2 fade = smoothstep(vec2(.37,91.), vec2(.495,132.), vec2(abs(uv.x - .5),-spot.z - along));
            float shade = texture(shadeMap, uv).r * (1. - max(fade.x, fade.y));
            tone *= 1. - vec3(.62,.59,.49) * shade;
          }
          vec3 dance = flow(spot.xz); tone = mix(tone, (dot(tone, vec3(.4)) + .1) * dance * 2., fever * .8); shine += dance * .07 * fever + shock(spot.xz);
          diffuseColor.rgb = tone * mix(1., pit, .85);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gloss;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(up + bump * 1.15, 0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += shine;")};const _=new nt(w,ni(M));_.frustumCulled=!1,_.receiveShadow=!0,r.add(_);const C=560,E=new Pn(Nd*2,C,6,s?90:180).rotateX(-Math.PI/2),T=new _n({roughness:.7,side:Rt});T.onBeforeCompile=ee=>{Object.assign(ee.uniforms,d,g),ee.vertexShader=`varying vec3 spot;
`+ee.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 spot = (modelMatrix * vec4(position, 1.)).xyz;`),ee.fragmentShader=`varying vec3 spot;
      ${m} ${$r} ${Ml(!s)} ${p}
      uniform vec3 accent; uniform float surge, chevrons, flash; uniform vec3 roadA[${jt}], roadB[${jt}], roadC[${jt}]; uniform vec2 pathSkin[${jt}];
      const vec3 X = vec3(1., 0., 0.), Y = vec3(0., 1., 0.), Z = vec3(0., 0., 1.);
      float line(float d, float w) { float e = fwidth(d); return 1. - smoothstep(w - e, w + e, abs(d)); }
      vec3 wheel(float h) { return .5 + .5 * cos(6.28318 * (h + vec3(0., .33, .67))); }
      `+ee.fragmentShader.replace("#include <color_fragment>",`int id = region(spot.z);
          vec2 p = vec2(spot.x, -spot.z); vec3 tone, shine = vec3(0.); float gloss = .8, metal = 0., alpha = 1., paint = 0.;
          vec3 a = roadA[id], b = roadB[id], c3 = roadC[id], eye = cameraPosition - spot; float side = abs(p.x), n = fbm(p * .11), f = fbm(p * .9);
          vec2 k = pathSkin[id]; int K = int(k.x);
          if (id == 1 || id == 5) {
            vec2 uv = relief(p.yx / k.y, vec3(-eye.z, eye.y, eye.x), K, .3 / k.y);
            tone = lay(uv, K, 1., -Z, -X) * (.82 + .4 * n);
            if (id == 5) {
              // Worn amber lines on wet timbers. Level pools reflect the
              // storm light and soften the relief of the planks beneath.
              float pool = 1. - smoothstep(.375, .48, n + .25 * (f - .5) + .16 * (1. - pit));
              float chipped = smoothstep(.34, .61, f + .25 * (n - .25)) * smoothstep(.4, .86, pit);
              float stripe = line(side - 11.85, .22) + line(side - 11.23, .077);
              tone = mix(tone * vec3(.92,.78,.73), vec3(.8,.36,.047), min(1., stripe) * chipped);
              tone *= (.94 - .39 * pool) * (1. - .34 * smoothstep(11., 14., side));
              float grazing = 1. - clamp(normalize(eye).y, 0., 1.);
              shine = vec3(.092,.19,.26) * pool * (.05 + grazing * grazing) * (.94 + 2. * flash);
              gloss = mix(.57, .11, pool);
              bump *= 1. - .88 * pool;
            } else {
              // The end joints sit over alternating joists between the logs.
              // Use the six uneven timbers of the scanned deck for the spacing.
              float t = fract(uv.x - .1055);
              float span = t < .34 ? (t < .184 ? t / .184 : 1. + (t - .184) / .156) :
                           t < .598 ? (t < .446 ? 2. + (t - .34) / .106 : 3. + (t - .446) / .152) :
                           (t < .793 ? 4. + (t - .598) / .195 : 5. + (t - .793) / .207);
              float joint = abs(fract(uv.y + .5 * mod(floor(span), 2.) + .5) - .5) * k.y;
              float head = length(vec2(joint - .2, abs(fract(span) - .5) - .24));
              float closeUp = 1. - smoothstep(15., 46., length(eye));
              float shade = smoothstep(8., 14., side + 2. * n - 1.);
              float cut = (1. - smoothstep(.01, .08, joint)) * .55;
              tone *= 1. - closeUp * (cut + .24 * (1. - smoothstep(.01, .06, min(fract(span), 1. - fract(span)))));
              float nail = (1. - smoothstep(.05, .1, head)) * closeUp;
              tone = mix(tone, vec3(.05), nail);
              metal = nail;
              gloss = .74 - nail * .4;
              vec3 moss = texture(coat, vec3(p / 6., ${Wi("moss")}.)).rgb;
              tone = mix(tone, moss * .75, smoothstep(.5, 1., shade + f * .42 - .21)) * (1. - .37 * shade);
            }
          }
          else if (id < 9) { vec2 uv = vec2(p.x, -p.y) / k.y; tone = lay(relief(uv, eye, K, (id > 5 ? .12 : .5) / k.y), K, 1., X, -Z); if (id < 7) tone = mix(tone, texture(coat, vec3(mat2(.8, .6, -.6, .8) * uv * .29, K)).rgb, .3); }
          if (id == 0) {
            // Cross-cut fairway. Suppress the pattern before it aliases at distance.
            vec2 rows = sin((p.y + p.x * vec2(-.72, .72)) * .52359878);
            vec2 nap = smoothstep(vec2(-.12), vec2(.12), rows);
            float mow = (nap.x + nap.y - 1.) * (1. - smoothstep(45., 125., length(eye)));
            tone *= vec3(1., 1.07, 1.24) * (1. + .17 * mow) * (.88 + .22 * n);
            tone *= mix(vec3(1.), vec3(.49, .67, .96), smoothstep(9.6, 12.4, side));
            paint = max(line(side - 12.6, .17), line(p.y - 2.2, .24) * step(side, 12.6));
            tone = mix(tone, vec3(.95) * (.7 + .4 * pit), paint * smoothstep(.25, .5, pit));
            gloss = .95;
          }
          else if (id == 2) tone *= .82 + .4 * n;
          else if (id == 3) {
            float drift = smoothstep(.62, .87, n + .33 * smoothstep(7., 13., side));
            vec3 snow2 = texture(coat, vec3(p / 9., ${Wi("snow")}.)).rgb;
            float pressure = cracks(p / 6. + .16 * vec2(n, f));
            float frost = exp(-pressure * 49.) * (1. - smoothstep(20., 55., length(eye)));
            gloss = mix(.1, .8, drift);
            shine = (vec3(.015, .08, .18) + vec3(.24, .38, .46) * frost) * (1. - drift) * (.5 + pit * .5);
            tone = mix(tone * vec3(.57, .72, .89), snow2, drift);
            bump *= mix(.55, 1., drift);
          }
          else if (id == 4) {
            float heat = smoothstep(8.4, 13.4, side + 5. * (n - .5));
            float hot = heat * (1. - smoothstep(.55, .88, pit)) * smoothstep(.27, .65, n);
            shine = c3 * (.06 * heat + hot * (1.28 + .36 * sin(time * 1.8 + n * 16.)));
          }
          else if (id == 6) {
            // Wisps sweep into the track from the sunlit banks.
            float puff = fbm(vec2(side * .21, p.y * .086) + vec2(n, 1.3 * n + time * .056));
            float edge = smoothstep(6., 14., side + 4. * (puff - .5));
            float silver = smoothstep(.34, .68, puff + .19 * edge);
            tone = mix(vec3(.29,.42,.82), vec3(.85,.89,1.), silver) * (.84 + .16 * pit);
            shine = vec3(.055,.07,.115) + vec3(.31,.125,.047) * edge * silver;
            shine += c3 * line(side - 11.5, .1) * (.19 + .52 * silver);
            bump *= .49; gloss = 1.;
          }
          else if (id == 7 || id == 8) {
            // Both runways use the same brushed steel underneath. Keep
            // short, repeating details subdued at full flight speed.
            float closeUp = (1. - smoothstep(25., 92., length(eye))) * (.61 + .39 * chevrons);
            float slot = abs(mod(p.y, 24.) - 12.);
            metal = .49; gloss = .31 + .27 * f;
            tone *= mix(vec3(.42), a * 9., .5) * (.73 + .42 * n);
            if (id == 7) {
              // Chamfered flight deck panels bounding a recessed cyan inlay.
              vec2 d = abs(vec2(side - 8.1, mod(p.y, 12.) - 6.));
              float joint = max(max(d.x - 2.52, d.y - 5.9), (d.x + d.y - 7.28) * .7071);
              float seal = line(joint, .097) * closeUp;
              float lip = line(joint + .21, .064) * closeUp;
              tone *= vec3(.86,1.04,1.32) * (1. - .7 * seal + .63 * lip);
              float bay = smoothstep(4.55, 4.8, side) * (1. - smoothstep(5.12, 5.37, side));
              tone *= 1. - .66 * bay;
              float guide = line(side - 4.95, .083) * (1. - smoothstep(6., 7., slot));
              float shoulder = 11.49 + .55 * smoothstep(6., 8., slot);
              shine = c3 * (.35 * guide + .069 * bay + line(side - shoulder, .132) * .97);
              shine += vec3(.55,.85,1.) * line(side - 11.53, .37) * (1. - smoothstep(.8, 1.3, slot)) * closeUp;
            } else {
              // Staggered honeycomb armour with recessed amber vents.
              vec2 pitch = vec2(4., 6.9282);
              vec2 u = mod(p, pitch) - pitch * .5, v = mod(p + pitch * .5, pitch) - pitch * .5;
              vec2 tile = dot(u,u) < dot(v,v) ? u : v;
              float gap = 2. - max(abs(tile.x), dot(abs(tile), vec2(.5,.8660254)));
              float seam = (1. - smoothstep(.02,.124,gap)) * closeUp;
              float rim = line(gap - .18, .046) * closeUp;
              tone *= vec3(1.05,.89,.89) * (.95 - .65 * seam + .63 * rim);
              float vent = line(side - 11.36, .62) * mix(.48, 1. - smoothstep(5., 6.5, slot), .32 + .68 * chevrons);
              float grille = .72 + .28 * cos((p.y + .76 * side) * 3.14159) * closeUp;
              shine = c3 * (vent * grille + line(side - 10.28,.087) * .61 + seam * smoothstep(6., 12., side) * .29);
            }
          }
          else if (id == 9) {
            // A dark river of dust, with filaments and bright knots following
            // the same current. The centre stays clear behind pickups.
            float drift = sin(p.y * .067 + .11 * time) + .64 * sin(p.y * .034 - .09 * time);
            float bank = abs(p.x + drift + (n - .5) * 3.6);
            float stream = smoothstep(2., 11., bank);
            float gas = fbm(vec2(bank * .53, p.y * .051 + .027 * time) + n);
            float dust = smoothstep(.25,.77, gas + .32 * (f - .5)) * (.15 + .85 * stream);
            float filament = exp(-abs(bank - 9.8 + gas * 1.65) * 1.7);
            vec3 dye = mix(vec3(.12,.057,.84), c3, smoothstep(.22,.74,n));
            float glint = smoothstep(.72,.88,f) * (1. - smoothstep(24.,64.,length(eye)));
            tone = mix(a,b,gas);
            shine = dye * (.32 * dust + .24 * filament) + vec3(.49,.73,1.) * glint * stream;
            float thread = abs(p.x - 1.15 * sin(p.y * .07853982)) - 11.3;
            shine += mix(c3, vec3(.12,.7,1.), n) * line(thread,.115) * .72;
            gloss = .43; metal = .2;
          }
          else if (id == 10) { // Faceted glass reflecting the opposite edges of the sky.
            vec2 cell = vec2(p.y + p.x, p.y - p.x) / 26.;
            vec2 width = max(fwidth(cell), vec2(.0001));
            vec2 dist = abs(fract(cell + .5) - .5);
            vec2 seam = 1. - smoothstep(.0017 - width, .0017 + width, dist);
            float visible = 1. - smoothstep(34., 105., length(eye));
            float cut = max(seam.x, seam.y) * visible;
            float shade = .48 + .28 * sin(floor(cell.x + .5) * 4. + floor(cell.y + .5)) * visible + n * .34;
            vec3 tint = mix(vec3(.83, .04, .73), c3, smoothstep(-12., 12., p.x));
            float edge = smoothstep(4., 14., side);
            tone = mix(a, b, shade) + tint * .06 * edge;
            // A second, displaced bevel picks up the colour of the other
            // wall as the camera rolls. Only the outer facets catch it.
            vec3 opposite = mix(c3, vec3(.83,.04,.73), smoothstep(-12.,12.,p.x));
            float facet = .5 + .5 * cos(p.y * .18 + p.x * .47 + 3.1 * shade + time * .32);
            float bevel = line(min(dist.x, dist.y) - .013, .003) * visible;
            shine = tint * (.055 * shade + edge * .19 + cut * .35) + vec3(1., .62, .17) * line(side - 11.7, .08) * .62;
            shine += opposite * edge * (.17 * bevel + .072 * facet * facet);
            gloss = .24; metal = .36;
          }
          else if (id == 11) {
            // Space between the streaks stays completely open to the disk.
            float t = fract(p.y / 42.);
            float trail = smoothstep(.0, .05, t) * (1. - smoothstep(.05, .43, t));
            float inner = line(side - 12.36 - .34 * t, .066) * trail;
            float outer = line(side - 13.1, .12) * trail;
            vec3 blue = vec3(.31,.72,1.), gold = vec3(1.,.46,.145);
            tone = vec3(0.);
            shine = (p.x < 0. ? blue * outer + gold * inner : gold * outer + blue * inner) * (.94 + surge);
            alpha = max(inner, outer) > .055 ? 1. : 0.;
          }
          if (id < 11) {
            // Give the eye a fixed measure of speed. Surges brighten the
            // strips and arrows but their positions never move along the road.
            float lap = fract(p.y / 42.), comet = smoothstep(.0, .05, lap) * smoothstep(.55, .05, lap), lane = side - 13.1;
            shine += accent * (line(lane, .13) * (.5 + 2.6 * comet) + exp(-abs(lane) * 1.1) * (.05 + .4 * comet)) * (.55 + .7 * surge);
            float ch = fract((p.y + side * 1.1) / 15.), arrow = smoothstep(.0, .04, ch) * smoothstep(.22, .17, ch) * smoothstep(3.4, 3.2, side);
            shine += mix(accent, vec3(1.), .25) * arrow * chevrons * (.05 + .29 * surge);
          }
          { vec3 dance = hue((p.y - along) * .014 - time * .7); dance *= dance; float lane = smoothstep(4.4, 4.1, side) * .5 + smoothstep(8.9, 8.6, side) * .5;
            tone = mix(tone, dance * (.22 + .5 * lane), fever * .92); shine += dance * (.05 + .2 * lane) * fever; if (fever > .5 || id < 11) { shine += shock(spot.xz); } if (fever > .5) alpha = 1.; }
          if (alpha < .5) discard;
          diffuseColor.rgb = tone * mix(1., pit, id == 10 ? 0. : .8);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gloss;").replace("#include <metalnessmap_fragment>","float metalnessFactor = metal;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(Y + bump, 0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += shine;")},T.customProgramCacheKey=()=>"road";const D=new nt(E,ni(T));D.receiveShadow=!0,D.frustumCulled=!1,r.add(D);const z=new vr(new Pn(.32,2.34).rotateX(-Math.PI/2),ni(new It({transparent:!0,opacity:.73,depthWrite:!1})),32);z.frustumCulled=!1,z.count=0,r.add(z);const q=new Qe,K=new Te,B=new Te(16777215);function P(ee){z.count=0;for(const ne of ee){if(ne.type!=="hoop")continue;const me=fn(ne.z,h.rate,h.warp);if(me>h.z+175||z.count>=z.instanceMatrix.count)break;if(me<h.z-12)continue;const xe=Ht(cr(ne.z,h.rate,h.warp));if(xe!==Fn){K.setHex(Nn[xe].hoops[ne.row%2]).lerp(B,.4);for(let pe=-1;pe<=1;pe+=2)z.setMatrixAt(z.count,q.makeTranslation(ne.x+pe*ne.r,.06,-me)),z.setColorAt(z.count++,K)}}z.count&&(z.instanceMatrix.needsUpdate=!0,z.instanceColor.needsUpdate=!0)}const I=new ht;{const ee=s?8:16,ne=[0];for(;ne.at(-1)<C;)ne.push(ne.at(-1)+(ne.at(-1)<(s?90:170)?s?1.8:.75:4.5));const me=[],xe=[],pe=[];for(const S of ne)for(let V=0;V<=ee;V++){const Y=-.9+V/ee*(Math.PI+1.8),ge=Y<0||Y>Math.PI,oe=ge?Math.sign(Math.PI/2-Y):Ud(Y);me.push(oe*.6,ge?cn(Y)*2:cn(Y)*.8,50-S),xe.push(ge?oe:Ud(Y),ge?0:cn(Y),V/ee)}const R=ee+1;for(let S=0;S<ne.length-1;S++)for(let V=0;V<ee;V++){const Y=S*R+V;pe.push(Y,Y+R,Y+1,Y+1,Y+R,Y+R+1)}I.setAttribute("position",new We(me,3)),I.setAttribute("normal",new We(me,3)),I.setAttribute("rim",new We(xe,3)),I.setIndex(pe)}const F=new _n({roughness:.5,side:Rt});F.onBeforeCompile=ee=>{Object.assign(ee.uniforms,d,g),ee.vertexShader=`attribute vec3 rim; varying vec3 spot, hill, wrap; varying float arc; uniform vec4 kerbSkin[${jt}];
      ${m}
      float hash3(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
      float soft3(vec3 p) { vec3 i = floor(p), f = fract(p); f *= f * (3. - 2. * f);
        return mix(mix(mix(hash3(i), hash3(i + vec3(1, 0, 0)), f.x), mix(hash3(i + vec3(0, 1, 0)), hash3(i + vec3(1, 1, 0)), f.x), f.y),
          mix(mix(hash3(i + vec3(0, 0, 1)), hash3(i + vec3(1, 0, 1)), f.x), mix(hash3(i + vec3(0, 1, 1)), hash3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
      vec3 swell(vec2 at, vec2 out2, float z, vec4 k) { vec3 q = vec3(at * k.w, z); vec3 s = q + vec3(modelMatrix[3].x * 3.1, 0., 0.);
        float d = (soft3(s * vec3(.5, .5, .3) / max(.5, k.w * .55)) - .42) * 1.5 + (soft3(s * 1.1 / max(.5, k.w * .5)) - .5) * .55;
        return q + vec3(out2, 0.) * d * k.z; }
      `+ee.vertexShader.replace("#include <beginnormal_vertex>",`float wz = position.z + modelMatrix[3].z; vec4 k = kerbSkin[region(wz)];
          vec2 turn = vec2(-rim.y, rim.x);
          vec3 here = swell(position.xy, rim.xy, wz, k), next = swell(position.xy + turn * .2, rim.xy, wz, k), on = swell(position.xy, rim.xy, wz + .5, k);
          vec3 objectNormal = normalize(cross(next - here, on - here)); objectNormal *= dot(objectNormal.xy, rim.xy) < 0. ? -1. : 1.;
          float flip = sign(modelMatrix[0].x); hill = objectNormal * vec3(flip, 1., 1.); wrap = vec3(turn * vec2(flip, 1.), 0.); arc = rim.z * 4.4 * k.w;`).replace("#include <begin_vertex>","vec3 transformed = vec3(here.xy, position.z); spot = (modelMatrix * vec4(transformed, 1.)).xyz;"),ee.fragmentShader=`varying vec3 spot, hill, wrap; varying float arc;
      ${m} ${$r} ${Ml(!1)}
      uniform float fever, chevrons; uniform vec3 railA[${jt}]; uniform float railGlow[${jt}]; uniform vec4 kerbSkin[${jt}];
      vec3 wheel(float h) { return .5 + .5 * cos(6.28318 * (h + vec3(0., .33, .67))); }
      `+ee.fragmentShader.replace("#include <color_fragment>",`int id = region(spot.z); if (id == 0 || id == 11) discard;
          vec4 k = kerbSkin[id]; vec3 out3 = normalize(hill), shine = vec3(0.); float gloss = .85, metal = 0., n = fbm(vec2(spot.z * .2, arc * .5)); float high = smoothstep(-.3, .6, spot.y);
          // Bark runs along a log, everything else lies as it fell.
          bool wood = id == 1 || id == 5; vec2 uv = (wood ? vec2(arc, spot.z) : vec2(spot.z, -arc)) / k.y;
          vec3 tone = wood ? lay(uv, int(k.x), 1., wrap, vec3(0., 0., -1.)) : lay(uv, int(k.x), 1., vec3(0., 0., 1.), wrap);
          tone *= .8 + .45 * n;
          if (id == 1) tone = mix(tone, texture(coat, vec3(spot.xz / 4., ${Wi("moss")}.)).rgb, smoothstep(.55, .8, out3.y * .6 + n * .7));
          if (id == 2) tone *= 1.25; if (id == 3) gloss = .7;
          if (id == 5) {
            float salt = smoothstep(.66, .94, .62 * out3.y + .65 * n);
            tone = mix(tone * .64, vec3(.24,.26,.27), salt * .57);
            gloss = .28 + .22 * salt;
          }
          if (id == 4) { float hot = smoothstep(.62, .36, pit) * smoothstep(1.5, -.2, spot.y); shine = railA[4] * hot * 2.4 * (.8 + .3 * sin(time * 1.6 + n * 12.)); }
          if (id == 6) {
            float lit = smoothstep(.1,.95, .48 * high + .47 * out3.y - .24 * out3.x + n * .34);
            tone = mix(vec3(.34,.45,.86), vec3(.96,.91,.94), lit);
            shine = vec3(.05,.06,.1) + mix(vec3(.17,.053,.093), vec3(.24,.13,.02), n) * lit;
            gloss = 1.; bump *= .45;
          }
          if (id == 7 || id == 8) {
            float strip = smoothstep(.5,.68,out3.y);
            float slot = abs(mod(spot.z, 24.) - 12.);
            float cut = id == 7 ? smoothstep(.45, .8, slot) : 1. - smoothstep(5., 6.5, slot);
            metal = .6; gloss = .35; tone *= .72;
            // As the posts pass more quickly, hold the guide light steady.
            float guide = mix(id == 7 ? .92 : .48, cut, .24 + .76 * chevrons);
            shine = railA[id] * railGlow[id] * strip * (.18 + .66 * guide);
          }
          if (id == 9) {
            float dust = fbm(vec2(spot.z * .057 + time * .027, arc * .61) + .52 * n);
            tone *= vec3(.21,.084,.54);
            shine = mix(vec3(.064,.27,1.), railA[id], smoothstep(.25,.74,dust)) * (.21 + .76 * high);
            bump *= .16;
          }
          if (id == 10) { vec3 edge = spot.x > 0. ? railA[id] : vec3(.85, .025, .78); tone = edge * .19; shine = edge * (.15 + .84 * high); gloss = .26; metal = .4; }
          if (fever > 0.) { vec3 dance = wheel((spot.z + along) * .02 + time * .8); tone = mix(tone, dance, fever * .8); shine += dance * fever * .4; }
          
          diffuseColor.rgb = tone * mix(1., pit, .85);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gloss;").replace("#include <metalnessmap_fragment>","float metalnessFactor = metal;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(out3 + bump * .9, 0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += shine;")},F.customProgramCacheKey=()=>"rail",ni(F);const L=[1,-1].map(ee=>{const ne=new nt(I,F);return ne.scale.x=ee,ne.position.x=ee*(Nd+.45),ne.frustumCulled=!1,ne.receiveShadow=!0,r.add(ne),ne}),N=document.createElement("canvas");N.width=s?1024:2048,N.height=N.width/2;const W=N.getContext("2d");W.translate(N.width/2,N.height/2),W.scale(N.width/360,-N.height/180);for(const ee of["M-168,70 -145,71 -134,69 -111,77 -95,73 -80,82 -64,67 -74,62 -81,64 -85,58 -96,59 -93,54 -81,52 -78,60 -69,58 -61,52 -56,51 -53,46 -61,48 -64,45 -70,43 -74,40 -77,34 -81,31 -80,25 -83,26 -84,30 -94,29 -97,23 -94,18 -91,21 -86,21 -89,17 -84,16 -82,10 -77,8 -81,7 -86,10 -90,14 -95,16 -104,19 -109,24 -114,31 -118,32 -124,41 -123,48 -131,54 -142,59 -155,55 -165,58Z","M-80,8 -72,12 -63,10 -59,7 -52,4 -49,0 -44,-2 -35,-6 -36,-10 -39,-15 -41,-22 -48,-25 -50,-30 -55,-35 -58,-35 -62,-41 -67,-46 -64,-54 -71,-55 -75,-46 -71,-33 -70,-18 -76,-14 -81,-4Z","M-17,14 -16,22 -12,26 -5,36 8,37 11,34 20,32 32,31 39,16 51,12 48,5 42,-2 40,-15 33,-20 35,-26 26,-34 18,-34 12,-20 13,-8 9,0 10,5 6,4 0,5 -9,4Z","M-9,36 -10,43 -2,44 -4,49 1,49 8,54 12,55 20,55 24,60 17,59 12,56 5,58 6,63 19,70 27,71 43,66 64,71 82,70 119,75 122,14 90,9 72,14 61,25 55,27 50,16 43,13 33,30 32,36 25,36 22,40 16,44 17,40 13,42 8,45 4,43 0,41 -3,37Z","M-52,59 -58,70 -72,78 -60,83 -28,84 -12,80 -21,70 -39,64Z","M-8,50 1,51 -2,56 -5,59 -7,57 -5,53Z","M-10,51 -6,52 -6,55 -10,54Z","M-24,63 -15,64 -14,66 -23,66Z","M-85,22 -79,23 -74,20 -78,20 -82,22Z","M-75,18 -69,18 -70,20 -74,20Z","M44,-17 50,-13 49,-23 44,-26Z"])W.fill(new Path2D(ee));const Q=new mu(N),fe=(ee,ne)=>new nt(new xs(1,s?48:96,s?32:64),new dt({uniforms:{...d,shown:{value:0}},transparent:!0,vertexShader:"varying vec3 n, v, at; varying mat3 turn; void main() { at = position; turn = mat3(modelMatrix) / length(modelMatrix[0].xyz); n = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); v = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 n, v, at; varying mat3 turn; uniform float time, shown, depth;
          uniform vec4 limb;
          uniform sampler2D continents;
          const vec3 sunAt = vec3(-.746, .52, .416);
          ${$r}
          float ball(vec3 p) { vec3 w = pow(abs(normalize(p)), vec3(4.)); w /= w.x + w.y + w.z; return fbm(p.yz + 3.) * w.x + fbm(p.zx + 11.) * w.y + fbm(p.xy + 23.) * w.z; }
          void main() { vec3 s = normalize(at); float incidence = dot(normalize(n), sunAt);
            float day = smoothstep(-.12, .45, incidence); vec3 c;
            float rim = pow(1. - clamp(dot(normalize(n), normalize(v)), 0., 1.), 3.);
            ${ee}
            c += ${ne} * rim * (.25 + day);
            gl_FragColor = vec4(c, shown);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`})),j=fe(`// Correct the foreshortening of the visible cap just above the Earth.
     vec2 xy = s.xy / mix(limb.w, 1., .06);
     vec3 face = vec3(xy, sqrt(max(0.,1. - dot(xy,xy))));
     float depart = smoothstep(7.66,8.86,depth);
     incidence = dot(face, normalize(vec3(sunAt.xy, .416 - .97 * depart)));
     day = smoothstep(-.112,.2,incidence);
     float lat = asin(clamp(face.y*.97134 + face.z*.2377, -1., 1.));
     float lon = atan(face.x, face.z*.97134 - face.y*.2377) - .46 + .12 * (depth - 7.);
     vec2 uv = vec2(lon * .159155, lat * .31831) + .5;
     vec2 rough = vec2(fbm(xy*22.),fbm(xy*25.+5.7))-.5;
     uv += vec2(.014,.024) * rough;
     float land = smoothstep(.32,.69,texture2D(continents,uv).a + .21*rough.x);
     float shelf = smoothstep(.02,.55,textureLod(continents,uv,${s?"3.":"4."}).a);
     vec3 sea = mix(vec3(.009,.063,.29), vec3(.012,.37,.48), shelf);
     float sand = smoothstep(.22,.36,abs(lat) + rough.x*.24) * (1.-smoothstep(.41,.64,abs(lat)+rough.y*.22));
     vec3 soil = mix(vec3(.104,.282,.12),vec3(.52,.39,.19),sand) * (1. + .7 * rough.y);
     c = mix(mix(sea,soil,land),vec3(.91,.95,1.),smoothstep(1.13,1.36,abs(lat)+.14*rough.x));
     float gleam = pow(max(0.,dot(face,vec3(-.51,.32,.798))),104.);
     c += vec3(.43,.54,.65) * gleam * (1.-land);
     // A spiral front over the western Atlantic, with an eye at its core.
     vec2 air = xy + vec2(.23,-.14)*(1.-face.z) + vec2(time*.004,0.);
     vec2 wind = air - vec2(-.42,.19);
     float eye = length(wind);
     float angle = 4.7 * pow(max(0.,1.-eye/.2),2.);
     float ca = cos(angle), sa = sin(angle);
     air += mat2(ca-1.,sa,-sa,ca-1.) * wind;
     float curl = fbm(air*6.)-.5;
     float cloud = fbm(air*vec2(12.,20.) + curl*1.73 + rough*.48);
     float cover = smoothstep(.46,.73,cloud+.14*curl+.19*(1.-smoothstep(.02,.12,eye))) * smoothstep(.006,.019,eye);
     c = mix(c, vec3(.93,.96,1.), cover);
     float towns = smoothstep(.55,.77,fbm(xy*78.));
     vec3 lights = vec3(1.,.62,.28) * towns * land * (1.-sand*.76);
     vec3 twilight = vec3(1.,.34,.083) * exp(-abs(incidence)*20.) * (.047 + .18*rim);
     c = c * (.019 + day * (.75+.56*max(0.,incidence))) + twilight + lights * (1.-day) * (1.-cover);`,"vec3(.14,.44,.96)");j.material.uniforms.continents={value:Q};const ie=fe(`float bowl = 0., bright = 0.; vec3 tip = vec3(0.);
     for (int o = 0; o < ${s?2:4}; o++) {
       float size = 2.2 * pow(2.1, float(o)); vec3 q = s * size + float(o) * 7.3, i = floor(q);
       for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
         vec3 g = i + vec3(x, y, z); vec3 h = vec3(hash(g.xy + g.z * 3.1), hash(g.yz + g.x * 5.7), hash(g.zx + g.y * 2.3)); if (h.x > .62) continue;
         vec3 to = q - g - h.yzx * .7 - .15; float r = .22 + .3 * h.z, d = length(to) / r; if (d > 1.5) continue;
         float wall = smoothstep(.55, .95, d) * smoothstep(1.45, 1., d); tip += to / (r * d + .01) * (smoothstep(.45, .85, d) * smoothstep(1., .85, d) - .7 * smoothstep(.95, 1.1, d) * smoothstep(1.45, 1.1, d)) * (-.75 + .1 * float(o));
         bowl += (1. - smoothstep(.6, 1., d)) * .16; bright += wall * .1; } }
     vec3 m = normalize(normalize(n) + turn * tip); day = smoothstep(-.05, .8, dot(m, sunAt)) * smoothstep(-.2, .2, dot(normalize(n), sunAt));
     float sea = smoothstep(.42, .6, ball(s * 1.3 + 4.)); c = vec3(.62, .6, .58) * (.62 + .55 * ball(s * 6.)) * mix(1., .62, sea) * (1. + bright - bowl) * (day * 1.9 + .015);`,"vec3(.02)");for(const ee of[j,ie])ee.frustumCulled=!1,ee.visible=!1,r.add(ee);const O=gw(r,e,i),H=ww(r,e),se=Tw(r,e,f,d.time),X=_w(r,e),Z=new If(n),de=Nn.map(ee=>{const{sky:[ne,me,xe],light:pe,power:R}=y[ee.id]??ee,S=new Gp,V=new nt(new xs(40,24,16),new dt({side:Xt,uniforms:{a:{value:new Te(ne)},b:{value:new Te(me)},c:{value:new Te(xe)}},vertexShader:"varying float h; void main() { h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying float h; uniform vec3 a, b, c; void main() { gl_FragColor = vec4(mix(c * .8, mix(b, a, smoothstep(.2, 1., h)), smoothstep(-.08, .3, h)), 1.); }"})),Y=new nt(new Pn(18,12),new It({color:new Te(pe).multiplyScalar(R*2.4),side:Rt}));Y.position.set(-16,22,-14),Y.lookAt(0,0,0),S.add(V,Y);const ge=Z.fromScene(S,.03,.1,100);for(const oe of[V,Y])oe.geometry.dispose(),oe.material.dispose();return ge});Z.dispose();const Ce=new Te,k=new Te,le=new Te,ae=new U,re=new U(.24,-.08,-.23);function ce(ee){const{run:ne,clock:me,camera:xe}=ee,pe=d.time.value=e.reduced?0:me,R=ne.rate,S=Lr(ne);if(R!==h.rate||S!==h.warp){for(let tt=0;tt<jt;tt++)f[tt]=fn((Xf(tt)-S)*ws/R,R,S);h.rate=R,h.warp=S}const V=fn(ne.z,R,S),Y=cr(ne.z,R,S),ge=Ht(Y),oe=_m(Fn,ge+1);h.z=V,h.land=ge;const Ie=ge>=6?220:ge>=2?120:90,ye=qn(V,f[oe]-Ie,f[oe]),Re=x[ge],ke=x[oe],we=(tt,pt,fi)=>fi.copy(Ce.setHex(tt)).lerp(k.setHex(pt),ye),Ee=tt=>ji(Re[tt]??0,ke[tt]??0,ye);d.along.value=V,d.aperture.value=Math.tan(hn.degToRad(xe.fov)*.5),d.aspect.value=xe.aspect,d.depth.value=Y,d.surge.value=ee.surge??0,d.fever.value=ee.fever??0,d.chevrons.value=e.reduced?0:1-qn(ne.speed,130,220);let He=0;if(!e.reduced)for(let tt=ne.events.length-1;tt>=0&&He<3;tt--){const pt=ne.events[tt],fi=(ne.time-pt.time)/.85;if(fi>1)break;const wn=pt.type==="hoop"?Re.hoops[0]:Rw[pt.type];wn===void 0||pt.type==="bounce"&&!pt.extra||(d.waves.value[He].set(pt.x,-fn(pt.z,R,S),fi,pt.type==="hoop"?.7:1),d.waveColor.value[He++].setHex(wn))}for(;He<3;He++)d.waves.value[He].w=0;we(Re.hoops[0],ke.hoops[0],d.accent.value),we(Re.sky[0],ke.sky[0],d.top.value),we(Re.sky[1],ke.sky[1],d.middle.value),we(Re.sky[2],ke.sky[2],d.horizon.value),d.ash.value=Ee("ash"),d.day.value=Ee("day"),we(Re.sun,ke.sun,d.sunColor.value);for(const tt of["clouds","cirrus","stars","aurora","dust","nebula","fold","hole"])d[tt].value=Ee(tt);const Be=pe%5,De=d.storm.value=Ee("bolts"),Ye=De*.52*qn(Be,0,.12)*(1-qn(Be,.12,.64));d.flash.value=Ye,t.fog.color.copy(d.horizon.value),t.fog.near=ji(Re.fog[0],ke.fog[0],ye),t.fog.far=ji(Re.fog[1],ke.fog[1],ye),t.background=t.fog.color,t.environment=i.reflections(de[ge],de[oe],ye),t.environmentIntensity=Ee("fill")+Ye*.8,we(Re.light,ke.light,le);const G=d.day.value;ae.set(-.72,.85-G*.26,.5-G*.83).normalize(),d.sunAt.value.set(-.72+G*.24,.42-G*.16-.16*d.ash.value,-.62-G*.23).addScaledVector(re,De+d.cirrus.value).normalize(),d.fever.value>.01&&le.lerp(k.setHSL(pe*.4%1,1,.62),.6*d.fever.value),i.light(V,ae,le,Ee("power")+Ye*3,Ee("canopy"));const Se=e.reduced?.25:1,Pe=Ee("wild")*Se*qn(V,10,190),Ue=ne.z,Me=Y-ge,be=!e.reduced&&Re.twist?2*Math.PI*6*Me*(1-Me)/(f[oe]-f[ge]):0;un.curve.value.set(72e-5*Pe*(cn(Ue/97)+.6*cn(Ue/41+1)),52e-5*Pe*(cn(Ue/73+2)+.55*cn(Ue/33))-12e-5,be+6e-4*Pe*cn(Ue/83)),un.from.value=-V,_.visible=!(Re.bare&&ke.bare),_.position.z=-V;const Oe=Ew(V/9)*9;D.position.z=-Oe-C/2+50;for(const tt of L)tt.position.z=-Oe;P(ne.objects);const qe=(tt,pt)=>{tt.visible=pt>.01,tt.material.uniforms.shown.value=pt},lt=Y-6.55;if(qe(j,qn(lt,0,.5)*(1-qn(Y,8.6,9))),d.planet.value=j.visible?j.material.uniforms.shown.value:0,j.visible){const tt=qn(lt,0,2.4);j.scale.setScalar(ji(2250,760,tt)),j.position.set(xe.position.x-ji(500,1500,tt),xe.position.y-ji(1900,900,tt),xe.position.z-ji(2300,2700,tt)),j.lookAt(xe.position),ae.subVectors(j.position,xe.position);const pt=j.scale.x/ae.length();ae.normalize(),d.limb.value.set(ae.x,ae.y,ae.z,Math.sqrt(1-pt*pt))}const et=Y-7.15;qe(ie,qn(et,0,.25)*(1-qn(et,1,1.25))),ie.visible&&(ie.scale.setScalar(150),ie.position.set(xe.position.x+330+et*130,xe.position.y+120,xe.position.z-900+et*760),ie.rotation.y=pe*.01),O.update(ee,h),se(V),H.update(ee,ge,oe,ye),X.update(ee,h,t.fog,d.flash.value)}return{update:ce,settled:O.settled,dispose(){r.removeFromParent(),O.dispose(),b.dispose(),X.dispose(),a.dispose(),Q.dispose(),c.dispose(),l.dispose(),u.dispose(),z.dispose();for(const ee of de)ee.dispose();r.traverse(ee=>{ee.geometry?.dispose(),ee.material?.dispose?.()})}}}let wm;function Pw(){const i=new URL("./grip/glove.glb",document.baseURI);return wm??=new dm().loadAsync(i.href).then(({scene:e})=>{const t=e.getObjectByName("Glove").geometry,{position:n,normal:s}=t.attributes;return t.morphAttributes.normal=t.morphAttributes.position.map(r=>{const o=n.clone();for(let l=0;l<o.array.length;l++)o.array[l]+=r.array[l];const a=new ht().setIndex(t.index).setAttribute("position",o);a.computeVertexNormals();const c=a.attributes.normal;for(let l=0;l<c.array.length;l++)c.array[l]-=s.array[l];return c}),t})}const qo=U,Mm=new qo(1.365,-.148,.651),Lw=new qo(.654,-.492,.599).normalize(),kw=new qo(.34,-.25,.91).normalize(),{PI:ec,cos:Dw,sin:Hf}=Math,{smoothstep:Sl}=hn;function Iw(){const i=new _n({roughness:.68});return i.onBeforeCompile=e=>{e.vertexShader=`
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
    `)},i}function Uw(){const i=[[-.217,.104,.143,0],[-.175,.215,.26,0],[-.117,.253,.329,1],[-.08,.278,.353,2],[-.04,.281,.358,3],[.027,.289,.347,3],[.038,.318,.361,0],[.052,.329,.367,1],[.068,.329,.367,2],[.075,.329,.367,3],[.09,.325,.36,3],[.245,.331,.362,3],[.267,.334,.367,2],[.284,.333,.367,1],[.298,.314,.353,0],[.32,.306,.345,0],[.339,.323,.364,1],[.4,.328,.366,2],[.408,.325,.36,2],[.42,.321,.355,0],[.442,.323,.356,1],[.48,.343,.369,2],[.54,.351,.378,3],[.62,.36,.388,3],[.675,.372,.401,2],[.736,.375,.404,2],[.83,.393,.417,3],[1.1,.435,.453,3],[1.48,.467,.492,3],[1.9,.485,.496,3],[2.29,.478,.484,3],[2.48,.454,.466,3],[2.68,.44,.467,3],[3.22,.5,.53,3],[4.2,.527,.57,3]],e=[],t=[],n=[],s=[],r=Mm.clone(),o=64;for(let c=0;c<i.length;c++){const[l,u,f,h]=i[c],d=kw.clone().lerp(Lw,Sl(l,-.2,.57)).normalize();r.addScaledVector(d,l-(c?i[c-1][0]:0));const g=d.clone().cross(new qo(-.66,.52,.61)).normalize(),b=g.clone().cross(d).normalize();for(let m=0;m<=o;m++){const p=2*ec*(m/o-.5),y=Hf(p),x=Dw(p),v=Sl(l,.43,.62)*(1-Sl(l,.64,1.15)),w=r.clone().addScaledVector(g,u*y*.964).addScaledVector(b,f*x*.937);w.addScaledVector(d,v*(.018*Hf(p*4+l*16)+.036*y)),e.push(...w.toArray()),t.push(m/o,l);const M=[.24,.52,.82,1][h];n.push(M,M,M);const _=c*(o+1)+m,C=_+o+1;m<o&&c<i.length-1&&s.push(_,_+1,C,_+1,C+1,C)}}const a=new ht;return a.setAttribute("position",new We(e,3)),a.setAttribute("uv",new We(t,2)),a.setAttribute("color",new We(n,3)),a.setIndex(s),a.computeVertexNormals(),a}function Nw(){const i=document.createElement("canvas");i.width=1024,i.height=2048;const e=i.getContext("2d");e.scale(1,-1),e.translate(0,-2048),e.scale(1024,2048/4.6),e.translate(0,.3);const t="#132745",n="#09172b",s="#ffbe20",r="#00aeda",o="#ecf5ed";function a(f,h,d){e.fillStyle=d,e.fillRect(-.01,f,1.02,h-f)}a(-.3,4.3,t),a(-.11,-.064,r),a(.045,.29,n),a(.065,.08,s),a(.263,.287,s),a(.31,.45,n),a(.342,.391,o),a(.432,.63,"#1855a3"),a(.655,.713,r),a(.738,.762,o);for(let f=0;f<400;f++)e.fillStyle="#09172b49",e.fillRect(f/400,-.3,.001,.36),e.fillRect(f/400,.31,.001,.12);for(const f of[.093,.25]){e.fillStyle="#9dabca";for(let h=0;h<66;h++)e.fillRect(h/66,f,.01,.0035)}e.save(),e.translate(.5,.172),e.scale(1/1024,4.6/2048),e.fillStyle="#325480",e.beginPath(),e.roundRect(-97,-42,249,84,16),e.fill(),e.fillStyle=t,e.beginPath(),e.roundRect(-94,-39,243,78,13),e.fill(),e.fillStyle=s,e.beginPath(),e.ellipse(0,0,52,15,.23,0,2*ec),e.fill(),e.fillStyle="#fbfcf4",e.beginPath(),e.ellipse(0,-6,50,11,.23,0,2*ec),e.fill(),e.fillStyle=t,e.beginPath(),e.ellipse(3,-5,37,7,.23,0,2*ec),e.fill();for(let f=0;f<3;f++)e.fillStyle=f===0?s:r,e.setTransform(1,0,0,-1,590+f*20,1838),e.transform(1,0,.38,1,0,0),e.fillRect(-5,-21,10,42);e.restore();for(let f=0;f<8;f++)e.strokeStyle=f===3?r:"#214878",e.lineWidth=f===3?.02:.01,e.beginPath(),e.moveTo(f*.125,.77),e.lineTo(f*.125+.25,2.6),e.lineTo(f*.125+.18,4.4),e.stroke();const c=document.createElement("canvas");c.width=c.height=8;const l=c.getContext("2d");for(const f of[0,4])l.fillStyle="rgba(255,255,255,.38)",l.fillRect(f,f,2,3),l.fillStyle="rgba(0,0,0,.32)",l.fillRect(f+2,f,2,4);e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="overlay",e.fillStyle=e.createPattern(c,"repeat"),e.fillRect(0,0,1024,2048);const u=new mu(i);return u.colorSpace=Lt,u.anisotropy=4,u.repeat.set(1,1/4.6),u.offset.set(0,.3/4.6),u}function Fw(){const i=new Wt,e=new Wt;e.visible=!1,i.add(e);const t=new _e,n=new qo,s=new Vn;let r,o={},a=!1;Pw().then(u=>{if(a)return;r=new nt(u.clone(),Iw()),e.add(r);const f=new _n({map:Nw(),vertexColors:!0,roughness:.79});f.onBeforeCompile=d=>{d.uniforms.wristTurn={value:t},d.uniforms.pivot={value:Mm},d.vertexShader=`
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
        `)};const h=new nt(Uw(),f);e.add(h),e.visible=!0,c(o)}).catch(u=>{wm=null,a||console.warn("Could not initialize the throwing glove.",u)});function c(u={}){if(o=u,!r)return;const{type:f,open:h=0,draw:d=0,snap:g=0,time:b=0,reduced:m=!1}=u;n.set(0,1,0).applyQuaternion(s.copy(i.quaternion).invert());const p=Math.atan2(n.x,n.y),y=m?0:d*(1-g);t.set(-p*.55+(m?0:.012*Hf(b*2.8)-h*.13),y*(f==="forehand"?.16:-.21));const{morphTargetInfluences:x}=r;x[0]=f==="forehand"?1-h:0,x[1]=f==="putt"||f==="approach"?1-h:0,x[2]=h}function l(){a=!0,i.traverse(u=>{u.geometry?.dispose(),u.material?.map?.dispose(),u.material?.dispose()}),i.removeFromParent()}return{group:i,update:c,dispose:l}}const{lerp:Ow,smoothstep:Tl,degToRad:Bd}=hn,{sin:Hd,PI:zw}=Math,Bw=.76,Sm=3.6,El=new U(0,Sm,0);function Hw(i,e){const t=Fw(),n=t.group;i.add(n),n.scale.setScalar(Bw);const s=El.clone(),r=new U;let o=0;return{held:s,hold(a,c){const{aim:l,angle:u,clock:f,dt:h,draw:d=0,snap:g=0}=a,b=e.reduced,m=d*(1-g);o=b?m*.3:Ow(o,m,1-Math.exp(-16*h));const p=b?0:.018*Hd(f*2.1);s.set(-.62*o,El.y+p-.12*o,.72*o-(b?0:.5*g*d)),c.position.copy(s),c.rotation.set(Bd(6+u*.32)-.1*o,-Bd(l)+.42*o,-.05-.2*o,"YXZ"),n.visible=!0,n.position.copy(s),n.quaternion.copy(c.quaternion),t.update({type:"backhand",draw:d,snap:g,open:0,time:f,reduced:b}),r.subVectors(s,El)},follow({run:a,clock:c},l){a.time<.16&&l.position.addScaledVector(r,1-Tl(a.time,0,.16));const u=a.time/.34;if(n.visible=u<1&&!e.reduced,!n.visible)return;const f=Tl(u,0,1);n.position.copy(s),n.position.x+=1.5*f,n.position.y-=.9*f*f,n.position.z-=1.15*Hd(zw*.62*f),n.rotation.set(.1-.3*f,-.95*f,-.1-.35*f,"YXZ"),t.update({type:"backhand",draw:1,snap:1,open:Tl(a.time,0,.07),time:c,reduced:!1})},update(){},dispose(){t.dispose()}}}const Gw=`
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
`,Vw=`
  float cord(float off, float along) { return cut(abs(off) - .009) * stripe(along, .68); }
`,wi={ring:({pairs:i,split:e,fat:t,collars:n=!0,land:s=null})=>`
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
    }`},Ww=Gw+Vw,{sin:Pi,cos:Qi,PI:Zn,min:go,max:jw,sqrt:Tm}=Math,Mr=Zn*2,mc=U,gc=(i,e,t)=>hn.smoothstep(t,i,e);function Xo(){const i=[],e=[],t=[],n=[],s=new Te;return{get count(){return i.length/3},put(r,o,a,c,l=1,u=[0,0,0]){s.set(c).multiplyScalar(l),i.push(r,o,a),e.push(s.r,s.g,s.b),t.push(...u)},grid(r,o,a){for(let c=0;c<o;c++)for(let l=0;l<a;l++){const u=r+c*(a+1)+l,f=u+a+1;n.push(u,f,u+1,u+1,f,f+1)}},done(){const r=new ht;return r.setAttribute("position",new We(i,3)),r.setAttribute("tone",new We(e,3)),r.setAttribute("spot0",new We(t,3)),n.length&&r.setIndex(n),r.computeVertexNormals(),r}}}function No(i,e="normal"){const t=i.attributes.position,n=i.attributes.normal,s=new Map,r=c=>[t.getX(c),t.getY(c),t.getZ(c)].map(l=>Math.round(l*2e3)).join(),o=new mc;for(let c=0;c<t.count;c++){const l=r(c);s.has(l)||s.set(l,new mc),s.get(l).add(o.fromBufferAttribute(n,c))}const a=new Float32Array(t.count*3);for(let c=0;c<t.count;c++)o.copy(s.get(r(c))).normalize().toArray(a,c*3);return i.setAttribute(e,new Mt(a,3)),i}const Fo=i=>No(No(i),"swell");function Gf(i,e){const t=new Te(e),n=new Float32Array(i.attributes.position.count*3);for(let s=0;s<n.length;s+=3)t.toArray(n,s);return i.setAttribute("tone",new Mt(n,3)),i.deleteAttribute("uv"),i.index?i.toNonIndexed():i}function Vf({pairs:i=8,split:e=.75,fat:t=.16,around:n=144,over:s=20,collars:r=!0}={}){const o=Xo();for(let a=0;a<=n;a++){const c=a/n*Mr,l=a/n*i%1,u=l>=e,f=u?1-e:e,h=(l-(u?e:0))/f,d=go(1,go(h,1-h)*f/(u&&r?.045:.1)),g=u&&r?1.1:1,b=.8+(g-.8)*Tm(1-(1-d)**2);for(let m=0;m<=s;m++){const p=m/s*Mr,y=1.03+t+t*b*Qi(p)*(Qi(p)<0?go(1,1/g):1);o.put(Qi(c)*y,Pi(c)*y,t*b*1.12*Pi(p),16777215,.62+.38*gc(0,.6,d),[a/n*i,m/s,0])}}return o.grid(0,n,s),Fo(o.done())}function qw({around:i=96,over:e=16}={}){const t=Vf({pairs:5,split:.5,fat:.2,around:i,over:e,collars:!1});t.scale(.72,.72,.95).rotateX(-Zn/2).translate(0,.2,0);const n=Xo(),s=16;for(let r=0;r<=s;r++)for(let o=0;o<=i;o++){const a=r/s*.78,c=o/i*Mr;n.put(Qi(c)*a,.24+.13*(1-(a/.78)**2),Pi(c)*a,16777215,1,[0,0,1])}return n.grid(0,s,i),Fo(ku([t,n.done()].map(vc)))}function vc(i){const e=i.index?i.toNonIndexed():i;for(const t of Object.keys(e.attributes))["position","normal","tone","spot0"].includes(t)||e.deleteAttribute(t);return e}const An=(1+Tm(5))/2,Sr=[[0,1,An],[0,1,-An],[0,-1,An],[0,-1,-An],[1,An,0],[1,-An,0],[-1,An,0],[-1,-An,0],[An,0,1],[-An,0,1],[An,0,-1],[-An,0,-1]].map(i=>new mc(...i).normalize());function Gd(i=24,e=-1){const n=new Bo(1,i).attributes.position,s=Xo(),r=new mc,o=[];for(let u=0;u<n.count;u+=3){const f=[0,1,2].map(h=>{r.fromBufferAttribute(n,u+h).normalize();const d=Sr.map((g,b)=>[g.dot(r),b]).sort((g,b)=>b[0]-g[0]);return{at:r.clone(),panel:d[0][1],edge:d[0][0]-d[1][0]}});if(!(e>=0&&!f.every(h=>h.panel===e)))for(const h of f){const g=.84+.16*Pi(Zn/2*go(1,h.edge*2.4))**.75,b=new Te(h.panel%3?16721732:16742938);s.put(h.at.x*g,h.at.y*g,h.at.z*g,b),o.push(o.length)}}const a=s.done();if(a.setIndex(o),a.computeVertexNormals(),e>=0)return a.translate(...Sr[e].clone().multiplyScalar(-.85).toArray()),Fo(vc(a));const c=Fo(vc(a)),l=c.attributes.swell;for(let u=0;u<l.count;u++){r.fromBufferAttribute(c.attributes.position,u);const f=gc(.86,.95,r.length());r.normalize().multiplyScalar(f),l.setXYZ(u,r.x,r.y,r.z)}return c}function Xw(i=48){const e=[[0,.11],[.7,.11],[.75,.13],[.78,.2],[.84,.24],[.94,.22],[1,.14]],t=[...e.map(([l,u])=>[l,-u]),...e.toReversed()].map(l=>new _e(...l)),n=Gf(new Ho(t,i).rotateX(Zn/2),16757760),s=n.attributes.position,r=n.attributes.tone,o=new Te(16767034);for(let l=0;l<s.count;l++)Math.hypot(s.getX(l),s.getY(l))<.76&&r.setXYZ(l,o.r,o.g,o.b);const a=new Mu([[.14,.58],[-.36,-.08],[-.03,-.08],[-.14,-.58],[.36,.1],[.03,.1]].map(l=>new _e(...l))),c=new Sc(a,{depth:.34,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3}).translate(0,0,-.17);return No(ku([n,Gf(c,16776160)].map(vc)),"swell")}function $w(){const e=(f,h,d=0)=>Array.from({length:9},(g,b)=>{const m=(b+d)/9*Mr;return[Qi(m)*f,h,Pi(m)*f]}),t=e(.54,.52),n=e(.84,.36,.5),s=e(1,.1),r=e(.62,-.38,.5),o=[0,-.95,0],a=[0,.52,0],c=Xo(),l=(f,h,d,g)=>[f,h,d].forEach(b=>c.put(...b,g));for(let f=0;f<9;f++){const h=(f+1)%9;l(a,t[h],t[f],16767487),l(t[f],t[h],n[f],f%2?14917887:15973887),l(n[f],t[h],n[h],f%2?13137151:14060287),l(n[f],s[h],s[f],f%2?10767359:11689215),l(n[f],n[h],s[h],f%2?12282111:11031551),l(s[f],s[h],r[f],f%2?9121274:8003568),l(r[f],s[h],r[h],f%2?6952158:8463602),l(r[f],r[h],o,f%2?6032585:9647871)}const u=c.done();return u.computeVertexNormals(),No(u,"swell")}function Kw(i=150,e=14){const t=new Tu(.66,.27,i,e,2,3),{uv:n,position:s}=t.attributes,r=new Float32Array(s.count*3);for(let u=0;u<s.count;u++)r.set([n.getX(u),n.getY(u),0],u*3);const o=Gf(t,16777215),a=new Mt(r,3),c=t.index.array,l=new Float32Array(c.length*3);return c.forEach((u,f)=>l.set([a.getX(u),a.getY(u),0],f*3)),o.setAttribute("spot0",new Mt(l,3)),No(o,"swell")}function Yw(i=48,e=10){const t=Xo();for(let n=0;n<3;n++){const s=t.count;for(let r=0;r<=i;r++){const o=r/i,a=n/3*Mr+o*2.5,c=.02+.44*Pi(Zn*o**.62)**.8,l=new Te(689919).lerp(new Te(4191487),gc(0,.5,o));l.lerp(new Te(16777215),gc(.5,.95,o));for(let u=0;u<=e;u++){const f=u/e*Mr,h=.98+c*.4*Qi(f);t.put(Qi(a)*h,Pi(a)*h,1.15-o*2.3+c*Pi(f),l,1,[o,u/e,0])}}t.grid(s,i,e)}return Fo(t.done())}const Wf={value:0};function bi(i={},{lift:e=.14,craft:t="",colors:n=[16777215,16774884],lands:s=!1}={}){const r=new dn({roughness:.3,clearcoat:.7,clearcoatRoughness:.1,envMapIntensity:.7,side:Rt,...i}),o={toyTime:Wf,mainColor:{value:new Te(n[0])},toyTrim:{value:new Te(n[1])}},a="varying vec3 toyColor, toyAt, toyMain, spot; varying float toyLand;";return r.onBeforeCompile=c=>{Object.assign(c.uniforms,o),c.vertexShader=`attribute vec3 tone; ${t?"attribute vec3 spot0;":""} ${s?"attribute float land;":""} uniform vec3 mainColor; ${a}
`+c.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
        toyColor = tone; toyAt = position; toyMain = mainColor;
        spot = ${t?"spot0":"vec3(0.)"}; toyLand = ${s?"land":"0."};
        #ifdef USE_INSTANCING_COLOR
          toyMain = instanceColor;
        #endif`),c.fragmentShader=`${a} uniform vec3 toyTrim; ${t?Ww:""}
`+c.fragmentShader.replace("#include <color_fragment>",`vec3 skin = toyColor, lamp = vec3(0.); float bulge = 0., sheen = roughness, metal = 0.;
          ${t}
          diffuseColor.rgb *= skin * .9;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = sheen;").replace("#include <metalnessmap_fragment>","float metalnessFactor = metal;").replace("#include <normal_fragment_maps>",t?`{ // Tilt the light by the slope of the raised work.
            vec3 vx = dFdx(-vViewPosition), vy = dFdy(-vViewPosition), r1 = cross(vy, normal), r2 = cross(normal, vx);
            float det = dot(vx, r1); vec3 slope = sign(det) * (clamp(dFdx(bulge), -.06, .06) * r1 + clamp(dFdy(bulge), -.06, .06) * r2);
            normal = normalize(abs(det) * normal - slope); }`:"").replace("#include <emissivemap_fragment>",`float toward = abs(dot(normal, normalize(vViewPosition)));
          totalEmissiveRadiance += diffuseColor.rgb * (${e.toFixed(2)} + .6 * pow(1. - toward, 2.5)) + lamp;`)},r.customProgramCacheKey=()=>["toy",e,s,t].join(),ni(r)}const Jw=wi.ball(Sr.map(i=>`{ vec3 w = vec3(${i.toArray().map(e=>e.toFixed(5)).join()}); float k = dot(d, w); if (k > one) { two = one; one = k; c = w; } else two = max(two, k); }`).join(`
`));function Zw(){const i=new It({color:1773381,side:Xt});return i.onBeforeCompile=e=>{e.vertexShader=`attribute vec3 swell;
`+e.vertexShader.replace("#include <begin_vertex>",`#ifdef USE_INSTANCING
          mat4 stand = modelMatrix * instanceMatrix;
        #else
          mat4 stand = modelMatrix;
        #endif
        float far = distance(stand[3].xyz, cameraPosition);
        vec3 transformed = position + swell * (.035 + .0032 * far) / vec3(length(stand[0].xyz), length(stand[1].xyz), length(stand[2].xyz));`)},i.customProgramCacheKey=()=>"ink",ni(i)}function Al(i,e,t,n=96,s=4){const r=go(e,t)*.45,o=[],a=[[r,-t/2+r,Zn],[e-r,-t/2+r,Zn*1.5],[e-r,t/2-r,0],[r,t/2-r,Zn/2]];for(const[c,l,u]of a)for(let f=0;f<=s;f++){const h=u+f/s*(Zn/2);o.push(new _e(i+c+r*Qi(h),l+r*Pi(h)))}return o.push(o[0].clone()),new Ho(o,jw(12,n)).rotateX(Zn/2)}const{sin:Ws,cos:Qw,max:eM,min:tM}=Math,{smoothstep:ds,lerp:nM}=hn,Vd=125,iM=Sr.length;function sM(i,e){const t=e.quality==="low",n=new Wt;n.name="Hoops and pickups",i.add(n);const s=[],r=new wt,o=new Te,a=new Te,c=new Te(16777215),l=new Te;function u(Z,de,Ce,{colored:k=!1,shadow:le=!0,edge:ae=null}={}){const re=new vr(Z,de,Ce);if(re.count=0,re.frustumCulled=!1,re.castShadow=le,re.receiveShadow=le,k&&re.setColorAt(0,o.set(16777215)),s.push(re),n.add(re),ae){const ce=new vr(Z,ae,Ce);ce.instanceMatrix=re.instanceMatrix,ce.frustumCulled=!1,re.userData.line=ce,n.add(ce)}return re}function f(Z,de,Ce=1){Z.count>=Z.instanceMatrix.count||(r.updateMatrix(),de&&Z.setColorAt(Z.count,o.copy(de).multiplyScalar(Ce)),Z.setMatrixAt(Z.count++,r.matrix))}const h=bi(),d=Zw(),g=ni(new It),b=t?64:160,m=t?9:16,p=14,y={pairs:8,split:.75,fat:.16},x=Vf({...y,around:b,over:m}),v=new ki(new Float32Array(p),1);x.setAttribute("land",v);const w=u(x,bi({},{lift:.24,craft:wi.ring(y),lands:!0}),p,{colored:!0,edge:d}),M=u(new Pn(5.2,5.2),new dt({transparent:!0,depthWrite:!1,blending:_o,uniforms:{time:Wf,bendCurve:un.curve,bendFrom:un.from},vertexShader:`varying vec2 p; varying vec3 tint; ${Uo}
        void main() { p = position.xy; tint = instanceColor; gl_Position = projectionMatrix * viewMatrix * vec4(bent((modelMatrix * instanceMatrix * vec4(position, 1.)).xyz), 1.); }`,fragmentShader:`varying vec2 p; varying vec3 tint; uniform float time;
        void main() {
          float r = length(p), a = atan(p.y, p.x) / 6.28318; if (r < 1. || r > 2.6) discard;
          float ray = .35 + .65 * pow(.5 + .5 * cos(6.28318 * (a * 12. + time * .35)), 2.);
          gl_FragColor = vec4(tint * ray * smoothstep(1.02, 1.35, r) * exp(-max(0., r - 1.3) * 2.6) * smoothstep(2.6, 1.9, r) * .5, 1.);
        }`}),p,{colored:!0,shadow:!1}),_=u(Al(.985,.05,.16,b),g,p,{colored:!0,shadow:!1}),C=u(Xw(t?24:48),bi({},{lift:.62,craft:wi.coin}),30,{edge:d}),E=bi({roughness:.12,flatShading:!0},{lift:.4,craft:wi.gem}),T=u($w(),E,3,{edge:d}),D=u(new Lo(.09,.09,1,10,1,!0),ni(new It({color:13794303,transparent:!0,opacity:.4,depthWrite:!1})),3,{shadow:!1}),z=bi({},{lift:.22,craft:wi.ring({pairs:5,split:.5,fat:.2,collars:!1,land:12})+wi.mat,colors:[16724823,16774884]}),q=u(qw({around:t?50:100,over:t?8:16}),z,12,{edge:d}),K=u(Gd(t?9:20),bi({},{lift:.24,craft:Jw}),9,{edge:d}),B=u(Gd(t?6:12,0),h,4*iM,{shadow:!1,edge:d}),P=u(new xs(1,t?16:32,t?10:20),g,9,{colored:!0,shadow:!1}),I=u(Kw(t?72:150,t?8:14),bi({},{lift:.5,craft:wi.twist}),2,{edge:d}),F=u(Yw(t?24:52,t?8:12),bi({},{craft:wi.swoosh}),12,{edge:d}),L=new Wt;L.visible=!1,n.add(L);const N=ni(new It({color:new Te(10767871).multiplyScalar(2.2)})),W={pairs:10,split:.75,fat:.13},Q=Vf({...W,around:t?80:160,over:m}),fe=bi({},{craft:wi.ring({...W,land:9}),colors:[8072191,16744408]}),j=[new nt(Al(4.62,.12,.34,b),N),new nt(Al(6.25,.16,.3,b),N),new nt(Q,fe),new nt(Q,d)];for(const Z of j.slice(2))Z.userData.wide=4.7;j[2].castShadow=!0,L.add(...j);const ie=new nt(new vu(4.75,72),new dt({transparent:!0,side:Rt,uniforms:{time:{value:0},open:{value:0},bendCurve:un.curve,bendFrom:un.from},vertexShader:`varying vec2 p; ${Uo}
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
        }`}));L.add(ie);for(const Z of L.children)Z.frustumCulled=!1;const O=new Vn,H=new U,se=new U;function X({run:Z,objects:de=Z.objects,clock:Ce,surge:k,fever:le=0}){const ae=Lr(Z),re=e.reduced,ce=re?0:Ce;for(const pe of s)pe.count=0;const ee=new Map;for(let pe=Z.events.length-1;pe>=0;pe--){const R=Z.events[pe];if(Z.time-R.time>.5)break;R.objectId!=null&&ee.set(R.objectId,Z.time-R.time)}let ne=!0;for(const pe of de){const R=pe.z-Z.z,S=ee.get(pe.id);if(R>Vd||R<-14||pe.hit&&(S===void 0||re)||!pe.hit&&R<-1.5)continue;const V=pe.r*ds(Vd-R,0,16),Y=S??0,ge=-fn(pe.z,Z.rate,ae);if(r.rotation.set(0,0,0),r.position.set(pe.x,pe.y,ge),r.scale.setScalar(V),pe.type==="hoop"){const oe=pe.hit?1+ds(Y,0,.15)*.45:1;if(pe.hit&&(Y>.15||R<-4.5))continue;r.scale.set(V*oe,V*oe,V*(pe.hit?1-Y/.15:1));const Ie=!pe.hit&&ne;pe.hit||(ne=!1);const ye=Ht(cr(pe.z,Z.rate,ae)),Re=Nn[ye].hoops,ke=(ye===Fn?.52:1)*(1-.65*le),we=Ee=>(Ee.setHex(Re[(pe.row??0)%2]),le?Ee.lerp(l.setHSL((ce*.35+pe.id*.137)%1,1,.42),le):Ee);r.rotation.z=ce*.25*(pe.id%2?1:-1),v.setX(w.count,ye),f(w,we(a).offsetHSL(0,.3,0)),r.position.z-=.3,f(M,we(a),ke*((Ie?1.3:.8)+.7*(k??0))),r.position.z+=.3,we(a).lerp(c,.45),le&&a.lerp(c,.8*le),f(_,a,Ie?2.7+.35*Ws(ce*7):1.6)}else if(pe.type==="coin"){if(pe.hit)continue;r.scale.setScalar(V*(1.05+.35*le)),r.rotation.set(0,ce*2.8+pe.id*.6,0),f(C)}else if(pe.type==="gem"){if(pe.hit)continue;r.position.y+=.18*Ws(ce*2),r.rotation.set(.16,ce*1.3,0),r.scale.setScalar(V*.78),f(T),r.rotation.set(0,0,0),r.position.y=30,r.scale.set(1,60,1),f(D)}else if(pe.type==="wild"){if(pe.hit)continue;r.position.y+=.25*Ws(ce*2.2),r.rotation.set(.3*Ws(ce*1.3),ce*1.8,ce*.7),f(I)}else if(pe.type==="trampoline"){const oe=pe.hit?Math.exp(-Y*9)*Qw(Y*34):0,Ie=re?0:.03*Ws(ce*2.6+pe.id),ye=V*(1+.16*oe);r.position.y=.05,r.rotation.y=pe.id,r.scale.set(ye,V*(1+Ie-.55*oe),ye),f(q)}else if(pe.type==="bomb"){if(pe.hit&&Y>.42)continue;const oe=1-ds(R,4,40),Ie=V*1.02*(1+(re?0:(.03+.05*oe)*Ws(ce*(5+9*oe)+pe.id)));if(r.rotation.set(pe.id,ce*.7+pe.id,0),!pe.hit){r.scale.setScalar(Ie),f(K);continue}const ye=ds(Y,0,.42);O.setFromEuler(r.rotation),r.scale.setScalar(Ie*(.72+ye*.5)*(1-ye)),f(P,a.setHex(16742938),2.4);for(const Re of Sr)H.copy(Re).applyQuaternion(O),r.position.set(pe.x,pe.y,ge).addScaledVector(H,Ie*(.85+ye*3.6)),r.quaternion.setFromUnitVectors(se.copy(Sr[0]),H),r.scale.setScalar(Ie*(1-ye*ye)),f(B)}else if(pe.type==="rocket"){if(pe.hit)continue;r.rotation.z=-ce*5,f(F)}}v.needsUpdate=!0,Wf.value=ce;for(const pe of s){pe.visible=pe.count>0;const{line:R}=pe.userData;R&&(R.visible=pe.visible,R.count=pe.count),pe.visible&&(pe.instanceMatrix.needsUpdate=!0,pe.instanceColor&&(pe.instanceColor.needsUpdate=!0))}const me=Z.gate;if(L.visible=!!me,!me)return;const xe=hn.clamp((Z.z-me.from)/(me.z-me.from),0,1);L.position.set(me.x,me.y,-fn(me.z,Z.rate,ae)),j.forEach((pe,R)=>{const S=tM(R,2),V=ds(xe,S*.07,.34+S*.07),Y=1-ds(xe,.1,.62);pe.scale.setScalar(eM(.001,(pe.userData.wide??1)*V*(1+.5*Y*(S%2?1:-.5)))),pe.rotation.set(Y*(S%2?2.6:-2.1),Y*(S%2?-1.7:2.9),ce*(S%2?.8:-.6))}),ie.material.uniforms.time.value=ce,ie.material.uniforms.open.value=nM(0,1.06,ds(xe,.16,.56))}return{update:X,dispose(){n.removeFromParent();const Z=new Set;n.traverse(de=>{de.geometry?.dispose(),de.material&&Z.add(de.material),de.isInstancedMesh&&de.dispose()});for(const de of Z)de.dispose()}}}const{sin:Un,cos:js,PI:$n,random:Et,floor:Kr,max:Yr,min:Xn}=Math,Rl=$n*2,Cl=0,Wd=1,rM=2,oM=3,jd=4,Pl=5,an=(i=1)=>(Et()-.5)*2*i,xi=(i,e=.95,t=.6)=>new Te().setHSL((i%1+1)%1,e,t);function aM(i,e){const t=e.quality==="low",n=t?220:620,s=new Wo;s.setAttribute("position",new We([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]);const r=(I,F)=>{const L=new ki(new Float32Array(n*F),F).setUsage(Ro);return s.setAttribute(I,L),L},o=r("spot",3),a=r("form",4),c=r("tone",3),l=new nt(s,new dt({transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 spot, tone; attribute vec4 form; varying vec2 p; varying vec3 c; varying vec2 k;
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
          #include <colorspace_fragment> }`}));l.frustumCulled=!1,l.renderOrder=5,i.add(l);const u=Array.from({length:n},()=>({life:0}));let f=0;function h(I,F,L){const N=u[f++%n];Object.assign(N,{x:I.x,y:I.y,z:I.z,vx:F[0],vy:F[1],vz:F[2],age:0,life:.6,size:.2,grow:0,turn:an($n),spin:0,shape:Cl,drag:1.5,fall:0,alpha:1,pull:null},L),N.color=L.color}const d=new Wt;i.add(d);const g=(I,F=1.8)=>new It({color:new Te(I).multiplyScalar(F)}),b={none:()=>()=>{},halo(){const I=[1.05,1.22,1.4].map((F,L)=>{const N=new nt(new Go(F,.022,8,80),g([16769658,16777215,16754236][L]));return d.add(N),N});return F=>I.forEach((L,N)=>L.rotation.set($n/2+.5*Un(F*(1.1+N*.3)+N),.5*js(F*(.9+N*.4)+N*2),F))},moons(){const I=[14278376,16757626,9425151].map((F,L)=>{const N=new nt(new Bo(.15-L*.028,3),new _n({color:F,roughness:.7,emissive:F,emissiveIntensity:.25}));return d.add(N),N});return F=>I.forEach((L,N)=>{const W=F*(2.2-N*.45)+N*2.1;L.position.set(js(W)*(1.1+N*.2),Un(W+N)*.32,Un(W)*(1.1+N*.2))})},static(){const F=new ht,L=new Float32Array(270);F.setAttribute("position",new Mt(L,3));const N=new jp(F,g(9425151,2.6));N.frustumCulled=!1,d.add(N);let W=-1;return Q=>{if(Kr(Q*18)===W)return;W=Kr(Q*18);let fe=0;for(let j=0;j<5;j++){const ie=Et()*Rl,O=.7+Et()*1.1;let H;for(let se=0;se<10;se++){const X=se/9,Z=.84+.42*Un(X*$n)*Et(),de=[js(ie+X*O)*Z,an(.2)*Un(X*$n),Un(ie+X*O)*Z];H&&(L.set([...H,...de],fe),fe+=6),H=de}}F.attributes.position.needsUpdate=!0}},petals(){const I=new Mu;I.moveTo(0,0),I.bezierCurveTo(.24,.2,.2,.65,0,.95),I.bezierCurveTo(-.08,.6,-.1,.25,0,0);const F=new Sc(I,{depth:.02,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:10}).rotateX(-$n/2),L=new dn({color:16732038,roughness:.2,clearcoat:1,emissive:16719710,emissiveIntensity:.55,side:Rt}),N=Array.from({length:9},()=>{const Q=new nt(F,L);return d.add(Q),Q});let W=0;return(Q,fe)=>{W+=(Xn(1,fe/55)-W)*.06,N.forEach((j,ie)=>{const O=ie/N.length*Rl+Q*(.8+W*3);j.position.set(js(O)*.74,-.03,Un(O)*.74),j.rotation.set(0,-O-$n/2-.9+W*.75,.15+W*.2),j.scale.setScalar(.45+.65*W)})}},gravity(){const I=new nt(new Su(.8,1.95,96,1),new dt({transparent:!0,side:Rt,depthWrite:!1,uniforms:{time:{value:0}},vertexShader:"varying vec2 p; void main() { p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 p; uniform float time;
            void main() { float r = length(p), a = atan(p.y, p.x); float s = .5 + .5 * sin(a * 3. + 9. / r - time * 7.); float f = .5 + .5 * sin(a * 11. - 24. / r + time * 11.);
              vec3 c = mix(vec3(.35, .05, 1.), vec3(1., .55, .25), smoothstep(1.5, .85, r)) * (.5 + 1.6 * s * s + .8 * f * f * f); gl_FragColor = vec4(c, smoothstep(1.95, 1.05, r) * (.35 + .65 * s));
              #include <tonemapping_fragment>
              #include <colorspace_fragment> }`}));return I.rotation.x=$n/2,d.add(I),F=>{I.material.uniforms.time.value=F,I.rotation.z=.2*Un(F)}}};let m,p=b.none();function y(I){m!==I&&(m=I,d.traverse(F=>{F.geometry?.dispose(),F.material?.dispose()}),d.clear(),p=(b[I]??b.none)())}const x=[];let v=0;const w=new U,M=new U;function _(I,F,L,N,W,Q){const fe={pixel:46,bubble:20,fire:90,bolt:26,ink:44,prism:110,echo:0}[I];if(fe===void 0)return;const j=M.distanceTo(F),ie=Xn(j,13),O=Yr(L*Xn(1,W/20),ie/48);v=Xn(20,v+O*fe*(t?.5:1));const H=Kr(v);v-=H;for(let se=0;se<H;se++){const X=(se+Et())/H*(j?ie/j:0);w.lerpVectors(F,M,X);const Z=an(.55);if(w.x+=Z,I==="pixel")h(w,[an(1.2),an(1),0],{shape:Wd,size:.1+Et()*.13,color:xi(.38+Et()*.22),life:.9,turn:0,grow:-.1,drag:.5});else if(I==="bubble")h(w,[an(.9),.6+Et()*1.3,0],{shape:rM,size:.1+Et()*.24,color:xi(.5+Et()*.3,.8,.8),life:1.5,grow:.12,drag:.8});else if(I==="fire")h(w,[an(.7),.8+Et()*1.8,1],{shape:oM,size:.34,color:new Te(1.9,.5+Et()*.35,.06),life:.5,grow:-.4,spin:an(5)});else if(I==="bolt")h(w,[an(6),an(6),0],{shape:Pl,size:.5+Et()*.6,color:new Te(.9,1.5,2.6),life:.16,drag:0});else if(I==="ink")h(w,[an(1.3),an(.8),0],{shape:jd,size:.16,color:xi(.62+.18*Un(N*1.5)+Et()*.08,.9,.5),life:1.2,grow:.55,spin:an(1),alpha:.75});else if(I==="prism"){const de=(Z+.55)/1.1;h(w,[Z*1.6,0,0],{shape:Cl,size:.17,color:xi(de*.85,1,.58).multiplyScalar(1.5),life:.75,grow:.05,drag:0})}}if(I==="echo"){if(v=0,!x.length)for(let de=0;de<6;de++){const Ce=new nt(Q.geometry,new It({transparent:!0,depthWrite:!1}));i.add(Ce),x.push(Ce)}const se=C.length<60?new U:C.pop();C.unshift(se.copy(F));const X=Xn(1,Yr(.24,W*.045));let Z=1;x.forEach((de,Ce)=>{const k=F.z+(Ce+1)*X;for(;Z<C.length&&C[Z].z<k;)Z++;if(de.visible=Z<C.length,!de.visible)return;const le=C[Z-1],ae=C[Z];de.geometry=Q.geometry,de.position.lerpVectors(le,ae,(k-le.z)/(ae.z-le.z)),de.material.color.copy(xi(.55+Ce*.07,.9,.65)).multiplyScalar(1.3),de.material.opacity=.42*(1-Ce/6),de.scale.setScalar(1-Ce*.07)})}}const C=[],E=()=>x.forEach(I=>I.visible=!1),T=new U;function D(I,F,L,N,W,Q){if(I==="none"||I==="confetti")return;T.set(F.x,F.y,-fn(F.z,L.rate,N));const fe=Xn(0,Yr(0,L.time-F.time)-Q),j=Yr(0,W-44),ie=Kr((F.type==="hoop"?30:56)*(t?.4:1)*(e.particles??1)),O=Et();for(let H=0;H<ie;H++){const se=H/ie*Rl,X=4+Et()*9,Z=[js(se)*X,Un(se)*X,-26-Et()*12-j];if(I==="paint")h(T,Z,{age:fe,shape:jd,size:.25+Et()*.65,color:xi(O+H%3*.3,1,.56),life:.9,drag:3,fall:9,grow:.3});else if(I==="blocks")h(T,Z,{age:fe,shape:Wd,size:.14+Et()*.3,color:xi(O+Et()*.12,.9,.6),life:1,drag:1.2,fall:20,spin:an(9)});else if(I==="works")h(T,[Z[0]*1.5,Z[1]*1.5,Z[2]],{age:fe,shape:H%4?Cl:Pl,size:H%4?.2:.7,turn:se-$n/2,color:xi(O+Kr(H/(ie/3))*.33,1,.62).multiplyScalar(1.9),life:.75+Et()*.4,drag:2.2,fall:5,grow:-.1});else if(I==="implode"){const de=5+Et()*3;w.set(F.x+js(se)*de,F.y+Un(se)*de,T.z-6),h(w,[0,0,-34-j],{age:fe,shape:Pl,size:.9,turn:se-$n/2,color:xi(.72+Et()*.14,1,.65).multiplyScalar(1.8),life:.55,drag:0,pull:F})}}}let z=0,q,K,B;function P({run:I,phase:F,clock:L,dt:N,flair:W={}},Q,fe){const j=e.reduced,ie=Lr(I),O=F==="flight"&&!I.done&&!I.warp,H=O?I.vz*xc(I.z,I.rate,ie):0;if(y(j&&W.aura!=="none"?"halo":W.aura??"none"),d.position.copy(Q.position),d.rotation.copy(Q.rotation),d.scale.setScalar(F==="flight"||F==="over"?Xn(1,.55+I.time*1.5):.9),p(j?1:L,H),q!==I||K!==ie||B!==W.trail){q!==I?z=0:K!==ie&&(z=I.events.length),q=I,K=ie,B=W.trail;for(const X of u)X.life=0;v=0,C.length=0,M.copy(Q.position),E()}for(O&&!j?_(W.trail,Q.position,N,L,H,fe):E(),M.copy(Q.position);z<I.events.length;z++){const X=I.events[z];!j&&!I.warp&&["hoop","bomb","trampoline","rocket","charge","gem"].includes(X.type)&&D(W.impact,X,I,ie,H,N)}let se=0;for(const X of u){if(X.life<=0)continue;X.age+=N;const Z=X.age/X.life;if(Z>=1){X.life=0;continue}const de=Xn(X.age,N),Ce=Math.exp(-X.drag*de);X.vx*=Ce,X.vy=X.vy*Ce-X.fall*de,X.x+=X.vx*de,X.y+=X.vy*de,X.z+=X.vz*de,X.pull&&(X.x+=(X.pull.x-X.x)*Xn(1,de*7),X.y+=(X.pull.y-X.y)*Xn(1,de*7)),o.setXYZ(se,X.x,X.y,X.z),a.setXYZW(se,Yr(.01,X.size+X.grow*X.age),X.turn+X.spin*X.age,X.shape,X.alpha*(1-Z*Z)),c.setXYZ(se,X.color.r,X.color.g,X.color.b),se++}s.instanceCount=se,l.visible=se>0,o.needsUpdate=a.needsUpdate=c.needsUpdate=!0}return{update:P,dispose(){y("none");for(const I of x)I.material.dispose(),I.removeFromParent();d.removeFromParent(),l.removeFromParent(),s.dispose(),l.material.dispose()}}}const vo=.78,{PI:Ia}=Math;function cM(i){const e=[[0,.104],[.34,.1],[.6,.087],[.74,.068],[.765,.078],[.8,.079],[.83,.058],[.9,.034],[.965,-.004],[.998,-.05],[.994,-.088],[.955,-.132],[.89,-.158],[.83,-.16],[.795,-.14],[.783,-.08],[.77,-.01],[.7,.022],[.45,.046],[0,.052]].map(([s,r])=>new _e(s,r)),t=new wu(e).getPoints(i?40:110);t[0].x=t.at(-1).x=0;const n=new Ho(t.reverse(),i?64:160);return n.scale(vo,vo,vo),n}const lM=`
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
`,qd={basic:{code:`paint = vec3(.9, .91, .9); rough = .42;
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
      float trim = ring(r, .79, .012); paint = mix(paint, vec3(.9, .16, .02), trim);`},ice:{physical:{clearcoat:1,clearcoatRoughness:.02,transparent:!0,opacity:.66,side:ri},code:`float deep = fbm(p * 2.2 + .5 * look);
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
      light += vec3(4.2, 2.7, 1.5) * ring(r, .735, .007 + .007 * fire);`}};function fM(i,{low:e=!1}={}){const{code:t,physical:n}=qd[i]??qd.basic,s={value:0},r=n&&!e?dn:_n,{clearcoat:o,clearcoatRoughness:a,...c}=n??{},l=new r(e?c:n??{});l.onBeforeCompile=f=>{f.uniforms.time=s,f.vertexShader=`varying vec3 mold, across;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        mold = position / ${vo.toFixed(3)};
        across = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz - position;`),f.fragmentShader=`varying vec3 mold, across;
      uniform float time;
      ${lM}
      `+f.fragmentShader.replace("#include <map_fragment>",`vec2 p = mold.xz; float r = length(p), a = atan(p.y, p.x + 1e-5);
          vec2 look = normalize(across).xz;
          vec3 paint = vec3(.8), light = vec3(0.); float rough = .5, metal = 0.;
          ${t}
          // Hollow underside and a fine parting line around the nose.
          float under = smoothstep(.0, -.06, mold.y) * (1. - smoothstep(.76, .83, r));
          paint *= 1. - .55 * under; light *= 1. - .7 * under;
          paint *= 1. - .25 * (1. - smoothstep(.0, .006, abs(mold.y + .05))) * step(.9, r);
          diffuseColor.rgb = paint;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = rough;").replace("#include <metalnessmap_fragment>","float metalnessFactor = metal;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += light;")},l.customProgramCacheKey=()=>i+e;const u=new nt(cM(e),l);return u.castShadow=u.receiveShadow=!0,{mesh:u,time:s}}const uM=Object.fromEntries(Tr.map(i=>[i.id,new Te(i.color)]));function hM(i,e){const t=aM(i,e),n=e.quality==="low",s=new Wt;i.add(s);const r=new Wt;s.add(r);const o=Array.from({length:3},(b,m)=>{const p=new nt(new Go(vo*.985,.0135,n?5:8,n?16:40,2*Ia/3-.34),new It);return p.rotation.set(Ia/2,0,m*2*Ia/3+.17-Ia/2),p.position.y=-.118,s.add(p),p}),a=[-1,1].map(b=>{const m=new Wt;return m.userData.side=b,i.add(m),m});let c,l,u,f=0;const h=[new U,new U];function d(b){if(c!==b){if(c=b,l){r.clear();for(const m of a)m.clear();l.mesh.geometry.dispose(),l.mesh.material.dispose()}l=fM(b,{low:n}),r.add(l.mesh);for(const m of a){const p=new nt(l.mesh.geometry,l.mesh.material);p.scale.setScalar(.4),p.castShadow=!0,m.add(p)}}}function g(b){const{run:m,skin:p,phase:y,clock:x,dt:v}=b;d(p);const w=e.reduced;l.time.value=w?4:x,y==="flight"&&!m.done&&!w&&(f-=v*(9+Math.min(92,m.speed)*.16)),r.rotation.y=f;const _=Object.keys(m.powers??{});o.forEach((E,T)=>{const D=_[T];if(E.visible=!!D,!D)return;const z=m.uses[D],q=D==="rockets"&&m.rocket>0||D==="warp"&&(m.gate||m.warp);E.material.color.copy(uM[D]).multiplyScalar(z===0&&!q?.16:q?4:1.7)});const C=m.powers?.wingmen??0;a.forEach((E,T)=>{if(E.visible=C>0&&y==="flight",!E.visible)return;const{side:D}=E.userData,z=1.25+.28*C,q=h[T],K=s.position.x+D*z,B=s.position.y+.1+(w?0:.08*Math.sin(x*3+T*2));u!==m&&q.set(K,B,s.position.z);const P=1-Math.exp(-11*v);q.x+=(K-q.x)*P,q.y+=(B-q.y)*P,q.z=s.position.z+.5,E.position.copy(q),E.rotation.set(s.rotation.x,-f*D,s.rotation.z*1.3)}),u=C&&y==="flight"?m:null}return{model:s,update:g,follow:b=>t.update(b,s,l.mesh),dispose(){t.dispose(),l?.mesh.geometry.dispose(),l?.mesh.material.dispose();for(const b of o)b.geometry.dispose(),b.material.dispose();for(const b of a)b.removeFromParent();s.removeFromParent()}}}const{sin:bn,cos:ps,PI:Mi,exp:dM}=Math,{clamp:jf,smoothstep:Ua}=hn,Na=U,Fa=Mi*2,Si=i=>jf(i,0,1),Dt=16776424,Bt=16766748,Ji=16725871,bc=10765055,bo=5177261,$i=1953791,Jr=0,pM=1,mM=2,Oa=4,Zr=5,Ll=6,kl=7,qs=8,gM=9,tc=[Bt,Ji,bo,$i,Dt,bc],Xd=Object.fromEntries([...si,...fr.disc].map(({id:i,color:e})=>{const t=new Te(e);return[i,[t.getHex(),16776168,t.clone().offsetHSL(.06,0,-.14).getHex()]]})),vM={launch:[Dt,Bt,Ji],coin:[Bt,Dt],hoop:[bo,Bt,Dt,$i],boost:[Bt,$i,Dt],bounce:[Bt,Dt],slam:[16738345,Bt,Dt],dive:[Ji,Dt,16744756],finish:tc,bomb:[16729363,16751115,Bt],fever:tc,wild:tc,trampoline:[bo,$i,Dt],rocket:[16733994,Bt,Dt],gate:[bc,Ji,$i],gem:[bc,Dt,Ji],rockets:[16733994,Bt,Dt],charge:[16729363,16751115,Bt],spring:[bo,Dt,Bt],save:[$i,Dt]};function Em(i,e,t,n){const s=new dt({transparent:!0,depthWrite:!1,side:Rt,forceSinglePass:!0,...t}),r=new nt(e,s);return r.name="Frenzy • "+i,r.frustumCulled=r.visible=!1,r.renderOrder=n,r}function bM(){const e=new Wo;e.setAttribute("position",new We([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);function t(f){const h=new ki(new Float32Array(5600),4).setUsage(Ro);return e.setAttribute(f,h),h}const n=t("anchor"),s=t("scaleSpin"),r=t("tint"),o=typeof document>"u"?null:new Tc().load("./arcade/effects/stamps.webp"),a=new ot,c=Em("Fireworks",e,{uniforms:{stamps:{value:o},riderView:{value:a}},vertexShader:`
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
      }`},8),l=new Te;function u(f,h,d,g,b,m,p,y,x,v=0){if(e.instanceCount>=1400||x<=.012||b<=0||m<=0)return;const w=e.instanceCount++;n.setXYZW(w,h,d,g,f),s.setXYZW(w,b,m,p,v),l.set(y),r.setXYZW(w,l.r,l.g,l.b,Si(x))}return{mesh:c,add:u,focus(f,h){a.set(h.x,h.y,h.z,1).applyMatrix4(f.matrixWorldInverse).applyMatrix4(f.projectionMatrix);const d=Math.max(.1,a.w),g=f.projectionMatrix.elements;a.set(a.x/d,a.y/d,d/g[0],d/g[5])},begin(){e.instanceCount=0},end(){c.visible=e.instanceCount>0,c.visible&&(n.needsUpdate=s.needsUpdate=r.needsUpdate=!0)},dispose(){o?.dispose()}}}function xM(){const i=new ht,e=(u,f)=>{const h=new Mt(new Float32Array(768*f),f).setUsage(Ro);return i.setAttribute(u,h),h},t=e("position",3),n=e("tint",4),s=e("edge",1),r=new Mt(new Uint16Array(768*3),1).setUsage(Ro);i.setIndex(r);const o=Em("Contrails",i,{vertexShader:`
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
      }`},7);let a,c;function l(u,f,h,d,g){if(!(a+2>t.count)){u||(r.setXYZ(c,a-2,a-1,a),r.setXYZ(c+3,a-1,a+1,a),c+=6);for(let b=-1;b<=1;b+=2)s.setX(a,b),t.setXYZ(a,f.x+b*h.x,f.y+b*h.y,f.z+b*h.z),n.setXYZW(a++,d.r,d.g,d.b,g)}}return{mesh:o,point:l,begin(){a=c=0},end(){o.visible=c>0,o.visible&&(i.setDrawRange(0,c),t.needsUpdate=n.needsUpdate=s.needsUpdate=r.needsUpdate=!0)}}}function yM(i,e){const t=bM(),n=xM();i.add(t.mesh,n.mesh);const s=t.add;let r,o,a=0,c=0,l=1,u=0,f;const h=B=>-fn(B,r.rate,o);function d(){return f=Math.imul(f,1664525)+1013904223>>>0,f/4294967296}const g=B=>B[Math.floor(d()*B.length)],b=new Na,m=new Na,p=new Te,y=new Na,x=Array.from({length:64},()=>new Na);let v=0;const w=new WeakMap;function M(B,P){return P.objectId==null?P:(w.has(P)||w.set(P,B.objects.find(I=>I.id===P.objectId)??P),w.get(P))}function _(B,P,I){if(!(I>=.22||!(B.levels?.magnet||B.powers?.wingmen||B.fever)))for(const F of B.objects){if(F.id!==P.objectId)continue;const L=Si(I/.22),N=Math.min(h(F.z),y.z+2);let W,Q,fe;for(let ie=0;ie<=10;ie++){const O=L*(L*.2+.8*ie/10),H=bn(O*Mi);W=F.x+(y.x-F.x)*O,Q=F.y+(y.y-F.y)*O+H*1.7,fe=N+(y.z-N)*O,b.set(W,Q,fe),m.set(.026+.064*O,.08*O,0),p.setHex(ie<7?bo:Bt),n.point(!ie,b,m,p,(1-L)*.89)}const j=.26+.11*bn(L*Mi);s(Zr,W,Q,fe,j,j,I*8,Bt,1-L*L),s(Jr,W,Q,fe,1,1,0,Bt,.67*(1-L));return}}function C(B,P,I,F){const L=c-P.time;if(L<0||L>.92)return;const N=P.extra==="slam"||P.extra==="skip"?"slam":P.type,W=vM[N];if(!W)return;const Q=N==="hoop"?M(B,P):P,fe=Q.x,j=Q.y,ie=h(Q.z);f=B.seed^Math.imul(41596+I,2654435761);const O=N==="coin",H=N==="bomb"||N==="charge",se=N==="bounce"||N==="slam"||N==="trampoline",X=N==="boost"||N==="dive"||N==="launch",Z=H||N==="slam",Ce=Si(L/(O?.37:Z?.71:.57)),k=1-(1-Ce)**3,le=1-Ua(Ce,.19,1);if(!F&&!Z){O&&_(B,P,L);return}const ae=O?1.2:N==="fever"?11:Z?7:se?5:5.6,re=.22+ae*k,ce=W[0];if(e.reduced){s(Jr,fe,j,ie,.9,.9,0,ce,le*.46);return}if(O&&_(B,P,L),N==="finish")return;if(O||(s(Oa,fe,se?.1:j,ie,re,re,L,ce,le*.82,se?1:0),(Z||N==="gate")&&s(Oa,fe,j,ie,re*.72,re*.72,L,Dt,le*.67)),s(Jr,fe,j,ie,re*1.4,re*1.4,0,ce,le*(O?.52:.7)),Z){if(L<.28){const ne=Math.min(1,L*17+.19)*(N==="bomb"?2.14:1.55);s(gM,fe,j,ie,ne,ne,L*1.5,16725014,.9*(1-Ua(L,.09,.28)))}for(let ne=0;ne<Math.ceil(8*l);ne++){const me=Fa*ne/8+d()*.5,xe=.38+k*(.4+d()*.97),pe=k*(1.64+d()*1.61);s(mM,fe+ps(me)*pe,j+bn(me)*pe+L,ie+.8,xe,xe,me,H?16764601:Dt,.8*le)}}if(N==="hoop"&&L<.5){const ne=Si(L/.5);for(let me=0;me<16;me++){const xe=Fa*me/16+.1,pe=4+9*(1-(1-ne)**2);s(qs,fe+ps(xe)*pe,j+bn(xe)*pe,ie,.16,1.7*(1-ne)+.3,xe-Mi/2,me%2?Dt:g(W),1-ne)}}N==="hoop"&&(P.combo>=3||B.fever>0)&&E(Q,L);const ee=Math.round((F?1:0)*(N==="fever"?110:O?8:X?20:Z?56:N==="hoop"?50:40)*l);for(let ne=0;ne<ee;ne++){const me=Fa*(ne+d())/ee,xe=ps(me),pe=bn(me),R=Si(Ce*(.81+d()*.64)),S=ae*(1-(1-R)**2)*(.49+.94*d()),Y=(O?.065:Z?.22:.16)*(.65+1.3*d()),ge=O?.69:.36+d()*.54,oe=fe+xe*S+(y.x-fe)*ge,Ie=j+(se?Math.abs(pe):pe)*S+.4*L+(y.y-j)*ge-5.5*L*L,ye=ie+(y.z-ie)*ge,Re=ne+L*(d()-.5)*14,ke=1-Ua(R,.28,1),we=O?ne%2?Zr:Ll:ne%5===0?Zr:ne%3===0?Ll:Z||X?qs:kl,Ee=g(W);we===qs?s(qs,oe,Ie,ye,Y*.53,Y*3.8,me-Mi/2,Ee,ke):we===kl?s(kl,oe,Ie,ye,Y*(.21+.53*Math.abs(ps(Re))),Y,Re,Ee,ke):s(we,oe,Ie,ye,Y,Y,we===Zr?Re*.6:.21,Ee,ke)}}function E(B,P){for(let I=0;I<3;I++){const F=(P-.07*I)/.8,L=(I%2?1:-1)*(9+d()*9),N=B.x*.4+L,W=11+d()*8,Q=h(B.z+34+d()*26),fe=g(tc),j=Math.round(20*l);for(let ie=0;ie<j;ie++){const O=Fa*(ie+d()*.5)/j,H=.7+.6*d();if(F<=0||F>=1)continue;const se=7.5*H*(1-(1-F)**3);s(ie%3?qs:Zr,N+ps(O)*se,W+bn(O)*se-2.2*F*F,Q,.16,ie%3?1:.34,O-Mi/2,ie%4?fe:Dt,1-F*F)}F>0&&F<.3&&s(Jr,N,W,Q,6,6,0,fe,.8*(1-F/.3))}}function T(B,P){if(e.reduced||B.done||B.warp)return;const I=Si((P-18)/(P+30)+u*.38);if(I<.04)return;const F=Math.round(96*l);for(let L=0;L<F;L++){const N=L*2.3999632,W=(1-y.z/(74+16*bn(L))+L*.3561)%1,Q=ps(N),fe=bn(N),j=(.57+.16*bn(L*7)+W*.88)/Math.max(Math.abs(Q),Math.abs(fe)),ie=(.0036+.0095*I)*(.75+.38*ps(L));s(qs,j*Q,j*fe,0,ie,(.075+.19*I)*W,N-Mi/2,B.gate?L%2?$i:Ji:[Dt,Bt,16731546,4253951][L%4],I*bn(W*Mi)*.86,2)}}function D(B,P){const{run:I,skin:F,surge:L=0}=B,N=Xd[F]??Xd.basic,W=I.fever>0,Q=!!I.gate,fe=I.rocket>0||I.boosting,j=Si(P/12)*(1-Ua(a,0,.24));if(x[0].distanceToSquared(y)>.018){const H=x[0],se=jf(Math.ceil(H.distanceTo(y)/.19),1,36);for(let X=1;X<=se;X++){const Z=x.pop();Z.lerpVectors(H,y,X/se),x.unshift(Z),v=Math.min(v+1,x.length)}}if(v<2||!j)return;const ie=W||B.flair?.trail==="rainbow",O=e.reduced?2.7:7+3*u+6*Number(W);for(let H=-1;ie&&H<=1;H++){if(e.reduced&&H)continue;const se=!H;let X=0;for(let Z=0;Z<v;Z++){Z&&(X+=x[Z-1].distanceTo(x[Z]));const de=Si(X/O),Ce=e.reduced?0:.23*bn(X*1.37-c*10.8),le=(e.reduced?se?.3:.085:(se?.5:.17)*(1+.35*L+.9*Number(W)))*(1-de*.8)*(1+u*.25),ae=H*(.49+.48*de+Ce*de)+Ce*de*.51;if(b.copy(x[Z]),b.x+=ae,b.y+=.085*H-.085+de*Ce,m.set(le,le*(.3*H+Ce*de),0),e.reduced?I.diving?p.setHex(se?Ji:Bt):fe?p.setHex(se?Bt:H===1?Ji:16739082):p.setHex(N[H+1]):p.setHSL((c*.6+de*.5+H*.22+1)%1,1,.6).multiplyScalar(1.15+.6*L),n.point(!Z,b,m,p,j*(1-de*de)*(e.reduced?se?.21:.36:se?.72:.95)),Z%9===2&&!se&&!e.reduced&&l>.5){const re=.066+.074*u;s(Ll,b.x+H*.11,b.y+.17*bn(Z+c*11),b.z,re,re,de,Dt,(1-de)*j)}if(de>=1)break}}if(!e.reduced){if(fe)for(let H=-1;H<=1;H+=2){const se=.57+.12*bn(c*58+H);s(pM,y.x+H*.39,y.y-.39,y.z+.77,se,se*1.12,Mi+H*.31,16754208,.86)}if(W){s(Jr,y.x,y.y,y.z+.4,3.4,3.4,0,p.setHSL(c*.8%1,1,.6).getHex(),.75);for(let H=0;H<5;H++){const se=(c*1.9+H*.2)%1,X=.9+se*4.6;s(Oa,y.x,y.y,y.z+se*7,X,X,0,p.setHSL((c*.8+H*.2)%1,1,.6).getHex(),(1-se)*.4)}}if(Q)for(let H=0;H<4;H++){const se=(c*3.1+H*.25)%1,X=.98+se*3.8;s(Oa,y.x,y.y,y.z+se*4,X,X,0,H%2?bc:$i,(1-se)*.49)}}}const z={type:"launch",x:0,y:3.6,z:0,time:0};function q(B){const{run:P,phase:I,dt:F}=B,L=I==="flight"||I==="over";if(l=Si(e.particles??1)*(e.quality==="low"?.54:1),(P!==r||!L)&&(r=P,v=a=u=0),t.begin(),n.begin(),L&&l>0){P.done&&(a+=jf(F,0,.125)),c=P.time+a;const N=Lr(P);o!==N&&(v=0),o=N,B.disc?.position?y.copy(B.disc.position):y.set(P.x,P.y,h(P.z)),v||(x[0].copy(y),v=1),t.focus(B.camera,y);let W=P.boosting||P.diving||P.rocket>0||P.gate?1:0;const Q=B.flair?.impact==="confetti"||P.fever>0;c<.92&&C(P,z,-1,Q);for(let j=P.events.length-1;j>=0;j--){const ie=P.events[j];if(c-ie.time>.92)break;ie.type!=="coin"&&ie.type!=="miss"&&(W=Math.max(W,1-2.5*(c-ie.time))),C(P,ie,j,Q||["fever","wild"].includes(ie.type))}u+=(W-u)*(1-dM(-F*17));const fe=P.warp?0:P.vz*xc(P.z,P.rate,o);D(B,fe),T(P,fe)}t.end(),n.end()}function K(){t.dispose();for(const B of[t.mesh,n.mesh])i.remove(B),B.material.dispose(),B.geometry.dispose()}return{update:q,dispose:K}}const{smoothstep:za,clamp:Ba}=hn,_M=Math.PI*2,Am=`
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
`,Rm=`
  uniform float opacity, mode, travel, speed, motion, boost;
  uniform vec3 rider, plasma, arc, shade;
  float clearance(vec2 p){ return length((p-rider.xy)*vec2(1.,1.33))/rider.z; }
`;function wM(){const e=new Uint8Array(16384);let t=9281;for(let s=0;s<e.length;s++)t=Math.imul(1664525,t)+1013904223>>>0,e[s]=t>>>24;const n=new Mc(e,128,128,Oo);return n.wrapS=n.wrapT=Li,n.magFilter=qt,n.minFilter=fg,n.generateMipmaps=n.needsUpdate=!0,n}const MM=Am+`
  varying vec2 position2;
  varying vec2 polar;
  void main() {
    float r=.065*(exp(uv.y*log(1.+(length(screen)+.9)/.065))-1.);
    float a=tau*uv.x;
    polar=vec2(a,r);
    position2=axis(r)+r*radial(a);
    gl_Position=vec4(position2/screen,0.,1.);
  }
`,SM=Rm+`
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
`;function TM(i){const e=new Wo;e.setAttribute("position",new We([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);let t=8941;const n=new Float32Array(i*4);for(let s=0;s<n.length;s++)t=Math.imul(1664525,t)+1013904223>>>0,n[s]=t/4294967296;return e.setAttribute("orbit",new ki(n,4)),e.instanceCount=i,e}const EM=Am+`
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
`,AM=Rm+`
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
`;function RM(i,e){const t=e.quality==="low",n=wM(),s={},r=new _e,o=new U,a=new U;for(const[g,b]of Object.entries({randomMap:n,screen:r,rider:o,riderDepth:.992,travel:0,mode:0,jump:0,speed:1,motion:1,opacity:0,boost:0,plasma:new U,arc:new U,shade:new U}))s[g]={value:b};const c=new Wt;c.name="Frenzy • Hyperspace",c.visible=!1,i.add(c);function l(g,b,m,p,y=!0,x=!1){const v=new dt({uniforms:s,vertexShader:b,fragmentShader:m,transparent:!0,depthTest:y,depthWrite:x,side:Rt,forceSinglePass:!0}),w=new nt(g,v);return w.frustumCulled=!1,w.renderOrder=p,c.add(w),w}l(new Pn(1,1,t?80:144,t?34:66),MM,SM,30);const u=t?270:680,f=l(TM(u),EM,AM,31,!1);function h({run:g,camera:b,disc:m}){const p=g.warp;if(c.visible=!!(p&&p.progress>0&&p.progress<1),!c.visible)return;const y=Ba(p.progress,0,1),x=e.reduced,v=Ba((p.tier??1)/8,0,1),w=p.boostAt==null?0:Ba((y-p.boostAt)/(1-p.boostAt),0,1),M=za(w,0,1),_=za(y,0,1),C=p.type==="supernova"?2:1,E=b.aspect,T=Math.min(1,E*1.34);r.set(E/T,1/T),m?a.copy(m.position):a.set(g.x,g.y,-fn(g.z,g.rate,Lr(g))),a.applyMatrix4(b.matrixWorldInverse);const D=Math.max(.1,-a.z);a.applyMatrix4(b.projectionMatrix),o.set(a.x*r.x,a.y*r.y,r.y*b.projectionMatrix.elements[5]*1.21/D),a.set(0,0,-D-1.31).applyMatrix4(b.projectionMatrix),s.riderDepth.value=.5+.5*a.z,s.opacity.value=za(y,0,x?.28:.035)*(1-za(y,x?.72:.838,1)),s.motion.value=x?0:1,s.travel.value=x?.2:_*(.98+.24*v)+M*.45,s.jump.value=(Math.imul((g.seed??0)^(g.jumps??0),2654435761)>>>0)/4294967296*_M,s.mode.value=C,s.speed.value=x?0:Math.min(1.55,4*y*(1-y)+2.4*w*(1-w)),s.boost.value=x?0:M;const{plasma:z,arc:q,shade:K}=s;C===1?(z.value.set(.95,.18,.96),q.value.set(.13,1,.95),K.value.set(.323,.032,.58)):(z.value.set(1,.54,.04),q.value.set(.21,.7,1),K.value.set(.57,.036,.22)),f.geometry.instanceCount=Math.round(u*Ba(e.particles??1,0,1)*(x?.32:1)),f.visible=f.geometry.instanceCount>0}function d(){c.removeFromParent(),n.dispose();for(const g of c.children)g.geometry.dispose(),g.material.dispose()}return{update:h,dispose:d}}const{clamp:Ki,lerp:qi,smoothstep:Ha,damp:Ti}=hn,{sin:Dl,cos:CM,atan2:$d}=Math,Ga=U,Kd={bomb:1,box:.55,trampoline:.6,bounce:.28,hoop:.15,rocket:.65,rockets:.6,charge:1,spring:.6,gate:.5,gem:.4,dive:.22,fever:1},PM={hoop:.55,coin:.06,gem:1,bomb:1,charge:1,rocket:.8,rockets:.8,gate:1,fever:1,wild:1};function LM(i){const e=new tn(60,1,.1,6e3),t=new Ga,n=new Ga,s=new Vn,r=new Ga,o=new Ga;let a,c=0,l=0,u=0,f=0,h=0,d=0,g=0,b=0,m=0,p=0,y=0;function x(v,w,M){const{run:_,dt:C,angle:E,aim:T,phase:D,clock:z}=v,q=e.aspect,K=Ha(1/q,1,2.1),B=Ha(1/q,.6,1.5),P=i.reduced,I=qi(1,1.22,K),F=qi(54,67,K);a!==_&&(a=_,c=0,u=f=h=d=g=b=p=y=0,l=D==="flight"?.6:0,m=D==="flight"?1:0);const L=D==="ready"||D==="charging",N=P?0:(v.draw||0)*(1-(v.snap||0)),W=!P&&L?.07*Dl(z*.63):0;if(t.set(.45-B*.9+W,4.42+.06*N,4.25+B*1.4+N*.42),n.set(.12+T*(.1-B*.08),4.37-.15*K+(E-21)*.029,-8),e.position.copy(t),e.lookAt(n),e.fov=F-N*2.5,!L){s.copy(e.quaternion);const Q=Ha(_.time,0,P?.33:.61),fe=_.done?0:_.warp?1.25:_.gate?1:_.boosting||_.rocket?.8:0,j=Ki((M-20)/38,0,1),ie=Ki(i.camera||1,.7,1.35);_.done&&(b+=C);const O=Ha(b,0,1.15),H=P?0:1;g=Ti(g,fe,6,C),u=Ti(u,_.vx*(.036+.018*K),7,C),d=Ti(d,_.vx*.026,4.5,C),f=Ti(f,Ki(-_.vy*.048+_.y*.085,-.43,2.45),8,C),h=Ti(h,Ki(-_.vx*.0075,-.15,.15),6,C);const se=ie*(7.85+I*.7+j*.83+g*.72-O*1.7),X=ie*(2.87+f+K*.57);for(e.position.set(_.x+qi(t.x,-d,Q),_.y+qi(t.y-Sm,X,Q),-w+qi(t.z,se,Q)),o.set(_.x+u*.62,_.y+se*(.14-.052*O),-w),e.lookAt(o),e.quaternion.slerp(s,1-Q),e.rotateZ(h*Q*H),e.fov=qi(F,61+K*12+(j*9+g*9+m*6+y*6)*H-O*6,Q);c<_.events.length;){const{type:de}=_.events[c++];l=Math.max(l,Kd[de]||0),m=Math.max(m,PM[de]??(Kd[de]||0))}m*=Math.exp(-3.4*C);const Z=_.done?0:j*.28+g*.55+Math.min(_.combo,6)*.07+y*.6;y=Ti(y,_.fever>0&&!_.done?1:0,6,C),p=Ti(p,Z,5,C),!P&&l>.015&&(r.set(.092*Dl(z*98),.088*Dl(z*131),.06*CM(z*105)),e.position.addScaledVector(r,l),l*=Math.exp(-8.5*C))}if(v.fever=L?0:y,v.surge=(L?0:Ki(p+m*.5,0,1))*(P?.15:1),v.shot){const{from:Q,at:fe,fov:j}=v.shot;e.position.set(_.x+Q[0],_.y+Q[1],-w+Q[2]),e.fov=j,e.lookAt(_.x+fe[0],_.y+fe[1],-w+fe[2])}e.updateProjectionMatrix(),e.updateMatrixWorld()}return{camera:e,update:x}}function kM(i){const e=new vr(new xs(1,10,6),new It({color:16776144}),32);e.frustumCulled=!1;const t=document.createElement("canvas");t.width=t.height=128;const n=t.getContext("2d"),s=n.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"#131735c4"),s.addColorStop(.68,"#1511378c"),s.addColorStop(1,"#25104400"),n.fillStyle=s,n.fillRect(0,0,128,128);const r=new nt(new Pn(2,2),new It({map:new mu(t),transparent:!0,depthWrite:!1}));r.rotation.x=-Math.PI/2;const o=new Qe;i.add(r,e);let a,c;return{update({run:l,angle:u,aim:f,power:h,phase:d,disc:g}){if(r.visible=d==="flight"||d==="over",r.visible&&(r.position.set(g.position.x,.065,g.position.z),r.scale.setScalar(.95+Math.min(1.15,l.y*.075)),r.material.opacity=Ki(.95-l.y*.026,.25,.95)),e.visible=!r.visible,!e.visible)return;const b=[u,f,h].join(",");if(c===l&&a===b)return;c=l,a=b;const m=Km(l,{angle:u,aim:f,power:h});let p=0,y=1.2,x=0;for(let v=1;v<m.length&&y<19.5;v++){const w=m[v-1],M=m[v],_=fn(M.z,l.rate,l.warpDepth);for(;y<=_&&y<19.5;){const C=(y-x)/(_-x),E=.081+y*.0028;o.makeScale(E,E,E).setPosition(qi(w.x,M.x,C),qi(w.y,M.y,C),-y),e.setMatrixAt(p++,o),y+=1.05}x=_}e.count=p,e.instanceMatrix.needsUpdate=!0},dispose(){r.geometry.dispose(),r.material.map.dispose(),r.material.dispose(),e.geometry.dispose(),e.material.dispose(),e.dispose()}}}function DM(i,e){const t=e.quality==="low",n=i.getContext("webgl2",{antialias:t,alpha:!1,powerPreference:"high-performance"});if(!n)throw new Error("WebGL 2 is unavailable");const s=_2(i,n,e),{scene:r}=s,o=LM(e),a=o.camera,c=Cw(s,e),l=Hw(r,e),u=hM(r,e),f=[c,l,u,kM(r),sM(r,e),yM(r,e),RM(r,e)],h=u.model;let d,g,b=0,m=0,p,y=0,x=0;function v(){if(x++%20)return;let q=0;r.traverse(()=>q++),q!==y&&(y=q,s.warm(a))}const w=Math.min(window.devicePixelRatio||1,t?1:1.65),M=performance.now();let _=!1,C=0,E=w,T=0,D=0;function z(q){const{run:K,dt:B,phase:P}=q,I=P==="ready"||P==="charging",F=Math.max(1,i.clientWidth),L=Math.max(1,i.clientHeight);B>.035?(T++,D=0,T>=6&&(E=Math.max(Math.min(.64,w),E*(B>.078?.68:.87)),T=0)):B<.021&&(T=Math.max(0,T-1),++D>=120&&(E=Math.min(w,E*1.12),D=0));const N=P==="flight"?E:w;(C!==N||F!==d||L!==g)&&(d=F,g=L,C=N,s.resize(F,L,N),a.aspect=F/L);const W=Lr(K),Q=fn(K.z,K.rate,W),fe=K.vz*xc(K.z,K.rate,W);o.update(q,Q,fe),q.camera=a,q.disc=h,p!==K&&(p=K,b=0,m=h.rotation.x),I?l.hold(q,h):(h.position.set(K.x,K.y,-Q),l.follow(q,h),b=Ti(b,Ki(-K.vx*.032,-.62,.62),10,B),m=Ti(m,Ki($d(K.vy,Math.max(7,fe))*.56,-.76,.63),12,B),h.rotation.set(m,-$d(K.vx,Math.max(14,fe))*.42,b,"YXZ"));for(const j of f)j.update(q);u.follow(q),s.prepared(a)&&(I&&v(),s.render(a,e.reduced||K.warp?0:q.surge,e.reduced?0:q.fever),!_&&(c.settled(Ht(K.depth))||performance.now()-M>6e3)&&(_=!0,i.dataset.shown=""))}return{draw:z,info(){const{calls:q,triangles:K}=s.gpu.info.render;return{calls:q,triangles:K,settled:B=>c.settled(B)}},dispose(){for(const q of f.reverse())q.dispose();s.dispose()}}}const yi=(i,e,t)=>Math.min(t,Math.max(e,i)),Kn=i=>Math.round(i).toLocaleString("en-US"),IM=()=>Math.floor(Math.random()*4294967296),Yd=(i,e)=>Kn(i)+" "+e+(i===1?"":"s"),Il='<svg viewBox="0 0 46 42" class="fr-ring" aria-hidden="true"><g fill="none" transform="rotate(25 22 21)" stroke-width="9"><ellipse cx="22" cy="21" rx="12" ry="16" stroke="#361655"/><ellipse cx="22" cy="21" rx="12" ry="16" stroke="#ff6739" stroke-width="6"/><ellipse cx="21" cy="20" rx="12" ry="16" stroke="#ffef67" stroke-width="3"/></g><path fill="white" d="M36 0l2 7 7 2-7 2-2 6-2-6-7-2 7-2z"/></svg>',Yt=(i,e,t="",n="")=>`<button type="button" data-fr="${i}" class="fr-btn ${t}" ${n}>${e}</button>`,Va=(i,e,t)=>Yt(i,ut(e,22),"fr-round",`aria-label="${t}" title="${t}"`),Ul={bomb:"POP!",trampoline:"BOING!",rocket:"SWOOSH!",rockets:"AFTERBURN!",charge:"SHOCKWAVE!",spring:"SECOND WIND!",save:"CHAIN SAVED!",dive:"SLAM!",wild:"FEVER CHARGE!"},Qr=i=>`<kbd>${i}</kbd>`,Wa=(i,e,t)=>`<div class="fr-stat"><small>${i}</small><strong data-stat="${t}">${e}</strong></div>`;function NM(i){const{root:e,save:t,commit:n}=i,s=t.settings,r=J=>J<1e7?Kn(J):Cn(J),o=J=>s.units==="m"?r(J)+" m":r(J/.3048)+" ft",a=J=>s.units==="m"?Kn(J*3.6)+" km/h":Kn(J/.44704)+" mph",c=sn(t),l=document.querySelector("#dialog"),u=new AbortController,f=(J,ve,Le)=>J.addEventListener(ve,Le,{signal:u.signal});e.innerHTML=`<section class="fr" aria-label="Disc Golf Frenzy">
 <canvas class="fr-field" aria-label="Pull the disc back, then flick forward to throw. Or hold Throw and release."></canvas>
 <canvas class="fr-trace" aria-hidden="true"></canvas>
 <div class="fr-interface"></div><div class="fr-shouts" aria-live="polite"></div></section>`;const h=e.firstElementChild,d=J=>h.querySelector(J),g=d(".fr-field"),b=d(".fr-trace"),m=d(".fr-interface"),p=d(".fr-shouts"),y=DM(g,s),x=I0(s),v=new Set,w=new Map;let M,_,C,E,T,D,z,q,K=0,B=0,P=0,I=!1,F=!1,L=0,N=21,W=.8,Q=!1,fe=null,j=0,ie=null,O=null,H=0,se=0,X=!1,Z=0,de=-1,Ce,k,le,ae=0,re=0,ce=0,ee=0,ne=!1,me=performance.now(),xe={};const pe={};function R(J,ve){const Le=xe[J];Le&&pe[J]!==ve&&(pe[J]=ve,Le.textContent=ve)}function S(){return`<div class="fr-tools">${Va("audio",s.muted?"VolumeX":"Volume2",s.muted?"Unmute":"Mute")}${M==="flight"?Va("pause","Pause","Pause"):Va("help","CircleHelp","How to play")}${M==="flight"?"":Va("settings","Settings","Settings")}</div>`}function V(){const J=(Le,$e)=>Le!==null&&$e>=Le,ve=ys.some(({id:Le})=>J(rc(Le,c.levels[Le]),c.bank))||si.some(({id:Le,price:$e})=>!c.owned.includes(Le)&&J($e,c.bank))||Tr.some(({id:Le})=>J(Zf(Le,c.powers[Le]),c.gems))||c.slots<Jf&&J(Qf(c.slots),c.gems);return Yt("garage",ut("Wrench",22)+" Garage"+(ve?"<i>!</i>":""),"fr-aqua fr-shop")}const Y=()=>`<div class="fr-bank" title="Coins">${no}<strong>${Cn(c.bank)}</strong></div>
     <div class="fr-bank" title="Gems">${Ys}<strong>${Cn(c.gems)}</strong></div>`;function ge(){const[J]=[...ys.map(({id:Le,name:$e})=>({name:$e,cost:rc(Le,c.levels[Le])})),...si.filter(({id:Le})=>!c.owned.includes(Le)).map(({name:Le,price:$e})=>({name:Le,cost:$e}))].filter(({cost:Le})=>Le!==null).sort((Le,$e)=>Le.cost-$e.cost);if(!J)return"";const ve=Math.min(1,c.bank/J.cost);return`<div class="fr-goal"><span>${ve<1?`${Cn(J.cost-c.bank)} coins to ${J.name}`:`You can afford ${J.name}!`}</span><div><i style="width:${ve*100}%"></i></div></div>`}function oe(){return'<h1 class="fr-title"><img src="./logo.webp" alt="Disc Golf Frenzy" draggable="false"></h1>'}function Ie(){return`<div class="fr-top">
     ${oe()}
     <div class="fr-side">${Y()}${S()}</div>
   </div>
   <div class="fr-prepare">
    ${V()}
    <div class="fr-launch-box">
     <div class="fr-guide" data-stat="message">Pull back and flick</div>
     ${Yt("launch",'<span data-stat="fire">THROW!</span>'+Qr("Space"),"fr-gold fr-launch",'aria-label="Hold and release to throw"')}
     <div class="fr-charge"><span></span><i></i></div>
    </div>
    <div class="fr-best">${Wa("Best journey",o(c.best.distance),"best")}
      <div class="fr-loft">${Yt("lower",ut("Minus",18),"fr-round",'aria-label="Throw lower"')}<small data-stat="sight"></small>${Yt("higher",ut("Plus",18),"fr-round",'aria-label="Throw higher"')}</div>
    </div>
   </div>`}const ye=["KeyE","KeyQ","KeyR"];let Re=[];function ke(){return Re=c.attached.map(es).filter(J=>J.active),`<div class="fr-top fr-air">
     <div class="fr-count">${Il}<strong data-stat="rings">0</strong><div class="fr-chain" hidden><b data-stat="combo"></b><i></i></div></div>
     <div class="fr-run-range">
       <small class="fr-label">Journey</small>
       <strong data-stat="distance"></strong>
       <small data-stat="speed"></small>
       <div class="fr-party" hidden><b>Rainbow fever</b><i></i></div>
       <div class="fr-warp" hidden>
         <div><b data-stat="jump"></b> · <span data-stat="range"></span></div>
         <b data-stat="trick"></b>
       </div>
     </div>
     <div class="fr-side"><div class="fr-bank">${no}<strong data-stat="coins"></strong></div>${_.powers.warp?`<div class="fr-bank" title="Gems">${Ys}<strong data-stat="gems"></strong></div>`:""}${S()}</div>
   </div>
   <div class="fr-drive">
     <div class="fr-steer">
       ${Yt("left",ut("ChevronLeft",36),"",'aria-label="Steer left"')}
       ${Yt("right",ut("ChevronRight",36),"",'aria-label="Steer right"')}
     </div>
     <div class="fr-thrust">
       <div class="fr-powers">
         ${Re.map(({id:J,name:ve,icon:Le},$e)=>Yt("use-"+J,`${ut(Le,24)}<span data-stat="use-${J}"></span>${Qr(ye[$e].slice(3))}`,"fr-purple fr-use",`aria-label="Use ${ve}"`)).join("")}
         ${Yt("use-fever",ut("Rainbow",24)+'<span data-stat="use-fever"></span>'+Qr("F"),"fr-purple fr-use fr-rainbow",'aria-label="Use Rainbow Fever"')}
       </div>
       ${Yt("slam",ut("ArrowDown",28)+'<span data-stat="slam">Slam</span>'+Qr("S"),"fr-pink fr-slam")}
       ${Yt("boost",ut("Zap",25)+"<span>Boost</span>"+Qr("Space")+'<div class="fr-fuel"><i></i></div>',"fr-aqua fr-boost")}
     </div>
   </div>`}function we(J){const ve=Math.max(Ht(J),Ht(ao(c.best.distance))),Le=ln[Ht(J)+1];return`<div class="fr-journey"><p>You reached <b>${ln[Ht(J)].name}</b>${Le?` · Next: <b>${ve>Ht(J)?Le.name:"???"}</b> at ${o(Le.feet*.3048)}`:""}</p>
      <div style="--at:${Math.min(1,J/Fn)}">${ln.map(($e,Ve)=>`<i class="${Ve<=J?"on":Ve<=ve?"seen":""}"></i>`).join("")}</div></div>`}function Ee(){const ve=Ht(_.depth)>Ht(ao(Ce)),Le=Ve=>C.records.includes(Ve)?"<i>NEW BEST</i>":"",$e=_.jumps?Yd(_.jumps,"wormhole"):`${Yd(_.bounces,"bounce")} · ${o(_.peak)} high`;return`<div class="fr-top">${oe()}<div class="fr-side">${Y()}${S()}</div></div>
     <div class="fr-results"><section class="fr-bill">
       <div class="fr-finish">${ve?"NEW LAND!":C.records.length?"NEW RECORD!":"NICE THROW!"}</div>
       <h2><small>Journey ${C.records.includes("distance")?"· New best":""}</small><span data-stat="reach">${o(_.distance)}</span></h2>
       ${we(_.depth)}
       <div class="fr-totals">
          <div>${ut("Trophy",23)}${Wa("Score",Kn(_.score),"score")}${Le("score")}</div>
          <div>${Il}${Wa("Hoops",Kn(_.hoops),"hoops")}${Le("hoops")}</div>
          <div>${ut("Zap",25)}${Wa("Best chain","×"+_.maxCombo,"chain")}${Le("combo")}</div>
       </div>
       <div class="fr-details">${_.time.toFixed(1)} s · ${$e} · <span>Peak ${a(_.peakSpeed)}</span></div>
       <div class="fr-earned"><span>${no} +${Cn(C.earned)}</span>${C.gems?`<span class="gem">${Ys} +${Kn(C.gems)}</span>`:""}${C.fevers?`<span class="wild">${ut("Rainbow",24)} +${Kn(C.fevers)}</span>`:""}</div>
       ${ge()}
       <div class="fr-again">${Yt("again",ut("RotateCcw")+" Same track","fr-light",'title="Same track"')}${Yt("new",ut("Disc3",24)+" Throw again","fr-gold")}</div>
       ${V()}
     </section></div>`}function He(){h.dataset.phase=M,le=f0(t),m.innerHTML=M==="over"?Ee():M==="flight"?ke():Ie(),xe=Object.fromEntries([...m.querySelectorAll("[data-stat]")].map(J=>[J.dataset.stat,J]));for(const J of Object.keys(pe))delete pe[J];if(M==="flight"){xe.chain=d(".fr-chain"),xe.chainTime=d(".fr-chain i"),xe.fuel=d(".fr-fuel i"),xe.warp=d(".fr-warp"),xe.party=d(".fr-party"),xe.feverBtn=d("[data-fr=use-fever]"),xe.partyTime=d(".fr-party i"),xe.slamBtn=d(".fr-slam"),xe.boostBtn=d(".fr-boost");for(const{id:J}of Re)xe["btn-"+J]=d(`[data-fr=use-${J}]`)}else M!=="over"&&(xe.chargeFill=d(".fr-charge span"),Be(L,N));G()}function Be(J,ve){L=yi(J,-16,16),N=yi(ve,8,46),R("sight",`Loft ${Math.round(N)}° · Aim ${Math.round(L)}°`)}function De(J){if(_.gate||_.warp)return"In transit";if(J==="warp"){const ve=Ol(_.jumps);if(_.gems<ve)return`Need ${ve} ${ve===1?"gem":"gems"}`;if(!ip(_))return"Fly a little farther"}else if(J==="fever"){if(_.feversSpent||_.fever)return"One Fever per throw";if(!_.fevers)return"No charges left"}else{if(_.fever)return"Wait for Fever to end";if(J==="rockets"&&_.rocket)return"Already burning";if(!_.uses[J])return"All used up"}return""}function Ye(J,ve,Le){const $e=De(ve);J.title!==$e&&(J.title=$e,J.setAttribute("aria-disabled",String(!!$e))),J.classList.toggle("empty",!!$e&&!Le),J.classList.toggle("on",!!Le)}function G(){if(M==="charging"||M==="ready"){const Ve=Math.round(W*100);xe.chargeFill.style.width=Ve+"%",R("fire",M==="charging"?Ve>=98?"PERFECT!":Ve+"%":Oe()?"THROW!":"LOADING");return}if(M!=="flight")return;R("rings",Kn(_.hoops)),R("coins",Cn(_.coins)),R("distance",o(_.distance));const J=_.warp,ve=J||_.jumps>0&&_.speed===0&&!_.done;xe.distance.classList.toggle("long",_.distance>30479.9),R("speed",ve?"IN WARP":`DISC · ${a(_.speed)}`),xe.warp.hidden=!J,J&&(R("jump",J.type==="supernova"?"Supernova ×1.5":"Wormhole"),R("range",ln[Ht(_.depth)].name),R("trick",J.extra?"Slingshot! +50%":J.progress>.73?"Back to the track!":$f(J.progress)?"Boost now! +50%":"Hold boost for +50%"),xe.warp.classList.toggle("hit",!!J.extra)),xe.chain.hidden=_.combo<2,R("combo","×"+_.combo),xe.chain.classList.toggle("recovering",_.recovering);const Le=_.recovering?6:4;xe.chainTime.style.transform="scaleX("+yi(_.comboTime/Le,0,1)+")",R("gems",Cn(_.gems));const{fever:$e}=_;ae=$e?Math.max(ae,$e):0,xe.party.hidden=!$e||!!J,$e&&(xe.partyTime.style.transform=`scaleX(${$e/ae})`),xe.feverBtn.hidden=!$e&&!_.fevers,Ye(xe.feverBtn,"fever",$e),R("use-fever",$e?$e.toFixed(1)+"s":_.feversSpent?"Used":"×"+Cn(_.fevers));for(const{id:Ve}of Re){const A=xe["btn-"+Ve],$=Ve==="warp"&&(_.gate||J),ue=Ve==="rockets"&&_.rocket>0;Ye(A,Ve,$||ue&&!$e);let he="×"+_.uses[Ve];Ve==="warp"?he=$?"···":Ol(_.jumps)+(Kf(_.wormholes+_.jumps)===1?" ×1.5":""):ue&&!$e&&(he=_.rocket.toFixed(1)+"s"),R("use-"+Ve,he)}xe.slamBtn.classList.toggle("empty",!!J||!!_.gate||!!$e||!_.diveReady),xe.boostBtn.classList.toggle("empty",!J&&(!!$e||_.fuel<=0)),xe.boostBtn.classList.toggle("on",_.boosting||!!J?.extra),xe.slamBtn.classList.toggle("on",_.diving),R("slam",_.diveReady||_.diving?"Slam":_.diveCooldown?_.diveCooldown.toFixed(1)+"s":"Slam"),xe.fuel.style.transform="scaleX("+_.fuel/100+")"}function Se(J,ve="",Le="hoop",$e=1){const Ve=document.createElement("div");Ve.className="fr-pop "+Le,Ve.style.setProperty("--at",ee++%2===0?"28%":"72%"),Ve.style.setProperty("--size",1+Math.min($e-1,9)*.09);const A=document.createElement("b");if(A.textContent=J,Ve.append(A),ve){const $=document.createElement("span");$.textContent=ve,Ve.append($)}for(Ve.dataset.until=K+.87,p.append(Ve);p.children.length>1;)p.firstChild.remove()}function Pe(){for(;P<_.events.length;){const ve=_.events[P++],Le=ve.type==="box"?ve.extra:ve.type,$e=ve.points?"+"+Kn(ve.points):"";Le==="hoop"?ve.combo>=2&&Se(ve.combo%5?"×"+ve.combo:ve.combo+" IN A ROW!",$e,"chain",ve.combo):Le==="gem"?Se("GEM!","+1",Le):Le==="save"?Se(Ul.save,"Next hoop +200",Le):Le==="bounce"&&ve.extra&&ve.extra!=="fever"?Se(ve.extra==="skip"?"SKIP SHOT!":"REBOUND!",$e,"slam"):Ul[Le]&&Le!=="dive"&&Se(Ul[Le],$e,Le),["hoop","bomb","rocket","gate","gem","box","trampoline","rockets","charge","spring","fever","wild"].includes(ve.type)&&(ce=K+.17)}const J=Ht(_.depth);if(J!==k){k=J;const ve=J>Ht(ao(Ce));_.warp||Se(ln[J].name,ve?"NEW LAND DISCOVERED!":"","zone"),ve&&(ce=K+.5)}else!_.warp&&!ne&&Ce>0&&_.distance>Ce&&(ne=!0,Se("NEW BEST!",o(_.distance),"zone"));h.classList.toggle("fr-warping",!!_.warp),h.classList.toggle("fr-fever",_.fever>0&&!_.warp),h.classList.toggle("fr-hot",K<ce||_.boosting||!!_.gate)}function Ue(J){if(_.gate||_.warp||(J==="fever"?!_.fevers&&!_.fever:!_.powers[J]))return;const ve=De(J);if(ve)return Se(J==="fever"?"RAINBOW FEVER":es(J).name,ve,"gem");fe=J}function Me(){w.clear(),v.clear(),X=Q=!1,fe=ie=null,b.hidden=!0,re=0,H=se=0,z=null,O=null}function be(J=!0){Me(),M="ready",J&&(E=IM(),L=0,N=21),W=.8,Ce=c.best.distance,_=Pc({seed:E,...Lc(t),angle:N,aim:L,power:W,flick:j}),C=null,k=P=B=ee=ce=0,ne=!1,h.classList.remove("fr-hot","fr-warping","fr-fever"),p.replaceChildren(),He()}const Oe=()=>"shown"in g.dataset;function qe(J){M!=="ready"||I||l.open||!Oe()||(M="charging",h.dataset.phase=M,q=performance.now(),z=J,G())}function lt(){const J=(performance.now()-q)/1e3;return J<.56?.8+.2*J/.56:J<.8?1:.74+.26*Math.cos((J-.8)*Math.PI*1.28)}function et(){M==="charging"&&(M="ready",h.dataset.phase=M,W=.8,z=ie=null,b.hidden=!0,G())}function tt(J){if(!(M!=="charging"||J!==z||I||l.open)){if(j=0,J!=="swing")W=lt();else{const ve=k0(ie);if(!ve)return et();W=Math.max(.35,ve.power),j=ve.releaseKind==="Flick"?yi((ve.spinFactor-.8)/.4,0,1):0,L=yi(L+ve.timing*9,-16,16)}_=Pc({seed:E,...Lc(t),angle:N,aim:L,power:W,flick:j}),Me(),M="flight",j>.85&&Se("CLEAN FLICK!","","zone"),B=0,me=performance.now(),He()}}function pt(){M="over",C=x0(t,_),n(),Me(),h.classList.remove("fr-hot","fr-warping","fr-fever"),p.replaceChildren(),He()}function fi(){n(),M==="ready"&&(_=Pc({seed:E,...Lc(t),angle:N,aim:L,power:W,flick:j})),He()}function wn(){const J=M==="flight",ve=i.modal(J?"Run paused":"How to play",`
     <div class="fr-info">
       <p><b>One throw. Go as far as you can.</b> Grab the disc, pull back for power and flick forward. A straight, fast flick adds speed. You can also hold Throw or Space and let go at full charge. Arrow keys set loft and aim.</p>
       <p>${Il}<span><b>Chain the hoops.</b> Steer with the arrows, A/D or a drag. Each hoop refills fuel. Miss one and the chain resets.</span></p>
       <p>${ut("Orbit",36)}<span><b>Journey</b> tracks progress through the lands, including wormhole skips. <b>Disc</b> shows your speed along the track.</span></p>
       <p>${ut("Zap",36)}<span><b>Hold Boost</b> or Space to climb. Press <b>Slam</b> or S to dive for a rebound. Land on bounce pads and poppers, and fly through blue swooshes.</span></p>
       <p>${no}<span><b>Coins</b> buy discs and upgrades. Rarer discs multiply every coin you earn.</span></p>
       <p>${Ys}<span><b>Gems</b> unlock powers and styles. Use E, Q or R for equipped powers. Press F or tap the rainbow to spend one Fever charge per throw.</span></p>
       <small>Gamepad · Left stick aims and steers. A throws and boosts. B slams. Y, X and RB use powers. Start pauses.</small>
     </div>
     <div class="dialog-footer">${J?Yt("exit","Give up","fr-light"):""}${Yt("resume",J?"Resume":"Got it","fr-gold")}</div>`);ve.querySelector("[data-fr=resume]").onclick=i.close;const Le=ve.querySelector("[data-fr=exit]");Le&&(Le.onclick=()=>{i.close(),be(!1)})}function kr(){const J=(Ve,A)=>`<label>${A}<input type="range" min="0" max="100" step="5" data-set="${Ve}" value="${s[Ve]*100}"></label>`,ve=(Ve,A,$)=>`<label>${A}<select data-set="${Ve}">${$.map(([ue,he])=>`<option value="${ue}" ${s[Ve]===ue?"selected":""}>${he}</option>`).join("")}</select></label>`,Le=(Ve,A)=>`<label>${A}<input type="checkbox" data-set="${Ve}" ${s[Ve]?"checked":""}></label>`,$e=i.modal("Settings",`<div class="fr-settings">
        ${J("music","Music")}${J("sfx","Sound effects")}
        ${ve("units","Units",[["ft","Feet and mph"],["m","Meters and km/h"]])}
        ${ve("quality","Graphics",[["high","High"],["low","Low"]])}
        ${Le("reduced","Reduce motion")}
        <small>Graphics change the next time you open the game.</small>
      </div>
      <div class="dialog-footer">${Yt("resume","Done","fr-gold")}</div>`);$e.querySelector("[data-fr=resume]").onclick=i.close;for(const Ve of $e.querySelectorAll("[data-set]"))Ve.onchange=()=>{const{set:A}=Ve.dataset;s[A]=Ve.type==="checkbox"?Ve.checked:Ve.type==="range"?Ve.value/100:Ve.value,i.applySettings(),n(),A==="units"&&He()}}function Di(J="help"){I||l.open||(et(),Me(),I=!0,x.pause(),Uu("pause"),J==="garage"?P0(i,fi):J==="settings"?kr():wn())}f(l,"close",()=>{!I||l.open||F||(I=!1,Me(),me=performance.now(),Uu("arcade"))});function $o(){s.muted=!s.muted,Pm(s),n();const J=d("[data-fr=audio]");J.innerHTML=ut(s.muted?"VolumeX":"Volume2",22),J.title=s.muted?"Unmute":"Mute",J.setAttribute("aria-label",J.title)}function Ss(J){switch(J){case"help":case"pause":case"garage":case"settings":Di(J);break;case"audio":$o();break;case"again":be(!1);break;case"new":be();break}}f(h,"click",J=>{const ve=J.target.closest("[data-fr]")?.dataset.fr;!ve||I||l.open||(ve==="launch"&&J.detail===0?(qe("assist"),tt("assist")):ve==="slam"&&J.detail===0?Q=!0:ve.startsWith("use-")?Ue(ve.slice(4)):ve==="lower"||ve==="higher"?Be(L,N+(ve==="higher"?3:-3)):ve==="boost"&&J.detail===0?re=_.time+.1:Ss(ve))}),f(h,"pointerdown",J=>{if(J.button!==0||I||l.open)return;const ve=J.target.closest("[data-fr]")?.dataset.fr,Le=J.pointerId;J.target===g&&M==="ready"&&!ie&&Oe()?(ie=L0(J.clientX,J.clientY,J.timeStamp,g.clientHeight,.8),ie.id=Le,g.setPointerCapture(Le),qe("swing"),b.hidden=!1,qu(b,ie)):J.target===g&&!O&&M==="flight"?(O={id:Le,x:J.clientX,steer:0},g.setPointerCapture(Le)):["launch","left","right","boost","slam"].includes(ve)&&(J.target.closest("button").setPointerCapture(Le),w.set(Le,ve),ve==="launch"&&qe(Le),ve==="slam"&&(Q=!0),ve==="boost"&&(re=_.time+.1))}),f(h,"pointermove",J=>{if(ie?.id===J.pointerId){for(const ve of J.getCoalescedEvents?.()??[J])ju(ie,ve.clientX,ve.clientY,ve.timeStamp);W=Math.max(.35,ie.power),qu(b,ie)}O?.id===J.pointerId&&(O.steer=yi((J.clientX-O.x)/Math.min(92,g.clientWidth*.16),-1,1))});for(const J of["pointerup","pointercancel","lostpointercapture"])f(h,J,ve=>{const Le=ve.pointerId;Le===O?.id&&(O=null),Le===ie?.id&&(J==="pointerup"?(ju(ie,ve.clientX,ve.clientY,ve.timeStamp),tt("swing")):et(),b.hidden=!0,ie=null),w.delete(Le),z===Le&&(J==="pointerup"?tt(Le):et())});const Ko=new Set(["Space","Enter","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","KeyA","KeyD","KeyS","KeyW","KeyR","KeyG","KeyE","KeyF","KeyQ","Escape","ShiftLeft","ShiftRight"]);f(window,"keydown",J=>{if(J.altKey||J.ctrlKey||J.metaKey||l.open||I||!Ko.has(J.code)||J.target.matches("button:focus-visible")&&J.code==="Enter"||J.target.matches("input")&&J.code.startsWith("Arrow")||(J.preventDefault(),J.repeat))return;const ve=J.code;if(v.add(ve),M==="flight"&&["Space","KeyW","ArrowUp"].includes(ve)&&(re=_.time+.1),ve==="Escape")M==="charging"?et():M==="flight"&&Di();else if(M==="over"&&["Space","Enter","KeyR"].includes(ve))be(ve!=="KeyR");else if(M!=="flight"&&ve==="KeyG")Di("garage");else if(ve==="Enter"||ve==="Space")qe(ve);else if(M==="flight"&&["KeyS","ShiftLeft","ShiftRight","ArrowDown"].includes(ve))Q=!0;else if(M==="flight"&&ve==="KeyF")Ue("fever");else if(M==="flight"&&ye.includes(ve)){const Le=Re[ye.indexOf(ve)];Le&&Ue(Le.id)}}),f(window,"keyup",J=>{v.delete(J.code),tt(J.code)});function Ii(){et(),Me(),M==="flight"&&!I&&Di()}f(window,"blur",Ii),f(document,"visibilitychange",()=>{document.hidden&&Ii()}),f(g,"webglcontextlost",J=>{J.preventDefault(),Ii(),i.toast("Graphics interrupted. Reload to restart Frenzy.")});function Yo(){try{D=Array.from(navigator.getGamepads?.()||[]).find(Ve=>Ve?.mapping==="standard")}catch{D=null}if(!D){z==="pad"&&et(),de=-1,H=se=0,X=!1;return}let J=0;for(let Ve=0;Ve<16;Ve++)D.buttons[Ve]?.pressed&&(J|=1<<Ve);const ve=D.index===de?J&~Z:0,Le=Z&~J;if(Z=J,de=D.index,l.open||I){ve&514?i.close():ve&1&&l.querySelector("[data-fr=resume]")?.click();return}const $e=Ve=>Math.abs(Ve)>.19?Ve:0;if(H=$e(D.axes[0])||+!!(J&32768)-+!!(J&16384),se=-$e(D.axes[1]),ve&512)return Di();if(M==="over"&&ve&3){be(!!(ve&1));return}ve&1&&qe("pad"),Le&1&&tt("pad"),X=!!(J&1),M==="flight"&&ve&2&&(Q=!0),M==="flight"&&ve&16&&Ue("fever"),M==="flight"&&[8,4,32].forEach((Ve,A)=>{const $=ve&Ve&&Re[A];$&&Ue($.id)})}const Ui=(...J)=>J.some(ve=>v.has(ve));function Jo(J){if(F)return;const ve=yi((J-me)/1e3,0,.12);if(me=J,Yo(),!I&&!l.open){K+=ve;const Le=Array.from(w.values()),$e=Ui("KeyA","ArrowLeft")||Le.includes("left"),Ve=Ui("KeyD","ArrowRight")||Le.includes("right"),A=yi(Number(Ve)-Number($e)+H+(O?.steer||0),-1,1);if(M==="flight"){const ue=Ui("Space","KeyW","ArrowUp")||Le.includes("boost")||X;for(B+=ve;B>=At&&!_.done;)fp(_,{steer:A,boost:ue||_.time<re,dive:Q,use:fe}),Q=!1,fe=null,B-=At;Pe(),_.done&&pt()}else if(M!=="over"){const ue=Number(Ui("KeyW","ArrowUp"))-Number(Ui("KeyS","ArrowDown"))+se;(A||ue)&&Be(L+A*ve*22,N+ue*ve*28),M==="charging"&&!ie&&(W=lt())}for(;p.firstChild&&+p.firstChild.dataset.until<=K;)p.firstChild.remove();G();const $={run:_,dt:ve,clock:K,phase:M,angle:N,aim:L,power:W,...le,draw:ie?ie.draw:M==="charging"?yi((W-.35)/.65,0,1):0,snap:ie?.snap??0,objects:_.objects};x.update($),y.draw($)}T=requestAnimationFrame(Jo)}return be(),T=requestAnimationFrame(Jo),()=>{F=!0,u.abort(),cancelAnimationFrame(T),x.dispose(),y.dispose()}}export{NM as playArcade};
