import{i as mt,f as Gp,s as nu,u as Vp}from"./index-D9ntKN21.js";const sn=[{id:"course",name:"Home Course",feet:0},{id:"forest",name:"Deep Forest",feet:2e3},{id:"canyon",name:"Red Canyon",feet:1e4},{id:"glacier",name:"The Glacier",feet:5e4},{id:"volcano",name:"Fire Mountain",feet:25e4},{id:"storm",name:"Storm Coast",feet:1e6},{id:"clouds",name:"Above the Clouds",feet:5e6},{id:"orbit",name:"Leaving Earth",feet:25e6},{id:"belt",name:"Asteroid Run",feet:15e7},{id:"nebula",name:"The Nebula",feet:1e9},{id:"fourth",name:"The 4th Dimension",feet:1e10},{id:"singularity",name:"The Singularity",feet:2e11}],dn=sn.length-1,$r=850,bd=.3048,Bt=i=>Math.min(dn,Math.max(0,Math.floor(i)));function Wp(i){const e=Bt(i),t=sn[e].feet,n=i-e;if(!e)return sn[1].feet*n;const s=e===dn?8:sn[e+1].feet/t;return t*s**n}const qp=i=>Wp(i)*bd;function Or(i){const e=Math.max(0,i/bd);let t=dn;for(;t&&sn[t].feet>e;)t--;if(!t)return e/sn[1].feet;const n=t===dn?8:sn[t+1].feet/sn[t].feet;return t+Math.log(e/sn[t].feet)/Math.log(n)}const xd=[0,.3,.4,.5,.6,.7,.8,.9,1],jp=i=>Math.min(xd.length-1,Math.max(0,Math.trunc(i)||0)),_d=(i,e=0)=>xd[jp(i)]*.6**e,pf=i=>i>=.32&&i<=.73,sl=i=>2**i,Xp=180,$p=34,iu=8,mf=i=>iu-i%iu;function rl(i){return!!i.powers.warp&&!i.gate&&!i.warp&&!i.grounded&&!i.done&&i.time>.7&&i.vz>9&&i.z>=i.nextGate}function Kp(i){const e=sl(i.jumps);if(!rl(i)||i.gems<e)return!1;i.gems-=e,i.gemsSpent+=e,i.gate={x:Math.max(-7,Math.min(7,i.x+i.vx*.3)),y:Math.max(6,Math.min(13,i.y+1)),z:i.z+$p,from:i.z,time:i.time},i.diving=i.boosting=!1;for(const t of i.objects)Math.abs(t.z-i.gate.z)<11&&(t.hit=!0);return e}function Yp(i){const e=i.gate;i.vz=Math.max(i.vz,34);const t=Math.max(1/120,(e.z-i.z)/i.vz),n=Math.min(1,.05+((i.z-e.from)/(e.z-e.from))**2);i.vx+=((e.x-i.x)/t-i.vx)*n,i.vy+=((e.y-i.y)/t-i.vy)*n}function Jp(i){const e=i.powers.warp,t=mf(i.wormholes+i.jumps)===1?"supernova":"wormhole";return i.warp={progress:0,elapsed:0,duration:i.jumps===0?1.65:1.4,type:t,tier:e,skip:_d(e,i.jumps)*(t==="supernova"?1.5:1),extra:0,boostAt:null},i.gate=null,i.jumps++,i.nextGate=i.z+Xp,i.boosting=!1,t}const su=i=>i*i*(3-2*i);function Zp(i,e,t){const n=i.warp;n.elapsed+=e;const s=Math.min(1,n.elapsed/n.duration);n.progress=s,t&&n.boostAt===null&&pf(s)&&(n.boostAt=s,n.extra=n.skip*.5,i.slingshots++);const r=n.boostAt===null?0:(s-n.boostAt)/(1-n.boostAt),a=i.z*i.rate/$r+i.warpDepth+n.skip*su(s)+n.extra*su(r);return s<1||(i.warpDepth+=n.skip+n.extra,i.warp=null,i.vz=Math.min(i.speedLimit,i.vz+2+n.tier*.32+(n.extra?3:0)),i.vx*=.3,i.vy=Math.min(4,6-i.y*.36),i.fuel=Math.min(100,i.fuel+(n.extra?10:4))),a}function al(i){const e=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296;for(let t=0;t<4;t++)e();return e}const Qp=[[[0,8],[4,11,-7,9],[7,12,-6,7],[3,8]],[[0,7],[4,6,-6,11],[3,5.5,-7,13],[-2,6]],[[0,7],[4,8,-5,15],[1,10,-6,17],[-3,9]],[[0,8],[2,12,-6,6],[3,16,-5,7],[1,12]],[[0,8],[-4,9,6,13],[0,8,8,15],[4,6]],[[0,8],[2,7,4,18],[5,7,6,21],[4,8]]],ol=i=>i()<.5?-1:1;function ru(i,e){const t=Math.floor(e/4),n=e%4,s=al(i^Math.imul(t,2654435761)),r=ol(s);if(!t)return[{x:0,y:8,r:4.3},{x:r*(1+s()),y:9,r:4.2},{x:r*(2.2+s()),y:10,r:4.2},{x:r*1.6,y:10,r:4.3}][n];const a=Math.floor(e*js/300)%3,o=Math.floor(al(i^Math.imul(Math.floor(t/3)+1,668265261))()*3),c=(t+o)%3+(s()<.5?0:3),[l,u,f,h]=Qp[c][n],d=a===2?1.4:0,m=(s()+n/2)%1<.42;return{x:r*l||0,y:u+d,r:u<=6?3.6:3.9+s()*.5,wing:f===void 0||!m?null:[r*f,h+d]}}const js=36,Qo=17,em=.002;function tm(i,e,t){const n=al(e^Math.imul(t+1,2246822507)),s=t*js,r=ru(e,t),a=t?ru(e,t-1):{x:0,y:3.6},o=[],c=(l,u,f,h,d)=>o.push({type:l,x:u,y:f,z:s+h,r:d,row:t,hit:!1});if(c("hoop",r.x,r.y,Qo,r.r),r.wing&&c("hoop",...r.wing,Qo,3.7),t===2||t===3)for(const l of t===2?[-1,13.5]:[-8,6.5])c("trampoline",ol(n)*.6,1.2,l,3.2);else if(t){const l=ol(n),u=-2+n()*4;if(t>5&&n()<em){const f=-Math.sign(r.x+a.x||l);c("gem",f*(4.5+n()*3.5),6.5+n()*4.5,u,2)}else if(t===1||n()<.56){const f=t===1||n()<.5,h=l*(t===1?1.5:1.8+n()*6.5);c(f?"trampoline":"bomb",h,f?1.2:2.1,u,f?2.9:2.5)}else{const f=n()<.6,h=f?(r.x+a.x)*.5:l*(5+n()*4),d=f?Math.max(8,(r.y+a.y)*.5+1):8+n()*7;c("rocket",h,d,u,2.3)}}if(t&&n()<.5){const[l,u]=r.wing&&n()<.5?r.wing:[r.x,r.y];for(const f of[4.5,7.5,10.5]){const h=(f+js-Qo)/js,d=a.x+(l-a.x)*h,m=a.y+(u-a.y)*h+Math.sin(Math.PI*h);o.some(v=>Math.hypot(d-v.x,m-v.y,f+s-v.z)<v.r+1.05)||c("coin",d,m,f,1)}}o.sort((l,u)=>l.z-u.z),o.forEach((l,u)=>{l.id=t*16+u+1,i.push(l)})}function yd(i){const e=i.objects??=[],t=i.z-24;let n=Math.max(i.nextRow??0,Math.floor(t/js));for(;n*js<=i.z+195;)tm(e,i.seed,n++);i.nextRow=n;let s=0;for(;s<e.length&&e[s].z<t;)s++;return s&&e.splice(0,s),e}const Kn=[{id:"basic",name:"Basic",rarity:"Common",price:0,coins:1,stats:{speed:5,glide:5,bounce:5,steer:5},description:"Plain white plastic. Everyone starts here.",color:"#dfe8f5"},{id:"swirl",name:"Swirl",rarity:"Common",price:500,coins:1.1,stats:{speed:5,glide:5,bounce:8,steer:5},description:"Two plastics poured together. Lively off the deck.",color:"#ff6a2e"},{id:"dye",name:"Tie-Dye",rarity:"Uncommon",price:1500,coins:1.2,stats:{speed:5,glide:8,bounce:5,steer:6},description:"Hand-dyed and light, so it floats.",color:"#ff5fb0"},{id:"glow",name:"Glow",rarity:"Uncommon",price:5e3,coins:1.35,stats:{speed:6,glide:6,bounce:6,steer:8},description:"Soft glow plastic that answers quickly.",color:"#4dffa0"},{id:"carbon",name:"Carbon",rarity:"Rare",price:12e3,coins:1.5,stats:{speed:7,glide:4,bounce:10,steer:6},description:"Woven carbon. Stiff, quick and bouncy.",color:"#ff7a33"},{id:"ice",name:"Ice",rarity:"Rare",price:3e4,coins:1.75,stats:{speed:9,glide:5,bounce:6,steer:6},description:"Clear, cold and very fast.",color:"#8fe4ff"},{id:"chrome",name:"Chrome",rarity:"Epic",price:75e3,coins:2,stats:{speed:7,glide:9,bounce:5,steer:8},description:"A flying mirror with a long glide.",color:"#d5e6ff"},{id:"holo",name:"Hologram",rarity:"Epic",price:2e5,coins:2.5,stats:{speed:7,glide:7,bounce:8,steer:7},description:"Shifts colour as it turns.",color:"#b58cff"},{id:"gold",name:"Gold",rarity:"Legendary",price:5e5,coins:3,stats:{speed:8,glide:7,bounce:7,steer:10},description:"Solid gold, perfectly balanced.",color:"#ffc83d"},{id:"magma",name:"Magma",rarity:"Legendary",price:125e4,coins:3.5,stats:{speed:10,glide:5,bounce:10,steer:7},description:"A crust of rock over something molten.",color:"#ff5a1f"},{id:"galaxy",name:"Galaxy",rarity:"Mythic",price:3e6,coins:4.25,stats:{speed:9,glide:10,bounce:7,steer:8},description:"Stars turning deep inside the plate.",color:"#8a6bff"},{id:"eclipse",name:"Eclipse",rarity:"Secret",price:1e7,coins:5,stats:{speed:10,glide:10,bounce:10,steer:10},description:"A black sun with its edge on fire.",color:"#ff9a3d"}],nm={stock:"basic",donut:"swirl",vinyl:"dye",pizza:"glow",tire:"carbon",saw:"ice",ufo:"chrome",gold:"holo",shark:"gold",meteor:"magma",halo:"galaxy",void:"eclipse"},Kr={Common:"#c3cad9",Uncommon:"#56dd6b",Rare:"#3ea6ff",Epic:"#b25cff",Legendary:"#ffb51f",Mythic:"#ff4d6d",Limited:"#27e0d0",Secret:"#ff7af6",Signature:"#7df9ff"},wd=i=>Kn.find(e=>e.id===i)??Kn[0],ur=[{id:"warp",icon:"Orbit",name:"Warp Drive",rarity:"Signature",active:!0,prices:[5,15,30,60,100,160,240,350],description:"Spend a gem in flight to open a wormhole.",color:"#a04dff"},{id:"rockets",icon:"Flame",name:"Afterburn",rarity:"Rare",active:!0,prices:[25,50,100],description:"Burn hard for two seconds.",levels:["1 burn a run","2 burns a run","3 burns a run"],color:"#ff5a3c"},{id:"charge",icon:"Waves",name:"Shockwave",rarity:"Uncommon",active:!0,prices:[15,35,70],description:"A blast that kicks you back into the sky.",levels:["1 blast a run","2 blasts a run","3 blasts a run"],color:"#ffb02e"},{id:"wings",icon:"Feather",name:"Featherweight",rarity:"Common",prices:[10,25,50],description:"Fall slower and carry farther.",levels:["12% slower fall","24% slower fall","36% slower fall"],color:"#4de3ff"},{id:"spring",icon:"ChevronsUp",name:"Second Wind",rarity:"Epic",prices:[40,80,140],description:"Springs you back up when you would have stopped.",levels:["1 rescue a run","1 big rescue","2 big rescues"],color:"#5dffa6"},{id:"wingmen",icon:"CircleDot",name:"Wingmen",rarity:"Rare",prices:[25,50,100],description:"Two small discs fly beside you and widen your reach.",levels:["Small reach","Medium reach","Huge reach"],color:"#ff86d3"},{id:"gyro",icon:"RefreshCw",name:"Steady Spin",rarity:"Uncommon",prices:[15,35,70],description:"Keeps your chain alive when you miss a hoop.",levels:["1 save a run","2 saves a run","3 saves a run"],color:"#7f9bff"},{id:"lucky",icon:"Coins",name:"Payday",rarity:"Legendary",prices:[60,120,200],description:"Every run pays extra coins.",levels:["+20% coins","+35% coins","+50% coins"],color:"#ffe14a"}],Md=[30,90],Wi=i=>ur.find(e=>e.id===i),im=[{gems:50,robux:49},{gems:160,robux:129},{gems:450,robux:299},{gems:1200,robux:699}],At=1/120,ya=Math.PI/180,Sd=.65,au=13,Ht=(i,e,t)=>Math.max(e,Math.min(i,t)),Yt=i=>i*i,Lr={launch:40,bounce:10,boost:10,magnet:10},sm=i=>1+.11*i,rm=(i,e)=>Ht(Math.trunc(i||0),0,e),wa=i=>i<=At+1e-9?0:i-At,Td=i=>i.levels.bounce+(i.stats.bounce-5)*.8;function Ed({levels:i,stats:e,flick:t},n,s,r){r=Ht(r,0,1),n=Ht(n,8,46),s=Ht(s,-16,16);const a=(32.7+i.launch*.32+(e.speed-5)*1.1)*(.65+.35*r)*(1+.06*Ht(t,0,1)),o=a*Math.cos(n*ya);return{power:r,angle:n,aim:s,x:0,y:3.6,z:0,vx:o*Math.sin(s*ya),vy:a*Math.sin(n*ya),vz:o*Math.cos(s*ya)}}function ec({seed:i=1,levels:e={},powers:t={},ride:n="basic",angle:s=21,aim:r=0,power:a=1,flick:o=0,gems:c=0,wormholes:l=0}={}){e=Object.fromEntries(Object.entries(Lr).map(([d,m])=>[d,rm(e[d],m)]));const{id:u,stats:f}=wd(n);t=Object.fromEntries(ur.filter(d=>t[d.id]>0).map(d=>[d.id,Ht(Math.trunc(t[d.id]),1,d.prices.length)]));const h={seed:i>>>0,ride:u,stats:f,levels:e,powers:t,uses:{rockets:t.rockets??0,charge:t.charge??0,spring:t.spring?Math.max(1,t.spring-1):0,gyro:t.gyro??0},useHeld:null,flick:o,...Ed({levels:e,stats:f,flick:o},s,r,a),rate:sm(e.launch),depth:0,warpDepth:0,speed:0,speedLimit:60+e.launch*.4+(f.speed-5),warp:null,jumps:0,slingshots:0,distance:0,peakSpeed:0,warpSpeed:0,gems:c,wormholes:l,gemsFound:0,gemsSpent:0,gate:null,nextGate:0,tick:0,time:0,done:!1,grounded:!1,score:0,bonus:0,hoops:0,combo:0,maxCombo:0,comboTime:0,coins:0,peak:3.6,bounces:0,hot:!0,fuel:100,boosting:!1,diving:!1,diveReady:!0,diveHeld:!1,diveCooldown:0,rocket:0,boostSound:0,objects:[],events:[]};return yd(h),h}function am(i,{angle:e=i.angle,aim:t=i.aim,power:n=i.power}={}){const s={...i,...Ed(i,e,t,n),time:0,tick:0,events:[],objects:[],nextRow:1/0,warp:null,gate:null,done:!1,grounded:!1,diving:!1,rocket:0},r=[];for(;s.z<26&&s.time<2&&(s.tick%5===0&&r.push({x:s.x,y:s.y,z:s.z}),Ad(s),!(s.bounces>i.bounces)););return r}function mn(i,e,t=0,n,s){i.bonus+=t,i.events.push({type:e,x:i.x,y:i.y,z:i.z,time:i.time,combo:i.combo,points:t,objectId:n?.id,extra:s})}function om(i,e){const{type:t}=e;mn(i,t,125,e);const n=(s,r)=>{i.hot=!1,i.diving=!1,i.grounded=!1,i.vy=Math.max(i.vy+2,s),i.vz=Math.max(i.vz,14)+r};switch(t){case"bomb":n(17.5,9);break;case"trampoline":n(21+.225*Td(i),6);break;case"rocket":i.rocket=1.1,i.fuel=Math.min(100,i.fuel+8),n(6,7);break;case"gem":i.gems++,i.gemsFound++,i.fuel=Math.min(100,i.fuel+20);break}}function cm(i,e){i.hoops++,i.combo++,i.maxCombo=Math.max(i.combo,i.maxCombo),i.comboTime=4,i.diveCooldown=0,i.fuel=Math.min(100,i.fuel+11),i.vz+=2.6,i.diving||(i.vy+=Math.min(4,Math.max(0,3-i.vy*.16))),i.grounded&&(i.grounded=!1,i.vy=9),mn(i,"hoop",200+100*Math.min(9,i.combo-1),e)}function lm(i,e,t,n){const s=i.x-e,r=i.y-t,a=i.z-n,o=Yt(s)+Yt(r)+Yt(a);for(const c of i.objects){if(c.hit||c.z<n-12||c.z>i.z+12)continue;if(c.type==="hoop"){if(c.z<=n||c.z>i.z)continue;const m=(c.z-n)/a,v=e+m*s,g=t+m*r,p=b=>Yt(b.x-v)+Yt(b.y-g)<=Yt(b.r+.12+.5*(i.powers.wingmen??0));let _=p(c)?c:null;if(c.hit=!0,c.row!=null)for(const b of i.objects)b.hit||b.type!=="hoop"||b.row!==c.row||(b.hit=!0,!_&&p(b)&&(_=b));if(_)cm(i,_);else{if(i.gate)continue;i.combo>1&&i.uses.gyro>0?(i.uses.gyro--,i.comboTime=4,mn(i,"save",0,c)):(i.combo=i.comboTime=0,mn(i,"miss",0,c))}continue}const l=Ht(((c.x-e)*s+(c.y-t)*r+(c.z-n)*a)/(o||1),0,1),u=c.type==="coin",f=u||c.type==="gem",d=.8+(i.levels.magnet*(u?.325:f?.2:0)+(i.powers.wingmen??0)*.45);Yt(e+l*s-c.x)+Yt(t+l*r-c.y)+Yt(n+l*a-c.z)>Yt(c.r+d)||(c.hit=!0,u?(i.coins++,mn(i,"coin",20,c)):om(i,c))}}function fm(i,e,t,n){const s=i.time<.8&&Math.abs(e)<.01,r=(16+(i.stats.steer-5)*.7+Ht((i.vz-30)*.2,0,6))*Ht(i.vz/13,0,1);i.vx+=(e*r-i.vx)*(s?.008:.058),n&&!i.diveHeld&&i.diveReady&&(i.diving=!0,i.diveReady=!1,i.diveCooldown=3.2,i.vy=-28,mn(i,"dive")),i.diveHeld=!!n,i.boosting=!!t&&i.fuel>(i.grounded?6:0)&&!i.diving,i.boosting&&(i.boostSound||mn(i,"boost"),i.boostSound=.32,i.fuel=Math.max(0,i.fuel-At*42/(1+i.levels.boost*.04)),i.vz+=At*(9+i.levels.boost*.2),i.grounded&&(i.grounded=!1,i.fuel-=5,i.vz=Math.max(8,i.vz),i.vy=4),i.vy+=At*(25+.55*i.levels.boost)*Ht((16-i.vy)/9,0,1))}function um(i,e){if(i.grounded||i.diving||Math.abs(e)>.12||!i.levels.magnet)return;const t=.04*i.levels.magnet;let n,s=1/0;for(const r of i.objects){const a=r.z-i.z;if(r.hit||r.type!=="hoop"||a<=0||a>16)continue;const o=Yt(r.x-i.x)+Yt(r.y-i.y);o>Yt(r.r+1.5+t*4)||o+a*4>=s||(n=r,s=o+a*4)}n&&(i.vx+=Ht(n.x-i.x,-5,5)*t*At*24,i.boosting||(i.vy+=Ht(n.y-i.y,-4,4)*t*At*4.5))}function hm(i,e){if(e==="warp"){const t=Kp(i);t&&mn(i,"gate",0,void 0,t);return}!i.uses[e]||i.gate||e!=="rockets"&&e!=="charge"||(i.uses[e]--,i.diving=i.grounded=!1,e==="rockets"?(i.rocket=2,i.vy=Math.max(i.vy,5)):(i.vy=Math.max(i.vy+2,19),i.vz=Math.max(i.vz,16)+8),mn(i,e,100))}function dm(i){i.uses.spring--,i.grounded=!1,i.vy=12+2*i.powers.spring,i.vz=Math.max(i.vz,17+3*i.powers.spring),i.fuel=Math.min(100,i.fuel+25),mn(i,"spring",100)}function pm(i){const e=Td(i);if(i.y=Sd,i.grounded||i.vy>0)return;const t=i.diving,n=-i.vy,s=i.hot&&i.vz>15;i.hot=i.diving=!1,t?(i.vy=14.5+e*.14,i.vz*=Math.min(1,.82+.016*e)):s?(i.vy=Math.max(n*.8,20+e*.25),i.vz+=3):(i.vy=n*(.53+.0125*e),i.vz*=Math.min(.96,.76+.0125*e)),i.vy<2.7||i.vz<7?(i.grounded=!0,i.vy=0):(i.bounces++,mn(i,"bounce",t?75:s?50:0,void 0,t?"slam":s?"skip":void 0))}function ou(i,e){const t=qp(e);i.speed=Math.max(0,(t-i.distance)/At),i.peakSpeed=Math.max(i.peakSpeed,i.speed),i.depth=e,i.distance=t}function Ad(i,{steer:e=0,boost:t=!1,dive:n=!1,use:s=null}={}){if(i.done)return i;const{x:r,y:a,z:o}=i;if(i.time=++i.tick*At,i.warp)return ou(i,Zp(i,At,t)),i;if(i.diveCooldown=wa(i.diveCooldown),i.boostSound=wa(i.boostSound),i.rocket=wa(i.rocket),i.comboTime=wa(i.comboTime),i.comboTime||(i.combo=0),e=Ht(e,-1,1),s&&s!==i.useHeld&&hm(i,s),i.useHeld=s,i.gate?Yp(i):(fm(i,e,t,n),um(i,e)),!i.gate)if(i.grounded)i.vz=Math.max(0,i.vz-At*16);else{const l=Ht(Yt(i.vz/32),0,1.5)*(1.35+(i.stats.glide-5)*.3),u=i.vy<0&&!i.diving?1-.12*(i.powers.wings??0):1;i.vy-=(14-l)*u*At,i.rocket&&(i.vz+=At*16,i.diving||(i.vy+=At*17)),i.y>23&&(i.vy-=At*((i.y-23)*4.5+Math.max(i.vy,0)*1.9));const f=Math.max(0,i.z-80)/(140+2.4*i.levels.launch),h=.026*i.vz+.0011*Yt(i.vz)+f;i.vz-=At*h*Ht((i.vz-5)/8,0,1)}return i.vz=Ht(i.vz,0,i.speedLimit),i.vy=Ht(i.vy,-35,24),i.x+=i.vx*At,Math.abs(i.x)>au&&(i.x=Math.sign(i.x)*au,i.vx*=-.25),i.y+=i.vy*At,i.z+=i.vz*At,lm(i,r,a,o),i.vz=Math.min(i.speedLimit,i.vz),i.vy=Math.min(24,i.vy),i.y<=Sd&&pm(i),ou(i,i.z*i.rate/$r+i.warpDepth),i.gate&&i.z>=i.gate.z&&mn(i,"warp",500*i.powers.warp,void 0,Jp(i)),i.peak=Math.max(i.peak,i.y),i.score=Math.floor(i.z)+i.bonus,i.diveReady=!i.diveCooldown&&!i.diving&&!i.grounded&&i.y>1.1&&i.vz>11,i.grounded&&i.vz<3&&i.uses.spring>0&&dm(i),i.grounded&&i.vz<=0?(i.done=!0,i.vx=i.vy=i.vz=0,i.boosting=i.diveReady=!1,mn(i,"finish")):yd(i),i}const Js={disc:[{id:"neon",name:"Neon Grid",rarity:"Rare",gems:40,color:"#2ff3ff",text:"Live wires under clear plastic."},{id:"lava",name:"Lava Lamp",rarity:"Rare",gems:60,color:"#ff7a3c",text:"Slow blobs that never stop rising."},{id:"clock",name:"Clockwork",rarity:"Epic",gems:110,color:"#f2c14e",text:"Brass gears turning under glass."},{id:"glass",name:"Cathedral",rarity:"Epic",gems:140,color:"#ff5fae",text:"Lit stained glass."},{id:"glitch",name:"Glitch",rarity:"Legendary",gems:220,color:"#7dff5a",text:"Not fully loaded. Never will be."},{id:"eye",name:"The Watcher",rarity:"Mythic",gems:400,color:"#c04bff",text:"It looks where you look."}],trail:[{id:"ribbon",name:"Ribbons",rarity:"Common",gems:0,color:"#dfe8ff",text:"Two clean lines."},{id:"pixel",name:"Pixel Dust",rarity:"Uncommon",gems:20,color:"#5dffa6",text:"Chunky blocks that pop."},{id:"bubble",name:"Bubbles",rarity:"Uncommon",gems:25,color:"#8fe4ff",text:"They wobble, then burst."},{id:"fire",name:"Burnout",rarity:"Rare",gems:50,color:"#ff7a1c",text:"Real heat behind you."},{id:"bolt",name:"Live Wire",rarity:"Epic",gems:90,color:"#7fb8ff",text:"Lightning that keeps missing."},{id:"ink",name:"Ink",rarity:"Epic",gems:120,color:"#5a3cff",text:"Colour bleeding through water."},{id:"prism",name:"Prism",rarity:"Legendary",gems:200,color:"#ff6ff0",text:"Splits light into every colour."},{id:"echo",name:"Time Echo",rarity:"Mythic",gems:350,color:"#ffffff",text:"The disc you were a moment ago."}],aura:[{id:"none",name:"No aura",rarity:"Common",gems:0,color:"#8a93ad",text:"Just the disc."},{id:"halo",name:"Halo Rings",rarity:"Uncommon",gems:25,color:"#ffe27a",text:"Three rings that never agree."},{id:"moons",name:"Pocket Moons",rarity:"Rare",gems:55,color:"#cfd8ea",text:"Your own tiny orbit."},{id:"static",name:"Static",rarity:"Epic",gems:100,color:"#6fc3ff",text:"Arcs that jump around the rim."},{id:"petals",name:"Blade Bloom",rarity:"Legendary",gems:190,color:"#ff5f8f",text:"Opens wider the faster you go."},{id:"gravity",name:"Event Horizon",rarity:"Mythic",gems:380,color:"#a44dff",text:"Light falls in and forgets to leave."}],impact:[{id:"spark",name:"Sparks",rarity:"Common",gems:0,color:"#ffe27a",text:"The classic."},{id:"paint",name:"Paint Bomb",rarity:"Uncommon",gems:25,color:"#ff4fa3",text:"Every hoop gets splattered."},{id:"blocks",name:"Brick Break",rarity:"Rare",gems:50,color:"#4dd3ff",text:"Shatters into cubes."},{id:"works",name:"Fireworks",rarity:"Epic",gems:100,color:"#ffb02e",text:"A finale at every hoop."},{id:"implode",name:"Collapse",rarity:"Legendary",gems:210,color:"#8a5cff",text:"Everything rushes in first."}]},Rd=Object.keys(Js),Cd={disc:null,trail:"ribbon",aura:"none",impact:"spark"},gf=(i,e)=>Js[i]?.find(t=>t.id===e),Ma=(i,e,t)=>Array.from({length:t},(n,s)=>{const r=i*e**s,a=10**Math.max(1,Math.floor(Math.log10(r))-1);return Math.round(r/a)*a}),Pd={launch:Ma(150,1.45,Lr.launch),bounce:Ma(200,2.9,Lr.bounce),boost:Ma(200,2.9,Lr.boost),magnet:Ma(150,2.9,Lr.magnet)},ps=[{id:"launch",icon:"Gauge",name:"Throw Power",description:"Leave your hand faster and cover more ground."},{id:"bounce",icon:"MoveVertical",name:"Bounce",description:"Rebound higher and keep more speed."},{id:"boost",icon:"Zap",name:"Boost",description:"More thrust for less fuel."},{id:"magnet",icon:"Magnet",name:"Magnet",description:"Pull in loot and drift toward hoops."}].map(i=>({...i,maxLevel:Pd[i.id].length})),vf=Md.length+1,Rt=i=>Number.isSafeInteger(i)&&i>=0,Gs=i=>!!i&&typeof i=="object"&&!Array.isArray(i),cl=i=>Number.isFinite(i)&&i>=0&&i<=Number.MAX_SAFE_INTEGER;function mm(i){if(Gs(i.levels)){for(const{id:e}of ps)Rt(i.levels[e])&&i.levels[e]<=5&&(i.levels[e]*=2);Rt(i.levels.drive)&&i.levels.drive>0&&(i.powers={warp:i.levels.drive},i.attached=["warp"]),delete i.levels.drive}Rt(i.bank)&&Rt(i.bank*5)&&(i.bank*=5),Rt(i.spent)&&Rt(i.spent*5)&&(i.spent*=5),i.rev=2}function gm(i){const e=t=>nm[t]??t;Array.isArray(i.owned)&&(i.owned=i.owned.map(e)),i.skin=e(i.skin),Rt(i.cores)&&(i.gems=i.cores),delete i.cores,i.club=Id(i.best?.distance),Gs(i.levels)&&Rt(i.levels.launch)&&(i.levels.launch*=2),i.rev=3}function rn(i){Gs(i.arcade)||(i.arcade={});const e=i.arcade;e.rev||mm(e),e.rev===2&&gm(e);for(const o of["runs","bank","gems","spent","wormholes","club"])Rt(e[o])||(e[o]=0);Rt(e.bank+e.spent)||(e.spent=0),Gs(e.best)||(e.best={});for(const o of["score","hoops","combo"])Rt(e.best[o])||(e.best[o]=0);cl(e.best.distance)||(e.best.distance=0),Gs(e.levels)||(e.levels={});for(const{id:o,maxLevel:c}of ps)(!Rt(e.levels[o])||e.levels[o]>c)&&(e.levels[o]=0);Gs(e.powers)||(e.powers={});for(const{id:o,prices:c}of ur)(!Rt(e.powers[o])||e.powers[o]>c.length)&&(e.powers[o]=0);(!Rt(e.slots)||e.slots<1||e.slots>vf)&&(e.slots=1);const t=(o,c)=>[...new Set(Array.isArray(o)?o.filter(c):[])],n=t(e.attached,o=>e.powers[o]>0&&!!Wi(o)).slice(0,e.slots);(!Array.isArray(e.attached)||n.join()!==e.attached.join())&&(e.attached=n);const s=t(["basic",...Array.isArray(e.owned)?e.owned:[]],o=>Kn.some(c=>c.id===o));(!Array.isArray(e.owned)||s.join()!==e.owned.join())&&(e.owned=s),e.owned.includes(e.skin)||(e.skin="basic");const{styles:r,worn:a}=e;e.styles={},e.worn={};for(const o of Rd){const c=Array.isArray(r?.[o])?r[o]:[],l=Js[o].filter(u=>!u.gems).map(u=>u.id);e.styles[o]=t([...l,...c],u=>!!gf(o,u)),e.worn[o]=e.styles[o].includes(a?.[o])?a[o]:Cd[o]}return e}function tc(i){const e=rn(i);return{ride:e.skin,levels:{...e.levels},powers:Object.fromEntries(e.attached.map(t=>[t,e.powers[t]])),gems:e.gems,wormholes:e.wormholes}}const Ld=(i,e)=>Rt(e)?i[e]??null:null,Ao=(i,e)=>ps.some(t=>t.id===i)?Ld(Pd[i],e):null,bf=(i,e)=>{const t=Wi(i);return t?Ld(t.prices,e):null},xf=i=>Md[i-1]??null;function Dd(i,e){return e===null||i.bank<e?!1:(i.bank-=e,i.spent+=e,!0)}function _f(i,e){return e===null||i.gems<e?!1:(i.gems-=e,!0)}function vm(i,e){const t=rn(i);return Dd(t,Ao(e,t.levels[e]))?(t.levels[e]++,!0):!1}function bm(i,e){const t=Kn.find(s=>s.id===e);if(!t)return!1;const n=rn(i);if(!n.owned.includes(e)){if(!Dd(n,t.price))return!1;n.owned.push(e)}return n.skin=e,!0}function xm(i,e,t){if(!Rd.includes(e))return!1;const n=rn(i);if(t!==Cd[e]&&!n.styles[e].includes(t)){const s=gf(e,t);if(!s||!_f(n,s.gems))return!1;n.styles[e].push(t)}return n.worn[e]=t,!0}function _m(i){const{skin:e,worn:t}=rn(i),{disc:n,...s}=t;return{skin:n??e,flair:s}}function ym(i,e){const t=rn(i);return!Wi(e)||!_f(t,bf(e,t.powers[e]))?!1:(t.powers[e]++,t.powers[e]===1&&t.attached.length<t.slots&&t.attached.push(e),!0)}function wm(i,e){const t=rn(i);if(!Wi(e)||!t.powers[e])return!1;const n=t.attached.indexOf(e);return n>=0?t.attached.splice(n,1):(t.attached.length>=t.slots&&t.attached.shift(),t.attached.push(e)),!0}function Mm(i){const e=rn(i);return _f(e,xf(e.slots))?(e.slots++,!0):!1}function Sm(i){const e=rn(i);for(const t of Object.keys(e))delete e[t];return e.rev=3,rn(i)}const Tm=[0,1,3,4,5,6,8,10,12,15,20,50],Id=i=>Bt(Or(i||0));function Em(i,e){const t=rn(i);return!Rt(e)||!Rt(t.gems+e)?!1:(t.gems+=e,!0)}const Am=i=>1.7**Or(i),cu=new WeakSet;function Rm(i,e){const t={earned:0,gems:0,records:[]};if(e?.done!==!0||cu.has(e)||!cl(e.z)||e.z===0)return t;const{score:n,hoops:s,maxCombo:r,coins:a,jumps:o=0,gemsFound:c=0,gemsSpent:l=0}=e,u=e.distance??e.z,f=e.powers?.lucky??0;if(!cl(u)||![n,s,r,a,o,c,l,f].every(Rt)||f>3)return t;const h=20+2*a+Math.floor(e.z/10)+6*s+2*r,d=(f?1.05+.15*f:1)*wd(e.ride).coins,m=Math.round(h*Am(u)*d),v=rn(i),g=Math.max(v.club,Id(u)),p=Tm.slice(v.club+1,g+1).reduce((x,T)=>x+T,0),_=v.gems+c-l+p;if(!Rt(v.bank+v.spent+m)||!Rt(_)||!Rt(v.runs+1))return t;cu.add(e),v.runs++,v.bank+=m,v.gems=_,v.club=g,v.wormholes+=o;const b=[];for(const[x,T]of Object.entries({score:n,distance:u,hoops:s,combo:r}))T>v.best[x]&&(v.best[x]=T,b.push(x));return{earned:m,gems:c+p,records:b}}const vi=i=>Math.round(i).toLocaleString("en-US");function mi(i){if(i<1e4)return vi(i);const e=Math.min(4,Math.floor(Math.log10(i)/3)),t=i/1e3**e,n=t<10?100:t<100?10:1;return Math.floor(t*n+1e-9)/n+"KMBT"[e-1]}const Dr='<svg class="fr-bolt" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="21" r="17" fill="#ef7d06" stroke="#2b144a" stroke-width="3"/><circle cx="20" cy="19" r="16" fill="#ffcb21" stroke="#fff285" stroke-width="2"/><path fill="#ff9305" d="M8 25A13 13 0 0 0 32 14Z"/><path d="M18 6h11l-7 10h7L13 33l4-11H10Z" stroke-width="2" stroke-linejoin="round" stroke="#8d4307" fill="#fff599"/></svg>',Vs='<svg class="fr-gem" viewBox="0 0 40 40" aria-hidden="true" stroke="#2b144a" stroke-width="2.600" stroke-linejoin="round"><path d="M10 7h20l8 11-18 17L2 18z" fill="#b83bff"/><path d="M10 7h20l-5 11H15z" fill="#f0b3ff" stroke="none"/><path d="M10 7L2 18h13z" fill="#d97bff" stroke="none"/><path d="M15 18h10l-5 17z" fill="#9320ea" stroke="none"/><path d="M10 7h20l8 11-18 17L2 18zM2 18h36" fill="none"/></svg>',Ro=i=>`${Dr}${mi(i)}<span class="sr-only"> coins</span>`,Yr=i=>`${Vs}${mi(i)}<span class="sr-only"> Gems</span>`,Cm="./",ll=i=>`<img src="${Cm}arcade/${i}.webp" alt="" draggable="false" loading="lazy">`,kd=(i,e)=>`<div class="fg-pips" aria-hidden="true">${Array.from({length:e},(t,n)=>`<i class="${n<i?"on":""}"></i>`).join("")}</div>`,yf=i=>`<span class="fg-rarity" data-rarity="${i}" style="--tier:${Kr[i]}">${i}</span>`,Wo=(i,e,t,n="")=>`<button class="fg-buy ${t?"":"short"}" ${i} ${t?"":'aria-disabled="true"'} ${n}>${e}</button>`,Pm=[["speed","Speed"],["glide","Glide"],["bounce","Bounce"],["steer","Steering"]];function Lm(i,e){const t=r=>ll("discs/"+r),n=i.owned.includes(e.id),s=i.skin===e.id?`<button class="fg-buy owned" disabled>${mt("Check",18)} In your hand</button>`:n?'<button class="fg-buy" data-throw>Throw this</button>':Wo("data-throw",Ro(e.price),i.bank>=e.price);return`<div class="fg-stage" style="--tier:${Kr[e.rarity]}">
    <div class="fg-stage-art">${t(e.id)}</div>
    <div class="fg-stage-info">
      ${yf(e.rarity)}
      <h3>${e.name}</h3>
      <p>${e.description}</p>
      <strong class="fg-multiplier">×${e.coins} coins</strong>
      <dl>${Pm.map(([r,a])=>`<div><dt>${a}</dt><dd aria-label="${e.stats[r]} out of 10"><i style="width:${e.stats[r]*10}%"></i></dd></div>`).join("")}</dl>
      ${s}
    </div>
  </div>
  <div class="fg-discs" role="group" aria-label="Discs">${Kn.map(r=>{const a=i.owned.includes(r.id);return`<button data-disc="${r.id}" aria-pressed="${r.id===e.id}" class="${a?"mine":""}" style="--tier:${Kr[r.rarity]}" aria-label="${r.name}, ${r.rarity}, ${i.skin===r.id?"in your hand":a?"owned":vi(r.price)+" coins"}">
      ${t(r.id)}<span>${i.skin===r.id?mt("Check",15):a?"Owned":Ro(r.price)}</span>
    </button>`}).join("")}</div>`}function Dm(i){return`<div class="fg-list">${ps.map(({id:e,name:t,description:n,maxLevel:s,icon:r})=>{const a=i.levels[e],o=Ao(e,a);return`<article class="fg-row">
      <div class="fg-icon">${mt(r,34)}</div>
      <div class="fg-text"><h3>${t}</h3><p>${n}</p>${kd(a,s)}</div>
      ${o===null?`<button class="fg-buy owned" disabled>${mt("Check",16)} Max</button>`:Wo(`data-upgrade="${e}"`,Ro(o),i.bank>=o,`aria-label="Upgrade ${t}, ${vi(o)} coins"`)}
    </article>`}).join("")}</div>`}function Im(i){const e=xf(i.slots),t=Array.from({length:vf},(s,r)=>{const a=Wi(i.attached[r]);return a?`<button class="fg-slot full" data-attach="${a.id}" aria-label="Remove ${a.name}">${mt(a.icon,26)}<span>${a.name}</span></button>`:r<i.slots?`<div class="fg-slot">${mt("Plus",22)}<span>Empty slot</span></div>`:r===i.slots?`<button class="fg-slot locked ${i.gems>=e?"":"short"}" data-slot ${i.gems>=e?"":'aria-disabled="true"'}>${mt("Lock",20)}<span>${Yr(e)}</span></button>`:`<div class="fg-slot locked">${mt("Lock",20)}<span>Locked</span></div>`}),n=(s,r)=>s.id==="warp"?`Skips ${Math.round(_d(r)*100)}% of a land`:s.levels[r-1];return`<div class="fg-slots" role="group" aria-label="Equipped powers">${t.join("")}</div>
  <div class="fg-list two">${ur.map(s=>{const{id:r,name:a,rarity:o,description:c,prices:l,icon:u}=s,f=i.powers[r],h=bf(r,f),d=i.attached.includes(r);return`<article class="fg-row ${f?"":"new"}" style="--tier:${Kr[o]}">
      <div class="fg-icon">${mt(u,34)}</div>
      <div class="fg-text">
        <h3>${a}</h3>${yf(o)}
        <p>${c}${r==="warp"&&f?` Supernova in ${mf(i.wormholes)}.`:""}</p>
        <p class="fg-effect">${f?n(s,f):""}${f&&h!==null?" → ":""}${h===null?"":n(s,f+1)}</p>
        ${kd(f,l.length)}
      </div>
      <div class="fg-actions">
        ${f?`<button class="fg-clip" data-attach="${r}" aria-pressed="${d}">${d?"Remove":"Equip"}</button>`:""}
        ${h===null?`<button class="fg-buy owned" disabled>${mt("Check",16)} Max</button>`:Wo(`data-power="${r}"`,Yr(h),i.gems>=h,`aria-label="${f?"Upgrade":"Unlock"} ${a}, ${h} Gems"`)}
      </div>
    </article>`}).join("")}</div>`}const lu=[["disc","Discs"],["trail","Trails"],["aura","Auras"],["impact","Impacts"]],km={id:null,name:"Your own disc",gems:0,color:"#c3cad9",text:"No look on top."},fl={...Js,disc:[km,...Js.disc]},nc=(i,e)=>fl[i].find(t=>t.id===e);function Um(i,e,t){const n=({id:o})=>e==="disc"?ll("discs/"+(o??i.skin)):ll(`styles/${e}-${o}`).replace("<img",'<img class="scene"'),s=({id:o})=>o===null||i.styles[e].includes(o),r=({rarity:o,color:c})=>`style="--tier:${Kr[o]??c}"`,a=i.worn[e]===t.id?`<button class="fg-buy owned" disabled>${mt("Check",18)} Equipped</button>`:s(t)?`<button class="fg-buy" data-wear aria-label="Equip ${t.name}">Equip</button>`:Wo("data-wear",Yr(t.gems),i.gems>=t.gems,`aria-label="Buy ${t.name}, ${t.gems} gems"`);return`<div class="fg-kinds" role="group" aria-label="Kinds of style">${lu.map(([o,c])=>`<button data-kind="${o}" aria-pressed="${o===e}">${c}</button>`).join("")}</div>
  <div class="fg-stage" ${r(t)}>
    <div class="fg-stage-art">${n(t)}</div>
    <div class="fg-stage-info">
      ${t.rarity?yf(t.rarity):""}
      <h3>${t.name}</h3>
      <p>${t.text}</p>
      ${a}
    </div>
  </div>
  <div class="fg-discs fg-styles" style="--count:${fl[e].length}" role="group" aria-label="${lu.find(([o])=>o===e)[1]}">${fl[e].map(o=>{const c=i.worn[e]===o.id,l=c?"equipped":s(o)?"owned":vi(o.gems)+" gems";return`<button data-style="${o.id??""}" aria-pressed="${o===t}" ${r(o)} aria-label="${[o.name,o.rarity,l].filter(Boolean).join(", ")}">
      ${n(o)}<span>${c?mt("Check",15):s(o)?"Owned":Yr(o.gems)}</span>
    </button>`}).join("")}</div>`}function Nm(){return`<p class="fg-test"><b>Test shop.</b> No real money. In the Roblox game these cost Robux. Here they're free, so you can try powers and styles.</p>
  <div class="fg-packs">${im.map(({gems:i,robux:e})=>`<button data-pack="${i}" aria-label="Add ${i} gems for testing">
      <span class="fg-pile">${Vs}</span><strong>${vi(i)}</strong><span class="fg-price">R$ ${e}</span>
    </button>`).join("")}</div>`}const Fm=[["discs","Disc3","Discs"],["upgrades","Gauge","Upgrades"],["powers","Orbit","Powers"],["styles","Sparkles","Style"],["gems","Gem","Gems"]],Om={discs:"Rarer discs multiply every coin a run earns.",upgrades:"Upgrades work with every disc.",powers:"Gems are very rare on the track. Each new land you reach pays some too.",styles:"Styles only change how things look, never how far you throw.",gems:""};function zm(i,e,t="discs"){const n=rn(i.save),s=i.modal("Garage",'<section class="fg-garage"></section>'),r=s.querySelector(".fg-garage"),a=s.ownerDocument.createElement("span");a.className="fg-balance",s.querySelector(".dialog-header h2").after(a);const o=d=>i.save.settings.units==="m"?mi(Math.round(d))+" m":mi(Math.round(d/.3048))+" ft";let c=Kn.find(d=>d.id===n.skin),l="disc",u=nc(l,n.worn[l]);function f(d,m=""){a.innerHTML=`<span>${Ro(n.bank)}</span><span>${Yr(n.gems)}</span>`;const v={discs:()=>Lm(n,c),upgrades:()=>Dm(n),powers:()=>Im(n),styles:()=>Um(n,l,u),gems:Nm},{best:g}=n;if(r.innerHTML=`
      <div class="fg-tabs" role="group" aria-label="Garage sections">${Fm.map(([_,b,x])=>`<button data-garage-tab="${_}" aria-pressed="${t===_}">${mt(b,20)} ${x}</button>`).join("")}</div>
      ${v[t]()}
      <p role="status" class="fg-caption ${m?"fg-success":""}">${m||Om[t]}</p>
      <p class="fg-totals">Best ${o(g.distance)} · ${vi(g.hoops)} hoops · ×${vi(g.combo)} chain · ${vi(n.runs)} ${n.runs===1?"run":"runs"}
        ${n.runs?"<button data-garage-reset>Start over</button>":""}</p>`,!d)return;const p=r.querySelector(d)??r.querySelector("[aria-pressed=true]");p.focus({preventScroll:!0}),p.scrollIntoView({block:"nearest"})}function h(d,m,v){d&&(i.sound("xp"),e(),f(m,v))}return r.onclick=d=>{const m=d.target.closest("button");if(!m||m.disabled)return;const{garageTab:v,disc:g,upgrade:p,power:_,attach:b,pack:x}=m.dataset,T=gf("disc",n.worn.disc);if(v)t=v,f(`[data-garage-tab="${t}"]`);else if(g)c=Kn.find(E=>E.id===g),f(`[data-disc="${g}"]`);else if(m.dataset.kind)l=m.dataset.kind,u=nc(l,n.worn[l]),f(`[data-kind="${l}"]`);else if("style"in m.dataset)u=nc(l,m.dataset.style||null),f(`[data-style="${u.id??""}"]`);else if(m.getAttribute("aria-disabled"))f(null,t==="discs"||t==="upgrades"?"Not enough coins yet. Keep throwing!":"Not enough gems yet.");else if("wear"in m.dataset)h(xm(i.save,l,u.id),`[data-style="${u.id??""}"]`,`${u.name} equipped!`);else if("throw"in m.dataset)h(bm(i.save,c.id),`[data-disc="${c.id}"]`,`${c.name} is in your hand${T?`, with the ${T.name} look`:""}!`);else if(p){const{name:E}=ps.find(R=>R.id===p);h(vm(i.save,p),`[data-upgrade="${p}"]`,`${E} is now level ${n.levels[p]}!`)}else if(_){const{name:E}=Wi(_),R=ym(i.save,_),S=n.attached.includes(_);h(R,`[data-power="${_}"]`,n.powers[_]>1?`${E} is now level ${n.powers[_]}!`:`${E} unlocked${S?" and equipped!":". Equip it to use it."}`)}else x?h(Em(i.save,+x),`[data-pack="${x}"]`,`Added ${vi(+x)} gems.`):b?h(wm(i.save,b),`[data-attach="${b}"]`):"slot"in m.dataset?h(Mm(i.save),".fg-slot","New slot open!"):"garageReset"in m.dataset&&i.confirm("Start over?","<p>This clears your coins, gems, discs, upgrades, power-ups, styles and records.</p>",()=>{Sm(i.save),e(),i.toast("Fresh start. Good luck!")},"Start over")},f(),s}const Zs=(i,e,t)=>Math.max(e,Math.min(t,i)),zr=i=>Zs(i,0,1);function Bm(i,e,t,n,s){const r=Zs(Math.min(n*.235,n-e-19),48,225);return{x:i,y:e,time:t,target:s,length:r,draw:0,snap:0,power:s,peak:{x:i,y:e,time:t},drift:0,samples:[{x:i,y:e,time:t}]}}function fu(i,e,t,n){if(n<i.samples.at(-1).time)return;const s={x:e,y:t,time:n},r=i.samples.at(-1);(r.x!==e||r.y!==t)&&i.samples.push(s),t>i.peak.y&&(i.peak=s);const a=i.peak.y-i.y,o=i.peak.y-t,c=a>Math.max(9,i.length*.085);i.draw=zr(a/i.length),i.snap=zr(o/(i.length*.82)),i.pulling=c,i.power=c?Zs(i.draw,.05,1):i.target,i.drift=(e-i.peak.x)/Math.max(35,o),i.forward=o,i.current=s}function Hm(i){const{samples:e,length:t,peak:n,forward:s=0,pulling:r,power:a}=i,o=s>Math.max(16,t*.18);if(!o&&!r)return null;let c=0,l=0,u=0,f=n,h=Math.max(e.indexOf(n),0);for(let _=h+1;_<e.length;_++){const b=e[_];for(;h<_-1&&e[h+1].time<=b.time-55;)h++;const x=e[h],T=(x.y-b.y)/Math.max(34,b.time-x.time);c=Math.max(c,T);const E=Math.hypot(b.x-f.x,b.y-f.y);l+=E,E>0&&(u+=Math.abs(b.x-f.x-i.drift*(f.y-b.y))),f=b}const d=zr(c*135/t),m=zr(u/Math.max(25,l)*1.6),v=o?i.drift:(i.x-n.x)/Math.max(30,n.y-i.y),g=Zs(Math.sign(v)*Math.max(0,Math.abs(v)-.022)*2.45,-1,1),p=1-m*.41-Math.abs(g)*.16;return{power:a,timing:g,spinFactor:Zs((.81+.4*d)*p,.68,1.24),launchWobble:zr(.06+m*.72+Math.abs(g)*.4),releaseKind:o?"Flick":"Pull"}}function uu(i,e){const t=i.clientWidth,n=i.clientHeight,s=Math.min(devicePixelRatio||1,2);(i.width!==Math.round(t*s)||i.height!==Math.round(n*s))&&(i.width=Math.round(t*s),i.height=Math.round(n*s));const r=i.getContext("2d");r.setTransform(s,0,0,s,0,0),r.clearRect(0,0,t,n);const{x:a,y:o,length:c,peak:l}=e,u=a>t*.55?-1:1,f=Zs(a+u*Math.min(t*.26,165),46,t-46),h="#ffd546",d="#76ffdc";r.lineCap="round",r.lineJoin="round";function m(b,x,T){r.beginPath();for(const[E,R]of b)r.lineTo(E,R);r.strokeStyle=x,r.lineWidth=T,r.stroke()}const v="#fffff4";r.shadowColor="#061a35aa",r.shadowBlur=5,m([[f,o],[f,o+c]],"#061c35dd",19);for(let b=0;b<=10;b++){const x=o+b*c/10;m([[f+8,x],[f+(b%5?12:17),x]],v,1.5)}e.draw>0&&m([[f,o],[f,o+c*e.draw]],h,10);const g=o+e.target*c;m([[f-14,g],[f+14,g]],d,3),r.fillStyle="#0a1e39ed",r.beginPath(),r.roundRect(f-39,o-49,78,37,13),r.fill(),r.font='23px "Lilita One", sans-serif',r.textAlign="center",r.fillStyle=h,r.fillText(Math.round(e.power*100)+"%",f,o-22);const p=l.y,_=Math.max(44,p-c*.85);r.setLineDash([4,9]),m([[l.x,p],[l.x,_]],v,2.4),r.setLineDash([]),m([[l.x-12,_+12],[l.x,_],[l.x+12,_+12]],v,4),m(e.samples.slice(-80).map(b=>[b.x,b.y]),e.snap>.15?d:h,4),r.beginPath(),r.arc(e.current?.x??a,e.current?.y??o,10,0,Math.PI*2),r.strokeStyle=v,r.lineWidth=3,r.stroke()}const hu={charge:[.025,.14],launch:[.22,.88],hoop:[1.16,.63],coin:[1.85,.245],bomb:[2.16,1.09],rocket:[3.3,.73],trampoline:[4.09,.52],portal:[4.67,.87],magnet:[5.6,.59],box:[6.25,.51],balloon:[6.82,.45],bounce:[7.33,.28],dive:[7.67,.51],finish:[8.23,.98],miss:[9.27,.29],air:[9.63,1.98],engine:[11.69,1.23]},Sa=new WeakMap,Hn=i=>Math.max(0,Math.min(1,i||0));function Gm(i){if(!Sa.has(i)){const e={};Sa.set(i,e),fetch(new URL("arcade/sound/blast.mp3",document.baseURI)).then(t=>t.ok?t.arrayBuffer():Promise.reject()).then(t=>i.decodeAudioData(t)).then(t=>{e.buffer=t}).catch(()=>Sa.delete(i))}return Sa.get(i)}function Vm(i){let e,t,n,s,r,a,o,c,l,u=0,f=0,h=-1,d=0,m=-1,v=!1;const g=new Set,p=(O,N,D=.035)=>O.setTargetAtTime(N,t.currentTime,D);function _(){e||typeof document>"u"||(e=Gp(),e&&(t=e.context,n=Gm(t)))}_();function b(O,N,D=1,F=0,z=0,P=!1){const[B,V]=hu[O],Y=t.createBufferSource();Y.buffer=n.buffer,Y.playbackRate.value=D;const K=t.createStereoPanner();K.pan.value=F;const W=t.createGain();W.gain.value=N*(i.reduced?.58:1);const J={node:Y,gain:W.gain,pan:K.pan};g.add(J),Y.onended=()=>{W.disconnect(),g.delete(J)},K.connect(W).connect(e);const me=B+(n.buffer.duration>13.02?1105/48e3:0);if(P){const G=t.createBiquadFilter();G.frequency.value=900,G.Q.value=.55,J.cutoff=G.frequency,Y.connect(G).connect(K),Y.loop=!0,Y.loopStart=me,Y.loopEnd=me+V,Y.start(0,me)}else Y.connect(K),Y.start(t.currentTime+z,me,V);return J}function x(O){!O||!g.delete(O)||(p(O.gain,0,.005),O.node.stop(t.currentTime+.035))}function T(){for(const O of g)x(O);a=o=c=null}function E(O){const N=i.reduced?0:.46,D=b("portal",.44,O==="wormhole"?.48:.67,N);p(D.node.playbackRate,1.88,.37),p(D.pan,-N,.23),O==="supernova"?b("bomb",.57,.81):O==="wormhole"?b("dive",.32,.7,-N,.1):b("launch",.38,1.32,0,.06)}function R(O,N){const D=Hn(O.progress),F=Hn((O.tier-1)/7),z=O.type==="wormhole",P=O.boostAt==null?0:.52,B=Hn(D*4)*Hn((1-D)*6),V=Math.sin(D*Math.PI*(z?4:2)),Y=i.reduced?0:V*.54;o??=b("engine",0,.52,0,0,!0),p(a.gain,N*(.03+.39*B)),p(a.cutoff,420+9e3*D*D),p(a.node.playbackRate,.58+2.46*D),p(a.pan,Y),p(o.gain,N*(.31+.09*F)*B),p(o.cutoff,550+4900*B),p(o.node.playbackRate,.43+P+(2.6+F)*D*D+(z?.19*V:0)),p(o.pan,-Y)}function S(O){if(O==="supernova")b("launch",.66,.82),b("finish",.5,1.27,0,.11);else if(O==="wormhole"){const N=b("portal",.54,2.26);p(N.node.playbackRate,.58,.25),b("magnet",.37,1.35,0,.09)}else b("rocket",.57,1.08),b("hoop",.39,1.36,0,.08)}function w(O){const N=Math.tanh(O.x*.083)*.49,D=1+Math.sin(O.time*32)*.05;if(O.type==="warp")E(O.extra);else if(O.type==="hoop"){const F=Math.max(1,O.combo);b("hoop",.57,.86+.064*Math.min(F,10),N),F%5===0&&b("finish",.32,1.44,-N,.075)}else if(O.type==="coin"){if(O.time-h<.052)return;d=O.time-h<.32?Math.min(d+1,6):0,h=O.time,b("coin",.44-.025*d,.96+.063*d,N)}else if(O.type==="miss")f>=2&&b("miss",.22,.81,N);else if(O.type==="boost")b("rocket",.34,1.58,N);else if(O.type==="dive")b("dive",.45,1.18,N);else if(O.type==="bounce")if(O.extra)b("bomb",.39,1.53,N),b("trampoline",.56,1.29,N,.035);else{const F=Hn(s.vy/13);b("bounce",.25+.43*F,1.32-.43*F,N)}else O.type==="finish"?b("finish",.65,1,0,.06):O.type==="rockets"?(b("rocket",.8,.82,N),b("launch",.34,1.3,-N,.04)):O.type==="charge"?b("bomb",.85,.9,N):O.type==="spring"?(b("trampoline",.8,.84,N),b("finish",.3,1.5,0,.1)):O.type==="save"?b("magnet",.5,1.3,N):O.type==="gate"?(b("portal",.52,.72,N),b("charge",.4,.7,-N,.1)):O.type==="gem"?(b("coin",.5,.72,N),b("magnet",.42,1.5,-N,.06),b("finish",.3,1.7,0,.12)):Object.hasOwn(hu,O.type)&&b(O.type,.68,D,N)}function y(){const O=Hn(Math.hypot(s.vz,s.vy,s.vx)/58),N=Math.tanh(s.vx*.055),D=Hn(-s.vy/28),F=i.reduced?.58:1;if(a??=b("air",0,.84,0,0,!0),s.warp)return c=s.warp.type,R(s.warp,F);if(c&&(S(c),c=null),p(a.gain,F*O*(.115+.08*O+.09*D)),p(a.node.playbackRate,.67+1.34*O+.48*D),p(a.pan,-N*.42,.09),p(a.cutoff,620+3100*O+1750*D),s.boosting||s.rocket>0||s.gate){o??=b("engine",0,1,0,0,!0);const z=!!s.gate,P=s.rocket>0;p(o.gain,F*(P?.34:z?.18:.26),.016),p(o.node.playbackRate,.8+O*.61+(z?.87:P?.28:0)),p(o.cutoff,z?1300:P?7500:4500),p(o.pan,N*.32)}else o&&(x(o),o=null)}function C({run:O,phase:N,power:D}){if(v)return;_();const F=n?.buffer&&!document.hidden&&!i.muted&&i.sfx!==0;s!==O&&((r==="over"||r==="flight")&&T(),s=O,f=u=d=0,h=-1,l=null);const z=N==="flight"&&r!=="flight";r=N;const P=s.warp,B=P?.boostAt!=null?"hit":P&&pf(P.progress)?"open":null;if(F&&l!==B&&(B==="hit"?(b("trampoline",.43,1.42),b("coin",.38,1.18,0,.07)):B==="open"&&b("charge",.42,1.24)),l=B,!F){u=s.events.length,f=s.combo,T();return}if(N==="charging"){const V=Math.floor(Hn(D)*10);V!==m&&(b("charge",.2+.14*Hn(D),.71+.81*Hn(D)),V===10&&b("coin",.27,1.33),m=V)}else m=-1;for(z&&(b("dive",.5+.2*s.power,1.35-.2*s.power),b("bounce",.24,1.9)),N==="flight"&&!s.done?y():(a||o)&&(x(a),x(o),a=o=null);u<s.events.length;u++){const V=s.events[u];w(V),f=V.combo}}function I(){v=!0,T()}return{update:C,pause:T,dispose:I}}const wf="180",Wm=0,du=1,qm=2,Ud=1,Nd=2,di=3,Yn=0,Gt=1,Mt=2,xi=0,Xs=1,Co=2,pu=3,mu=4,jm=5,us=100,Xm=101,$m=102,Km=103,Ym=104,Jm=200,Zm=201,Qm=202,e0=203,ul=204,hl=205,t0=206,n0=207,i0=208,s0=209,r0=210,a0=211,o0=212,c0=213,l0=214,dl=0,pl=1,ml=2,Qs=3,gl=4,vl=5,bl=6,xl=7,Fd=0,f0=1,u0=2,Gi=0,h0=1,d0=2,p0=3,m0=4,Od=5,g0=6,v0=7,gu="attached",b0="detached",zd=300,er=301,tr=302,_l=303,yl=304,qo=306,qi=1e3,Bi=1001,Po=1002,Zt=1003,Bd=1004,Ir=1005,qt=1006,vo=1007,jn=1008,x0=1008,On=1009,Hd=1010,Gd=1011,Jr=1012,Mf=1013,ji=1014,Un=1015,Nn=1016,Sf=1017,Tf=1018,Zr=1020,Vd=35902,Wd=35899,qd=1021,jd=1022,pn=1023,Qr=1026,ea=1027,jo=1028,Ef=1029,Xd=1030,Af=1031,Rf=1033,bo=33776,xo=33777,_o=33778,yo=33779,wl=35840,Ml=35841,Sl=35842,Tl=35843,El=36196,Al=37492,Rl=37496,Cl=37808,Pl=37809,Ll=37810,Dl=37811,Il=37812,kl=37813,Ul=37814,Nl=37815,Fl=37816,Ol=37817,zl=37818,Bl=37819,Hl=37820,Gl=37821,Vl=36492,Wl=36494,ql=36495,jl=36283,Xl=36284,$l=36285,Kl=36286,ta=2300,na=2301,ic=2302,vu=2400,bu=2401,xu=2402,_0=2500,y0=0,$d=1,Yl=2,w0=3200,M0=3201,Kd=0,S0=1,gi="",Lt="srgb",Qt="srgb-linear",Lo="linear",pt="srgb",_s=7680,_u=519,T0=512,E0=513,A0=514,Yd=515,R0=516,C0=517,P0=518,L0=519,Jl=35044,ia=35048,yu="300 es",Xn=2e3,Do=2001;class hr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let wu=1234567;const Br=Math.PI/180,nr=180/Math.PI;function En(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function Cf(i,e){return(i%e+e)%e}function D0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function I0(i,e,t){return i!==e?(t-i)/(e-i):0}function Hr(i,e,t){return(1-t)*i+t*e}function k0(i,e,t,n){return Hr(i,e,1-Math.exp(-t*n))}function U0(i,e=1){return e-Math.abs(Cf(i,e*2)-e)}function N0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function F0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function O0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function z0(i,e){return i+Math.random()*(e-i)}function B0(i){return i*(.5-Math.random())}function H0(i){i!==void 0&&(wu=i);let e=wu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function G0(i){return i*Br}function V0(i){return i*nr}function W0(i){return(i&i-1)===0&&i!==0}function q0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function j0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function X0(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),f=r((e-n)/2),h=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*f,c*h,o*l);break;case"YZY":i.set(c*h,o*u,c*f,o*l);break;case"ZXZ":i.set(c*f,c*h,o*u,o*l);break;case"XZX":i.set(o*u,c*m,c*d,o*l);break;case"YXY":i.set(c*d,o*u,c*m,o*l);break;case"ZYZ":i.set(c*m,c*d,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function In(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Zn={DEG2RAD:Br,RAD2DEG:nr,generateUUID:En,clamp:tt,euclideanModulo:Cf,mapLinear:D0,inverseLerp:I0,lerp:Hr,damp:k0,pingpong:U0,smoothstep:N0,smootherstep:F0,randInt:O0,randFloat:z0,randFloatSpread:B0,seededRandom:H0,degToRad:G0,radToDeg:V0,isPowerOfTwo:W0,ceilPowerOfTwo:q0,floorPowerOfTwo:j0,setQuaternionFromProperEuler:X0,normalize:lt,denormalize:In};class ue{constructor(e=0,t=0){ue.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3];const h=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(o===1){e[t+0]=h,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(f!==v||c!==h||l!==d||u!==m){let g=1-o;const p=c*h+l*d+u*m+f*v,_=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const T=Math.sqrt(b),E=Math.atan2(T,p*_);g=Math.sin(g*E)/T,o=Math.sin(o*E)/T}const x=o*_;if(c=c*g+h*x,l=l*g+d*x,u=u*g+m*x,f=f*g+v*x,g===1-o){const T=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=T,l*=T,u*=T,f*=T}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[a],h=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+u*f+c*d-l*h,e[t+1]=c*m+u*h+l*f-o*d,e[t+2]=l*m+u*d+o*h-c*f,e[t+3]=u*m-o*f-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),f=o(r/2),h=c(n/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=h*u*f+l*d*m,this._y=l*d*f-h*u*m,this._z=l*u*m+h*d*f,this._w=l*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+l*d*m,this._y=l*d*f-h*u*m,this._z=l*u*m-h*d*f,this._w=l*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-l*d*m,this._y=l*d*f+h*u*m,this._z=l*u*m+h*d*f,this._w=l*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-l*d*m,this._y=l*d*f+h*u*m,this._z=l*u*m-h*d*f,this._w=l*u*f+h*d*m;break;case"YZX":this._x=h*u*f+l*d*m,this._y=l*d*f+h*u*m,this._z=l*u*m-h*d*f,this._w=l*u*f-h*d*m;break;case"XZY":this._x=h*u*f-l*d*m,this._y=l*d*f-h*u*m,this._z=l*u*m+h*d*f,this._w=l*u*f+h*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,o),f=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=a*f+this._w*h,this._x=n*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,n=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*u,this.y=n+c*u+o*l-r*f,this.z=s+c*f+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sc.copy(this).projectOnVector(e),this.sub(sc)}reflect(e){return this.sub(sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sc=new U,Mu=new zn;class et{constructor(e,t,n,s,r,a,o,c,l){et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],m=n[8],v=s[0],g=s[3],p=s[6],_=s[1],b=s[4],x=s[7],T=s[2],E=s[5],R=s[8];return r[0]=a*v+o*_+c*T,r[3]=a*g+o*b+c*E,r[6]=a*p+o*x+c*R,r[1]=l*v+u*_+f*T,r[4]=l*g+u*b+f*E,r[7]=l*p+u*x+f*R,r[2]=h*v+d*_+m*T,r[5]=h*g+d*b+m*E,r[8]=h*p+d*x+m*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=u*a-o*l,h=o*c-u*r,d=l*r-a*c,m=t*f+n*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=f*v,e[1]=(s*l-u*n)*v,e[2]=(o*n-s*a)*v,e[3]=h*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(rc.makeScale(e,t)),this}rotate(e){return this.premultiply(rc.makeRotation(-e)),this}translate(e,t){return this.premultiply(rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const rc=new et;function Jd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $0(){const i=sa("canvas");return i.style.display="block",i}const Su={};function ra(i){i in Su||(Su[i]=!0,console.warn(i))}function K0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Tu=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eu=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Y0(){const i={enabled:!0,workingColorSpace:Qt,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pt&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?Lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ra("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ra("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qt]:{primaries:e,whitePoint:n,transfer:Lo,toXYZ:Tu,fromXYZ:Eu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Tu,fromXYZ:Eu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),i}const rt=Y0();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ys;class J0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ys===void 0&&(ys=sa("canvas")),ys.width=e.width,ys.height=e.height;const s=ys.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=sa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_i(t[n]/255)*255):t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Z0=0;class Pf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=En(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ac(s[a].image)):r.push(ac(s[a]))}else r=ac(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function ac(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?J0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Q0=0;const oc=new U;class Dt extends hr{constructor(e=Dt.DEFAULT_IMAGE,t=Dt.DEFAULT_MAPPING,n=Bi,s=Bi,r=qt,a=jn,o=pn,c=On,l=Dt.DEFAULT_ANISOTROPY,u=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=En(),this.name="",this.source=new Pf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(oc).x}get height(){return this.source.getSize(oc).y}get depth(){return this.source.getSize(oc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qi:e.x=e.x-Math.floor(e.x);break;case Bi:e.x=e.x<0?0:1;break;case Po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qi:e.y=e.y-Math.floor(e.y);break;case Bi:e.y=e.y<0?0:1;break;case Po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=zd;Dt.DEFAULT_ANISOTROPY=1;class at{constructor(e=0,t=0,n=0,s=1){at.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,x=(d+1)/2,T=(p+1)/2,E=(u+h)/4,R=(f+v)/4,S=(m+g)/4;return b>x&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=E/n,r=R/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=R/r,s=S/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(f-v)/_,this.z=(h-u)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class eg extends hr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Dt(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Pf(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gn extends eg{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Lf extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class tg extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Si{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ta.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ta.copy(n.boundingBox)),Ta.applyMatrix4(e.matrixWorld),this.union(Ta)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xr),Ea.subVectors(this.max,xr),ws.subVectors(e.a,xr),Ms.subVectors(e.b,xr),Ss.subVectors(e.c,xr),Ai.subVectors(Ms,ws),Ri.subVectors(Ss,Ms),Ki.subVectors(ws,Ss);let t=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-Ki.z,Ki.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,Ki.z,0,-Ki.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-Ki.y,Ki.x,0];return!cc(t,ws,Ms,Ss,Ea)||(t=[1,0,0,0,1,0,0,0,1],!cc(t,ws,Ms,Ss,Ea))?!1:(Aa.crossVectors(Ai,Ri),t=[Aa.x,Aa.y,Aa.z],cc(t,ws,Ms,Ss,Ea))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const si=[new U,new U,new U,new U,new U,new U,new U,new U],Rn=new U,Ta=new Si,ws=new U,Ms=new U,Ss=new U,Ai=new U,Ri=new U,Ki=new U,xr=new U,Ea=new U,Aa=new U,Yi=new U;function cc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Yi.fromArray(i,r);const o=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),c=e.dot(Yi),l=t.dot(Yi),u=n.dot(Yi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const ng=new Si,_r=new U,lc=new U;class Qn{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):ng.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_r.subVectors(e,this.center);const t=_r.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_r,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_r.copy(e.center).add(lc)),this.expandByPoint(_r.copy(e.center).sub(lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ri=new U,fc=new U,Ra=new U,Ci=new U,uc=new U,Ca=new U,hc=new U;class Xo{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){fc.copy(e).add(t).multiplyScalar(.5),Ra.copy(t).sub(e).normalize(),Ci.copy(this.origin).sub(fc);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Ra),o=Ci.dot(this.direction),c=-Ci.dot(Ra),l=Ci.lengthSq(),u=Math.abs(1-a*a);let f,h,d,m;if(u>0)if(f=a*c-o,h=a*o-c,m=r*u,f>=0)if(h>=-m)if(h<=m){const v=1/u;f*=v,h*=v,d=f*(f+a*h+2*o)+h*(a*f+h+2*c)+l}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;else h<=-m?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l):h<=m?(f=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(fc).addScaledVector(Ra,h),d}intersectSphere(e,t){ri.subVectors(e.center,this.origin);const n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,s,r){uc.subVectors(t,e),Ca.subVectors(n,e),hc.crossVectors(uc,Ca);let a=this.direction.dot(hc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ci.subVectors(this.origin,e);const c=o*this.direction.dot(Ca.crossVectors(Ci,Ca));if(c<0)return null;const l=o*this.direction.dot(uc.cross(Ci));if(l<0||c+l>a)return null;const u=-o*Ci.dot(hc);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ze{constructor(e,t,n,s,r,a,o,c,l,u,f,h,d,m,v,g){Ze.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,f,h,d,m,v,g)}set(e,t,n,s,r,a,o,c,l,u,f,h,d,m,v,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ze().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ts.setFromMatrixColumn(e,0).length(),r=1/Ts.setFromMatrixColumn(e,1).length(),a=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const h=a*u,d=a*f,m=o*u,v=o*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=d+m*l,t[5]=h-v*l,t[9]=-o*c,t[2]=v-h*l,t[6]=m+d*l,t[10]=a*c}else if(e.order==="YXZ"){const h=c*u,d=c*f,m=l*u,v=l*f;t[0]=h+v*o,t[4]=m*o-d,t[8]=a*l,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-m,t[6]=v+h*o,t[10]=a*c}else if(e.order==="ZXY"){const h=c*u,d=c*f,m=l*u,v=l*f;t[0]=h-v*o,t[4]=-a*f,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*u,t[9]=v-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const h=a*u,d=a*f,m=o*u,v=o*f;t[0]=c*u,t[4]=m*l-d,t[8]=h*l+v,t[1]=c*f,t[5]=v*l+h,t[9]=d*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const h=a*c,d=a*l,m=o*c,v=o*l;t[0]=c*u,t[4]=v-h*f,t[8]=m*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=d*f+m,t[10]=h-v*f}else if(e.order==="XZY"){const h=a*c,d=a*l,m=o*c,v=o*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+v,t[5]=a*u,t[9]=d*f-m,t[2]=m*f-d,t[6]=o*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ig,e,sg)}lookAt(e,t,n){const s=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),Pi.crossVectors(n,ln),Pi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),Pi.crossVectors(n,ln)),Pi.normalize(),Pa.crossVectors(ln,Pi),s[0]=Pi.x,s[4]=Pa.x,s[8]=ln.x,s[1]=Pi.y,s[5]=Pa.y,s[9]=ln.y,s[2]=Pi.z,s[6]=Pa.z,s[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],_=n[3],b=n[7],x=n[11],T=n[15],E=s[0],R=s[4],S=s[8],w=s[12],y=s[1],C=s[5],I=s[9],O=s[13],N=s[2],D=s[6],F=s[10],z=s[14],P=s[3],B=s[7],V=s[11],Y=s[15];return r[0]=a*E+o*y+c*N+l*P,r[4]=a*R+o*C+c*D+l*B,r[8]=a*S+o*I+c*F+l*V,r[12]=a*w+o*O+c*z+l*Y,r[1]=u*E+f*y+h*N+d*P,r[5]=u*R+f*C+h*D+d*B,r[9]=u*S+f*I+h*F+d*V,r[13]=u*w+f*O+h*z+d*Y,r[2]=m*E+v*y+g*N+p*P,r[6]=m*R+v*C+g*D+p*B,r[10]=m*S+v*I+g*F+p*V,r[14]=m*w+v*O+g*z+p*Y,r[3]=_*E+b*y+x*N+T*P,r[7]=_*R+b*C+x*D+T*B,r[11]=_*S+b*I+x*F+T*V,r[15]=_*w+b*O+x*z+T*Y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+r*c*f-s*l*f-r*o*h+n*l*h+s*o*d-n*c*d)+v*(+t*c*d-t*l*h+r*a*h-s*a*d+s*l*u-r*c*u)+g*(+t*l*f-t*o*d-r*a*f+n*a*d+r*o*u-n*l*u)+p*(-s*o*u-t*c*f+t*o*h+s*a*f-n*a*h+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],_=f*g*l-v*h*l+v*c*d-o*g*d-f*c*p+o*h*p,b=m*h*l-u*g*l-m*c*d+a*g*d+u*c*p-a*h*p,x=u*v*l-m*f*l+m*o*d-a*v*d-u*o*p+a*f*p,T=m*f*c-u*v*c-m*o*h+a*v*h+u*o*g-a*f*g,E=t*_+n*b+s*x+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/E;return e[0]=_*R,e[1]=(v*h*r-f*g*r-v*s*d+n*g*d+f*s*p-n*h*p)*R,e[2]=(o*g*r-v*c*r+v*s*l-n*g*l-o*s*p+n*c*p)*R,e[3]=(f*c*r-o*h*r-f*s*l+n*h*l+o*s*d-n*c*d)*R,e[4]=b*R,e[5]=(u*g*r-m*h*r+m*s*d-t*g*d-u*s*p+t*h*p)*R,e[6]=(m*c*r-a*g*r-m*s*l+t*g*l+a*s*p-t*c*p)*R,e[7]=(a*h*r-u*c*r+u*s*l-t*h*l-a*s*d+t*c*d)*R,e[8]=x*R,e[9]=(m*f*r-u*v*r-m*n*d+t*v*d+u*n*p-t*f*p)*R,e[10]=(a*v*r-m*o*r+m*n*l-t*v*l-a*n*p+t*o*p)*R,e[11]=(u*o*r-a*f*r-u*n*l+t*f*l+a*n*d-t*o*d)*R,e[12]=T*R,e[13]=(u*v*s-m*f*s+m*n*h-t*v*h-u*n*g+t*f*g)*R,e[14]=(m*o*s-a*v*s-m*n*c+t*v*c+a*n*g-t*o*g)*R,e[15]=(a*f*s-u*o*s+u*n*c-t*f*c-a*n*h+t*o*h)*R,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,f=o+o,h=r*l,d=r*u,m=r*f,v=a*u,g=a*f,p=o*f,_=c*l,b=c*u,x=c*f,T=n.x,E=n.y,R=n.z;return s[0]=(1-(v+p))*T,s[1]=(d+x)*T,s[2]=(m-b)*T,s[3]=0,s[4]=(d-x)*E,s[5]=(1-(h+p))*E,s[6]=(g+_)*E,s[7]=0,s[8]=(m+b)*R,s[9]=(g-_)*R,s[10]=(1-(h+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ts.set(s[0],s[1],s[2]).length();const a=Ts.set(s[4],s[5],s[6]).length(),o=Ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Cn.copy(this);const l=1/r,u=1/a,f=1/o;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=u,Cn.elements[5]*=u,Cn.elements[6]*=u,Cn.elements[8]*=f,Cn.elements[9]*=f,Cn.elements[10]*=f,t.setFromRotationMatrix(Cn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Xn,c=!1){const l=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s);let m,v;if(c)m=r/(a-r),v=a*r/(a-r);else if(o===Xn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Do)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Xn,c=!1){const l=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s);let m,v;if(c)m=1/(a-r),v=a/(a-r);else if(o===Xn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Do)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ts=new U,Cn=new Ze,ig=new U(0,0,0),sg=new U(1,1,1),Pi=new U,Pa=new U,ln=new U,Au=new Ze,Ru=new zn;class Jn{constructor(e=0,t=0,n=0,s=Jn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-tt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Au.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Au,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ru.setFromEuler(this),this.setFromQuaternion(Ru,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Jn.DEFAULT_ORDER="XYZ";class Zd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let rg=0;const Cu=new U,Es=new zn,ai=new Ze,La=new U,yr=new U,ag=new U,og=new zn,Pu=new U(1,0,0),Lu=new U(0,1,0),Du=new U(0,0,1),Iu={type:"added"},cg={type:"removed"},As={type:"childadded",child:null},dc={type:"childremoved",child:null};class xt extends hr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=En(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xt.DEFAULT_UP.clone();const e=new U,t=new Jn,n=new zn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new et}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(Pu,e)}rotateY(e){return this.rotateOnAxis(Lu,e)}rotateZ(e){return this.rotateOnAxis(Du,e)}translateOnAxis(e,t){return Cu.copy(e).applyQuaternion(this.quaternion),this.position.add(Cu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pu,e)}translateY(e){return this.translateOnAxis(Lu,e)}translateZ(e){return this.translateOnAxis(Du,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?La.copy(e):La.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(yr,La,this.up):ai.lookAt(La,yr,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(ai),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Iu),As.child=e,this.dispatchEvent(As),As.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cg),dc.child=e,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Iu),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e,ag),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,og,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}xt.DEFAULT_UP=new U(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Pn=new U,oi=new U,pc=new U,ci=new U,Rs=new U,Cs=new U,ku=new U,mc=new U,gc=new U,vc=new U,bc=new at,xc=new at,_c=new at;class kn{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Pn.subVectors(e,t),s.cross(Pn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Pn.subVectors(s,t),oi.subVectors(n,t),pc.subVectors(e,t);const a=Pn.dot(Pn),o=Pn.dot(oi),c=Pn.dot(pc),l=oi.dot(oi),u=oi.dot(pc),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;const h=1/f,d=(l*c-o*u)*h,m=(a*u-o*c)*h;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ci.x),c.addScaledVector(a,ci.y),c.addScaledVector(o,ci.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return bc.setScalar(0),xc.setScalar(0),_c.setScalar(0),bc.fromBufferAttribute(e,t),xc.fromBufferAttribute(e,n),_c.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(bc,r.x),a.addScaledVector(xc,r.y),a.addScaledVector(_c,r.z),a}static isFrontFacing(e,t,n,s){return Pn.subVectors(n,t),oi.subVectors(e,t),Pn.cross(oi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Pn.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return kn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return kn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return kn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return kn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return kn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Rs.subVectors(s,n),Cs.subVectors(r,n),mc.subVectors(e,n);const c=Rs.dot(mc),l=Cs.dot(mc);if(c<=0&&l<=0)return t.copy(n);gc.subVectors(e,s);const u=Rs.dot(gc),f=Cs.dot(gc);if(u>=0&&f<=u)return t.copy(s);const h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(Rs,a);vc.subVectors(e,r);const d=Rs.dot(vc),m=Cs.dot(vc);if(m>=0&&d<=m)return t.copy(r);const v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Cs,o);const g=u*m-d*f;if(g<=0&&f-u>=0&&d-m>=0)return ku.subVectors(r,s),o=(f-u)/(f-u+(d-m)),t.copy(s).addScaledVector(ku,o);const p=1/(g+v+h);return a=v*p,o=h*p,t.copy(n).addScaledVector(Rs,a).addScaledVector(Cs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},Da={h:0,s:0,l:0};function yc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ye{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=Cf(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=yc(a,r,e+1/3),this.g=yc(a,r,e),this.b=yc(a,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){const n=Qd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return rt.workingToColorSpace(Wt.copy(this),e),Math.round(tt(Wt.r*255,0,255))*65536+Math.round(tt(Wt.g*255,0,255))*256+Math.round(tt(Wt.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(Wt.copy(this),t);const n=Wt.r,s=Wt.g,r=Wt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const f=a-o;switch(l=u<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=Lt){rt.workingToColorSpace(Wt.copy(this),e);const t=Wt.r,n=Wt.g,s=Wt.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(Da);const n=Hr(Li.h,Da.h,t),s=Hr(Li.s,Da.s,t),r=Hr(Li.l,Da.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wt=new ye;ye.NAMES=Qd;let lg=0;class $n extends hr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=En(),this.name="",this.type="Material",this.blending=Xs,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ul,this.blendDst=hl,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(n.blending=this.blending),this.side!==Yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ul&&(n.blendSrc=this.blendSrc),this.blendDst!==hl&&(n.blendDst=this.blendDst),this.blendEquation!==us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_u&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class It extends $n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Fd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pt=new U,Ia=new ue;let fg=0;class Et{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jl,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ia.fromBufferAttribute(this,t),Ia.applyMatrix3(e),this.setXY(t,Ia.x,Ia.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=In(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=In(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=In(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=In(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=In(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jl&&(e.usage=this.usage),e}}class ep extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class tp extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class je extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}}let ug=0;const yn=new Ze,wc=new xt,Ps=new U,fn=new Si,wr=new Si,Nt=new U;class ut extends hr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=En(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jd(e)?tp:ep)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return wc.lookAt(e),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new je(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];wr.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(fn.min,wr.min),fn.expandByPoint(Nt),Nt.addVectors(fn.max,wr.max),fn.expandByPoint(Nt)):(fn.expandByPoint(wr.min),fn.expandByPoint(wr.max))}fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Nt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Nt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Nt.fromBufferAttribute(o,l),c&&(Ps.fromBufferAttribute(e,l),Nt.add(Ps)),s=Math.max(s,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let S=0;S<n.count;S++)o[S]=new U,c[S]=new U;const l=new U,u=new U,f=new U,h=new ue,d=new ue,m=new ue,v=new U,g=new U;function p(S,w,y){l.fromBufferAttribute(n,S),u.fromBufferAttribute(n,w),f.fromBufferAttribute(n,y),h.fromBufferAttribute(r,S),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,y),u.sub(l),f.sub(l),d.sub(h),m.sub(h);const C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(C),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(C),o[S].add(v),o[w].add(v),o[y].add(v),c[S].add(g),c[w].add(g),c[y].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let S=0,w=_.length;S<w;++S){const y=_[S],C=y.start,I=y.count;for(let O=C,N=C+I;O<N;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const b=new U,x=new U,T=new U,E=new U;function R(S){T.fromBufferAttribute(s,S),E.copy(T);const w=o[S];b.copy(w),b.sub(T.multiplyScalar(T.dot(w))).normalize(),x.crossVectors(E,w);const C=x.dot(c[S])<0?-1:1;a.setXYZW(S,b.x,b.y,b.z,C)}for(let S=0,w=_.length;S<w;++S){const y=_[S],C=y.start,I=y.count;for(let O=C,N=C+I;O<N;O+=3)R(e.getX(O+0)),R(e.getX(O+1)),R(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);const s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,u=new U,f=new U;if(e)for(let h=0,d=e.count;h<d;h+=3){const m=e.getX(h+0),v=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),o.add(u),c.add(u),l.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,f=o.normalized,h=new l.constructor(c.length*u);let d=0,m=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*u;for(let p=0;p<u;p++)h[m++]=l[d++]}return new Et(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ut,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,f=l.length;u<f;u++){const h=l[u],d=e(h,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){const d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],f=r[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Uu=new Ze,Ji=new Xo,ka=new Qn,Nu=new U,Ua=new U,Na=new U,Fa=new U,Mc=new U,Oa=new U,Fu=new U,za=new U;class Je extends xt{constructor(e=new ut,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Oa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],f=r[c];u!==0&&(Mc.fromBufferAttribute(f,e),a?Oa.addScaledVector(Mc,u):Oa.addScaledVector(Mc.sub(t),u))}t.add(Oa)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(r),Ji.copy(e.ray).recast(e.near),!(ka.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(ka,Nu)===null||Ji.origin.distanceToSquared(Nu)>(e.far-e.near)**2))&&(Uu.copy(r).invert(),Ji.copy(e.ray).applyMatrix4(Uu),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ji)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=h.length;m<v;m++){const g=h[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let x=_,T=b;x<T;x+=3){const E=o.getX(x),R=o.getX(x+1),S=o.getX(x+2);s=Ba(this,p,e,n,l,u,f,E,R,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const _=o.getX(g),b=o.getX(g+1),x=o.getX(g+2);s=Ba(this,a,e,n,l,u,f,_,b,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=h.length;m<v;m++){const g=h[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),b=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let x=_,T=b;x<T;x+=3){const E=x,R=x+1,S=x+2;s=Ba(this,p,e,n,l,u,f,E,R,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const _=g,b=g+1,x=g+2;s=Ba(this,a,e,n,l,u,f,_,b,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function hg(i,e,t,n,s,r,a,o){let c;if(e.side===Gt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Yn,o),c===null)return null;za.copy(o),za.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(za);return l<t.near||l>t.far?null:{distance:l,point:za.clone(),object:i}}function Ba(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Ua),i.getVertexPosition(c,Na),i.getVertexPosition(l,Fa);const u=hg(i,e,t,n,Ua,Na,Fa,Fu);if(u){const f=new U;kn.getBarycoord(Fu,Ua,Na,Fa,f),s&&(u.uv=kn.getInterpolatedAttribute(s,o,c,l,f,new ue)),r&&(u.uv1=kn.getInterpolatedAttribute(r,o,c,l,f,new ue)),a&&(u.normal=kn.getInterpolatedAttribute(a,o,c,l,f,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new U,materialIndex:0};kn.getNormal(Ua,Na,Fa,h.normal),u.face=h,u.barycoord=f}return u}class ha extends ut{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],f=[];let h=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(f,2));function m(v,g,p,_,b,x,T,E,R,S,w){const y=x/R,C=T/S,I=x/2,O=T/2,N=E/2,D=R+1,F=S+1;let z=0,P=0;const B=new U;for(let V=0;V<F;V++){const Y=V*C-O;for(let K=0;K<D;K++){const W=K*y-I;B[v]=W*_,B[g]=Y*b,B[p]=N,l.push(B.x,B.y,B.z),B[v]=0,B[g]=0,B[p]=E>0?1:-1,u.push(B.x,B.y,B.z),f.push(K/R),f.push(1-V/S),z+=1}}for(let V=0;V<S;V++)for(let Y=0;Y<R;Y++){const K=h+Y+D*V,W=h+Y+D*(V+1),J=h+(Y+1)+D*(V+1),me=h+(Y+1)+D*V;c.push(K,W,me),c.push(W,J,me),P+=6}o.addGroup(d,P,w),d+=P,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ha(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ir(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Kt(i){const e={};for(let t=0;t<i.length;t++){const n=ir(i[t]);for(const s in n)e[s]=n[s]}return e}function dg(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function np(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}const Io={clone:ir,merge:Kt};var pg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gt extends $n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pg,this.fragmentShader=mg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.uniformsGroups=dg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class ip extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Di=new U,Ou=new ue,zu=new ue;class Jt extends ip{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Br*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,Ou,zu),t.subVectors(zu,Ou)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Br*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ls=-90,Ds=1;class gg extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Jt(Ls,Ds,e,t);s.layers=this.layers,this.add(s);const r=new Jt(Ls,Ds,e,t);r.layers=this.layers,this.add(r);const a=new Jt(Ls,Ds,e,t);a.layers=this.layers,this.add(a);const o=new Jt(Ls,Ds,e,t);o.layers=this.layers,this.add(o);const c=new Jt(Ls,Ds,e,t);c.layers=this.layers,this.add(c);const l=new Jt(Ls,Ds,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Do)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class sp extends Dt{constructor(e=[],t=er,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class vg extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new sp(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ha(5,5,5),r=new gt({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:xi});r.uniforms.tEquirect.value=t;const a=new Je(s,r),o=t.minFilter;return t.minFilter===jn&&(t.minFilter=qt),new gg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class zt extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bg={type:"move"};class Sc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,m=.005;l.inputState.pinching&&h>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Df{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ye(e),this.near=t,this.far=n}clone(){return new Df(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class rp extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class xg{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Jl,this.updateRanges=[],this.version=0,this.uuid=En()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xt=new U;class If{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=In(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=In(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=In(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=In(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=In(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array),r=lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new If(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Bu=new U,Hu=new at,Gu=new at,_g=new U,Vu=new Ze,Ha=new U,Tc=new Qn,Wu=new Ze,Ec=new Xo;class yg extends Je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gu,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Si),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ha),this.boundingBox.expandByPoint(Ha)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ha),this.boundingSphere.expandByPoint(Ha)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tc.copy(this.boundingSphere),Tc.applyMatrix4(s),e.ray.intersectsSphere(Tc)!==!1&&(Wu.copy(s).invert(),Ec.copy(e.ray).applyMatrix4(Wu),!(this.boundingBox!==null&&Ec.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ec)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===gu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===b0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Hu.fromBufferAttribute(s.attributes.skinIndex,e),Gu.fromBufferAttribute(s.attributes.skinWeight,e),Bu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=Gu.getComponent(r);if(a!==0){const o=Hu.getComponent(r);Vu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(_g.copy(Bu).applyMatrix4(Vu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class ap extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class kf extends Dt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Zt,u=Zt,f,h){super(null,a,o,c,l,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const qu=new Ze,wg=new Ze;class Uf{constructor(e=[],t=[]){this.uuid=En(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:wg;qu.multiplyMatrices(o,t[r]),qu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Uf(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new kf(t,e,e,pn,Un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new ap),this.bones.push(a),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Mi extends Et{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Is=new Ze,ju=new Ze,Ga=[],Xu=new Si,Mg=new Ze,Mr=new Je,Sr=new Qn;class aa extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),Xu.copy(e.boundingBox).applyMatrix4(Is),this.boundingBox.union(Xu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),Sr.copy(e.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(Sr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sr.copy(this.boundingSphere),Sr.applyMatrix4(n),e.ray.intersectsSphere(Sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),ju.multiplyMatrices(n,Is),Mr.matrixWorld=ju,Mr.raycast(e,Ga);for(let a=0,o=Ga.length;a<o;a++){const c=Ga[a];c.instanceId=r,c.object=this,t.push(c)}Ga.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new kf(new Float32Array(s*this.count),s,this.count,jo,Un));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ac=new U,Sg=new U,Tg=new et;class os{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ac.subVectors(n,t).cross(Sg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ac),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Tg.getNormalMatrix(e),s=this.coplanarPoint(Ac).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zi=new Qn,Eg=new ue(.5,.5),Va=new U;class Nf{constructor(e=new os,t=new os,n=new os,s=new os,r=new os,a=new os){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],f=r[5],h=r[6],d=r[7],m=r[8],v=r[9],g=r[10],p=r[11],_=r[12],b=r[13],x=r[14],T=r[15];if(s[0].setComponents(l-a,d-u,p-m,T-_).normalize(),s[1].setComponents(l+a,d+u,p+m,T+_).normalize(),s[2].setComponents(l+o,d+f,p+v,T+b).normalize(),s[3].setComponents(l-o,d-f,p-v,T-b).normalize(),n)s[4].setComponents(c,h,g,x).normalize(),s[5].setComponents(l-c,d-h,p-g,T-x).normalize();else if(s[4].setComponents(l-c,d-h,p-g,T-x).normalize(),t===Xn)s[5].setComponents(l+c,d+h,p+g,T+x).normalize();else if(t===Do)s[5].setComponents(c,h,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(e){Zi.center.set(0,0,0);const t=Eg.distanceTo(e.center);return Zi.radius=.7071067811865476+t,Zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Va.x=s.normal.x>0?e.max.x:e.min.x,Va.y=s.normal.y>0?e.max.y:e.min.y,Va.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Va)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class op extends $n{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ko=new U,Uo=new U,$u=new Ze,Tr=new Xo,Wa=new Qn,Rc=new U,Ku=new U;class Ff extends xt{constructor(e=new ut,t=new op){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ko.fromBufferAttribute(t,s-1),Uo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ko.distanceTo(Uo);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(s),Wa.radius+=r,e.ray.intersectsSphere(Wa)===!1)return;$u.copy(s).invert(),Tr.copy(e.ray).applyMatrix4($u);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=l){const p=u.getX(v),_=u.getX(v+1),b=qa(this,e,Tr,c,p,_,v);b&&t.push(b)}if(this.isLineLoop){const v=u.getX(m-1),g=u.getX(d),p=qa(this,e,Tr,c,v,g,m-1);p&&t.push(p)}}else{const d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=l){const p=qa(this,e,Tr,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=qa(this,e,Tr,c,m-1,d,m-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function qa(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(ko.fromBufferAttribute(o,s),Uo.fromBufferAttribute(o,r),t.distanceSqToSegment(ko,Uo,Rc,Ku)>n)return;Rc.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Rc);if(!(l<e.near||l>e.far))return{distance:l,point:Ku.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Yu=new U,Ju=new U;class cp extends Ff{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Yu.fromBufferAttribute(t,s),Ju.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Yu.distanceTo(Ju);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ag extends Ff{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class lp extends $n{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Zu=new Ze,Zl=new Xo,ja=new Qn,Xa=new U;class Rg extends xt{constructor(e=new ut,t=new lp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(s),ja.radius+=r,e.ray.intersectsSphere(ja)===!1)return;Zu.copy(s).invert(),Zl.copy(e.ray).applyMatrix4(Zu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){const h=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=h,v=d;m<v;m++){const g=l.getX(m);Xa.fromBufferAttribute(f,g),Qu(Xa,g,c,s,e,t,this)}}else{const h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=h,v=d;m<v;m++)Xa.fromBufferAttribute(f,m),Qu(Xa,m,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Qu(i,e,t,n,s,r,a){const o=Zl.distanceSqToPoint(i);if(o<t){const c=new U;Zl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class fp extends Dt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Of extends Dt{constructor(e,t,n=ji,s,r,a,o=Zt,c=Zt,l,u=Qr,f=1){if(u!==Qr&&u!==ea)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class up extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class zf extends ut{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new U,u=new ue;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const d=n+f/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(o,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zf(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class oa extends ut{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],h=[],d=[];let m=0;const v=[],g=n/2;let p=0;_(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new je(f,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(d,2));function _(){const x=new U,T=new U;let E=0;const R=(t-e)/n;for(let S=0;S<=r;S++){const w=[],y=S/r,C=y*(t-e)+e;for(let I=0;I<=s;I++){const O=I/s,N=O*c+o,D=Math.sin(N),F=Math.cos(N);T.x=C*D,T.y=-y*n+g,T.z=C*F,f.push(T.x,T.y,T.z),x.set(D,R,F).normalize(),h.push(x.x,x.y,x.z),d.push(O,1-y),w.push(m++)}v.push(w)}for(let S=0;S<s;S++)for(let w=0;w<r;w++){const y=v[w][S],C=v[w+1][S],I=v[w+1][S+1],O=v[w][S+1];(e>0||w!==0)&&(u.push(y,C,O),E+=3),(t>0||w!==r-1)&&(u.push(C,I,O),E+=3)}l.addGroup(p,E,0),p+=E}function b(x){const T=m,E=new ue,R=new U;let S=0;const w=x===!0?e:t,y=x===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,g*y,0),h.push(0,y,0),d.push(.5,.5),m++;const C=m;for(let I=0;I<=s;I++){const N=I/s*c+o,D=Math.cos(N),F=Math.sin(N);R.x=w*F,R.y=g*y,R.z=w*D,f.push(R.x,R.y,R.z),h.push(0,y,0),E.x=D*.5+.5,E.y=F*.5*y+.5,d.push(E.x,E.y),m++}for(let I=0;I<s;I++){const O=T+I,N=C+I;x===!0?u.push(N,N+1,O):u.push(N+1,N,O),S+=3}l.addGroup(p,S,x===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oa(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bf extends ut{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const b=new U,x=new U,T=new U;for(let E=0;E<t.length;E+=3)d(t[E+0],b),d(t[E+1],x),d(t[E+2],T),c(b,x,T,_)}function c(_,b,x,T){const E=T+1,R=[];for(let S=0;S<=E;S++){R[S]=[];const w=_.clone().lerp(x,S/E),y=b.clone().lerp(x,S/E),C=E-S;for(let I=0;I<=C;I++)I===0&&S===E?R[S][I]=w:R[S][I]=w.clone().lerp(y,I/C)}for(let S=0;S<E;S++)for(let w=0;w<2*(E-S)-1;w++){const y=Math.floor(w/2);w%2===0?(h(R[S][y+1]),h(R[S+1][y]),h(R[S][y])):(h(R[S][y+1]),h(R[S+1][y+1]),h(R[S+1][y]))}}function l(_){const b=new U;for(let x=0;x<r.length;x+=3)b.x=r[x+0],b.y=r[x+1],b.z=r[x+2],b.normalize().multiplyScalar(_),r[x+0]=b.x,r[x+1]=b.y,r[x+2]=b.z}function u(){const _=new U;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];const x=g(_)/2/Math.PI+.5,T=p(_)/Math.PI+.5;a.push(x,1-T)}m(),f()}function f(){for(let _=0;_<a.length;_+=6){const b=a[_+0],x=a[_+2],T=a[_+4],E=Math.max(b,x,T),R=Math.min(b,x,T);E>.9&&R<.1&&(b<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function d(_,b){const x=_*3;b.x=e[x+0],b.y=e[x+1],b.z=e[x+2]}function m(){const _=new U,b=new U,x=new U,T=new U,E=new ue,R=new ue,S=new ue;for(let w=0,y=0;w<r.length;w+=9,y+=6){_.set(r[w+0],r[w+1],r[w+2]),b.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),E.set(a[y+0],a[y+1]),R.set(a[y+2],a[y+3]),S.set(a[y+4],a[y+5]),T.copy(_).add(b).add(x).divideScalar(3);const C=g(T);v(E,y+0,_,C),v(R,y+2,b,C),v(S,y+4,x,C)}}function v(_,b,x,T){T<0&&_.x===1&&(a[b]=_.x-1),x.x===0&&x.z===0&&(a[b]=T/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bf(e.vertices,e.indices,e.radius,e.details)}}class ei{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const u=n[s],h=n[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ue:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new U,s=[],r=[],a=[],o=new U,c=new Ze;for(let d=0;d<=e;d++){const m=d/e;s[d]=this.getTangentAt(m,new U)}r[0]=new U,a[0]=new U;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(tt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(tt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Hf extends ei{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ue){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Cg extends Hf{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Gf(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,f){let h=(a-r)/l-(o-r)/(l+u)+(o-a)/u,d=(o-a)/u-(c-a)/(u+f)+(c-o)/f;h*=u,d*=u,s(a,o,h,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const $a=new U,Cc=new Gf,Pc=new Gf,Lc=new Gf;class Vf extends ei{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:($a.subVectors(s[0],s[1]).add(s[0]),l=$a);const f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:($a.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=$a),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Cc.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,m,v,g),Pc.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,m,v,g),Lc.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(Cc.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Pc.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Lc.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(Cc.calc(c),Pc.calc(c),Lc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function eh(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Pg(i,e){const t=1-i;return t*t*e}function Lg(i,e){return 2*(1-i)*i*e}function Dg(i,e){return i*i*e}function Gr(i,e,t,n){return Pg(i,e)+Lg(i,t)+Dg(i,n)}function Ig(i,e){const t=1-i;return t*t*t*e}function kg(i,e){const t=1-i;return 3*t*t*i*e}function Ug(i,e){return 3*(1-i)*i*i*e}function Ng(i,e){return i*i*i*e}function Vr(i,e,t,n,s){return Ig(i,e)+kg(i,t)+Ug(i,n)+Ng(i,s)}class hp extends ei{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vr(e,s.x,r.x,a.x,o.x),Vr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Fg extends ei{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vr(e,s.x,r.x,a.x,o.x),Vr(e,s.y,r.y,a.y,o.y),Vr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class dp extends ei{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Og extends ei{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pp extends ei{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Gr(e,s.x,r.x,a.x),Gr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class mp extends ei{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Gr(e,s.x,r.x,a.x),Gr(e,s.y,r.y,a.y),Gr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wf extends ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(eh(o,c.x,l.x,u.x,f.x),eh(o,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ue().fromArray(s))}return this}}var No=Object.freeze({__proto__:null,ArcCurve:Cg,CatmullRomCurve3:Vf,CubicBezierCurve:hp,CubicBezierCurve3:Fg,EllipseCurve:Hf,LineCurve:dp,LineCurve3:Og,QuadraticBezierCurve:pp,QuadraticBezierCurve3:mp,SplineCurve:Wf});class zg extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new No[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new No[s.type]().fromJSON(s))}return this}}class th extends zg{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new dp(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new pp(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new hp(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Wf(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){const l=new Hf(e,t,n,s,r,a,o,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class qf extends th{constructor(e){super(e),this.uuid=En(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new th().fromJSON(s))}return this}}function Bg(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=gp(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=qg(i,e,r,t)),i.length>80*t){o=1/0,c=1/0;let u=-1/0,f=-1/0;for(let h=t;h<s;h+=t){const d=i[h],m=i[h+1];d<o&&(o=d),m<c&&(c=m),d>u&&(u=d),m>f&&(f=m)}l=Math.max(u-o,f-c),l=l!==0?32767/l:0}return ca(r,a,t,o,c,l,0),a}function gp(i,e,t,n,s){let r;if(s===nv(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=nh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=nh(a/n|0,i[a],i[a+1],r);return r&&sr(r,r.next)&&(fa(r),r=r.next),r}function ms(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(sr(t,t.next)||St(t.prev,t,t.next)===0)){if(fa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ca(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Yg(i,n,s,r);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Gg(i,n,s,r):Hg(i)){e.push(c.i,i.i,l.i),fa(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Vg(ms(i),e),ca(i,e,t,n,s,r,2)):a===2&&Wg(i,e,t,n,s,r):ca(ms(i),e,t,n,s,r,1);break}}}function Hg(i){const e=i.prev,t=i,n=i.next;if(St(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(s,r,a),f=Math.min(o,c,l),h=Math.max(s,r,a),d=Math.max(o,c,l);let m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=h&&m.y>=f&&m.y<=d&&kr(s,o,r,c,a,l,m.x,m.y)&&St(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Gg(i,e,t,n){const s=i.prev,r=i,a=i.next;if(St(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,u=s.y,f=r.y,h=a.y,d=Math.min(o,c,l),m=Math.min(u,f,h),v=Math.max(o,c,l),g=Math.max(u,f,h),p=Ql(d,m,e,t,n),_=Ql(v,g,e,t,n);let b=i.prevZ,x=i.nextZ;for(;b&&b.z>=p&&x&&x.z<=_;){if(b.x>=d&&b.x<=v&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&kr(o,u,c,f,l,h,b.x,b.y)&&St(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&kr(o,u,c,f,l,h,x.x,x.y)&&St(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=v&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&kr(o,u,c,f,l,h,b.x,b.y)&&St(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=_;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&kr(o,u,c,f,l,h,x.x,x.y)&&St(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Vg(i,e){let t=i;do{const n=t.prev,s=t.next.next;!sr(n,s)&&bp(n,t,t.next,s)&&la(n,s)&&la(s,n)&&(e.push(n.i,t.i,s.i),fa(t),fa(t.next),t=i=s),t=t.next}while(t!==i);return ms(t)}function Wg(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Qg(a,o)){let c=xp(a,o);a=ms(a,a.next),c=ms(c,c.next),ca(a,e,t,n,s,r,0),ca(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function qg(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=gp(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Zg(l))}s.sort(jg);for(let r=0;r<s.length;r++)t=Xg(s[r],t);return t}function jg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Xg(i,e){const t=$g(i,e);if(!t)return e;const n=xp(t,i);return ms(n,n.next),ms(t,t.next)}function $g(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(sr(i,t))return t;do{if(sr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&vp(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){const f=Math.abs(s-t.y)/(n-t.x);la(t,i)&&(f<u||f===u&&(t.x>a.x||t.x===a.x&&Kg(a,t)))&&(a=t,u=f)}t=t.next}while(t!==o);return a}function Kg(i,e){return St(i.prev,i,e.prev)<0&&St(e.next,i,i.next)<0}function Yg(i,e,t,n){let s=i;do s.z===0&&(s.z=Ql(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jg(s)}function Jg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Ql(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Zg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function vp(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function kr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&vp(i,e,t,n,s,r,a,o)}function Qg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ev(i,e)&&(la(i,e)&&la(e,i)&&tv(i,e)&&(St(i.prev,i,e.prev)||St(i,e.prev,e))||sr(i,e)&&St(i.prev,i,i.next)>0&&St(e.prev,e,e.next)>0)}function St(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function sr(i,e){return i.x===e.x&&i.y===e.y}function bp(i,e,t,n){const s=Ya(St(i,e,t)),r=Ya(St(i,e,n)),a=Ya(St(t,n,i)),o=Ya(St(t,n,e));return!!(s!==r&&a!==o||s===0&&Ka(i,t,e)||r===0&&Ka(i,n,e)||a===0&&Ka(t,i,n)||o===0&&Ka(t,e,n))}function Ka(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ya(i){return i>0?1:i<0?-1:0}function ev(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&bp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function la(i,e){return St(i.prev,i,i.next)<0?St(i,e,i.next)>=0&&St(i,i.prev,e)>=0:St(i,e,i.prev)<0||St(i,i.next,e)<0}function tv(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function xp(i,e){const t=ef(i.i,i.x,i.y),n=ef(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function nh(i,e,t,n){const s=ef(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ef(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function nv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class iv{static triangulate(e,t,n=2){return Bg(e,t,n)}}class Ws{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Ws.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];ih(e),sh(n,e);let a=e.length;t.forEach(ih);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,sh(n,t[c]);const o=iv.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function ih(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function sh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class $o extends ut{constructor(e=new qf([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new je(s,3)),this.setAttribute("uv",new je(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:sv;let b,x=!1,T,E,R,S;p&&(b=p.getSpacedPoints(u),x=!0,h=!1,T=p.computeFrenetFrames(u,!1),E=new U,R=new U,S=new U),h||(g=0,d=0,m=0,v=0);const w=o.extractPoints(l);let y=w.shape;const C=w.holes;if(!Ws.isClockWise(y)){y=y.reverse();for(let se=0,re=C.length;se<re;se++){const ne=C[se];Ws.isClockWise(ne)&&(C[se]=ne.reverse())}}function O(se){const ne=10000000000000001e-36;let oe=se[0];for(let Z=1;Z<=se.length;Z++){const fe=Z%se.length,pe=se[fe],Se=pe.x-oe.x,Ee=pe.y-oe.y,L=Se*Se+Ee*Ee,M=Math.max(Math.abs(pe.x),Math.abs(pe.y),Math.abs(oe.x),Math.abs(oe.y)),q=ne*M*M;if(L<=q){se.splice(fe,1),Z--;continue}oe=pe}}O(y),C.forEach(O);const N=C.length,D=y;for(let se=0;se<N;se++){const re=C[se];y=y.concat(re)}function F(se,re,ne){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(re,ne)}const z=y.length;function P(se,re,ne){let oe,Z,fe;const pe=se.x-re.x,Se=se.y-re.y,Ee=ne.x-se.x,L=ne.y-se.y,M=pe*pe+Se*Se,q=pe*L-Se*Ee;if(Math.abs(q)>Number.EPSILON){const ee=Math.sqrt(M),de=Math.sqrt(Ee*Ee+L*L),ae=re.x-Se/ee,Oe=re.y+pe/ee,Me=ne.x-L/de,Ue=ne.y+Ee/de,Fe=((Me-ae)*L-(Ue-Oe)*Ee)/(pe*L-Se*Ee);oe=ae+pe*Fe-se.x,Z=Oe+Se*Fe-se.y;const xe=oe*oe+Z*Z;if(xe<=2)return new ue(oe,Z);fe=Math.sqrt(xe/2)}else{let ee=!1;pe>Number.EPSILON?Ee>Number.EPSILON&&(ee=!0):pe<-Number.EPSILON?Ee<-Number.EPSILON&&(ee=!0):Math.sign(Se)===Math.sign(L)&&(ee=!0),ee?(oe=-Se,Z=pe,fe=Math.sqrt(M)):(oe=pe,Z=Se,fe=Math.sqrt(M/2))}return new ue(oe/fe,Z/fe)}const B=[];for(let se=0,re=D.length,ne=re-1,oe=se+1;se<re;se++,ne++,oe++)ne===re&&(ne=0),oe===re&&(oe=0),B[se]=P(D[se],D[ne],D[oe]);const V=[];let Y,K=B.concat();for(let se=0,re=N;se<re;se++){const ne=C[se];Y=[];for(let oe=0,Z=ne.length,fe=Z-1,pe=oe+1;oe<Z;oe++,fe++,pe++)fe===Z&&(fe=0),pe===Z&&(pe=0),Y[oe]=P(ne[oe],ne[fe],ne[pe]);V.push(Y),K=K.concat(Y)}let W;if(g===0)W=Ws.triangulateShape(D,C);else{const se=[],re=[];for(let ne=0;ne<g;ne++){const oe=ne/g,Z=d*Math.cos(oe*Math.PI/2),fe=m*Math.sin(oe*Math.PI/2)+v;for(let pe=0,Se=D.length;pe<Se;pe++){const Ee=F(D[pe],B[pe],fe);ve(Ee.x,Ee.y,-Z),oe===0&&se.push(Ee)}for(let pe=0,Se=N;pe<Se;pe++){const Ee=C[pe];Y=V[pe];const L=[];for(let M=0,q=Ee.length;M<q;M++){const ee=F(Ee[M],Y[M],fe);ve(ee.x,ee.y,-Z),oe===0&&L.push(ee)}oe===0&&re.push(L)}}W=Ws.triangulateShape(se,re)}const J=W.length,me=m+v;for(let se=0;se<z;se++){const re=h?F(y[se],K[se],me):y[se];x?(R.copy(T.normals[0]).multiplyScalar(re.x),E.copy(T.binormals[0]).multiplyScalar(re.y),S.copy(b[0]).add(R).add(E),ve(S.x,S.y,S.z)):ve(re.x,re.y,0)}for(let se=1;se<=u;se++)for(let re=0;re<z;re++){const ne=h?F(y[re],K[re],me):y[re];x?(R.copy(T.normals[se]).multiplyScalar(ne.x),E.copy(T.binormals[se]).multiplyScalar(ne.y),S.copy(b[se]).add(R).add(E),ve(S.x,S.y,S.z)):ve(ne.x,ne.y,f/u*se)}for(let se=g-1;se>=0;se--){const re=se/g,ne=d*Math.cos(re*Math.PI/2),oe=m*Math.sin(re*Math.PI/2)+v;for(let Z=0,fe=D.length;Z<fe;Z++){const pe=F(D[Z],B[Z],oe);ve(pe.x,pe.y,f+ne)}for(let Z=0,fe=C.length;Z<fe;Z++){const pe=C[Z];Y=V[Z];for(let Se=0,Ee=pe.length;Se<Ee;Se++){const L=F(pe[Se],Y[Se],oe);x?ve(L.x,L.y+b[u-1].y,b[u-1].x+ne):ve(L.x,L.y,f+ne)}}}G(),Q();function G(){const se=s.length/3;if(h){let re=0,ne=z*re;for(let oe=0;oe<J;oe++){const Z=W[oe];be(Z[2]+ne,Z[1]+ne,Z[0]+ne)}re=u+g*2,ne=z*re;for(let oe=0;oe<J;oe++){const Z=W[oe];be(Z[0]+ne,Z[1]+ne,Z[2]+ne)}}else{for(let re=0;re<J;re++){const ne=W[re];be(ne[2],ne[1],ne[0])}for(let re=0;re<J;re++){const ne=W[re];be(ne[0]+z*u,ne[1]+z*u,ne[2]+z*u)}}n.addGroup(se,s.length/3-se,0)}function Q(){const se=s.length/3;let re=0;ce(D,re),re+=D.length;for(let ne=0,oe=C.length;ne<oe;ne++){const Z=C[ne];ce(Z,re),re+=Z.length}n.addGroup(se,s.length/3-se,1)}function ce(se,re){let ne=se.length;for(;--ne>=0;){const oe=ne;let Z=ne-1;Z<0&&(Z=se.length-1);for(let fe=0,pe=u+g*2;fe<pe;fe++){const Se=z*fe,Ee=z*(fe+1),L=re+oe+Se,M=re+Z+Se,q=re+Z+Ee,ee=re+oe+Ee;Re(L,M,q,ee)}}}function ve(se,re,ne){c.push(se),c.push(re),c.push(ne)}function be(se,re,ne){We(se),We(re),We(ne);const oe=s.length/3,Z=_.generateTopUV(n,s,oe-3,oe-2,oe-1);k(Z[0]),k(Z[1]),k(Z[2])}function Re(se,re,ne,oe){We(se),We(re),We(oe),We(re),We(ne),We(oe);const Z=s.length/3,fe=_.generateSideWallUV(n,s,Z-6,Z-3,Z-2,Z-1);k(fe[0]),k(fe[1]),k(fe[3]),k(fe[1]),k(fe[2]),k(fe[3])}function We(se){s.push(c[se*3+0]),s.push(c[se*3+1]),s.push(c[se*3+2])}function k(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return rv(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new No[s.type]().fromJSON(s)),new $o(n,e.options)}}const sv={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new ue(r,a),new ue(o,c),new ue(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],d=e[s*3+1],m=e[s*3+2],v=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new ue(a,1-c),new ue(l,1-f),new ue(h,1-m),new ue(v,1-p)]:[new ue(o,1-c),new ue(u,1-f),new ue(d,1-m),new ue(g,1-p)]}};function rv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class da extends Bf{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new da(e.radius,e.detail)}}class pa extends ut{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=tt(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],u=1/t,f=new U,h=new ue,d=new U,m=new U,v=new U;let g=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(m)}for(let _=0;_<=t;_++){const b=n+_*u*s,x=Math.sin(b),T=Math.cos(b);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*x,f.y=e[E].y,f.z=e[E].x*T,a.push(f.x,f.y,f.z),h.x=_/t,h.y=E/(e.length-1),o.push(h.x,h.y);const R=c[3*E+0]*x,S=c[3*E+1],w=c[3*E+0]*T;l.push(R,S,w)}}for(let _=0;_<t;_++)for(let b=0;b<e.length-1;b++){const x=b+_*e.length,T=x,E=x+e.length,R=x+e.length+1,S=x+1;r.push(T,E,S),r.push(R,S,E)}this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("uv",new je(o,2)),this.setAttribute("normal",new je(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pa(e.points,e.segments,e.phiStart,e.phiLength)}}class Fn extends ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,f=e/o,h=t/c,d=[],m=[],v=[],g=[];for(let p=0;p<u;p++){const _=p*h-a;for(let b=0;b<l;b++){const x=b*f-r;m.push(x,-_,0),v.push(0,0,1),g.push(b/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){const b=_+l*p,x=_+l*(p+1),T=_+1+l*(p+1),E=_+1+l*p;d.push(b,x,E),d.push(x,T,E)}this.setIndex(d),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(v,3)),this.setAttribute("uv",new je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fn(e.width,e.height,e.widthSegments,e.heightSegments)}}class jf extends ut{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],u=[];let f=e;const h=(t-e)/s,d=new U,m=new ue;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){const p=r+g/n*a;d.x=f*Math.cos(p),d.y=f*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,u.push(m.x,m.y)}f+=h}for(let v=0;v<s;v++){const g=v*(n+1);for(let p=0;p<n;p++){const _=p+g,b=_,x=_+n+1,T=_+n+2,E=_+1;o.push(b,x,E),o.push(x,T,E)}}this.setIndex(o),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jf(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ds extends ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const u=[],f=new U,h=new U,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const _=[],b=p/n;let x=0;p===0&&a===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){const E=T/t;f.x=-e*Math.cos(s+E*r)*Math.sin(a+b*o),f.y=e*Math.cos(a+b*o),f.z=e*Math.sin(s+E*r)*Math.sin(a+b*o),m.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),g.push(E+x,1-b),_.push(l++)}u.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){const b=u[p][_+1],x=u[p][_],T=u[p+1][_],E=u[p+1][_+1];(p!==0||a>0)&&d.push(b,x,E),(p!==n-1||c<Math.PI)&&d.push(x,T,E)}this.setIndex(d),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(v,3)),this.setAttribute("uv",new je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ds(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ma extends ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],l=[],u=new U,f=new U,h=new U;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){const v=m/s*r,g=d/n*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(v),f.y=(e+t*Math.cos(g))*Math.sin(v),f.z=t*Math.sin(g),o.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),h.subVectors(f,u).normalize(),c.push(h.x,h.y,h.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){const v=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,_=(s+1)*d+m;a.push(v,g,_),a.push(g,p,_)}this.setIndex(a),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ma(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Xf extends ut{constructor(e=new mp(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new U,c=new U,l=new ue;let u=new U;const f=[],h=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new je(f,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(d,2));function v(){for(let b=0;b<t;b++)g(b);g(r===!1?t:0),_(),p()}function g(b){u=e.getPointAt(b/t,u);const x=a.normals[b],T=a.binormals[b];for(let E=0;E<=s;E++){const R=E/s*Math.PI*2,S=Math.sin(R),w=-Math.cos(R);c.x=w*x.x+S*T.x,c.y=w*x.y+S*T.y,c.z=w*x.z+S*T.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,f.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=t;b++)for(let x=1;x<=s;x++){const T=(s+1)*(b-1)+(x-1),E=(s+1)*b+(x-1),R=(s+1)*b+x,S=(s+1)*(b-1)+x;m.push(T,E,S),m.push(E,R,S)}}function _(){for(let b=0;b<=t;b++)for(let x=0;x<=s;x++)l.x=b/t,l.y=x/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Xf(new No[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class vn extends $n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kd,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class an extends vn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class av extends $n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=w0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ov extends $n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ja(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function cv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function lv(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function rh(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function _p(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class ga{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class fv extends ga{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vu,endingEnd:vu}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case bu:r=e,o=2*t-n;break;case xu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case bu:a=e,c=2*n-t;break;case xu:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),v=m*m,g=v*m,p=-h*g+2*h*v-h*m,_=(1+h)*g+(-1.5-2*h)*v+(-.5+h)*m+1,b=(-1-d)*g+(1.5+d)*v+.5*m,x=d*g-d*v;for(let T=0;T!==o;++T)r[T]=p*a[u+T]+_*a[l+T]+b*a[c+T]+x*a[f+T];return r}}class uv extends ga{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*f+a[c+h]*u;return r}}class hv extends ga{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Bn{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ja(t,this.TimeBufferType),this.values=Ja(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ja(e.times,Array),values:Ja(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fv(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ta:t=this.InterpolantFactoryMethodDiscrete;break;case na:t=this.InterpolantFactoryMethodLinear;break;case ic:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return na;case this.InterpolantFactoryMethodSmooth:return ic}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&cv(s))for(let o=0,c=s.length;o!==c;++o){const l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ic,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{const f=o*n,h=f-n,d=f+n;for(let m=0;m!==n;++m){const v=t[f+m];if(v!==t[h+m]||v!==t[d+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const f=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=na;class dr extends Bn{constructor(e,t,n){super(e,t,n)}}dr.prototype.ValueTypeName="bool";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=ta;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;class yp extends Bn{constructor(e,t,n,s){super(e,t,n,s)}}yp.prototype.ValueTypeName="color";class rr extends Bn{constructor(e,t,n,s){super(e,t,n,s)}}rr.prototype.ValueTypeName="number";class dv extends ga{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t);let l=e*o;for(let u=l+o;l!==u;l+=4)zn.slerpFlat(r,0,a,l-o,a,l,c);return r}}class ar extends Bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new dv(this.times,this.values,this.getValueSize(),e)}}ar.prototype.ValueTypeName="quaternion";ar.prototype.InterpolantFactoryMethodSmooth=void 0;class pr extends Bn{constructor(e,t,n){super(e,t,n)}}pr.prototype.ValueTypeName="string";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=ta;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;class or extends Bn{constructor(e,t,n,s){super(e,t,n,s)}}or.prototype.ValueTypeName="vector";class pv{constructor(e="",t=-1,n=[],s=_0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=En(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(gv(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Bn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const u=lv(c);c=rh(c,1,u),l=rh(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new rr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],u=l.name.match(r);if(u&&u.length>1){const f=u[1];let h=s[f];h||(s[f]=h=[]),h.push(l)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(f,h,d,m,v){if(d.length!==0){const g=[],p=[];_p(d,g,p,m),g.length!==0&&v.push(new f(h,g,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let f=0;f<l.length;f++){const h=l[f].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const d={};let m;for(m=0;m<h.length;m++)if(h[m].morphTargets)for(let v=0;v<h[m].morphTargets.length;v++)d[h[m].morphTargets[v]]=-1;for(const v in d){const g=[],p=[];for(let _=0;_!==h[m].morphTargets.length;++_){const b=h[m];g.push(b.time),p.push(b.morphTarget===v?1:0)}s.push(new rr(".morphTargetInfluence["+v+"]",g,p))}c=d.length*a}else{const d=".bones["+t[f].name+"]";n(or,d+".position",h,"pos",s),n(ar,d+".quaternion",h,"rot",s),n(or,d+".scale",h,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function mv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return rr;case"vector":case"vector2":case"vector3":case"vector4":return or;case"color":return yp;case"quaternion":return ar;case"bool":case"boolean":return dr;case"string":return pr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function gv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=mv(i.type);if(i.times===void 0){const t=[],n=[];_p(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const bi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class vv{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){const f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){const d=l[f],m=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const bv=new vv;class mr{constructor(e){this.manager=e!==void 0?e:bv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}mr.DEFAULT_MATERIAL_NAME="__DEFAULT";const li={};class xv extends Error{constructor(e,t){super(e),this.response=t}}class wp extends mr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=bi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(li[e]!==void 0){li[e].push({onLoad:t,onProgress:n,onError:s});return}li[e]=[],li[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=li[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=h?parseInt(h):0,m=d!==0;let v=0;const g=new ReadableStream({start(p){_();function _(){f.read().then(({done:b,value:x})=>{if(b)p.close();else{v+=x.byteLength;const T=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let E=0,R=u.length;E<R;E++){const S=u[E];S.onProgress&&S.onProgress(T)}p.enqueue(x),_()}},b=>{p.error(b)})}}});return new Response(g)}else throw new xv(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(o),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{bi.add(`file:${e}`,l);const u=li[e];delete li[e];for(let f=0,h=u.length;f<h;f++){const d=u[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{const u=li[e];if(u===void 0)throw this.manager.itemError(e),l;delete li[e];for(let f=0,h=u.length;f<h;f++){const d=u[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ks=new WeakMap;class _v extends mr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=bi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=ks.get(a);f===void 0&&(f=[],ks.set(a,f)),f.push({onLoad:t,onError:s})}return a}const o=sa("img");function c(){u(),t&&t(this);const f=ks.get(this)||[];for(let h=0;h<f.length;h++){const d=f[h];d.onLoad&&d.onLoad(this)}ks.delete(this),r.manager.itemEnd(e)}function l(f){u(),s&&s(f),bi.remove(`image:${e}`);const h=ks.get(this)||[];for(let d=0;d<h.length;d++){const m=h[d];m.onError&&m.onError(f)}ks.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),bi.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class $f extends mr{constructor(e){super(e)}load(e,t,n,s){const r=new Dt,a=new _v(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Kf extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const Dc=new Ze,ah=new U,oh=new U;class Yf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nf,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ah.setFromMatrixPosition(e.matrixWorld),t.position.copy(ah),oh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(oh),t.updateMatrixWorld(),Dc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class yv extends Yf{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=nr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class wv extends Kf{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new yv}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const ch=new Ze,Er=new U,Ic=new U;class Mv extends Yf{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ue(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Er.setFromMatrixPosition(e.matrixWorld),n.position.copy(Er),Ic.copy(n.position),Ic.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ic),n.updateMatrixWorld(),s.makeTranslation(-Er.x,-Er.y,-Er.z),ch.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ch,n.coordinateSystem,n.reversedDepth)}}class Sv extends Kf{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Mv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Ko extends ip{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Tv extends Yf{constructor(){super(new Ko(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Mp extends Kf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new Tv}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Wr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class va extends ut{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const kc=new WeakMap;class Ev extends mr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=bi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{if(kc.has(a)===!0)s&&s(kc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return bi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),kc.set(c,l),bi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});bi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Av extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Rv{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Jf="\\[\\]\\.:\\/",Cv=new RegExp("["+Jf+"]","g"),Zf="[^"+Jf+"]",Pv="[^"+Jf.replace("\\.","")+"]",Lv=/((?:WC+[\/:])*)/.source.replace("WC",Zf),Dv=/(WCOD+)?/.source.replace("WCOD",Pv),Iv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zf),kv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zf),Uv=new RegExp("^"+Lv+Dv+Iv+kv+"$"),Nv=["material","materials","bones","map"];class Fv{constructor(e,t,n){const s=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ft{constructor(e,t,n){this.path=t,this.parsedPath=n||ft.parseTrackName(t),this.node=ft.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ft.Composite(e,t,n):new ft(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cv,"")}static parseTrackName(e){const t=Uv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Nv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=ft.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[s];if(a===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ft.Composite=Fv;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function lh(i,e,t,n){const s=Ov(n);switch(t){case qd:return i*e;case jo:return i*e/s.components*s.byteLength;case Ef:return i*e/s.components*s.byteLength;case Xd:return i*e*2/s.components*s.byteLength;case Af:return i*e*2/s.components*s.byteLength;case jd:return i*e*3/s.components*s.byteLength;case pn:return i*e*4/s.components*s.byteLength;case Rf:return i*e*4/s.components*s.byteLength;case bo:case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _o:case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:case Tl:return Math.max(i,16)*Math.max(e,8)/4;case wl:case Sl:return Math.max(i,8)*Math.max(e,8)/2;case El:case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Vl:case Wl:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*16;case jl:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $l:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ov(i){switch(i){case On:case Hd:return{byteLength:1,components:1};case Jr:case Gd:case Nn:return{byteLength:2,components:1};case Sf:case Tf:return{byteLength:2,components:4};case ji:case Mf:case Un:return{byteLength:4,components:1};case Vd:case Wd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wf);function Sp(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function zv(i){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){const u=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,u);else{f.sort((d,m)=>d.start-m.start);let h=0;for(let d=1;d<f.length;d++){const m=f[h],v=f[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++h,f[h]=v)}f.length=h+1;for(let d=0,m=f.length;d<m;d++){const v=f[d];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Bv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hv=`#ifdef USE_ALPHAHASH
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
#endif`,Gv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jv=`#ifdef USE_AOMAP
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
#endif`,Xv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$v=`#ifdef USE_BATCHING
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
#endif`,Kv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qv=`#ifdef USE_IRIDESCENCE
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
#endif`,eb=`#ifdef USE_BUMPMAP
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
#endif`,tb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ib=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ab=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ob=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lb=`#define PI 3.141592653589793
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
} // validated`,fb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ub=`vec3 transformedNormal = objectNormal;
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
#endif`,hb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,db=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gb="gl_FragColor = linearToOutputTexel( gl_FragColor );",vb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bb=`#ifdef USE_ENVMAP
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
#endif`,xb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_b=`#ifdef USE_ENVMAP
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
#endif`,yb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wb=`#ifdef USE_ENVMAP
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
#endif`,Mb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Eb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ab=`#ifdef USE_GRADIENTMAP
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
}`,Rb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lb=`uniform bool receiveShadow;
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
#endif`,Db=`#ifdef USE_ENVMAP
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
#endif`,Ib=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ub=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fb=`PhysicalMaterial material;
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
#endif`,Ob=`struct PhysicalMaterial {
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
}`,zb=`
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
#endif`,Bb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$b=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kb=`#if defined( USE_POINTS_UV )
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
#endif`,Yb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ex=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`#ifdef USE_MORPHTARGETS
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
#endif`,nx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ix=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ox=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cx=`#ifdef USE_NORMALMAP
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
#endif`,lx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ux=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,px=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_x=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sx=`float getShadowMask() {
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
}`,Tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ex=`#ifdef USE_SKINNING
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
#endif`,Ax=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rx=`#ifdef USE_SKINNING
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
#endif`,Cx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Px=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ix=`#ifdef USE_TRANSMISSION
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
#endif`,kx=`#ifdef USE_TRANSMISSION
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bx=`uniform sampler2D t2D;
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`#include <common>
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
}`,jx=`#if DEPTH_PACKING == 3200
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
}`,Xx=`#define DISTANCE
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
}`,$x=`#define DISTANCE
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`uniform float scale;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,Qx=`#include <common>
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
}`,e_=`uniform vec3 diffuse;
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
}`,t_=`#define LAMBERT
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
}`,n_=`#define LAMBERT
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
}`,i_=`#define MATCAP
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
}`,s_=`#define MATCAP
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
}`,r_=`#define NORMAL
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
}`,a_=`#define NORMAL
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
}`,o_=`#define PHONG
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
}`,c_=`#define PHONG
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
}`,l_=`#define STANDARD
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
}`,f_=`#define STANDARD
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
}`,u_=`#define TOON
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
}`,h_=`#define TOON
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
}`,d_=`uniform float size;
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
}`,p_=`uniform vec3 diffuse;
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
}`,m_=`#include <common>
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
}`,g_=`uniform vec3 color;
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
}`,v_=`uniform float rotation;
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
}`,b_=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Bv,alphahash_pars_fragment:Hv,alphamap_fragment:Gv,alphamap_pars_fragment:Vv,alphatest_fragment:Wv,alphatest_pars_fragment:qv,aomap_fragment:jv,aomap_pars_fragment:Xv,batching_pars_vertex:$v,batching_vertex:Kv,begin_vertex:Yv,beginnormal_vertex:Jv,bsdfs:Zv,iridescence_fragment:Qv,bumpmap_pars_fragment:eb,clipping_planes_fragment:tb,clipping_planes_pars_fragment:nb,clipping_planes_pars_vertex:ib,clipping_planes_vertex:sb,color_fragment:rb,color_pars_fragment:ab,color_pars_vertex:ob,color_vertex:cb,common:lb,cube_uv_reflection_fragment:fb,defaultnormal_vertex:ub,displacementmap_pars_vertex:hb,displacementmap_vertex:db,emissivemap_fragment:pb,emissivemap_pars_fragment:mb,colorspace_fragment:gb,colorspace_pars_fragment:vb,envmap_fragment:bb,envmap_common_pars_fragment:xb,envmap_pars_fragment:_b,envmap_pars_vertex:yb,envmap_physical_pars_fragment:Db,envmap_vertex:wb,fog_vertex:Mb,fog_pars_vertex:Sb,fog_fragment:Tb,fog_pars_fragment:Eb,gradientmap_pars_fragment:Ab,lightmap_pars_fragment:Rb,lights_lambert_fragment:Cb,lights_lambert_pars_fragment:Pb,lights_pars_begin:Lb,lights_toon_fragment:Ib,lights_toon_pars_fragment:kb,lights_phong_fragment:Ub,lights_phong_pars_fragment:Nb,lights_physical_fragment:Fb,lights_physical_pars_fragment:Ob,lights_fragment_begin:zb,lights_fragment_maps:Bb,lights_fragment_end:Hb,logdepthbuf_fragment:Gb,logdepthbuf_pars_fragment:Vb,logdepthbuf_pars_vertex:Wb,logdepthbuf_vertex:qb,map_fragment:jb,map_pars_fragment:Xb,map_particle_fragment:$b,map_particle_pars_fragment:Kb,metalnessmap_fragment:Yb,metalnessmap_pars_fragment:Jb,morphinstance_vertex:Zb,morphcolor_vertex:Qb,morphnormal_vertex:ex,morphtarget_pars_vertex:tx,morphtarget_vertex:nx,normal_fragment_begin:ix,normal_fragment_maps:sx,normal_pars_fragment:rx,normal_pars_vertex:ax,normal_vertex:ox,normalmap_pars_fragment:cx,clearcoat_normal_fragment_begin:lx,clearcoat_normal_fragment_maps:fx,clearcoat_pars_fragment:ux,iridescence_pars_fragment:hx,opaque_fragment:dx,packing:px,premultiplied_alpha_fragment:mx,project_vertex:gx,dithering_fragment:vx,dithering_pars_fragment:bx,roughnessmap_fragment:xx,roughnessmap_pars_fragment:_x,shadowmap_pars_fragment:yx,shadowmap_pars_vertex:wx,shadowmap_vertex:Mx,shadowmask_pars_fragment:Sx,skinbase_vertex:Tx,skinning_pars_vertex:Ex,skinning_vertex:Ax,skinnormal_vertex:Rx,specularmap_fragment:Cx,specularmap_pars_fragment:Px,tonemapping_fragment:Lx,tonemapping_pars_fragment:Dx,transmission_fragment:Ix,transmission_pars_fragment:kx,uv_pars_fragment:Ux,uv_pars_vertex:Nx,uv_vertex:Fx,worldpos_vertex:Ox,background_vert:zx,background_frag:Bx,backgroundCube_vert:Hx,backgroundCube_frag:Gx,cube_vert:Vx,cube_frag:Wx,depth_vert:qx,depth_frag:jx,distanceRGBA_vert:Xx,distanceRGBA_frag:$x,equirect_vert:Kx,equirect_frag:Yx,linedashed_vert:Jx,linedashed_frag:Zx,meshbasic_vert:Qx,meshbasic_frag:e_,meshlambert_vert:t_,meshlambert_frag:n_,meshmatcap_vert:i_,meshmatcap_frag:s_,meshnormal_vert:r_,meshnormal_frag:a_,meshphong_vert:o_,meshphong_frag:c_,meshphysical_vert:l_,meshphysical_frag:f_,meshtoon_vert:u_,meshtoon_frag:h_,points_vert:d_,points_frag:p_,shadow_vert:m_,shadow_frag:g_,sprite_vert:v_,sprite_frag:b_},Pe={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Wn={basic:{uniforms:Kt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Kt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new ye(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Kt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Kt([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Kt([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new ye(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Kt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Kt([Pe.points,Pe.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Kt([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Kt([Pe.common,Pe.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Kt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Kt([Pe.sprite,Pe.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Kt([Pe.common,Pe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Kt([Pe.lights,Pe.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Wn.physical={uniforms:Kt([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const Za={r:0,b:0,g:0},Qi=new Jn,x_=new Ze;function __(i,e,t,n,s,r,a){const o=new ye(0);let c=r===!0?0:1,l,u,f=null,h=0,d=null;function m(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?t:e).get(x)),x}function v(b){let x=!1;const T=m(b);T===null?p(o,c):T&&T.isColor&&(p(T,1),x=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,x){const T=m(x);T&&(T.isCubeTexture||T.mapping===qo)?(u===void 0&&(u=new Je(new ha(1,1,1),new gt({name:"BackgroundCubeMaterial",uniforms:ir(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,R,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Qi.copy(x.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(x_.makeRotationFromEuler(Qi)),u.material.toneMapped=rt.getTransfer(T.colorSpace)!==pt,(f!==T||h!==T.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=T,h=T.version,d=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Je(new Fn(2,2),new gt({name:"BackgroundMaterial",uniforms:ir(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=rt.getTransfer(T.colorSpace)!==pt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||h!==T.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=T,h=T.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,x){b.getRGB(Za,np(i)),n.buffers.color.setClear(Za.r,Za.g,Za.b,x,a)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,x=1){o.set(b),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(o,c)},render:v,addToRenderList:g,dispose:_}}function y_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(y,C,I,O,N){let D=!1;const F=f(O,I,C);r!==F&&(r=F,l(r.object)),D=d(y,O,I,N),D&&m(y,O,I,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,x(y,C,I,O),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function f(y,C,I){const O=I.wireframe===!0;let N=n[y.id];N===void 0&&(N={},n[y.id]=N);let D=N[C.id];D===void 0&&(D={},N[C.id]=D);let F=D[O];return F===void 0&&(F=h(c()),D[O]=F),F}function h(y){const C=[],I=[],O=[];for(let N=0;N<t;N++)C[N]=0,I[N]=0,O[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:O,object:y,attributes:{},index:null}}function d(y,C,I,O){const N=r.attributes,D=C.attributes;let F=0;const z=I.getAttributes();for(const P in z)if(z[P].location>=0){const V=N[P];let Y=D[P];if(Y===void 0&&(P==="instanceMatrix"&&y.instanceMatrix&&(Y=y.instanceMatrix),P==="instanceColor"&&y.instanceColor&&(Y=y.instanceColor)),V===void 0||V.attribute!==Y||Y&&V.data!==Y.data)return!0;F++}return r.attributesNum!==F||r.index!==O}function m(y,C,I,O){const N={},D=C.attributes;let F=0;const z=I.getAttributes();for(const P in z)if(z[P].location>=0){let V=D[P];V===void 0&&(P==="instanceMatrix"&&y.instanceMatrix&&(V=y.instanceMatrix),P==="instanceColor"&&y.instanceColor&&(V=y.instanceColor));const Y={};Y.attribute=V,V&&V.data&&(Y.data=V.data),N[P]=Y,F++}r.attributes=N,r.attributesNum=F,r.index=O}function v(){const y=r.newAttributes;for(let C=0,I=y.length;C<I;C++)y[C]=0}function g(y){p(y,0)}function p(y,C){const I=r.newAttributes,O=r.enabledAttributes,N=r.attributeDivisors;I[y]=1,O[y]===0&&(i.enableVertexAttribArray(y),O[y]=1),N[y]!==C&&(i.vertexAttribDivisor(y,C),N[y]=C)}function _(){const y=r.newAttributes,C=r.enabledAttributes;for(let I=0,O=C.length;I<O;I++)C[I]!==y[I]&&(i.disableVertexAttribArray(I),C[I]=0)}function b(y,C,I,O,N,D,F){F===!0?i.vertexAttribIPointer(y,C,I,N,D):i.vertexAttribPointer(y,C,I,O,N,D)}function x(y,C,I,O){v();const N=O.attributes,D=I.getAttributes(),F=C.defaultAttributeValues;for(const z in D){const P=D[z];if(P.location>=0){let B=N[z];if(B===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(B=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(B=y.instanceColor)),B!==void 0){const V=B.normalized,Y=B.itemSize,K=e.get(B);if(K===void 0)continue;const W=K.buffer,J=K.type,me=K.bytesPerElement,G=J===i.INT||J===i.UNSIGNED_INT||B.gpuType===Mf;if(B.isInterleavedBufferAttribute){const Q=B.data,ce=Q.stride,ve=B.offset;if(Q.isInstancedInterleavedBuffer){for(let be=0;be<P.locationSize;be++)p(P.location+be,Q.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let be=0;be<P.locationSize;be++)g(P.location+be);i.bindBuffer(i.ARRAY_BUFFER,W);for(let be=0;be<P.locationSize;be++)b(P.location+be,Y/P.locationSize,J,V,ce*me,(ve+Y/P.locationSize*be)*me,G)}else{if(B.isInstancedBufferAttribute){for(let Q=0;Q<P.locationSize;Q++)p(P.location+Q,B.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Q=0;Q<P.locationSize;Q++)g(P.location+Q);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Q=0;Q<P.locationSize;Q++)b(P.location+Q,Y/P.locationSize,J,V,Y*me,Y/P.locationSize*Q*me,G)}}else if(F!==void 0){const V=F[z];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(P.location,V);break;case 3:i.vertexAttrib3fv(P.location,V);break;case 4:i.vertexAttrib4fv(P.location,V);break;default:i.vertexAttrib1fv(P.location,V)}}}}_()}function T(){S();for(const y in n){const C=n[y];for(const I in C){const O=C[I];for(const N in O)u(O[N].object),delete O[N];delete C[I]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;const C=n[y.id];for(const I in C){const O=C[I];for(const N in O)u(O[N].object),delete O[N];delete C[I]}delete n[y.id]}function R(y){for(const C in n){const I=n[C];if(I[y.id]===void 0)continue;const O=I[y.id];for(const N in O)u(O[N].object),delete O[N];delete I[y.id]}}function S(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function w_(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function o(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let d=0;for(let m=0;m<f;m++)d+=u[m];t.update(d,n,1)}function c(l,u,f,h){if(f===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)a(l[m],u[m],h[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let m=0;for(let v=0;v<f;v++)m+=u[v]*h[v];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function M_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==pn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const S=R===Nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==On&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Un&&!S)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:T,maxSamples:E}}function S_(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new os,o=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){const m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{const _=r?0:n,b=_*4;let x=p.clippingState||null;c.value=x,x=u(m,h,b,d);for(let T=0;T!==b;++T)x[T]=t[T];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,m){const v=f!==null?f.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const p=d+v*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,x=d;b!==v;++b,x+=4)a.copy(f[b]).applyMatrix4(_,o),a.normal.toArray(g,x),g[x+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function T_(i){let e=new WeakMap;function t(a,o){return o===_l?a.mapping=er:o===yl&&(a.mapping=tr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===_l||o===yl)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new vg(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const qs=4,fh=[.125,.215,.35,.446,.526,.582],hs=20,Uc=new Ko,uh=new ye;let Nc=null,Fc=0,Oc=0,zc=!1;const cs=(1+Math.sqrt(5))/2,Us=1/cs,hh=[new U(-cs,Us,0),new U(cs,Us,0),new U(-Us,0,cs),new U(Us,0,cs),new U(0,cs,-Us),new U(0,cs,Us),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],E_=new U;class tf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=E_}=r;Nc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),Oc=this._renderer.getActiveMipmapLevel(),zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Nc,Fc,Oc),this._renderer.xr.enabled=zc,e.scissorTest=!1,Qa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===er||e.mapping===tr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),Oc=this._renderer.getActiveMipmapLevel(),zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:Nn,format:pn,colorSpace:Qt,depthBuffer:!1},s=dh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dh(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=A_(r)),this._blurMaterial=R_(r,e,t)}return s}_compileMaterial(e){const t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,Uc)}_sceneToCubeUV(e,t,n,s,r){const c=new Jt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(uh),f.toneMapping=Gi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const v=new It({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),g=new Je(new ha,v);let p=!1;const _=e.background;_?_.isColor&&(v.color.copy(_),e.background=null,p=!0):(v.color.copy(uh),p=!0);for(let b=0;b<6;b++){const x=b%3;x===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[b],r.y,r.z)):x===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[b]));const T=this._cubeSize;Qa(s,x*T,b>2?T:0,T,T),f.setRenderTarget(s),p&&f.render(g,c),f.render(e,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=h,e.background=_}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===er||e.mapping===tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ph());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Je(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;Qa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Uc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=hh[(s-r-1)%hh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Je(this._lodPlanes[s],l),h=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*hs-1),v=r/m,g=isFinite(r)?1+Math.floor(u*v):hs;g>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${hs}`);const p=[];let _=0;for(let R=0;R<hs;++R){const S=R/v,w=Math.exp(-S*S/2);p.push(w),R===0?_+=w:R<g&&(_+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:b}=this;h.dTheta.value=m,h.mipInt.value=b-n;const x=this._sizeLods[s],T=3*x*(s>b-qs?s-b+qs:0),E=4*(this._cubeSize-x);Qa(t,T,E,3*x,2*x),c.setRenderTarget(t),c.render(f,Uc)}}function A_(i){const e=[],t=[],n=[];let s=i;const r=i-qs+1+fh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let c=1/o;a>i-qs?c=fh[a-i+qs-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,m=6,v=3,g=2,p=1,_=new Float32Array(v*m*d),b=new Float32Array(g*m*d),x=new Float32Array(p*m*d);for(let E=0;E<d;E++){const R=E%3*2/3-1,S=E>2?0:-1,w=[R,S,0,R+2/3,S,0,R+2/3,S+1,0,R,S,0,R+2/3,S+1,0,R,S+1,0];_.set(w,v*m*E),b.set(h,g*m*E);const y=[E,E,E,E,E,E];x.set(y,p*m*E)}const T=new ut;T.setAttribute("position",new Et(_,v)),T.setAttribute("uv",new Et(b,g)),T.setAttribute("faceIndex",new Et(x,p)),e.push(T),s>qs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function dh(i,e,t){const n=new gn(i,e,t);return n.texture.mapping=qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function R_(i,e,t){const n=new Float32Array(hs),s=new U(0,1,0);return new gt({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qf(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function ph(){return new gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qf(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function mh(){return new gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Qf(){return`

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
	`}function C_(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===_l||c===yl,u=c===er||c===tr;if(l||u){let f=e.get(o);const h=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new tf(i)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{const d=o.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new tf(i)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function P_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ra("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function L_(i,e,t,n){const s={},r=new WeakMap;function a(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const m in h.attributes)e.remove(h.attributes[m]);h.removeEventListener("dispose",a),delete s[h.id];const d=r.get(h);d&&(e.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(f,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function c(f){const h=f.attributes;for(const d in h)e.update(h[d],i.ARRAY_BUFFER)}function l(f){const h=[],d=f.index,m=f.attributes.position;let v=0;if(d!==null){const _=d.array;v=d.version;for(let b=0,x=_.length;b<x;b+=3){const T=_[b+0],E=_[b+1],R=_[b+2];h.push(T,E,E,R,R,T)}}else if(m!==void 0){const _=m.array;v=m.version;for(let b=0,x=_.length/3-1;b<x;b+=3){const T=b+0,E=b+1,R=b+2;h.push(T,E,E,R,R,T)}}else return;const g=new(Jd(h)?tp:ep)(h,1);g.version=v;const p=r.get(f);p&&e.remove(p),r.set(f,g)}function u(f){const h=r.get(f);if(h){const d=f.index;d!==null&&h.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:u}}function D_(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function l(h,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,h*a,m),t.update(d,n,m))}function u(h,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function f(h,d,m,v){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)l(h[p]/a,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,h,0,v,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*v[_];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function I_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function k_(i,e,t){const n=new WeakMap,s=new at;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==f){let w=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();const d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let b=0;d===!0&&(b=1),m===!0&&(b=2),v===!0&&(b=3);let x=o.attributes.position.count*b,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const E=new Float32Array(x*T*4*f),R=new Lf(E,x,T,f);R.type=Un,R.needsUpdate=!0;const S=b*4;for(let y=0;y<f;y++){const C=g[y],I=p[y],O=_[y],N=x*T*4*y;for(let D=0;D<C.count;D++){const F=D*S;d===!0&&(s.fromBufferAttribute(C,D),E[N+F+0]=s.x,E[N+F+1]=s.y,E[N+F+2]=s.z,E[N+F+3]=0),m===!0&&(s.fromBufferAttribute(I,D),E[N+F+4]=s.x,E[N+F+5]=s.y,E[N+F+6]=s.z,E[N+F+7]=0),v===!0&&(s.fromBufferAttribute(O,D),E[N+F+8]=s.x,E[N+F+9]=s.y,E[N+F+10]=s.z,E[N+F+11]=O.itemSize===4?s.w:1)}}h={count:f,texture:R,size:new ue(x,T)},n.set(o,h),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];const m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function U_(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,f=e.get(c,u);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return f}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}const Tp=new Dt,gh=new Of(1,1),Ep=new Lf,Ap=new tg,Rp=new sp,vh=[],bh=[],xh=new Float32Array(16),_h=new Float32Array(9),yh=new Float32Array(4);function gr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=vh[s];if(r===void 0&&(r=new Float32Array(s),vh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Yo(i,e){let t=bh[e];t===void 0&&(t=new Int32Array(e),bh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function N_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function F_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function O_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function z_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function B_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(kt(t,n))return;yh.set(n),i.uniformMatrix2fv(this.addr,!1,yh),Ut(t,n)}}function H_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(kt(t,n))return;_h.set(n),i.uniformMatrix3fv(this.addr,!1,_h),Ut(t,n)}}function G_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(kt(t,n))return;xh.set(n),i.uniformMatrix4fv(this.addr,!1,xh),Ut(t,n)}}function V_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function W_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function q_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function j_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function X_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function K_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function Y_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function J_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(gh.compareFunction=Yd,r=gh):r=Tp,t.setTexture2D(e||r,s)}function Z_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ap,s)}function Q_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Rp,s)}function e1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ep,s)}function t1(i){switch(i){case 5126:return N_;case 35664:return F_;case 35665:return O_;case 35666:return z_;case 35674:return B_;case 35675:return H_;case 35676:return G_;case 5124:case 35670:return V_;case 35667:case 35671:return W_;case 35668:case 35672:return q_;case 35669:case 35673:return j_;case 5125:return X_;case 36294:return $_;case 36295:return K_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return J_;case 35679:case 36299:case 36307:return Z_;case 35680:case 36300:case 36308:case 36293:return Q_;case 36289:case 36303:case 36311:case 36292:return e1}}function n1(i,e){i.uniform1fv(this.addr,e)}function i1(i,e){const t=gr(e,this.size,2);i.uniform2fv(this.addr,t)}function s1(i,e){const t=gr(e,this.size,3);i.uniform3fv(this.addr,t)}function r1(i,e){const t=gr(e,this.size,4);i.uniform4fv(this.addr,t)}function a1(i,e){const t=gr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function o1(i,e){const t=gr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function c1(i,e){const t=gr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function l1(i,e){i.uniform1iv(this.addr,e)}function f1(i,e){i.uniform2iv(this.addr,e)}function u1(i,e){i.uniform3iv(this.addr,e)}function h1(i,e){i.uniform4iv(this.addr,e)}function d1(i,e){i.uniform1uiv(this.addr,e)}function p1(i,e){i.uniform2uiv(this.addr,e)}function m1(i,e){i.uniform3uiv(this.addr,e)}function g1(i,e){i.uniform4uiv(this.addr,e)}function v1(i,e,t){const n=this.cache,s=e.length,r=Yo(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Tp,r[a])}function b1(i,e,t){const n=this.cache,s=e.length,r=Yo(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ap,r[a])}function x1(i,e,t){const n=this.cache,s=e.length,r=Yo(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Rp,r[a])}function _1(i,e,t){const n=this.cache,s=e.length,r=Yo(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ep,r[a])}function y1(i){switch(i){case 5126:return n1;case 35664:return i1;case 35665:return s1;case 35666:return r1;case 35674:return a1;case 35675:return o1;case 35676:return c1;case 5124:case 35670:return l1;case 35667:case 35671:return f1;case 35668:case 35672:return u1;case 35669:case 35673:return h1;case 5125:return d1;case 36294:return p1;case 36295:return m1;case 36296:return g1;case 35678:case 36198:case 36298:case 36306:case 35682:return v1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return x1;case 36289:case 36303:case 36311:case 36292:return _1}}class w1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=t1(t.type)}}class M1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=y1(t.type)}}class S1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Bc=/(\w+)(\])?(\[|\.)?/g;function wh(i,e){i.seq.push(e),i.map[e.id]=e}function T1(i,e,t){const n=i.name,s=n.length;for(Bc.lastIndex=0;;){const r=Bc.exec(n),a=Bc.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){wh(t,l===void 0?new w1(o,i,e):new M1(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new S1(o),wh(t,f)),t=f}}}class wo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);T1(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Mh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const E1=37297;let A1=0;function R1(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Sh=new et;function C1(i){rt._getMatrix(Sh,rt.workingColorSpace,i);const e=`mat3( ${Sh.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case Lo:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Th(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+R1(i.getShaderSource(e),o)}else return r}function P1(i,e){const t=C1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function L1(i,e){let t;switch(e){case h0:t="Linear";break;case d0:t="Reinhard";break;case p0:t="Cineon";break;case m0:t="ACESFilmic";break;case g0:t="AgX";break;case v0:t="Neutral";break;case Od:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const eo=new U;function D1(){rt.getLuminanceCoefficients(eo);const i=eo.x.toFixed(4),e=eo.y.toFixed(4),t=eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function k1(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function U1(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ur(i){return i!==""}function Eh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ah(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const N1=/^[ \t]*#include +<([\w\d./]+)>/gm;function nf(i){return i.replace(N1,O1)}const F1=new Map;function O1(i,e){let t=Ye[e];if(t===void 0){const n=F1.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return nf(t)}const z1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rh(i){return i.replace(z1,B1)}function B1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ch(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function H1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ud?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===di&&(e="SHADOWMAP_TYPE_VSM"),e}function G1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case er:case tr:e="ENVMAP_TYPE_CUBE";break;case qo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function V1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===tr&&(e="ENVMAP_MODE_REFRACTION"),e}function W1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fd:e="ENVMAP_BLENDING_MULTIPLY";break;case f0:e="ENVMAP_BLENDING_MIX";break;case u0:e="ENVMAP_BLENDING_ADD";break}return e}function q1(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function j1(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=H1(t),l=G1(t),u=V1(t),f=W1(t),h=q1(t),d=I1(t),m=k1(r),v=s.createProgram();let g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ur).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ur).join(`
`),p.length>0&&(p+=`
`)):(g=[Ch(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),p=[Ch(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Gi?L1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,P1("linearToOutputTexel",t.outputColorSpace),D1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ur).join(`
`)),a=nf(a),a=Eh(a,t),a=Ah(a,t),o=nf(o),o=Eh(o,t),o=Ah(o,t),a=Rh(a),o=Rh(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=_+g+a,x=_+p+o,T=Mh(s,s.VERTEX_SHADER,b),E=Mh(s,s.FRAGMENT_SHADER,x);s.attachShader(v,T),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(C){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(v)||"",O=s.getShaderInfoLog(T)||"",N=s.getShaderInfoLog(E)||"",D=I.trim(),F=O.trim(),z=N.trim();let P=!0,B=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,E);else{const V=Th(s,T,"vertex"),Y=Th(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+V+`
`+Y)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(F===""||z==="")&&(B=!1);B&&(C.diagnostics={runnable:P,programLog:D,vertexShader:{log:F,prefix:g},fragmentShader:{log:z,prefix:p}})}s.deleteShader(T),s.deleteShader(E),S=new wo(s,v),w=U1(s,v)}let S;this.getUniforms=function(){return S===void 0&&R(this),S};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,E1)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=A1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=E,this}let X1=0;class $1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new K1(e),t.set(e,n)),n}}class K1{constructor(e){this.id=X1++,this.code=e,this.usedTimes=0}}function Y1(i,e,t,n,s,r,a){const o=new Zd,c=new $1,l=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,y,C,I,O){const N=I.fog,D=O.geometry,F=w.isMeshStandardMaterial?I.environment:null,z=(w.isMeshStandardMaterial?t:e).get(w.envMap||F),P=z&&z.mapping===qo?z.image.height:null,B=m[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const V=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Y=V!==void 0?V.length:0;let K=0;D.morphAttributes.position!==void 0&&(K=1),D.morphAttributes.normal!==void 0&&(K=2),D.morphAttributes.color!==void 0&&(K=3);let W,J,me,G;if(B){const ot=Wn[B];W=ot.vertexShader,J=ot.fragmentShader}else W=w.vertexShader,J=w.fragmentShader,c.update(w),me=c.getVertexShaderID(w),G=c.getFragmentShaderID(w);const Q=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),ve=O.isInstancedMesh===!0,be=O.isBatchedMesh===!0,Re=!!w.map,We=!!w.matcap,k=!!z,se=!!w.aoMap,re=!!w.lightMap,ne=!!w.bumpMap,oe=!!w.normalMap,Z=!!w.displacementMap,fe=!!w.emissiveMap,pe=!!w.metalnessMap,Se=!!w.roughnessMap,Ee=w.anisotropy>0,L=w.clearcoat>0,M=w.dispersion>0,q=w.iridescence>0,ee=w.sheen>0,de=w.transmission>0,ae=Ee&&!!w.anisotropyMap,Oe=L&&!!w.clearcoatMap,Me=L&&!!w.clearcoatNormalMap,Ue=L&&!!w.clearcoatRoughnessMap,Fe=q&&!!w.iridescenceMap,xe=q&&!!w.iridescenceThicknessMap,Le=ee&&!!w.sheenColorMap,He=ee&&!!w.sheenRoughnessMap,ze=!!w.specularMap,Ce=!!w.specularColorMap,Ve=!!w.specularIntensityMap,H=de&&!!w.transmissionMap,_e=de&&!!w.thicknessMap,Te=!!w.gradientMap,Ie=!!w.alphaMap,ge=w.alphaTest>0,he=!!w.alphaHash,ke=!!w.extensions;let Xe=Gi;w.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Xe=i.toneMapping);const ht={shaderID:B,shaderType:w.type,shaderName:w.name,vertexShader:W,fragmentShader:J,defines:w.defines,customVertexShaderID:me,customFragmentShaderID:G,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:be,batchingColor:be&&O._colorsTexture!==null,instancing:ve,instancingColor:ve&&O.instanceColor!==null,instancingMorph:ve&&O.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Qt,alphaToCoverage:!!w.alphaToCoverage,map:Re,matcap:We,envMap:k,envMapMode:k&&z.mapping,envMapCubeUVHeight:P,aoMap:se,lightMap:re,bumpMap:ne,normalMap:oe,displacementMap:h&&Z,emissiveMap:fe,normalMapObjectSpace:oe&&w.normalMapType===S0,normalMapTangentSpace:oe&&w.normalMapType===Kd,metalnessMap:pe,roughnessMap:Se,anisotropy:Ee,anisotropyMap:ae,clearcoat:L,clearcoatMap:Oe,clearcoatNormalMap:Me,clearcoatRoughnessMap:Ue,dispersion:M,iridescence:q,iridescenceMap:Fe,iridescenceThicknessMap:xe,sheen:ee,sheenColorMap:Le,sheenRoughnessMap:He,specularMap:ze,specularColorMap:Ce,specularIntensityMap:Ve,transmission:de,transmissionMap:H,thicknessMap:_e,gradientMap:Te,opaque:w.transparent===!1&&w.blending===Xs&&w.alphaToCoverage===!1,alphaMap:Ie,alphaTest:ge,alphaHash:he,combine:w.combine,mapUv:Re&&v(w.map.channel),aoMapUv:se&&v(w.aoMap.channel),lightMapUv:re&&v(w.lightMap.channel),bumpMapUv:ne&&v(w.bumpMap.channel),normalMapUv:oe&&v(w.normalMap.channel),displacementMapUv:Z&&v(w.displacementMap.channel),emissiveMapUv:fe&&v(w.emissiveMap.channel),metalnessMapUv:pe&&v(w.metalnessMap.channel),roughnessMapUv:Se&&v(w.roughnessMap.channel),anisotropyMapUv:ae&&v(w.anisotropyMap.channel),clearcoatMapUv:Oe&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Me&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:He&&v(w.sheenRoughnessMap.channel),specularMapUv:ze&&v(w.specularMap.channel),specularColorMapUv:Ce&&v(w.specularColorMap.channel),specularIntensityMapUv:Ve&&v(w.specularIntensityMap.channel),transmissionMapUv:H&&v(w.transmissionMap.channel),thicknessMapUv:_e&&v(w.thicknessMap.channel),alphaMapUv:Ie&&v(w.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(oe||Ee),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!D.attributes.uv&&(Re||Ie),fog:!!N,useFog:w.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ce,skinning:O.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:K,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:Re&&w.map.isVideoTexture===!0&&rt.getTransfer(w.map.colorSpace)===pt,decodeVideoTextureEmissive:fe&&w.emissiveMap.isVideoTexture===!0&&rt.getTransfer(w.emissiveMap.colorSpace)===pt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Mt,flipSided:w.side===Gt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ke&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&w.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function p(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const C in w.defines)y.push(C),y.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(_(y,w),b(y,w),y.push(i.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function _(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function b(w,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){const y=m[w.type];let C;if(y){const I=Wn[y];C=Io.clone(I.uniforms)}else C=w.uniforms;return C}function T(w,y){let C;for(let I=0,O=u.length;I<O;I++){const N=u[I];if(N.cacheKey===y){C=N,++C.usedTimes;break}}return C===void 0&&(C=new j1(i,y,w,r),u.push(C)),C}function E(w){if(--w.usedTimes===0){const y=u.indexOf(w);u[y]=u[u.length-1],u.pop(),w.destroy()}}function R(w){c.remove(w)}function S(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:E,releaseShaderCache:R,programs:u,dispose:S}}function J1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Z1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ph(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Lh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f,h,d,m,v,g){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:h,material:d,groupOrder:m,renderOrder:f.renderOrder,z:v,group:g},i[e]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=v,p.group=g),e++,p}function o(f,h,d,m,v,g){const p=a(f,h,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(f,h,d,m,v,g){const p=a(f,h,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(f,h){t.length>1&&t.sort(f||Z1),n.length>1&&n.sort(h||Ph),s.length>1&&s.sort(h||Ph)}function u(){for(let f=e,h=i.length;f<h;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function Q1(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Lh,i.set(n,[a])):s>=r.length?(a=new Lh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ey(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new ye};break;case"SpotLight":t={position:new U,direction:new U,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function ty(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let ny=0;function iy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function sy(i){const e=new ey,t=ty(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const s=new U,r=new Ze,a=new Ze;function o(l){let u=0,f=0,h=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,_=0,b=0,x=0,T=0,E=0,R=0;l.sort(iy);for(let w=0,y=l.length;w<y;w++){const C=l[w],I=C.color,O=C.intensity,N=C.distance,D=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=I.r*O,f+=I.g*O,h+=I.b*O;else if(C.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(C.sh.coefficients[F],O);R++}else if(C.isDirectionalLight){const F=e.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const z=C.shadow,P=t.get(C);P.shadowIntensity=z.intensity,P.shadowBias=z.bias,P.shadowNormalBias=z.normalBias,P.shadowRadius=z.radius,P.shadowMapSize=z.mapSize,n.directionalShadow[d]=P,n.directionalShadowMap[d]=D,n.directionalShadowMatrix[d]=C.shadow.matrix,_++}n.directional[d]=F,d++}else if(C.isSpotLight){const F=e.get(C);F.position.setFromMatrixPosition(C.matrixWorld),F.color.copy(I).multiplyScalar(O),F.distance=N,F.coneCos=Math.cos(C.angle),F.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),F.decay=C.decay,n.spot[v]=F;const z=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,z.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[v]=z.matrix,C.castShadow){const P=t.get(C);P.shadowIntensity=z.intensity,P.shadowBias=z.bias,P.shadowNormalBias=z.normalBias,P.shadowRadius=z.radius,P.shadowMapSize=z.mapSize,n.spotShadow[v]=P,n.spotShadowMap[v]=D,x++}v++}else if(C.isRectAreaLight){const F=e.get(C);F.color.copy(I).multiplyScalar(O),F.halfWidth.set(C.width*.5,0,0),F.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=F,g++}else if(C.isPointLight){const F=e.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),F.distance=C.distance,F.decay=C.decay,C.castShadow){const z=C.shadow,P=t.get(C);P.shadowIntensity=z.intensity,P.shadowBias=z.bias,P.shadowNormalBias=z.normalBias,P.shadowRadius=z.radius,P.shadowMapSize=z.mapSize,P.shadowCameraNear=z.camera.near,P.shadowCameraFar=z.camera.far,n.pointShadow[m]=P,n.pointShadowMap[m]=D,n.pointShadowMatrix[m]=C.shadow.matrix,b++}n.point[m]=F,m++}else if(C.isHemisphereLight){const F=e.get(C);F.skyColor.copy(C.color).multiplyScalar(O),F.groundColor.copy(C.groundColor).multiplyScalar(O),n.hemi[p]=F,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const S=n.hash;(S.directionalLength!==d||S.pointLength!==m||S.spotLength!==v||S.rectAreaLength!==g||S.hemiLength!==p||S.numDirectionalShadows!==_||S.numPointShadows!==b||S.numSpotShadows!==x||S.numSpotMaps!==T||S.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=x+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,S.directionalLength=d,S.pointLength=m,S.spotLength=v,S.rectAreaLength=g,S.hemiLength=p,S.numDirectionalShadows=_,S.numPointShadows=b,S.numSpotShadows=x,S.numSpotMaps=T,S.numLightProbes=R,n.version=ny++)}function c(l,u){let f=0,h=0,d=0,m=0,v=0;const g=u.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){const b=l[p];if(b.isDirectionalLight){const x=n.directional[f];x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(b.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(b.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){const x=n.point[h];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),h++}else if(b.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:o,setupView:c,state:n}}function Dh(i){const e=new sy(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function ry(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Dh(i),e.set(s,[o])):r>=a.length?(o=new Dh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const ay=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oy=`uniform sampler2D shadow_pass;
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
}`;function cy(i,e,t){let n=new Nf;const s=new ue,r=new ue,a=new at,o=new av({depthPacking:M0}),c=new ov,l={},u=t.maxTextureSize,f={[Yn]:Gt,[Gt]:Yn,[Mt]:Mt},h=new gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:ay,fragmentShader:oy}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const m=new ut;m.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Je(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ud;let p=this.type;this.render=function(E,R,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const w=i.getRenderTarget(),y=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),I=i.state;I.setBlending(xi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const O=p!==di&&this.type===di,N=p===di&&this.type!==di;for(let D=0,F=E.length;D<F;D++){const z=E[D],P=z.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);const B=P.getFrameExtents();if(s.multiply(B),r.copy(P.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,P.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,P.mapSize.y=r.y)),P.map===null||O===!0||N===!0){const Y=this.type!==di?{minFilter:Zt,magFilter:Zt}:{};P.map!==null&&P.map.dispose(),P.map=new gn(s.x,s.y,Y),P.map.texture.name=z.name+".shadowMap",P.camera.updateProjectionMatrix()}i.setRenderTarget(P.map),i.clear();const V=P.getViewportCount();for(let Y=0;Y<V;Y++){const K=P.getViewport(Y);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),I.viewport(a),P.updateMatrices(z,Y),n=P.getFrustum(),x(R,S,P.camera,z,this.type)}P.isPointLightShadow!==!0&&this.type===di&&_(P,S),P.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,y,C)};function _(E,R){const S=e.update(v);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new gn(s.x,s.y)),h.uniforms.shadow_pass.value=E.map.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,S,h,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,S,d,v,null)}function b(E,R,S,w){let y=null;const C=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)y=C;else if(y=S.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const I=y.uuid,O=R.uuid;let N=l[I];N===void 0&&(N={},l[I]=N);let D=N[O];D===void 0&&(D=y.clone(),N[O]=D,R.addEventListener("dispose",T)),y=D}if(y.visible=R.visible,y.wireframe=R.wireframe,w===di?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:f[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,S.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const I=i.properties.get(y);I.light=S}return y}function x(E,R,S,w,y){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===di)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const O=e.update(E),N=E.material;if(Array.isArray(N)){const D=O.groups;for(let F=0,z=D.length;F<z;F++){const P=D[F],B=N[P.materialIndex];if(B&&B.visible){const V=b(E,B,w,y);E.onBeforeShadow(i,E,R,S,O,V,P),i.renderBufferDirect(S,null,O,V,E,P),E.onAfterShadow(i,E,R,S,O,V,P)}}}else if(N.visible){const D=b(E,N,w,y);E.onBeforeShadow(i,E,R,S,O,D,null),i.renderBufferDirect(S,null,O,D,E,null),E.onAfterShadow(i,E,R,S,O,D,null)}}const I=E.children;for(let O=0,N=I.length;O<N;O++)x(I[O],R,S,w,y)}function T(E){E.target.removeEventListener("dispose",T);for(const S in l){const w=l[S],y=E.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const ly={[dl]:pl,[ml]:bl,[gl]:xl,[Qs]:vl,[pl]:dl,[bl]:ml,[xl]:gl,[vl]:Qs};function fy(i,e){function t(){let H=!1;const _e=new at;let Te=null;const Ie=new at(0,0,0,0);return{setMask:function(ge){Te!==ge&&!H&&(i.colorMask(ge,ge,ge,ge),Te=ge)},setLocked:function(ge){H=ge},setClear:function(ge,he,ke,Xe,ht){ht===!0&&(ge*=Xe,he*=Xe,ke*=Xe),_e.set(ge,he,ke,Xe),Ie.equals(_e)===!1&&(i.clearColor(ge,he,ke,Xe),Ie.copy(_e))},reset:function(){H=!1,Te=null,Ie.set(-1,0,0,0)}}}function n(){let H=!1,_e=!1,Te=null,Ie=null,ge=null;return{setReversed:function(he){if(_e!==he){const ke=e.get("EXT_clip_control");he?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),_e=he;const Xe=ge;ge=null,this.setClear(Xe)}},getReversed:function(){return _e},setTest:function(he){he?Q(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(he){Te!==he&&!H&&(i.depthMask(he),Te=he)},setFunc:function(he){if(_e&&(he=ly[he]),Ie!==he){switch(he){case dl:i.depthFunc(i.NEVER);break;case pl:i.depthFunc(i.ALWAYS);break;case ml:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case gl:i.depthFunc(i.EQUAL);break;case vl:i.depthFunc(i.GEQUAL);break;case bl:i.depthFunc(i.GREATER);break;case xl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=he}},setLocked:function(he){H=he},setClear:function(he){ge!==he&&(_e&&(he=1-he),i.clearDepth(he),ge=he)},reset:function(){H=!1,Te=null,Ie=null,ge=null,_e=!1}}}function s(){let H=!1,_e=null,Te=null,Ie=null,ge=null,he=null,ke=null,Xe=null,ht=null;return{setTest:function(ot){H||(ot?Q(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(ot){_e!==ot&&!H&&(i.stencilMask(ot),_e=ot)},setFunc:function(ot,An,bn){(Te!==ot||Ie!==An||ge!==bn)&&(i.stencilFunc(ot,An,bn),Te=ot,Ie=An,ge=bn)},setOp:function(ot,An,bn){(he!==ot||ke!==An||Xe!==bn)&&(i.stencilOp(ot,An,bn),he=ot,ke=An,Xe=bn)},setLocked:function(ot){H=ot},setClear:function(ot){ht!==ot&&(i.clearStencil(ot),ht=ot)},reset:function(){H=!1,_e=null,Te=null,Ie=null,ge=null,he=null,ke=null,Xe=null,ht=null}}}const r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let u={},f={},h=new WeakMap,d=[],m=null,v=!1,g=null,p=null,_=null,b=null,x=null,T=null,E=null,R=new ye(0,0,0),S=0,w=!1,y=null,C=null,I=null,O=null,N=null;const D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,z=0;const P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(P)[1]),F=z>=1):P.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),F=z>=2);let B=null,V={};const Y=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),W=new at().fromArray(Y),J=new at().fromArray(K);function me(H,_e,Te,Ie){const ge=new Uint8Array(4),he=i.createTexture();i.bindTexture(H,he),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<Te;ke++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(_e+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return he}const G={};G[i.TEXTURE_2D]=me(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(Qs),ne(!1),oe(du),Q(i.CULL_FACE),se(xi);function Q(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function ce(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function ve(H,_e){return f[H]!==_e?(i.bindFramebuffer(H,_e),f[H]=_e,H===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=_e),H===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function be(H,_e){let Te=d,Ie=!1;if(H){Te=h.get(_e),Te===void 0&&(Te=[],h.set(_e,Te));const ge=H.textures;if(Te.length!==ge.length||Te[0]!==i.COLOR_ATTACHMENT0){for(let he=0,ke=ge.length;he<ke;he++)Te[he]=i.COLOR_ATTACHMENT0+he;Te.length=ge.length,Ie=!0}}else Te[0]!==i.BACK&&(Te[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(Te)}function Re(H){return m!==H?(i.useProgram(H),m=H,!0):!1}const We={[us]:i.FUNC_ADD,[Xm]:i.FUNC_SUBTRACT,[$m]:i.FUNC_REVERSE_SUBTRACT};We[Km]=i.MIN,We[Ym]=i.MAX;const k={[Jm]:i.ZERO,[Zm]:i.ONE,[Qm]:i.SRC_COLOR,[ul]:i.SRC_ALPHA,[r0]:i.SRC_ALPHA_SATURATE,[i0]:i.DST_COLOR,[t0]:i.DST_ALPHA,[e0]:i.ONE_MINUS_SRC_COLOR,[hl]:i.ONE_MINUS_SRC_ALPHA,[s0]:i.ONE_MINUS_DST_COLOR,[n0]:i.ONE_MINUS_DST_ALPHA,[a0]:i.CONSTANT_COLOR,[o0]:i.ONE_MINUS_CONSTANT_COLOR,[c0]:i.CONSTANT_ALPHA,[l0]:i.ONE_MINUS_CONSTANT_ALPHA};function se(H,_e,Te,Ie,ge,he,ke,Xe,ht,ot){if(H===xi){v===!0&&(ce(i.BLEND),v=!1);return}if(v===!1&&(Q(i.BLEND),v=!0),H!==jm){if(H!==g||ot!==w){if((p!==us||x!==us)&&(i.blendEquation(i.FUNC_ADD),p=us,x=us),ot)switch(H){case Xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Co:i.blendFunc(i.ONE,i.ONE);break;case pu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Co:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}_=null,b=null,T=null,E=null,R.set(0,0,0),S=0,g=H,w=ot}return}ge=ge||_e,he=he||Te,ke=ke||Ie,(_e!==p||ge!==x)&&(i.blendEquationSeparate(We[_e],We[ge]),p=_e,x=ge),(Te!==_||Ie!==b||he!==T||ke!==E)&&(i.blendFuncSeparate(k[Te],k[Ie],k[he],k[ke]),_=Te,b=Ie,T=he,E=ke),(Xe.equals(R)===!1||ht!==S)&&(i.blendColor(Xe.r,Xe.g,Xe.b,ht),R.copy(Xe),S=ht),g=H,w=!1}function re(H,_e){H.side===Mt?ce(i.CULL_FACE):Q(i.CULL_FACE);let Te=H.side===Gt;_e&&(Te=!Te),ne(Te),H.blending===Xs&&H.transparent===!1?se(xi):se(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);const Ie=H.stencilWrite;o.setTest(Ie),Ie&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),fe(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(H){y!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),y=H)}function oe(H){H!==Wm?(Q(i.CULL_FACE),H!==C&&(H===du?i.cullFace(i.BACK):H===qm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),C=H}function Z(H){H!==I&&(F&&i.lineWidth(H),I=H)}function fe(H,_e,Te){H?(Q(i.POLYGON_OFFSET_FILL),(O!==_e||N!==Te)&&(i.polygonOffset(_e,Te),O=_e,N=Te)):ce(i.POLYGON_OFFSET_FILL)}function pe(H){H?Q(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function Se(H){H===void 0&&(H=i.TEXTURE0+D-1),B!==H&&(i.activeTexture(H),B=H)}function Ee(H,_e,Te){Te===void 0&&(B===null?Te=i.TEXTURE0+D-1:Te=B);let Ie=V[Te];Ie===void 0&&(Ie={type:void 0,texture:void 0},V[Te]=Ie),(Ie.type!==H||Ie.texture!==_e)&&(B!==Te&&(i.activeTexture(Te),B=Te),i.bindTexture(H,_e||G[H]),Ie.type=H,Ie.texture=_e)}function L(){const H=V[B];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ee(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function de(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ae(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Me(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ue(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Fe(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xe(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Le(H){W.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),W.copy(H))}function He(H){J.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),J.copy(H))}function ze(H,_e){let Te=l.get(_e);Te===void 0&&(Te=new WeakMap,l.set(_e,Te));let Ie=Te.get(H);Ie===void 0&&(Ie=i.getUniformBlockIndex(_e,H.name),Te.set(H,Ie))}function Ce(H,_e){const Ie=l.get(_e).get(H);c.get(_e)!==Ie&&(i.uniformBlockBinding(_e,Ie,H.__bindingPointIndex),c.set(_e,Ie))}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},B=null,V={},f={},h=new WeakMap,d=[],m=null,v=!1,g=null,p=null,_=null,b=null,x=null,T=null,E=null,R=new ye(0,0,0),S=0,w=!1,y=null,C=null,I=null,O=null,N=null,W.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:ce,bindFramebuffer:ve,drawBuffers:be,useProgram:Re,setBlending:se,setMaterial:re,setFlipSided:ne,setCullFace:oe,setLineWidth:Z,setPolygonOffset:fe,setScissorTest:pe,activeTexture:Se,bindTexture:Ee,unbindTexture:L,compressedTexImage2D:M,compressedTexImage3D:q,texImage2D:Fe,texImage3D:xe,updateUBOMapping:ze,uniformBlockBinding:Ce,texStorage2D:Me,texStorage3D:Ue,texSubImage2D:ee,texSubImage3D:de,compressedTexSubImage2D:ae,compressedTexSubImage3D:Oe,scissor:Le,viewport:He,reset:Ve}}function uy(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,u=new WeakMap;let f;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,M){return d?new OffscreenCanvas(L,M):sa("canvas")}function v(L,M,q){let ee=1;const de=Ee(L);if((de.width>q||de.height>q)&&(ee=q/Math.max(de.width,de.height)),ee<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ae=Math.floor(ee*de.width),Oe=Math.floor(ee*de.height);f===void 0&&(f=m(ae,Oe));const Me=M?m(ae,Oe):f;return Me.width=ae,Me.height=Oe,Me.getContext("2d").drawImage(L,0,0,ae,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+ae+"x"+Oe+")."),Me}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),L;return L}function g(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(L,M,q,ee,de=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ae=M;if(M===i.RED&&(q===i.FLOAT&&(ae=i.R32F),q===i.HALF_FLOAT&&(ae=i.R16F),q===i.UNSIGNED_BYTE&&(ae=i.R8)),M===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ae=i.R8UI),q===i.UNSIGNED_SHORT&&(ae=i.R16UI),q===i.UNSIGNED_INT&&(ae=i.R32UI),q===i.BYTE&&(ae=i.R8I),q===i.SHORT&&(ae=i.R16I),q===i.INT&&(ae=i.R32I)),M===i.RG&&(q===i.FLOAT&&(ae=i.RG32F),q===i.HALF_FLOAT&&(ae=i.RG16F),q===i.UNSIGNED_BYTE&&(ae=i.RG8)),M===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ae=i.RG8UI),q===i.UNSIGNED_SHORT&&(ae=i.RG16UI),q===i.UNSIGNED_INT&&(ae=i.RG32UI),q===i.BYTE&&(ae=i.RG8I),q===i.SHORT&&(ae=i.RG16I),q===i.INT&&(ae=i.RG32I)),M===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),q===i.UNSIGNED_INT&&(ae=i.RGB32UI),q===i.BYTE&&(ae=i.RGB8I),q===i.SHORT&&(ae=i.RGB16I),q===i.INT&&(ae=i.RGB32I)),M===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),q===i.UNSIGNED_INT&&(ae=i.RGBA32UI),q===i.BYTE&&(ae=i.RGBA8I),q===i.SHORT&&(ae=i.RGBA16I),q===i.INT&&(ae=i.RGBA32I)),M===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ae=i.R11F_G11F_B10F)),M===i.RGBA){const Oe=de?Lo:rt.getTransfer(ee);q===i.FLOAT&&(ae=i.RGBA32F),q===i.HALF_FLOAT&&(ae=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ae=Oe===pt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function x(L,M){let q;return L?M===null||M===ji||M===Zr?q=i.DEPTH24_STENCIL8:M===Un?q=i.DEPTH32F_STENCIL8:M===Jr&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ji||M===Zr?q=i.DEPTH_COMPONENT24:M===Un?q=i.DEPTH_COMPONENT32F:M===Jr&&(q=i.DEPTH_COMPONENT16),q}function T(L,M){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==Zt&&L.minFilter!==qt?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function E(L){const M=L.target;M.removeEventListener("dispose",E),S(M),M.isVideoTexture&&u.delete(M)}function R(L){const M=L.target;M.removeEventListener("dispose",R),y(M)}function S(L){const M=n.get(L);if(M.__webglInit===void 0)return;const q=L.source,ee=h.get(q);if(ee){const de=ee[M.__cacheKey];de.usedTimes--,de.usedTimes===0&&w(L),Object.keys(ee).length===0&&h.delete(q)}n.remove(L)}function w(L){const M=n.get(L);i.deleteTexture(M.__webglTexture);const q=L.source,ee=h.get(q);delete ee[M.__cacheKey],a.memory.textures--}function y(L){const M=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(M.__webglFramebuffer[ee]))for(let de=0;de<M.__webglFramebuffer[ee].length;de++)i.deleteFramebuffer(M.__webglFramebuffer[ee][de]);else i.deleteFramebuffer(M.__webglFramebuffer[ee]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ee])}else{if(Array.isArray(M.__webglFramebuffer))for(let ee=0;ee<M.__webglFramebuffer.length;ee++)i.deleteFramebuffer(M.__webglFramebuffer[ee]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ee=0;ee<M.__webglColorRenderbuffer.length;ee++)M.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ee]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const q=L.textures;for(let ee=0,de=q.length;ee<de;ee++){const ae=n.get(q[ee]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),a.memory.textures--),n.remove(q[ee])}n.remove(L)}let C=0;function I(){C=0}function O(){const L=C;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),C+=1,L}function N(L){const M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function D(L,M){const q=n.get(L);if(L.isVideoTexture&&pe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){const ee=L.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(q,L,M);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+M)}function F(L,M){const q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){G(q,L,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+M)}function z(L,M){const q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){G(q,L,M);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+M)}function P(L,M){const q=n.get(L);if(L.version>0&&q.__version!==L.version){Q(q,L,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+M)}const B={[qi]:i.REPEAT,[Bi]:i.CLAMP_TO_EDGE,[Po]:i.MIRRORED_REPEAT},V={[Zt]:i.NEAREST,[Bd]:i.NEAREST_MIPMAP_NEAREST,[Ir]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[vo]:i.LINEAR_MIPMAP_NEAREST,[jn]:i.LINEAR_MIPMAP_LINEAR},Y={[T0]:i.NEVER,[L0]:i.ALWAYS,[E0]:i.LESS,[Yd]:i.LEQUAL,[A0]:i.EQUAL,[P0]:i.GEQUAL,[R0]:i.GREATER,[C0]:i.NOTEQUAL};function K(L,M){if(M.type===Un&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===qt||M.magFilter===vo||M.magFilter===Ir||M.magFilter===jn||M.minFilter===qt||M.minFilter===vo||M.minFilter===Ir||M.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,B[M.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,B[M.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,B[M.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,V[M.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,V[M.minFilter]),M.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Y[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Zt||M.minFilter!==Ir&&M.minFilter!==jn||M.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function W(L,M){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",E));const ee=M.source;let de=h.get(ee);de===void 0&&(de={},h.set(ee,de));const ae=N(M);if(ae!==L.__cacheKey){de[ae]===void 0&&(de[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),de[ae].usedTimes++;const Oe=de[L.__cacheKey];Oe!==void 0&&(de[L.__cacheKey].usedTimes--,Oe.usedTimes===0&&w(M)),L.__cacheKey=ae,L.__webglTexture=de[ae].texture}return q}function J(L,M,q){return Math.floor(Math.floor(L/q)/M)}function me(L,M,q,ee){const ae=L.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,q,ee,M.data);else{ae.sort((xe,Le)=>xe.start-Le.start);let Oe=0;for(let xe=1;xe<ae.length;xe++){const Le=ae[Oe],He=ae[xe],ze=Le.start+Le.count,Ce=J(He.start,M.width,4),Ve=J(Le.start,M.width,4);He.start<=ze+1&&Ce===Ve&&J(He.start+He.count-1,M.width,4)===Ce?Le.count=Math.max(Le.count,He.start+He.count-Le.start):(++Oe,ae[Oe]=He)}ae.length=Oe+1;const Me=i.getParameter(i.UNPACK_ROW_LENGTH),Ue=i.getParameter(i.UNPACK_SKIP_PIXELS),Fe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let xe=0,Le=ae.length;xe<Le;xe++){const He=ae[xe],ze=Math.floor(He.start/4),Ce=Math.ceil(He.count/4),Ve=ze%M.width,H=Math.floor(ze/M.width),_e=Ce,Te=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),t.texSubImage2D(i.TEXTURE_2D,0,Ve,H,_e,Te,q,ee,M.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Me),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),i.pixelStorei(i.UNPACK_SKIP_ROWS,Fe)}}function G(L,M,q){let ee=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ee=i.TEXTURE_3D);const de=W(L,M),ae=M.source;t.bindTexture(ee,L.__webglTexture,i.TEXTURE0+q);const Oe=n.get(ae);if(ae.version!==Oe.__version||de===!0){t.activeTexture(i.TEXTURE0+q);const Me=rt.getPrimaries(rt.workingColorSpace),Ue=M.colorSpace===gi?null:rt.getPrimaries(M.colorSpace),Fe=M.colorSpace===gi||Me===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let xe=v(M.image,!1,s.maxTextureSize);xe=Se(M,xe);const Le=r.convert(M.format,M.colorSpace),He=r.convert(M.type);let ze=b(M.internalFormat,Le,He,M.colorSpace,M.isVideoTexture);K(ee,M);let Ce;const Ve=M.mipmaps,H=M.isVideoTexture!==!0,_e=Oe.__version===void 0||de===!0,Te=ae.dataReady,Ie=T(M,xe);if(M.isDepthTexture)ze=x(M.format===ea,M.type),_e&&(H?t.texStorage2D(i.TEXTURE_2D,1,ze,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,ze,xe.width,xe.height,0,Le,He,null));else if(M.isDataTexture)if(Ve.length>0){H&&_e&&t.texStorage2D(i.TEXTURE_2D,Ie,ze,Ve[0].width,Ve[0].height);for(let ge=0,he=Ve.length;ge<he;ge++)Ce=Ve[ge],H?Te&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ce.width,Ce.height,Le,He,Ce.data):t.texImage2D(i.TEXTURE_2D,ge,ze,Ce.width,Ce.height,0,Le,He,Ce.data);M.generateMipmaps=!1}else H?(_e&&t.texStorage2D(i.TEXTURE_2D,Ie,ze,xe.width,xe.height),Te&&me(M,xe,Le,He)):t.texImage2D(i.TEXTURE_2D,0,ze,xe.width,xe.height,0,Le,He,xe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){H&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,ze,Ve[0].width,Ve[0].height,xe.depth);for(let ge=0,he=Ve.length;ge<he;ge++)if(Ce=Ve[ge],M.format!==pn)if(Le!==null)if(H){if(Te)if(M.layerUpdates.size>0){const ke=lh(Ce.width,Ce.height,M.format,M.type);for(const Xe of M.layerUpdates){const ht=Ce.data.subarray(Xe*ke/Ce.data.BYTES_PER_ELEMENT,(Xe+1)*ke/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,Xe,Ce.width,Ce.height,1,Le,ht)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Ce.width,Ce.height,xe.depth,Le,Ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,ze,Ce.width,Ce.height,xe.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Ce.width,Ce.height,xe.depth,Le,He,Ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,ze,Ce.width,Ce.height,xe.depth,0,Le,He,Ce.data)}else{H&&_e&&t.texStorage2D(i.TEXTURE_2D,Ie,ze,Ve[0].width,Ve[0].height);for(let ge=0,he=Ve.length;ge<he;ge++)Ce=Ve[ge],M.format!==pn?Le!==null?H?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,Ce.width,Ce.height,Le,Ce.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,ze,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Te&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ce.width,Ce.height,Le,He,Ce.data):t.texImage2D(i.TEXTURE_2D,ge,ze,Ce.width,Ce.height,0,Le,He,Ce.data)}else if(M.isDataArrayTexture)if(H){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,ze,xe.width,xe.height,xe.depth),Te)if(M.layerUpdates.size>0){const ge=lh(xe.width,xe.height,M.format,M.type);for(const he of M.layerUpdates){const ke=xe.data.subarray(he*ge/xe.data.BYTES_PER_ELEMENT,(he+1)*ge/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,xe.width,xe.height,1,Le,He,ke)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Le,He,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,xe.width,xe.height,xe.depth,0,Le,He,xe.data);else if(M.isData3DTexture)H?(_e&&t.texStorage3D(i.TEXTURE_3D,Ie,ze,xe.width,xe.height,xe.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Le,He,xe.data)):t.texImage3D(i.TEXTURE_3D,0,ze,xe.width,xe.height,xe.depth,0,Le,He,xe.data);else if(M.isFramebufferTexture){if(_e)if(H)t.texStorage2D(i.TEXTURE_2D,Ie,ze,xe.width,xe.height);else{let ge=xe.width,he=xe.height;for(let ke=0;ke<Ie;ke++)t.texImage2D(i.TEXTURE_2D,ke,ze,ge,he,0,Le,He,null),ge>>=1,he>>=1}}else if(Ve.length>0){if(H&&_e){const ge=Ee(Ve[0]);t.texStorage2D(i.TEXTURE_2D,Ie,ze,ge.width,ge.height)}for(let ge=0,he=Ve.length;ge<he;ge++)Ce=Ve[ge],H?Te&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Le,He,Ce):t.texImage2D(i.TEXTURE_2D,ge,ze,Le,He,Ce);M.generateMipmaps=!1}else if(H){if(_e){const ge=Ee(xe);t.texStorage2D(i.TEXTURE_2D,Ie,ze,ge.width,ge.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Le,He,xe)}else t.texImage2D(i.TEXTURE_2D,0,ze,Le,He,xe);g(M)&&p(ee),Oe.__version=ae.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function Q(L,M,q){if(M.image.length!==6)return;const ee=W(L,M),de=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+q);const ae=n.get(de);if(de.version!==ae.__version||ee===!0){t.activeTexture(i.TEXTURE0+q);const Oe=rt.getPrimaries(rt.workingColorSpace),Me=M.colorSpace===gi?null:rt.getPrimaries(M.colorSpace),Ue=M.colorSpace===gi||Oe===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const Fe=M.isCompressedTexture||M.image[0].isCompressedTexture,xe=M.image[0]&&M.image[0].isDataTexture,Le=[];for(let he=0;he<6;he++)!Fe&&!xe?Le[he]=v(M.image[he],!0,s.maxCubemapSize):Le[he]=xe?M.image[he].image:M.image[he],Le[he]=Se(M,Le[he]);const He=Le[0],ze=r.convert(M.format,M.colorSpace),Ce=r.convert(M.type),Ve=b(M.internalFormat,ze,Ce,M.colorSpace),H=M.isVideoTexture!==!0,_e=ae.__version===void 0||ee===!0,Te=de.dataReady;let Ie=T(M,He);K(i.TEXTURE_CUBE_MAP,M);let ge;if(Fe){H&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,Ve,He.width,He.height);for(let he=0;he<6;he++){ge=Le[he].mipmaps;for(let ke=0;ke<ge.length;ke++){const Xe=ge[ke];M.format!==pn?ze!==null?H?Te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke,0,0,Xe.width,Xe.height,ze,Xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke,Ve,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke,0,0,Xe.width,Xe.height,ze,Ce,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke,Ve,Xe.width,Xe.height,0,ze,Ce,Xe.data)}}}else{if(ge=M.mipmaps,H&&_e){ge.length>0&&Ie++;const he=Ee(Le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,Ve,he.width,he.height)}for(let he=0;he<6;he++)if(xe){H?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Le[he].width,Le[he].height,ze,Ce,Le[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ve,Le[he].width,Le[he].height,0,ze,Ce,Le[he].data);for(let ke=0;ke<ge.length;ke++){const ht=ge[ke].image[he].image;H?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke+1,0,0,ht.width,ht.height,ze,Ce,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke+1,Ve,ht.width,ht.height,0,ze,Ce,ht.data)}}else{H?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ze,Ce,Le[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ve,ze,Ce,Le[he]);for(let ke=0;ke<ge.length;ke++){const Xe=ge[ke];H?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke+1,0,0,ze,Ce,Xe.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke+1,Ve,ze,Ce,Xe.image[he])}}}g(M)&&p(i.TEXTURE_CUBE_MAP),ae.__version=de.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function ce(L,M,q,ee,de,ae){const Oe=r.convert(q.format,q.colorSpace),Me=r.convert(q.type),Ue=b(q.internalFormat,Oe,Me,q.colorSpace),Fe=n.get(M),xe=n.get(q);if(xe.__renderTarget=M,!Fe.__hasExternalTextures){const Le=Math.max(1,M.width>>ae),He=Math.max(1,M.height>>ae);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,ae,Ue,Le,He,M.depth,0,Oe,Me,null):t.texImage2D(de,ae,Ue,Le,He,0,Oe,Me,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),fe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,de,xe.__webglTexture,0,Z(M)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,de,xe.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(L,M,q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),M.depthBuffer){const ee=M.depthTexture,de=ee&&ee.isDepthTexture?ee.type:null,ae=x(M.stencilBuffer,de),Oe=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=Z(M);fe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me,ae,M.width,M.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,ae,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ae,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,L)}else{const ee=M.textures;for(let de=0;de<ee.length;de++){const ae=ee[de],Oe=r.convert(ae.format,ae.colorSpace),Me=r.convert(ae.type),Ue=b(ae.internalFormat,Oe,Me,ae.colorSpace),Fe=Z(M);q&&fe(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Ue,M.width,M.height):fe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe,Ue,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Ue,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(L,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=n.get(M.depthTexture);ee.__renderTarget=M,(!ee.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),D(M.depthTexture,0);const de=ee.__webglTexture,ae=Z(M);if(M.depthTexture.format===Qr)fe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0);else if(M.depthTexture.format===ea)fe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function Re(L){const M=n.get(L),q=L.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==L.depthTexture){const ee=L.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ee){const de=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ee.removeEventListener("dispose",de)};ee.addEventListener("dispose",de),M.__depthDisposeCallback=de}M.__boundDepthTexture=ee}if(L.depthTexture&&!M.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const ee=L.texture.mipmaps;ee&&ee.length>0?be(M.__webglFramebuffer[0],L):be(M.__webglFramebuffer,L)}else if(q){M.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ee]),M.__webglDepthbuffer[ee]===void 0)M.__webglDepthbuffer[ee]=i.createRenderbuffer(),ve(M.__webglDepthbuffer[ee],L,!1);else{const de=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=M.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,ae)}}else{const ee=L.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ve(M.__webglDepthbuffer,L,!1);else{const de=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,ae)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(L,M,q){const ee=n.get(L);M!==void 0&&ce(ee.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Re(L)}function k(L){const M=L.texture,q=n.get(L),ee=n.get(M);L.addEventListener("dispose",R);const de=L.textures,ae=L.isWebGLCubeRenderTarget===!0,Oe=de.length>1;if(Oe||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=M.version,a.memory.textures++),ae){q.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer[Me]=[];for(let Ue=0;Ue<M.mipmaps.length;Ue++)q.__webglFramebuffer[Me][Ue]=i.createFramebuffer()}else q.__webglFramebuffer[Me]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer=[];for(let Me=0;Me<M.mipmaps.length;Me++)q.__webglFramebuffer[Me]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Oe)for(let Me=0,Ue=de.length;Me<Ue;Me++){const Fe=n.get(de[Me]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&fe(L)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Me=0;Me<de.length;Me++){const Ue=de[Me];q.__webglColorRenderbuffer[Me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[Me]);const Fe=r.convert(Ue.format,Ue.colorSpace),xe=r.convert(Ue.type),Le=b(Ue.internalFormat,Fe,xe,Ue.colorSpace,L.isXRRenderTarget===!0),He=Z(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,Le,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,q.__webglColorRenderbuffer[Me])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ve(q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),K(i.TEXTURE_CUBE_MAP,M);for(let Me=0;Me<6;Me++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ue=0;Ue<M.mipmaps.length;Ue++)ce(q.__webglFramebuffer[Me][Ue],L,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ue);else ce(q.__webglFramebuffer[Me],L,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);g(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let Me=0,Ue=de.length;Me<Ue;Me++){const Fe=de[Me],xe=n.get(Fe);let Le=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Le=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Le,xe.__webglTexture),K(Le,Fe),ce(q.__webglFramebuffer,L,Fe,i.COLOR_ATTACHMENT0+Me,Le,0),g(Fe)&&p(Le)}t.unbindTexture()}else{let Me=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Me=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,ee.__webglTexture),K(Me,M),M.mipmaps&&M.mipmaps.length>0)for(let Ue=0;Ue<M.mipmaps.length;Ue++)ce(q.__webglFramebuffer[Ue],L,M,i.COLOR_ATTACHMENT0,Me,Ue);else ce(q.__webglFramebuffer,L,M,i.COLOR_ATTACHMENT0,Me,0);g(M)&&p(Me),t.unbindTexture()}L.depthBuffer&&Re(L)}function se(L){const M=L.textures;for(let q=0,ee=M.length;q<ee;q++){const de=M[q];if(g(de)){const ae=_(L),Oe=n.get(de).__webglTexture;t.bindTexture(ae,Oe),p(ae),t.unbindTexture()}}}const re=[],ne=[];function oe(L){if(L.samples>0){if(fe(L)===!1){const M=L.textures,q=L.width,ee=L.height;let de=i.COLOR_BUFFER_BIT;const ae=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=n.get(L),Me=M.length>1;if(Me)for(let Fe=0;Fe<M.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);const Ue=L.texture.mipmaps;Ue&&Ue.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Fe=0;Fe<M.length;Fe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),Me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Fe]);const xe=n.get(M[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xe,0)}i.blitFramebuffer(0,0,q,ee,0,0,q,ee,de,i.NEAREST),c===!0&&(re.length=0,ne.length=0,re.push(i.COLOR_ATTACHMENT0+Fe),L.depthBuffer&&L.resolveDepthBuffer===!1&&(re.push(ae),ne.push(ae),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Me)for(let Fe=0;Fe<M.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Fe]);const xe=n.get(M[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const M=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Z(L){return Math.min(s.maxSamples,L.samples)}function fe(L){const M=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function pe(L){const M=a.render.frame;u.get(L)!==M&&(u.set(L,M),L.update())}function Se(L,M){const q=L.colorSpace,ee=L.format,de=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==Qt&&q!==gi&&(rt.getTransfer(q)===pt?(ee!==pn||de!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),M}function Ee(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=I,this.setTexture2D=D,this.setTexture2DArray=F,this.setTexture3D=z,this.setTextureCube=P,this.rebindTextures=We,this.setupRenderTarget=k,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=fe}function hy(i,e){function t(n,s=gi){let r;const a=rt.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===Sf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hd)return i.BYTE;if(n===Gd)return i.SHORT;if(n===Jr)return i.UNSIGNED_SHORT;if(n===Mf)return i.INT;if(n===ji)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===Nn)return i.HALF_FLOAT;if(n===qd)return i.ALPHA;if(n===jd)return i.RGB;if(n===pn)return i.RGBA;if(n===Qr)return i.DEPTH_COMPONENT;if(n===ea)return i.DEPTH_STENCIL;if(n===jo)return i.RED;if(n===Ef)return i.RED_INTEGER;if(n===Xd)return i.RG;if(n===Af)return i.RG_INTEGER;if(n===Rf)return i.RGBA_INTEGER;if(n===bo||n===xo||n===_o||n===yo)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wl||n===Ml||n===Sl||n===Tl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===El||n===Al||n===Rl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===El||n===Al)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Cl||n===Pl||n===Ll||n===Dl||n===Il||n===kl||n===Ul||n===Nl||n===Fl||n===Ol||n===zl||n===Bl||n===Hl||n===Gl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ll)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ul)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ol)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vl||n===Wl||n===ql)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Vl)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jl||n===Xl||n===$l||n===Kl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,py=`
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

}`;class my{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new up(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new gt({vertexShader:dy,fragmentShader:py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new Fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gy extends hr{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,m=null;const v=typeof XRWebGLBinding<"u",g=new my,p={},_=t.getContextAttributes();let b=null,x=null;const T=[],E=[],R=new ue;let S=null;const w=new Jt;w.viewport=new at;const y=new Jt;y.viewport=new at;const C=[w,y],I=new Av;let O=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Q=T[G];return Q===void 0&&(Q=new Sc,T[G]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(G){let Q=T[G];return Q===void 0&&(Q=new Sc,T[G]=Q),Q.getGripSpace()},this.getHand=function(G){let Q=T[G];return Q===void 0&&(Q=new Sc,T[G]=Q),Q.getHandSpace()};function D(G){const Q=E.indexOf(G.inputSource);if(Q===-1)return;const ce=T[Q];ce!==void 0&&(ce.update(G.inputSource,G.frame,l||a),ce.dispatchEvent({type:G.type,data:G.inputSource}))}function F(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",z);for(let G=0;G<T.length;G++){const Q=E[G];Q!==null&&(E[G]=null,T[G].disconnect(Q))}O=null,N=null,g.reset();for(const G in p)delete p[G];e.setRenderTarget(b),d=null,h=null,f=null,s=null,x=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",F),s.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,ve=null,be=null;_.depth&&(be=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=_.stencil?ea:Qr,ve=_.stencil?Zr:ji);const Re={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Re),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new gn(h.textureWidth,h.textureHeight,{format:pn,type:On,depthTexture:new Of(h.textureWidth,h.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const ce={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new gn(d.framebufferWidth,d.framebufferHeight,{format:pn,type:On,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),me.setContext(s),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(G){for(let Q=0;Q<G.removed.length;Q++){const ce=G.removed[Q],ve=E.indexOf(ce);ve>=0&&(E[ve]=null,T[ve].disconnect(ce))}for(let Q=0;Q<G.added.length;Q++){const ce=G.added[Q];let ve=E.indexOf(ce);if(ve===-1){for(let Re=0;Re<T.length;Re++)if(Re>=E.length){E.push(ce),ve=Re;break}else if(E[Re]===null){E[Re]=ce,ve=Re;break}if(ve===-1)break}const be=T[ve];be&&be.connect(ce)}}const P=new U,B=new U;function V(G,Q,ce){P.setFromMatrixPosition(Q.matrixWorld),B.setFromMatrixPosition(ce.matrixWorld);const ve=P.distanceTo(B),be=Q.projectionMatrix.elements,Re=ce.projectionMatrix.elements,We=be[14]/(be[10]-1),k=be[14]/(be[10]+1),se=(be[9]+1)/be[5],re=(be[9]-1)/be[5],ne=(be[8]-1)/be[0],oe=(Re[8]+1)/Re[0],Z=We*ne,fe=We*oe,pe=ve/(-ne+oe),Se=pe*-ne;if(Q.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Se),G.translateZ(pe),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),be[10]===-1)G.projectionMatrix.copy(Q.projectionMatrix),G.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Ee=We+pe,L=k+pe,M=Z-Se,q=fe+(ve-Se),ee=se*k/L*Ee,de=re*k/L*Ee;G.projectionMatrix.makePerspective(M,q,ee,de,Ee,L),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function Y(G,Q){Q===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Q.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let Q=G.near,ce=G.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(ce=g.depthFar)),I.near=y.near=w.near=Q,I.far=y.far=w.far=ce,(O!==I.near||N!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,N=I.far),I.layers.mask=G.layers.mask|6,w.layers.mask=I.layers.mask&3,y.layers.mask=I.layers.mask&5;const ve=G.parent,be=I.cameras;Y(I,ve);for(let Re=0;Re<be.length;Re++)Y(be[Re],ve);be.length===2?V(I,w,y):I.projectionMatrix.copy(w.projectionMatrix),K(G,I,ve)};function K(G,Q,ce){ce===null?G.matrix.copy(Q.matrixWorld):(G.matrix.copy(ce.matrixWorld),G.matrix.invert(),G.matrix.multiply(Q.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Q.projectionMatrix),G.projectionMatrixInverse.copy(Q.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=nr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(G){c=G,h!==null&&(h.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(G){return p[G]};let W=null;function J(G,Q){if(u=Q.getViewerPose(l||a),m=Q,u!==null){const ce=u.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let ve=!1;ce.length!==I.cameras.length&&(I.cameras.length=0,ve=!0);for(let k=0;k<ce.length;k++){const se=ce[k];let re=null;if(d!==null)re=d.getViewport(se);else{const oe=f.getViewSubImage(h,se);re=oe.viewport,k===0&&(e.setRenderTargetTextures(x,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(x))}let ne=C[k];ne===void 0&&(ne=new Jt,ne.layers.enable(k),ne.viewport=new at,C[k]=ne),ne.matrix.fromArray(se.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(se.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(re.x,re.y,re.width,re.height),k===0&&(I.matrix.copy(ne.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ve===!0&&I.cameras.push(ne)}const be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const k=f.getDepthInformation(ce[0]);k&&k.isValid&&k.texture&&g.init(k,s.renderState)}if(be&&be.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let k=0;k<ce.length;k++){const se=ce[k].camera;if(se){let re=p[se];re||(re=new up,p[se]=re);const ne=f.getCameraImage(se);re.sourceTexture=ne}}}}for(let ce=0;ce<T.length;ce++){const ve=E[ce],be=T[ce];ve!==null&&be!==void 0&&be.update(ve,Q,l||a)}W&&W(G,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),m=null}const me=new Sp;me.setAnimationLoop(J),this.setAnimationLoop=function(G){W=G},this.dispose=function(){}}}const es=new Jn,vy=new Ze;function by(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,np(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,b,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&d(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,_,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Gt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Gt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const _=e.get(p),b=_.envMap,x=_.envMapRotation;b&&(g.envMap.value=b,es.copy(x),es.x*=-1,es.y*=-1,es.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),g.envMapRotation.value.setFromMatrix4(vy.makeRotationFromEuler(es)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Gt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xy(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,b){const x=b.program;n.uniformBlockBinding(_,x)}function l(_,b){let x=s[_.id];x===void 0&&(m(_),x=u(_),s[_.id]=x,_.addEventListener("dispose",g));const T=b.program;n.updateUBOMapping(_,T);const E=e.render.frame;r[_.id]!==E&&(h(_),r[_.id]=E)}function u(_){const b=f();_.__bindingPointIndex=b;const x=i.createBuffer(),T=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,x),x}function f(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){const b=s[_.id],x=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let E=0,R=x.length;E<R;E++){const S=Array.isArray(x[E])?x[E]:[x[E]];for(let w=0,y=S.length;w<y;w++){const C=S[w];if(d(C,E,w,T)===!0){const I=C.__offset,O=Array.isArray(C.value)?C.value:[C.value];let N=0;for(let D=0;D<O.length;D++){const F=O[D],z=v(F);typeof F=="number"||typeof F=="boolean"?(C.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,I+N,C.__data)):F.isMatrix3?(C.__data[0]=F.elements[0],C.__data[1]=F.elements[1],C.__data[2]=F.elements[2],C.__data[3]=0,C.__data[4]=F.elements[3],C.__data[5]=F.elements[4],C.__data[6]=F.elements[5],C.__data[7]=0,C.__data[8]=F.elements[6],C.__data[9]=F.elements[7],C.__data[10]=F.elements[8],C.__data[11]=0):(F.toArray(C.__data,N),N+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,b,x,T){const E=_.value,R=b+"_"+x;if(T[R]===void 0)return typeof E=="number"||typeof E=="boolean"?T[R]=E:T[R]=E.clone(),!0;{const S=T[R];if(typeof E=="number"||typeof E=="boolean"){if(S!==E)return T[R]=E,!0}else if(S.equals(E)===!1)return S.copy(E),!0}return!1}function m(_){const b=_.uniforms;let x=0;const T=16;for(let R=0,S=b.length;R<S;R++){const w=Array.isArray(b[R])?b[R]:[b[R]];for(let y=0,C=w.length;y<C;y++){const I=w[y],O=Array.isArray(I.value)?I.value:[I.value];for(let N=0,D=O.length;N<D;N++){const F=O[N],z=v(F),P=x%T,B=P%z.boundary,V=P+B;x+=B,V!==0&&T-V<z.storage&&(x+=T-V),I.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=z.storage}}}const E=x%T;return E>0&&(x+=T-E),_.__size=x,_.__cache={},this}function v(_){const b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function g(_){const b=_.target;b.removeEventListener("dispose",g);const x=a.indexOf(b.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(const _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class _y{constructor(e={}){const{canvas:t=$0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const _=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=Lt;let E=0,R=0,S=null,w=-1,y=null;const C=new at,I=new at;let O=null;const N=new ye(0);let D=0,F=t.width,z=t.height,P=1,B=null,V=null;const Y=new at(0,0,F,z),K=new at(0,0,F,z);let W=!1;const J=new Nf;let me=!1,G=!1;const Q=new Ze,ce=new U,ve=new at,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Re=!1;function We(){return S===null?P:1}let k=n;function se(A,j){return t.getContext(A,j)}try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${wf}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",ge,!1),k===null){const j="webgl2";if(k=se(j,A),k===null)throw se(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let re,ne,oe,Z,fe,pe,Se,Ee,L,M,q,ee,de,ae,Oe,Me,Ue,Fe,xe,Le,He,ze,Ce,Ve;function H(){re=new P_(k),re.init(),ze=new hy(k,re),ne=new M_(k,re,e,ze),oe=new fy(k,re),ne.reversedDepthBuffer&&h&&oe.buffers.depth.setReversed(!0),Z=new I_(k),fe=new J1,pe=new uy(k,re,oe,fe,ne,ze,Z),Se=new T_(x),Ee=new C_(x),L=new zv(k),Ce=new y_(k,L),M=new L_(k,L,Z,Ce),q=new U_(k,M,L,Z),xe=new k_(k,ne,pe),Me=new S_(fe),ee=new Y1(x,Se,Ee,re,ne,Ce,Me),de=new by(x,fe),ae=new Q1,Oe=new ry(re),Fe=new __(x,Se,Ee,oe,q,d,c),Ue=new cy(x,q,ne),Ve=new xy(k,Z,ne,oe),Le=new w_(k,re,Z),He=new D_(k,re,Z),Z.programs=ee.programs,x.capabilities=ne,x.extensions=re,x.properties=fe,x.renderLists=ae,x.shadowMap=Ue,x.state=oe,x.info=Z}H();const _e=new gy(x,k);this.xr=_e,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const A=re.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=re.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(A){A!==void 0&&(P=A,this.setSize(F,z,!1))},this.getSize=function(A){return A.set(F,z)},this.setSize=function(A,j,te=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=A,z=j,t.width=Math.floor(A*P),t.height=Math.floor(j*P),te===!0&&(t.style.width=A+"px",t.style.height=j+"px"),this.setViewport(0,0,A,j)},this.getDrawingBufferSize=function(A){return A.set(F*P,z*P).floor()},this.setDrawingBufferSize=function(A,j,te){F=A,z=j,P=te,t.width=Math.floor(A*te),t.height=Math.floor(j*te),this.setViewport(0,0,A,j)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(Y)},this.setViewport=function(A,j,te,ie){A.isVector4?Y.set(A.x,A.y,A.z,A.w):Y.set(A,j,te,ie),oe.viewport(C.copy(Y).multiplyScalar(P).round())},this.getScissor=function(A){return A.copy(K)},this.setScissor=function(A,j,te,ie){A.isVector4?K.set(A.x,A.y,A.z,A.w):K.set(A,j,te,ie),oe.scissor(I.copy(K).multiplyScalar(P).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(A){oe.setScissorTest(W=A)},this.setOpaqueSort=function(A){B=A},this.setTransparentSort=function(A){V=A},this.getClearColor=function(A){return A.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(A=!0,j=!0,te=!0){let ie=0;if(A){let X=!1;if(S!==null){const we=S.texture.format;X=we===Rf||we===Af||we===Ef}if(X){const we=S.texture.type,De=we===On||we===ji||we===Jr||we===Zr||we===Sf||we===Tf,Be=Fe.getClearColor(),Ne=Fe.getClearAlpha(),$e=Be.r,Ke=Be.g,Ge=Be.b;De?(m[0]=$e,m[1]=Ke,m[2]=Ge,m[3]=Ne,k.clearBufferuiv(k.COLOR,0,m)):(v[0]=$e,v[1]=Ke,v[2]=Ge,v[3]=Ne,k.clearBufferiv(k.COLOR,0,v))}else ie|=k.COLOR_BUFFER_BIT}j&&(ie|=k.DEPTH_BUFFER_BIT),te&&(ie|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Fe.dispose(),ae.dispose(),Oe.dispose(),fe.dispose(),Se.dispose(),Ee.dispose(),q.dispose(),Ce.dispose(),Ve.dispose(),ee.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",bn),_e.removeEventListener("sessionend",Ti),ti.stop()};function Te(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const A=Z.autoReset,j=Ue.enabled,te=Ue.autoUpdate,ie=Ue.needsUpdate,X=Ue.type;H(),Z.autoReset=A,Ue.enabled=j,Ue.autoUpdate=te,Ue.needsUpdate=ie,Ue.type=X}function ge(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function he(A){const j=A.target;j.removeEventListener("dispose",he),ke(j)}function ke(A){Xe(A),fe.remove(A)}function Xe(A){const j=fe.get(A).programs;j!==void 0&&(j.forEach(function(te){ee.releaseProgram(te)}),A.isShaderMaterial&&ee.releaseShaderCache(A))}this.renderBufferDirect=function(A,j,te,ie,X,we){j===null&&(j=be);const De=X.isMesh&&X.matrixWorld.determinant()<0,Be=Ae(A,j,te,ie,X);oe.setMaterial(ie,De);let Ne=te.index,$e=1;if(ie.wireframe===!0){if(Ne=M.getWireframeAttribute(te),Ne===void 0)return;$e=2}const Ke=te.drawRange,Ge=te.attributes.position;let st=Ke.start*$e,dt=(Ke.start+Ke.count)*$e;we!==null&&(st=Math.max(st,we.start*$e),dt=Math.min(dt,(we.start+we.count)*$e)),Ne!==null?(st=Math.max(st,0),dt=Math.min(dt,Ne.count)):Ge!=null&&(st=Math.max(st,0),dt=Math.min(dt,Ge.count));const Tt=dt-st;if(Tt<0||Tt===1/0)return;Ce.setup(X,ie,Be,te,Ne);let bt,vt=Le;if(Ne!==null&&(bt=L.get(Ne),vt=He,vt.setIndex(bt)),X.isMesh)ie.wireframe===!0?(oe.setLineWidth(ie.wireframeLinewidth*We()),vt.setMode(k.LINES)):vt.setMode(k.TRIANGLES);else if(X.isLine){let qe=ie.linewidth;qe===void 0&&(qe=1),oe.setLineWidth(qe*We()),X.isLineSegments?vt.setMode(k.LINES):X.isLineLoop?vt.setMode(k.LINE_LOOP):vt.setMode(k.LINE_STRIP)}else X.isPoints?vt.setMode(k.POINTS):X.isSprite&&vt.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ra("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))vt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const qe=X._multiDrawStarts,_t=X._multiDrawCounts,ct=X._multiDrawCount,on=Ne?L.get(Ne).bytesPerElement:1,xs=fe.get(ie).currentProgram.getUniforms();for(let cn=0;cn<ct;cn++)xs.setValue(k,"_gl_DrawID",cn),vt.render(qe[cn]/on,_t[cn])}else if(X.isInstancedMesh)vt.renderInstances(st,Tt,X.count);else if(te.isInstancedBufferGeometry){const qe=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,_t=Math.min(te.instanceCount,qe);vt.renderInstances(st,Tt,_t)}else vt.render(st,Tt)};function ht(A,j,te){A.transparent===!0&&A.side===Mt&&A.forceSinglePass===!1?(A.side=Gt,A.needsUpdate=!0,Xi(A,j,te),A.side=Yn,A.needsUpdate=!0,Xi(A,j,te),A.side=Mt):Xi(A,j,te)}this.compile=function(A,j,te=null){te===null&&(te=A),p=Oe.get(te),p.init(j),b.push(p),te.traverseVisible(function(X){X.isLight&&X.layers.test(j.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),A!==te&&A.traverseVisible(function(X){X.isLight&&X.layers.test(j.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();const ie=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const we=X.material;if(we)if(Array.isArray(we))for(let De=0;De<we.length;De++){const Be=we[De];ht(Be,te,X),ie.add(Be)}else ht(we,te,X),ie.add(we)}),p=b.pop(),ie},this.compileAsync=function(A,j,te=null){const ie=this.compile(A,j,te);return new Promise(X=>{function we(){if(ie.forEach(function(De){fe.get(De).currentProgram.isReady()&&ie.delete(De)}),ie.size===0){X(A);return}setTimeout(we,10)}re.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let ot=null;function An(A){ot&&ot(A)}function bn(){ti.stop()}function Ti(){ti.start()}const ti=new Sp;ti.setAnimationLoop(An),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(A){ot=A,_e.setAnimationLoop(A),A===null?ti.stop():ti.start()},_e.addEventListener("sessionstart",bn),_e.addEventListener("sessionend",Ti),this.render=function(A,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(j),j=_e.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,j,S),p=Oe.get(A,b.length),p.init(j),b.push(p),Q.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),J.setFromProjectionMatrix(Q,Xn,j.reversedDepth),G=this.localClippingEnabled,me=Me.init(this.clippingPlanes,G),g=ae.get(A,_.length),g.init(),_.push(g),_e.enabled===!0&&_e.isPresenting===!0){const we=x.xr.getDepthSensingMesh();we!==null&&vr(we,j,-1/0,x.sortObjects)}vr(A,j,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(B,V),Re=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Re&&Fe.addToRenderList(g,A),this.info.render.frame++,me===!0&&Me.beginShadows();const te=p.state.shadowsArray;Ue.render(te,A,j),me===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();const ie=g.opaque,X=g.transmissive;if(p.setupLights(),j.isArrayCamera){const we=j.cameras;if(X.length>0)for(let De=0,Be=we.length;De<Be;De++){const Ne=we[De];vs(ie,X,A,Ne)}Re&&Fe.render(A);for(let De=0,Be=we.length;De<Be;De++){const Ne=we[De];_a(g,A,Ne,Ne.viewport)}}else X.length>0&&vs(ie,X,A,j),Re&&Fe.render(A),_a(g,A,j);S!==null&&R===0&&(pe.updateMultisampleRenderTarget(S),pe.updateRenderTargetMipmap(S)),A.isScene===!0&&A.onAfterRender(x,A,j),Ce.resetDefaultState(),w=-1,y=null,b.pop(),b.length>0?(p=b[b.length-1],me===!0&&Me.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function vr(A,j,te,ie){if(A.visible===!1)return;if(A.layers.test(j.layers)){if(A.isGroup)te=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(j);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||J.intersectsSprite(A)){ie&&ve.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Q);const De=q.update(A),Be=A.material;Be.visible&&g.push(A,De,Be,te,ve.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||J.intersectsObject(A))){const De=q.update(A),Be=A.material;if(ie&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ve.copy(A.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),ve.copy(De.boundingSphere.center)),ve.applyMatrix4(A.matrixWorld).applyMatrix4(Q)),Array.isArray(Be)){const Ne=De.groups;for(let $e=0,Ke=Ne.length;$e<Ke;$e++){const Ge=Ne[$e],st=Be[Ge.materialIndex];st&&st.visible&&g.push(A,De,st,te,ve.z,Ge)}}else Be.visible&&g.push(A,De,Be,te,ve.z,null)}}const we=A.children;for(let De=0,Be=we.length;De<Be;De++)vr(we[De],j,te,ie)}function _a(A,j,te,ie){const X=A.opaque,we=A.transmissive,De=A.transparent;p.setupLightsView(te),me===!0&&Me.setGlobalState(x.clippingPlanes,te),ie&&oe.viewport(C.copy(ie)),X.length>0&&bs(X,j,te),we.length>0&&bs(we,j,te),De.length>0&&bs(De,j,te),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function vs(A,j,te,ie){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ie.id]===void 0&&(p.state.transmissionRenderTarget[ie.id]=new gn(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Nn:On,minFilter:jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));const we=p.state.transmissionRenderTarget[ie.id],De=ie.viewport||C;we.setSize(De.z*x.transmissionResolutionScale,De.w*x.transmissionResolutionScale);const Be=x.getRenderTarget(),Ne=x.getActiveCubeFace(),$e=x.getActiveMipmapLevel();x.setRenderTarget(we),x.getClearColor(N),D=x.getClearAlpha(),D<1&&x.setClearColor(16777215,.5),x.clear(),Re&&Fe.render(te);const Ke=x.toneMapping;x.toneMapping=Gi;const Ge=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),p.setupLightsView(ie),me===!0&&Me.setGlobalState(x.clippingPlanes,ie),bs(A,te,ie),pe.updateMultisampleRenderTarget(we),pe.updateRenderTargetMipmap(we),re.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let dt=0,Tt=j.length;dt<Tt;dt++){const bt=j[dt],vt=bt.object,qe=bt.geometry,_t=bt.material,ct=bt.group;if(_t.side===Mt&&vt.layers.test(ie.layers)){const on=_t.side;_t.side=Gt,_t.needsUpdate=!0,Ei(vt,te,ie,qe,_t,ct),_t.side=on,_t.needsUpdate=!0,st=!0}}st===!0&&(pe.updateMultisampleRenderTarget(we),pe.updateRenderTargetMipmap(we))}x.setRenderTarget(Be,Ne,$e),x.setClearColor(N,D),Ge!==void 0&&(ie.viewport=Ge),x.toneMapping=Ke}function bs(A,j,te){const ie=j.isScene===!0?j.overrideMaterial:null;for(let X=0,we=A.length;X<we;X++){const De=A[X],Be=De.object,Ne=De.geometry,$e=De.group;let Ke=De.material;Ke.allowOverride===!0&&ie!==null&&(Ke=ie),Be.layers.test(te.layers)&&Ei(Be,j,te,Ne,Ke,$e)}}function Ei(A,j,te,ie,X,we){A.onBeforeRender(x,j,te,ie,X,we),A.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(x,j,te,ie,A,we),X.transparent===!0&&X.side===Mt&&X.forceSinglePass===!1?(X.side=Gt,X.needsUpdate=!0,x.renderBufferDirect(te,j,ie,X,A,we),X.side=Yn,X.needsUpdate=!0,x.renderBufferDirect(te,j,ie,X,A,we),X.side=Mt):x.renderBufferDirect(te,j,ie,X,A,we),A.onAfterRender(x,j,te,ie,X,we)}function Xi(A,j,te){j.isScene!==!0&&(j=be);const ie=fe.get(A),X=p.state.lights,we=p.state.shadowsArray,De=X.state.version,Be=ee.getParameters(A,X.state,we,j,te),Ne=ee.getProgramCacheKey(Be);let $e=ie.programs;ie.environment=A.isMeshStandardMaterial?j.environment:null,ie.fog=j.fog,ie.envMap=(A.isMeshStandardMaterial?Ee:Se).get(A.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&A.envMap===null?j.environmentRotation:A.envMapRotation,$e===void 0&&(A.addEventListener("dispose",he),$e=new Map,ie.programs=$e);let Ke=$e.get(Ne);if(Ke!==void 0){if(ie.currentProgram===Ke&&ie.lightsStateVersion===De)return le(A,Be),Ke}else Be.uniforms=ee.getUniforms(A),A.onBeforeCompile(Be,x),Ke=ee.acquireProgram(Be,Ne),$e.set(Ne,Ke),ie.uniforms=Be.uniforms;const Ge=ie.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ge.clippingPlanes=Me.uniform),le(A,Be),ie.needsLights=Qe(A),ie.lightsStateVersion=De,ie.needsLights&&(Ge.ambientLightColor.value=X.state.ambient,Ge.lightProbe.value=X.state.probe,Ge.directionalLights.value=X.state.directional,Ge.directionalLightShadows.value=X.state.directionalShadow,Ge.spotLights.value=X.state.spot,Ge.spotLightShadows.value=X.state.spotShadow,Ge.rectAreaLights.value=X.state.rectArea,Ge.ltc_1.value=X.state.rectAreaLTC1,Ge.ltc_2.value=X.state.rectAreaLTC2,Ge.pointLights.value=X.state.point,Ge.pointLightShadows.value=X.state.pointShadow,Ge.hemisphereLights.value=X.state.hemi,Ge.directionalShadowMap.value=X.state.directionalShadowMap,Ge.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ge.spotShadowMap.value=X.state.spotShadowMap,Ge.spotLightMatrix.value=X.state.spotLightMatrix,Ge.spotLightMap.value=X.state.spotLightMap,Ge.pointShadowMap.value=X.state.pointShadowMap,Ge.pointShadowMatrix.value=X.state.pointShadowMatrix),ie.currentProgram=Ke,ie.uniformsList=null,Ke}function $(A){if(A.uniformsList===null){const j=A.currentProgram.getUniforms();A.uniformsList=wo.seqWithValue(j.seq,A.uniforms)}return A.uniformsList}function le(A,j){const te=fe.get(A);te.outputColorSpace=j.outputColorSpace,te.batching=j.batching,te.batchingColor=j.batchingColor,te.instancing=j.instancing,te.instancingColor=j.instancingColor,te.instancingMorph=j.instancingMorph,te.skinning=j.skinning,te.morphTargets=j.morphTargets,te.morphNormals=j.morphNormals,te.morphColors=j.morphColors,te.morphTargetsCount=j.morphTargetsCount,te.numClippingPlanes=j.numClippingPlanes,te.numIntersection=j.numClipIntersection,te.vertexAlphas=j.vertexAlphas,te.vertexTangents=j.vertexTangents,te.toneMapping=j.toneMapping}function Ae(A,j,te,ie,X){j.isScene!==!0&&(j=be),pe.resetTextureUnits();const we=j.fog,De=ie.isMeshStandardMaterial?j.environment:null,Be=S===null?x.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Qt,Ne=(ie.isMeshStandardMaterial?Ee:Se).get(ie.envMap||De),$e=ie.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Ke=!!te.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Ge=!!te.morphAttributes.position,st=!!te.morphAttributes.normal,dt=!!te.morphAttributes.color;let Tt=Gi;ie.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Tt=x.toneMapping);const bt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,vt=bt!==void 0?bt.length:0,qe=fe.get(ie),_t=p.state.lights;if(me===!0&&(G===!0||A!==y)){const jt=A===y&&ie.id===w;Me.setState(ie,A,jt)}let ct=!1;ie.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==_t.state.version||qe.outputColorSpace!==Be||X.isBatchedMesh&&qe.batching===!1||!X.isBatchedMesh&&qe.batching===!0||X.isBatchedMesh&&qe.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&qe.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&qe.instancing===!1||!X.isInstancedMesh&&qe.instancing===!0||X.isSkinnedMesh&&qe.skinning===!1||!X.isSkinnedMesh&&qe.skinning===!0||X.isInstancedMesh&&qe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&qe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&qe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&qe.instancingMorph===!1&&X.morphTexture!==null||qe.envMap!==Ne||ie.fog===!0&&qe.fog!==we||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Me.numPlanes||qe.numIntersection!==Me.numIntersection)||qe.vertexAlphas!==$e||qe.vertexTangents!==Ke||qe.morphTargets!==Ge||qe.morphNormals!==st||qe.morphColors!==dt||qe.toneMapping!==Tt||qe.morphTargetsCount!==vt)&&(ct=!0):(ct=!0,qe.__version=ie.version);let on=qe.currentProgram;ct===!0&&(on=Xi(ie,j,X));let xs=!1,cn=!1,br=!1;const yt=on.getUniforms(),xn=qe.uniforms;if(oe.useProgram(on.program)&&(xs=!0,cn=!0,br=!0),ie.id!==w&&(w=ie.id,cn=!0),xs||y!==A){oe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),yt.setValue(k,"projectionMatrix",A.projectionMatrix),yt.setValue(k,"viewMatrix",A.matrixWorldInverse);const en=yt.map.cameraPosition;en!==void 0&&en.setValue(k,ce.setFromMatrixPosition(A.matrixWorld)),ne.logarithmicDepthBuffer&&yt.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&yt.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),y!==A&&(y=A,cn=!0,br=!0)}if(X.isSkinnedMesh){yt.setOptional(k,X,"bindMatrix"),yt.setOptional(k,X,"bindMatrixInverse");const jt=X.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),yt.setValue(k,"boneTexture",jt.boneTexture,pe))}X.isBatchedMesh&&(yt.setOptional(k,X,"batchingTexture"),yt.setValue(k,"batchingTexture",X._matricesTexture,pe),yt.setOptional(k,X,"batchingIdTexture"),yt.setValue(k,"batchingIdTexture",X._indirectTexture,pe),yt.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&yt.setValue(k,"batchingColorTexture",X._colorsTexture,pe));const _n=te.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&xe.update(X,te,on),(cn||qe.receiveShadow!==X.receiveShadow)&&(qe.receiveShadow=X.receiveShadow,yt.setValue(k,"receiveShadow",X.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(xn.envMap.value=Ne,xn.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&j.environment!==null&&(xn.envMapIntensity.value=j.environmentIntensity),cn&&(yt.setValue(k,"toneMappingExposure",x.toneMappingExposure),qe.needsLights&&nt(xn,br),we&&ie.fog===!0&&de.refreshFogUniforms(xn,we),de.refreshMaterialUniforms(xn,ie,P,z,p.state.transmissionRenderTarget[A.id]),wo.upload(k,$(qe),xn,pe)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(wo.upload(k,$(qe),xn,pe),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&yt.setValue(k,"center",X.center),yt.setValue(k,"modelViewMatrix",X.modelViewMatrix),yt.setValue(k,"normalMatrix",X.normalMatrix),yt.setValue(k,"modelMatrix",X.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){const jt=ie.uniformsGroups;for(let en=0,Zo=jt.length;en<Zo;en++){const $i=jt[en];Ve.update($i,on),Ve.bind($i,on)}}return on}function nt(A,j){A.ambientLightColor.needsUpdate=j,A.lightProbe.needsUpdate=j,A.directionalLights.needsUpdate=j,A.directionalLightShadows.needsUpdate=j,A.pointLights.needsUpdate=j,A.pointLightShadows.needsUpdate=j,A.spotLights.needsUpdate=j,A.spotLightShadows.needsUpdate=j,A.rectAreaLights.needsUpdate=j,A.hemisphereLights.needsUpdate=j}function Qe(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(A,j,te){const ie=fe.get(A);ie.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),fe.get(A.texture).__webglTexture=j,fe.get(A.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:te,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,j){const te=fe.get(A);te.__webglFramebuffer=j,te.__useDefaultFramebuffer=j===void 0};const Ct=k.createFramebuffer();this.setRenderTarget=function(A,j=0,te=0){S=A,E=j,R=te;let ie=!0,X=null,we=!1,De=!1;if(A){const Ne=fe.get(A);if(Ne.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(k.FRAMEBUFFER,null),ie=!1;else if(Ne.__webglFramebuffer===void 0)pe.setupRenderTarget(A);else if(Ne.__hasExternalTextures)pe.rebindTextures(A,fe.get(A.texture).__webglTexture,fe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ge=A.depthTexture;if(Ne.__boundDepthTexture!==Ge){if(Ge!==null&&fe.has(Ge)&&(A.width!==Ge.image.width||A.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(A)}}const $e=A.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(De=!0);const Ke=fe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ke[j])?X=Ke[j][te]:X=Ke[j],we=!0):A.samples>0&&pe.useMultisampledRTT(A)===!1?X=fe.get(A).__webglMultisampledFramebuffer:Array.isArray(Ke)?X=Ke[te]:X=Ke,C.copy(A.viewport),I.copy(A.scissor),O=A.scissorTest}else C.copy(Y).multiplyScalar(P).floor(),I.copy(K).multiplyScalar(P).floor(),O=W;if(te!==0&&(X=Ct),oe.bindFramebuffer(k.FRAMEBUFFER,X)&&ie&&oe.drawBuffers(A,X),oe.viewport(C),oe.scissor(I),oe.setScissorTest(O),we){const Ne=fe.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ne.__webglTexture,te)}else if(De){const Ne=j;for(let $e=0;$e<A.textures.length;$e++){const Ke=fe.get(A.textures[$e]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+$e,Ke.__webglTexture,te,Ne)}}else if(A!==null&&te!==0){const Ne=fe.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ne.__webglTexture,te)}w=-1},this.readRenderTargetPixels=function(A,j,te,ie,X,we,De,Be=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Ne=Ne[De]),Ne){oe.bindFramebuffer(k.FRAMEBUFFER,Ne);try{const $e=A.textures[Be],Ke=$e.format,Ge=$e.type;if(!ne.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=A.width-ie&&te>=0&&te<=A.height-X&&(A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Be),k.readPixels(j,te,ie,X,ze.convert(Ke),ze.convert(Ge),we))}finally{const $e=S!==null?fe.get(S).__webglFramebuffer:null;oe.bindFramebuffer(k.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(A,j,te,ie,X,we,De,Be=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Ne=Ne[De]),Ne)if(j>=0&&j<=A.width-ie&&te>=0&&te<=A.height-X){oe.bindFramebuffer(k.FRAMEBUFFER,Ne);const $e=A.textures[Be],Ke=$e.format,Ge=$e.type;if(!ne.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const st=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,st),k.bufferData(k.PIXEL_PACK_BUFFER,we.byteLength,k.STREAM_READ),A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Be),k.readPixels(j,te,ie,X,ze.convert(Ke),ze.convert(Ge),0);const dt=S!==null?fe.get(S).__webglFramebuffer:null;oe.bindFramebuffer(k.FRAMEBUFFER,dt);const Tt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await K0(k,Tt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,st),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,we),k.deleteBuffer(st),k.deleteSync(Tt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,j=null,te=0){const ie=Math.pow(2,-te),X=Math.floor(A.image.width*ie),we=Math.floor(A.image.height*ie),De=j!==null?j.x:0,Be=j!==null?j.y:0;pe.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,te,0,0,De,Be,X,we),oe.unbindTexture()};const ni=k.createFramebuffer(),ii=k.createFramebuffer();this.copyTextureToTexture=function(A,j,te=null,ie=null,X=0,we=null){we===null&&(X!==0?(ra("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),we=X,X=0):we=0);let De,Be,Ne,$e,Ke,Ge,st,dt,Tt;const bt=A.isCompressedTexture?A.mipmaps[we]:A.image;if(te!==null)De=te.max.x-te.min.x,Be=te.max.y-te.min.y,Ne=te.isBox3?te.max.z-te.min.z:1,$e=te.min.x,Ke=te.min.y,Ge=te.isBox3?te.min.z:0;else{const _n=Math.pow(2,-X);De=Math.floor(bt.width*_n),Be=Math.floor(bt.height*_n),A.isDataArrayTexture?Ne=bt.depth:A.isData3DTexture?Ne=Math.floor(bt.depth*_n):Ne=1,$e=0,Ke=0,Ge=0}ie!==null?(st=ie.x,dt=ie.y,Tt=ie.z):(st=0,dt=0,Tt=0);const vt=ze.convert(j.format),qe=ze.convert(j.type);let _t;j.isData3DTexture?(pe.setTexture3D(j,0),_t=k.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(pe.setTexture2DArray(j,0),_t=k.TEXTURE_2D_ARRAY):(pe.setTexture2D(j,0),_t=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,j.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,j.unpackAlignment);const ct=k.getParameter(k.UNPACK_ROW_LENGTH),on=k.getParameter(k.UNPACK_IMAGE_HEIGHT),xs=k.getParameter(k.UNPACK_SKIP_PIXELS),cn=k.getParameter(k.UNPACK_SKIP_ROWS),br=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,bt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,bt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,$e),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ke),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ge);const yt=A.isDataArrayTexture||A.isData3DTexture,xn=j.isDataArrayTexture||j.isData3DTexture;if(A.isDepthTexture){const _n=fe.get(A),jt=fe.get(j),en=fe.get(_n.__renderTarget),Zo=fe.get(jt.__renderTarget);oe.bindFramebuffer(k.READ_FRAMEBUFFER,en.__webglFramebuffer),oe.bindFramebuffer(k.DRAW_FRAMEBUFFER,Zo.__webglFramebuffer);for(let $i=0;$i<Ne;$i++)yt&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,fe.get(A).__webglTexture,X,Ge+$i),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,fe.get(j).__webglTexture,we,Tt+$i)),k.blitFramebuffer($e,Ke,De,Be,st,dt,De,Be,k.DEPTH_BUFFER_BIT,k.NEAREST);oe.bindFramebuffer(k.READ_FRAMEBUFFER,null),oe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||fe.has(A)){const _n=fe.get(A),jt=fe.get(j);oe.bindFramebuffer(k.READ_FRAMEBUFFER,ni),oe.bindFramebuffer(k.DRAW_FRAMEBUFFER,ii);for(let en=0;en<Ne;en++)yt?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,_n.__webglTexture,X,Ge+en):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_n.__webglTexture,X),xn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,jt.__webglTexture,we,Tt+en):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,jt.__webglTexture,we),X!==0?k.blitFramebuffer($e,Ke,De,Be,st,dt,De,Be,k.COLOR_BUFFER_BIT,k.NEAREST):xn?k.copyTexSubImage3D(_t,we,st,dt,Tt+en,$e,Ke,De,Be):k.copyTexSubImage2D(_t,we,st,dt,$e,Ke,De,Be);oe.bindFramebuffer(k.READ_FRAMEBUFFER,null),oe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else xn?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(_t,we,st,dt,Tt,De,Be,Ne,vt,qe,bt.data):j.isCompressedArrayTexture?k.compressedTexSubImage3D(_t,we,st,dt,Tt,De,Be,Ne,vt,bt.data):k.texSubImage3D(_t,we,st,dt,Tt,De,Be,Ne,vt,qe,bt):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,we,st,dt,De,Be,vt,qe,bt.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,we,st,dt,bt.width,bt.height,vt,bt.data):k.texSubImage2D(k.TEXTURE_2D,we,st,dt,De,Be,vt,qe,bt);k.pixelStorei(k.UNPACK_ROW_LENGTH,ct),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,on),k.pixelStorei(k.UNPACK_SKIP_PIXELS,xs),k.pixelStorei(k.UNPACK_SKIP_ROWS,cn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,br),we===0&&j.generateMipmaps&&k.generateMipmap(_t),oe.unbindTexture()},this.initRenderTarget=function(A){fe.get(A).__webglFramebuffer===void 0&&pe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?pe.setTextureCube(A,0):A.isData3DTexture?pe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?pe.setTexture2DArray(A,0):pe.setTexture2D(A,0),oe.unbindTexture()},this.resetState=function(){E=0,R=0,S=null,oe.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}}const Mo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class gs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const yy=new Ko(-1,1,1,-1,0,1);class wy extends ut{constructor(){super(),this.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new je([0,2,0,0,2,0],2))}}const My=new wy;class Jo{constructor(e){this._mesh=new Je(My,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,yy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Sy extends gs{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof gt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Io.clone(e.uniforms),this.material=new gt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Jo(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ih extends gs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Ty extends gs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Ey{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ue);this._width=n.width,this._height=n.height,t=new gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Nn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Sy(Mo),this.copyPass.material.blending=xi,this.clock=new Rv}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ih!==void 0&&(a instanceof Ih?n=!0:a instanceof Ty&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ay extends gs{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ye}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const Ry={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ye(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class cr extends gs{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ue(e.x,e.y):new ue(256,256),this.clearColor=new ye(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new gn(r,a,{type:Nn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new gn(r,a,{type:Nn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const h=new gn(r,a,{type:Nn});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}const o=Ry;this.highPassUniforms=Io.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ue(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Io.clone(Mo.uniforms),this.blendMaterial=new gt({uniforms:this.copyUniforms,vertexShader:Mo.vertexShader,fragmentShader:Mo.fragmentShader,blending:Co,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ye,this._oldClearAlpha=1,this._basic=new It,this._fsQuad=new Jo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ue(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=cr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=cr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new gt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ue(.5,.5)},direction:{value:new ue(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}}cr.BlurDirectionX=new ue(1,0);cr.BlurDirectionY=new ue(0,1);const Cp=`
  vec3 candy(vec3 c) {
    c *= 1.2; c = max(vec3(0.), mix(vec3(dot(c, vec3(.25, .6, .15))), c, 1.48));
    float peak = max(c.r, max(c.g, c.b)), to = peak < .72 ? peak : .72 + .28 * (1. - exp(-(peak - .72) / .6));
    c *= to / max(peak, 1e-4); return mix(c, c * c * (3. - 2. * c), .26);
  }
`;Ye.tonemapping_pars_fragment=Ye.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",Cp+"vec3 CustomToneMapping( vec3 color ) { return candy( color * toneMappingExposure ); }");class Cy extends gs{constructor(){super(),this.surge=0,this.material=new gt({toneMapped:!1,depthTest:!1,depthWrite:!1,uniforms:{map:{value:null},aspect:{value:1},surge:{value:0}},vertexShader:"varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`varying vec2 at; uniform sampler2D map; uniform float aspect, surge; ${Cp}
        float speck(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
        void main() {
          vec2 middle = vec2(.5, .56), d = at - middle; float r = length(d * vec2(aspect, 1.) / max(1., aspect * .62));
          float pull = smoothstep(.3, 1.05, r) * .11 * surge; vec3 c;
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
          gl_FragColor = vec4(candy(c), 1.);
          #include <colorspace_fragment>
        }`}),this.quad=new Jo(this.material)}setSize(e,t){this.material.uniforms.aspect.value=e/t}render(e,t,n){const s=this.material.uniforms;s.map.value=n.texture,s.surge.value=this.surge,e.setRenderTarget(this.renderToScreen?null:t),this.quad.render(e)}dispose(){this.material.dispose(),this.quad.dispose()}}const kh="varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0., 1.); }",Uh=`
  varying vec2 at; uniform highp sampler2D depth; uniform vec2 range, lens;
  float away(vec2 p) { float z = textureLod(depth, p, 0.).r; return range.x * range.y / (range.y - z * (range.y - range.x)); }
  vec3 spot(vec2 p, float z) { return vec3((p * 2. - 1.) * lens * z, z); }
`;class Py extends gs{constructor(){super(),this.needsSwap=!0,this.camera=null;const e={depth:{value:null},range:{value:new ue(.1,1e3)},lens:{value:new ue(1,1)},pixel:{value:new ue}};this.target=new gn(1,1,{depthBuffer:!1,type:Nn}),this.find=new gt({uniforms:e,vertexShader:kh,fragmentShader:`${Uh} uniform vec2 pixel;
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
        }`}),this.apply=new gt({uniforms:{...e,picture:{value:null},shade:{value:this.target.texture}},vertexShader:kh,fragmentShader:`${Uh} uniform sampler2D picture, shade; uniform vec2 pixel;
        void main() {
          vec4 c = texture2D(picture, at); float z = away(at), sum = 0., all = 0.;
          for (int y = -2; y <= 1; y++) for (int x = -2; x <= 1; x++) {
            vec2 s = texture2D(shade, at + (vec2(x, y) + .5) * pixel).rg; float w = exp(-abs(s.g - z) / (.04 * z + .05));
            sum += s.r * w; all += w; }
          float k = all > .01 ? sum / all : 1.;
          // Creases keep a little of their own colour instead of going grey.
          c.rgb *= mix(vec3(.16, .13, .2) + .25 * c.rgb / max(.2, max(c.r, max(c.g, c.b))), vec3(1.), k);
          gl_FragColor = c;
        }`}),this.quad=new Jo}setSize(e,t){const n=Math.max(1,Math.round(e/2)),s=Math.max(1,Math.round(t/2));this.target.setSize(n,s),this.find.uniforms.pixel.value.set(1/n,1/s)}render(e,t,n){const{find:s,apply:r,camera:a,quad:o}=this;s.uniforms.depth.value=n.depthTexture,s.uniforms.range.value.set(a.near,a.far);const c=Math.tan(a.fov*Math.PI/360);s.uniforms.lens.value.set(c*a.aspect,c),r.uniforms.picture.value=n.texture,o.material=s,e.setRenderTarget(this.target),o.render(e),o.material=r,e.setRenderTarget(this.renderToScreen?null:t),o.render(e)}dispose(){this.target.dispose(),this.find.dispose(),this.apply.dispose(),this.quad.dispose()}}function Ly(i,e,t){const n=t.quality==="low",s=new _y({canvas:i,context:e});s.toneMapping=Od,s.info.autoReset=!1;const r=new rp;r.background=new ye(8445695),r.fog=new Df(12380671,110,430);const a=new Mp(16773324,2.5);a.castShadow=s.shadowMap.enabled=!n,s.shadowMap.type=Nd,a.shadow.mapSize.setScalar(2048),Object.assign(a.shadow.camera,{left:-26,right:26,top:30,bottom:-26,near:.4,far:118}),a.shadow.camera.updateProjectionMatrix(),a.shadow.normalBias=.03,a.shadow.bias=-2e-4,a.shadow.intensity=.72,r.add(a,a.target);let o,c,l,u,f;n||(o=new Ey(s,new gn(1,1,{type:Nn,samples:4,depthTexture:new Of(1,1,ji)})),c=new Ay(r,null),l=new cr(new ue(1,1),.3,.55,.95),u=new Py,o.addPass(c),o.addPass(u),o.addPass(l),f=new Cy,o.addPass(f));const h=[];function d(v){const g=performance.now()+4;for(;h.length&&performance.now()<g;){const p=h[0];if(p.maps.length)s.initTexture(p.maps.pop());else if(p.crew)if(p.ready)h.shift(),p.done();else return;else{p.crew=new zt().add(...p.meshes);const _=s.getRenderTarget();s.setRenderTarget(o?.readBuffer??null),s.compileAsync(p.crew,v,r).then(()=>p.ready=!0),s.setRenderTarget(_);return}}}let m;return{admit(v,g){const p=new Set;for(const{material:_}of v)for(const b of[_.map,_.normalMap,_.aoMap,_.roughnessMap,_.metalnessMap])b&&p.add(b);h.push({meshes:v,maps:[...p],done:g})},gpu:s,scene:r,light(v,g,p,_){const b=Math.round((v+9)/2)*2;a.target.position.set(0,0,-b),a.position.copy(a.target.position).addScaledVector(g,62),a.color.copy(p),a.intensity=_},resize(v,g,p){const _=[v,g,p].join();m!==_&&(m=_,s.setPixelRatio(p),s.setSize(v,g,!1),o?.setPixelRatio(p),o?.setSize(v,g))},warm(v){const g=[];r.traverse(p=>{g.push([p,p.visible,p.count,p.frustumCulled]),p.visible=!0,p.isInstancedMesh&&!p.count&&(p.count=1),p.isMesh&&(p.frustumCulled=!1)}),this.render(v);for(const[p,_,b,x]of g)p.visible=_,p.isInstancedMesh&&(p.count=b),p.frustumCulled=x},render(v,g=0){if(s.info.reset(),d(v),!o)return s.render(r,v);c.camera=u.camera=v,f.surge=g,o.render()},dispose(){h.length=0,a.shadow.dispose(),l?.dispose(),u?.dispose(),f?.dispose(),o?.dispose(),s.dispose()}}}const Sn=[{id:"course",ground:["grass",5.5,"grass",9],path:["grass",4.2],sky:[3112934,7780599,14216956],sun:16774872,light:16773592,power:3,fill:.85,fog:[150,520],floor:[5216821,7321668,3964716],road:[8177227,6927679,16777215],rail:16777215,hoops:[16762911,15220783],wild:.5,clouds:1},{id:"forest",ground:["moss",6.5,"moss",8],path:["deck",7],kerb:["bark",2.6,.34,1.15],sky:[4169648,10476724,15332560],sun:16774064,light:16772792,power:2.5,fill:.6,fog:[45,250],floor:[3100450,5009456,5981479],road:[9067832,7095593,13081187],rail:8015661,hoops:[16751918,4182410],wild:1.15,clouds:.25},{id:"canyon",ground:["sand",8,"cliff",15],path:["slab",11],kerb:["cliff",5,.95,1.9],sky:[2066136,8177898,16768942],sun:16773312,light:16767392,power:3.3,fill:.7,fog:[110,420],floor:[13129772,15305285,10238754],road:[14852706,13205574,16507056],rail:11029032,hoops:[1685705,16765499],wild:1.5,clouds:.45},{id:"glacier",ground:["snow",11,"ice",17],path:["ice",13],kerb:["snow",6,.8,2],sky:[863334,4165577,12577525],sun:16777215,light:15004927,power:2.6,fill:.95,fog:[80,360],floor:[14676987,10475246,4166598],road:[9428212,13169403,16777215],rail:6079722,hoops:[16734858,4021247],wild:1.5,aurora:1,stars:.35},{id:"volcano",ground:["basalt",12,"basalt",15],path:["tiles",8],kerb:["basalt",5,.95,1.9],sky:[1708070,7021622,16747077],sun:16747068,light:16768458,power:2.9,fill:.8,fog:[90,380],floor:[2826788,4864569,16742940],road:[3813168,5522239,16747052],rail:16742940,railGlow:1.1,hoops:[16761375,14688314],wild:1.8,clouds:.8},{id:"storm",ground:["pier",8,"pier",8],path:["pier",7],kerb:["bark",3,.16,1],sky:[857893,2900568,8231077],sun:13624044,light:12375786,power:2.1,fill:1.1,fog:[70,340],floor:[801356,1730680,14152434],road:[5785660,4536367,15262418],rail:3878953,hoops:[16769354,4973567],wild:2.1,clouds:1.4,bolts:1},{id:"clouds",ground:["snow",8,"snow",8],path:["snow",15],kerb:["snow",9,1.5,2.6],sky:[1327006,5217520,16769988],sun:16774876,light:16773330,power:2.2,fill:.72,fog:[140,520],floor:[16777215,14478335,16767424],road:[16777215,14150911,16758861],rail:16758861,railGlow:.6,hoops:[16736158,3112447],wild:2.2,clouds:.5,bare:1},{id:"orbit",ground:["plate",8,"plate",8],path:["plate",9],kerb:["plate",5,0,1],sky:[66313,199196,731740],sun:16777215,light:16777215,power:3.4,fill:.6,fog:[260,900],floor:[0,0,0],road:[2304568,3423826,6280959],rail:6280959,railGlow:2,hoops:[3520767,16738859],wild:1.5,stars:1,bare:1},{id:"belt",ground:["plate",8,"plate",8],path:["plate",9],kerb:["plate",5,0,1],sky:[328458,1182232,2823200],sun:16769712,light:16768174,power:3.1,fill:.42,fog:[220,800],floor:[0,0,0],road:[2827568,3813952,16751165],rail:16751165,railGlow:2,hoops:[16747051,3130546],wild:2.3,stars:1,nebula:.25,bare:1},{id:"nebula",ground:["plate",8,"plate",8],path:["plate",9],kerb:["plate",5,0,1],sky:[1312046,4985200,876422],sun:16766719,light:15320831,power:2.1,fill:.85,fog:[200,720],floor:[0,0,0],road:[1903933,3216732,16740336],rail:16740336,railGlow:2.2,hoops:[5832672,16740336],wild:2.4,stars:1,nebula:1,bare:1},{id:"fourth",ground:["ice",8,"ice",8],path:["ice",12],kerb:["ice",5,.5,1.2],sky:[655384,16723891,2156799],sun:16777215,light:16777215,power:2.2,fill:1,fog:[240,800],floor:[0,0,0],road:[723730,16053503,2156799],rail:16777215,railGlow:2.2,hoops:[6958079,16769070],wild:2.2,twist:1,fold:1,bare:1},{id:"singularity",ground:["basalt",8,"basalt",8],path:["basalt",12],kerb:["basalt",5,0,1],sky:[0,0,65795],sun:0,light:12176639,power:1.1,fill:.12,fog:[30,260],floor:[0,0,0],road:[0,0,1844275],rail:2568778,railGlow:.5,hoops:[12570864,12570864],wild:.6,hole:1,bare:1}],Tn={curve:{value:new U},from:{value:0}},Fo=`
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
`;Ye.common+=`
#ifdef BENDS
  ${Fo}
#endif
`;Ye.project_vertex=`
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
`;const Nh=new WeakSet;function yi(i){if(Nh.has(i)||i.isShaderMaterial)return i;Nh.add(i);const e=i.onBeforeCompile,t=i.customProgramCacheKey.call(i)+"bends";return i.defines={...i.defines,BENDS:""},i.onBeforeCompile=(n,s)=>{n.uniforms.bendCurve=Tn.curve,n.uniforms.bendFrom=Tn.from,e.call(i,n,s)},i.customProgramCacheKey=()=>t,i}function eu(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new ut;let l=0;for(let u=0;u<i.length;++u){const f=i[u];let h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0;const f=[];for(let h=0;h<i.length;++h){const d=i[h].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+u);u+=i[h].attributes.position.count}c.setIndex(f)}for(const u in r){const f=Fh(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in a){const f=a[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){const d=[];for(let v=0;v<a[u].length;++v)d.push(a[u][v][h]);const m=Fh(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function Fh(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new Et(a,t,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const f=c/t;for(let h=0,d=u.count;h<d;h++)for(let m=0;m<t;m++){const v=u.getComponent(h,m);o.setComponent(h+f,m,v)}}else a.set(u.array,c);c+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function Oh(i,e){if(e===y0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Yl||e===$d){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Yl)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}const{sin:Ar,cos:to,PI:sf,abs:Dy,floor:Hc}=Math,zh=sf*2,So=U,Bh=(i,e,t)=>{let n=Math.imul(i,374761393)^Math.imul(e,668265263)^Math.imul(t,873357470);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295};function ts(i,e,t){const n=Hc(i),s=Hc(e),r=Hc(t),a=h=>h*h*(3-2*h),o=a(i-n),c=a(e-s),l=a(t-r),u=(h,d,m)=>h+(d-h)*m,f=(h,d)=>u(Bh(n,s+h,r+d),Bh(n+1,s+h,r+d),o);return u(u(f(0,0),f(1,0),c),u(f(0,1),f(1,1),c),l)*2-1}const Hh=(i,e,t=8,n=40,s=!1)=>new Xf(new Vf(i.map(r=>new So(...r)),s),n,e,t,s),Gh=i=>eu(i.map(e=>e.index?e.toNonIndexed():e)),Pp={value:0};function Iy(){const i=new an({color:16760331,roughness:.34,clearcoat:.6,side:Mt});return i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 onBasket;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 onBasket = position;`),e.fragmentShader=`varying vec3 onBasket;
`+e.fragmentShader.replace("#include <color_fragment>",`float high = (onBasket.y - 6.75) / .42, turn = atan(onBasket.z, onBasket.x) / 6.28318;
          if (abs(high) < .94) {
            float v = abs(fract(turn * 14. + abs(high) * .3) - .5), w = clamp(fwidth(v), .001, .2);
            diffuseColor.rgb = mix(vec3(.9, .05, .1), vec3(1., .96, .86), smoothstep(.25 - w, .25 + w, v));
            float edge = smoothstep(.72, .76, abs(high)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.06, .04, .22), edge);
          }`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += diffuseColor.rgb * .16;")},i.customProgramCacheKey=()=>"basket",i}const ky={basket(){const i=[new oa(.16,.18,7.2,16).translate(0,3.6,0)],e=[],t=(n,s,r)=>new ma(n,r,8,40).rotateX(sf/2).translate(0,s,0);for(let n=0;n<24;n++){const s=n/24*zh,r=n%2===0,a=[];for(let o=0;o<=8;o++){const c=o/8,l=(r?1.55:1.05)*(1-c)**.62+.24;a.push([to(s)*l,6.55-c*3.1-.2*Ar(c*sf),Ar(s)*l])}i.push(Hh(a,.045,5,14))}e.push(new oa(1.95,1.95,.85,40,1,!0).translate(0,6.75,0)),e.push(t(1.95,7.17,.08),t(1.95,6.33,.08),t(2.1,3.3,.09),t(2.05,2.75,.06),t(1.9,2.2,.07),t(1,2.15,.05));for(let n=0;n<20;n++){const s=n/20*zh;e.push(Hh([[to(s)*2.1,3.3,Ar(s)*2.1],[to(s)*1.9,2.2,Ar(s)*1.9],[to(s)*.2,2.1,Ar(s)*.2]],.045,5,10))}return[{geometry:Gh(i),material:new vn({color:13621471,metalness:.9,roughness:.28})},{geometry:Gh(e),material:Iy()}]},breaker(){const i=new Vf([[30,-12],[35,4],[32,20],[21,33],[4,39],[-12,36],[-21,27],[-22,21]].map(([o,c])=>new So(o,c,0))),e=new Fn(1,1,150,110),t=e.attributes.position,n=e.attributes.uv,s=new So,r=new So;for(let o=0;o<t.count;o++){const c=t.getX(o)*2,l=t.getY(o)+.5,u=1-Dy(c)**5,f=.86+.14*ts(c*9,3,7)+.07*ts(c*31,5,2),h=Math.min(1,l*(.35+.65*u)*(l>.7?1+(f-1)*(l-.7)*3.3:1));i.getPoint(h,s),i.getTangent(h,r);const d=1.5*ts(c*5,l*4,1)+.7*ts(c*13,l*11,4),m=.34*ts(c*30+l*3,l*3,9)+.16*ts(c*62,l*9,5),v=d+m*(.4+l);t.setXYZ(o,s.x-r.y*v,s.y+r.x*v,c*46+9*l*l+1.4*ts(c*8,l*6,13)),n.setXY(o,c*46,l)}e.computeVertexNormals();const a=new vn({side:Mt});return a.onBeforeCompile=o=>{o.uniforms.waveTime=Pp,o.vertexShader=`varying vec2 waveUv;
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
            diffuseColor.rgb = mix(water, vec3(.86, .97, 1.) * (.72 + .4 * h), foam);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(.12, .85, foam);").replace("#include <normal_fragment_maps>","normal = normalize(normal + vec3(hx, hy, 0.) * (2.2 + 2. * foam));").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += (1. - foam) * vec3(.0, .42, .42) * pow(smoothstep(.15, 1., up), 2.) * (.35 + .9 * h);")},a.customProgramCacheKey=()=>"breaker",[{geometry:e,material:a}]},star(){const i=new It({color:new ye(16770815).multiplyScalar(3.2)});return[{geometry:new da(1,4),material:i}]}},Uy=i=>ky[i]();class Lp extends mr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new By(t)}),this.register(function(t){return new Hy(t)}),this.register(function(t){return new Yy(t)}),this.register(function(t){return new Jy(t)}),this.register(function(t){return new Zy(t)}),this.register(function(t){return new Vy(t)}),this.register(function(t){return new Wy(t)}),this.register(function(t){return new qy(t)}),this.register(function(t){return new jy(t)}),this.register(function(t){return new zy(t)}),this.register(function(t){return new Xy(t)}),this.register(function(t){return new Gy(t)}),this.register(function(t){return new Ky(t)}),this.register(function(t){return new $y(t)}),this.register(function(t){return new Fy(t)}),this.register(function(t){return new Qy(t)}),this.register(function(t){return new ew(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=Wr.extractUrlBase(e);a=Wr.resolveURL(l,this.path)}else a=Wr.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new wp(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Dp){try{a[it.KHR_BINARY_GLTF]=new tw(e)}catch(f){s&&s(f);return}r=JSON.parse(a[it.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new pw(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case it.KHR_MATERIALS_UNLIT:a[f]=new Oy;break;case it.KHR_DRACO_MESH_COMPRESSION:a[f]=new nw(r,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:a[f]=new iw;break;case it.KHR_MESH_QUANTIZATION:a[f]=new sw;break;default:h.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function Ny(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Fy{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new ye(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Qt);const f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Mp(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Sv(u),l.distance=f;break;case"spot":l=new wv(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Vn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class Oy{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return It}extendParams(e,t,n){const s=[];e.color=new ye(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Qt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Lt))}return Promise.all(s)}}class zy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class By{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ue(o,o)}return Promise.all(r)}}class Hy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Gy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class Vy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new ye(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Qt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Lt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class Wy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class qy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new ye().setRGB(o[0],o[1],o[2],Qt),Promise.all(r)}}class jy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Xy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new ye().setRGB(o[0],o[1],o[2],Qt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Lt)),Promise.all(r)}}class $y{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class Ky{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class Yy{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class Jy{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class Zy{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class Qy{constructor(e){this.name=it.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=s.byteOffset||0,l=s.byteLength||0,u=s.count,f=s.byteStride,h=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,f,h,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(u*f);return a.decodeGltfBuffer(new Uint8Array(d),u,f,h,s.mode,s.filter),d})})}else return null}}class ew{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==Mn.TRIANGLES&&l.mode!==Mn.TRIANGLE_STRIP&&l.mode!==Mn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const u=l.pop(),f=u.isGroup?u.children:[u],h=l[0].count,d=[];for(const m of f){const v=new Ze,g=new U,p=new zn,_=new U(1,1,1),b=new aa(m.geometry,m.material,h);for(let x=0;x<h;x++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&_.fromBufferAttribute(c.SCALE,x),b.setMatrixAt(x,v.compose(g,p,_));for(const x in c)if(x==="_COLOR_0"){const T=c[x];b.instanceColor=new Mi(T.array,T.itemSize,T.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&m.geometry.setAttribute(x,c[x]);xt.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),d.push(b)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}}const Dp="glTF",Rr=12,Vh={JSON:1313821514,BIN:5130562};class tw{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Rr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Dp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Rr,r=new DataView(e,Rr);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===Vh.JSON){const l=new Uint8Array(e,Rr+a,o);this.content=n.decode(l)}else if(c===Vh.BIN){const l=Rr+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class nw{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const u in a){const f=rf[u]||u.toLowerCase();o[f]=a[u]}for(const u in e.attributes){const f=rf[u]||u.toLowerCase();if(a[u]!==void 0){const h=n.accessors[e.attributes[u]],d=Ks[h.componentType];l[f]=d.name,c[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){s.decodeDracoFile(u,function(d){for(const m in d.attributes){const v=d.attributes[m],g=c[m];g!==void 0&&(v.normalized=g)}f(d)},o,l,Qt,h)})})}}class iw{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class sw{constructor(){this.name=it.KHR_MESH_QUANTIZATION}}class Ip extends ga{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,f=(n-t)/u,h=f*f,d=h*f,m=e*l,v=m-l,g=-2*d+3*h,p=d-h,_=1-g,b=p-h+f;for(let x=0;x!==o;x++){const T=a[v+x+o],E=a[v+x+c]*u,R=a[m+x+o],S=a[m+x]*u;r[x]=_*T+b*E+g*R+p*S}return r}}const rw=new zn;class aw extends Ip{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return rw.fromArray(r).normalize().toArray(r),r}}const Mn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ks={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wh={9728:Zt,9729:qt,9984:Bd,9985:vo,9986:Ir,9987:jn},qh={33071:Bi,33648:Po,10497:qi},Gc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},rf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ii={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ow={CUBICSPLINE:void 0,LINEAR:na,STEP:ta},Vc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function cw(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new vn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Yn})),i.DefaultMaterial}function ns(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Vn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function lw(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){const f=e[l];if(n){const h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(h)}if(s){const h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(h)}if(r){const h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;c.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const u=l[0],f=l[1],h=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function fw(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function uw(i){let e;const t=i.extensions&&i.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Wc(t.attributes):e=i.indices+":"+Wc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Wc(i.targets[n]);return e}function Wc(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function af(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hw(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const dw=new Ze;class pw{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ny,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new $f(this.options.manager):this.textureLoader=new Ev(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new wp(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return ns(r,o,s),Vn(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,u]of a.children.entries())r(u,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(Wr.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Gc[s.type],o=Ks[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Et(l,a,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=Gc[s.type],l=Ks[s.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,h=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0;let v,g;if(d&&d!==f){const p=Math.floor(h/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let b=t.cache.get(_);b||(v=new l(o,p*d,s.count*d/u),b=new xg(v,d/u),t.cache.add(_,b)),g=new If(b,c,h%d/u,m)}else o===null?v=new l(s.count*c):v=new l(o,h,s.count*c),g=new Et(v,c,m);if(s.sparse!==void 0){const p=Gc.SCALAR,_=Ks[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,T=new _(a[1],b,s.sparse.count*p),E=new l(a[2],x,s.sparse.count*c);o!==null&&(g=new Et(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let R=0,S=T.length;R<S;R++){const w=T[R];if(g.setX(w,E[R*c]),c>=2&&g.setY(w,E[R*c+1]),c>=3&&g.setZ(w,E[R*c+2]),c>=4&&g.setW(w,E[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const h=(r.samplers||{})[a.sampler]||{};return u.magFilter=Wh[h.magFilter]||qt,u.minFilter=Wh[h.minFilter]||jn,u.wrapS=qh[h.wrapS]||qi,u.wrapT=qh[h.wrapT]||qi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Zt&&u.minFilter!==qt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const a=s.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;const h=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(h),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(f){return new Promise(function(h,d){let m=h;t.isImageBitmapLoader===!0&&(m=function(v){const g=new Dt(v);g.needsUpdate=!0,h(g)}),t.load(Wr.resolveURL(f,r.path),m,void 0,d)})}).then(function(f){return l===!0&&o.revokeObjectURL(c),Vn(f,a),f.userData.mimeType=a.mimeType||hw(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[it.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new lp,$n.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new op,$n.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return vn}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[it.KHR_MATERIALS_UNLIT]){const f=s[it.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),l.push(f.extendParams(o,r,t))}else{const f=r.pbrMetallicRoughness||{};if(o.color=new ye(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){const h=f.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],Qt),o.opacity=h[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",f.baseColorTexture,Lt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Mt);const u=r.alphaMode||Vc.OPAQUE;if(u===Vc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Vc.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==It&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ue(1,1),r.normalTexture.scale!==void 0)){const f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==It&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==It){const f=r.emissiveFactor;o.emissive=new ye().setRGB(f[0],f[1],f[2],Qt)}return r.emissiveTexture!==void 0&&a!==It&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Lt)),Promise.all(l).then(function(){const f=new a(o);return r.name&&(f.name=r.name),Vn(f,r),t.associations.set(f,{materials:e}),r.extensions&&ns(s,f,r),f})}createUniqueName(e){const t=ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return jh(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],u=uw(l),f=s[u];if(f)a.push(f.promise);else{let h;l.extensions&&l.extensions[it.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=jh(new ut,l,t),s[u]={primitive:l,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const u=a[c].material===void 0?cw(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let d=0,m=u.length;d<m;d++){const v=u[d],g=a[d];let p;const _=l[d];if(g.mode===Mn.TRIANGLES||g.mode===Mn.TRIANGLE_STRIP||g.mode===Mn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new yg(v,_):new Je(v,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Mn.TRIANGLE_STRIP?p.geometry=Oh(p.geometry,$d):g.mode===Mn.TRIANGLE_FAN&&(p.geometry=Oh(p.geometry,Yl));else if(g.mode===Mn.LINES)p=new cp(v,_);else if(g.mode===Mn.LINE_STRIP)p=new Ff(v,_);else if(g.mode===Mn.LINE_LOOP)p=new Ag(v,_);else if(g.mode===Mn.POINTS)p=new Rg(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&fw(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Vn(p,r),g.extensions&&ns(s,p,g),t.assignFinalMaterial(p),f.push(p)}for(let d=0,m=f.length;d<m;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&ns(s,f[0],r),f[0];const h=new zt;r.extensions&&ns(s,h,r),t.associations.set(h,{meshes:e});for(let d=0,m=f.length;d<m;d++)h.add(f[d]);return h})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Jt(Zn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ko(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Vn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){const f=a[l];if(f){o.push(f);const h=new Ze;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Uf(o,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let f=0,h=s.channels.length;f<h;f++){const d=s.channels[f],m=s.samplers[d.sampler],v=d.target,g=v.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,_=s.parameters!==void 0?s.parameters[m.output]:m.output;v.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(m),u.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){const h=f[0],d=f[1],m=f[2],v=f[3],g=f[4],p=[];for(let b=0,x=h.length;b<x;b++){const T=h[b],E=d[b],R=m[b],S=v[b],w=g[b];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();const y=n._createAnimationTracks(T,E,R,S,w);if(y)for(let C=0;C<y.length;C++)p.push(y[C])}const _=new pv(r,void 0,p);return Vn(_,s),_})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const u=l[0],f=l[1],h=l[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,dw)});for(let d=0,m=f.length;d<m;d++)u.add(f[d]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new ap:l.length>1?u=new zt:l.length===1?u=l[0]:u=new xt,u!==l[0])for(let f=0,h=l.length;f<h;f++)u.add(l[f]);if(r.name&&(u.userData.name=r.name,u.name=a),Vn(u,r),r.extensions&&ns(n,u,r),r.matrix!==void 0){const f=new Ze;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new zt;n.name&&(r.name=s.createUniqueName(n.name)),Vn(r,n),n.extensions&&ns(t,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,f=c.length;u<f;u++)r.add(c[u]);const l=u=>{const f=new Map;for(const[h,d]of s.associations)(h instanceof $n||h instanceof Dt)&&f.set(h,d);return u.traverse(h=>{const d=s.associations.get(h);d!=null&&f.set(h,d)}),f};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,c=[];Ii[r.path]===Ii.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(o);let l;switch(Ii[r.path]){case Ii.weights:l=rr;break;case Ii.rotation:l=ar;break;case Ii.translation:case Ii.scale:l=or;break;default:n.itemSize===1?l=rr:l=or;break}const u=s.interpolation!==void 0?ow[s.interpolation]:na,f=this._getArrayFromAccessor(n);for(let h=0,d=c.length;h<d;h++){const m=new l(c[h]+"."+Ii[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=af(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof ar?aw:Ip;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function mw(i,e,t){const n=e.attributes,s=new Si;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new U(c[0],c[1],c[2]),new U(l[0],l[1],l[2])),o.normalized){const u=af(Ks[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new U,c=new U;for(let l=0,u=r.length;l<u;l++){const f=r[l];if(f.POSITION!==void 0){const h=t.json.accessors[f.POSITION],d=h.min,m=h.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),h.normalized){const v=af(Ks[h.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new Qn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function jh(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(const a in n){const o=rf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return rt.workingColorSpace!==Qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),Vn(i,e),mw(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?lw(i,e.targets,t):i})}const tu=["grass","moss","sand","cliff","slab","snow","ice","basalt","tiles","deck","pier","plate","bark"],ls=i=>tu.indexOf(i),of={coat:{value:null},form:{value:null}};function Xh(i,e,t){const n=new Lf(null,i,i,tu.length);return n.format=pn,n.type=On,n.colorSpace=t?Lt:gi,n.wrapS=n.wrapT=qi,n.magFilter=qt,n.minFilter=jn,n.generateMipmaps=!0,n.anisotropy=Math.min(i>512?8:2,e.capabilities.getMaxAnisotropy()),n.source.dataReady=!1,n.needsUpdate=!0,n}function gw(i,{low:e}){const t=e?512:1024,n=Xh(t,i,!0),s=Xh(t,i,!1);of.coat.value=n,of.form.value=s;const r=new AbortController,a=new U;async function o(l,u,f){const h=new URL(`./world/ground/${u}.webp`,document.baseURI),d=await fetch(h,{signal:r.signal});if(!d.ok)throw new Error(`${u} ${d.status}`);const m=await createImageBitmap(await d.blob(),{resizeWidth:t,resizeHeight:t,resizeQuality:"high",premultiplyAlpha:"none",colorSpaceConversion:"none"});if(r.signal.aborted)return;const v=new Dt(m);v.colorSpace=l.colorSpace,v.flipY=!1,v.generateMipmaps=!1,v.minFilter=qt,v.needsUpdate=!0,i.copyTextureToTexture(v,l,null,a.set(0,0,f)),v.dispose(),m.close()}const c=Promise.all(tu.flatMap((l,u)=>[o(n,l,u),o(s,`${l}-form`,u)])).catch(l=>{r.signal.aborted||console.warn("Ground texture unavailable",l.message)});return{coat:{value:n},form:{value:s},ready:c,dispose(){r.abort(),n.dispose(),s.dispose()}}}var vw=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var _=new Uint8Array(p.length),b=0;b<p.length;++b){var x=p.charCodeAt(b);_[b]=x>96?x-97:x>64?x-39:x+4}for(var T=0,b=0;b<p.length;++b)_[T++]=_[b]<60?n[_[b]]:(_[b]-60)*64+_[++b];return _.buffer.slice(0,T)}function c(p,_,b,x,T,E,R){var S=p.exports.sbrk,w=x+3&-4,y=S(w*T),C=S(E.length),I=new Uint8Array(p.exports.memory.buffer);I.set(E,C);var O=_(y,x,T,C,E.length);if(O==0&&R&&R(y,w,T),b.set(I.subarray(y,y+x*T)),S(y-S(0)),O!=0)throw new Error("Malformed buffer data: "+O)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],h=0;function d(p){var _={object:new Worker(p),pending:0,requests:{}};return _.object.onmessage=function(b){var x=b.data;_.pending-=x.count,_.requests[x.id][x.action](x.value),delete _.requests[x.id]},_}function m(p){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),b=new Blob([_],{type:"text/javascript"}),x=URL.createObjectURL(b),T=f.length;T<p;++T)f[T]=d(x);for(var T=p;T<f.length;++T)f[T].object.postMessage({});f.length=p,URL.revokeObjectURL(x)}function v(p,_,b,x,T){for(var E=f[0],R=1;R<f.length;++R)f[R].pending<E.pending&&(E=f[R]);return new Promise(function(S,w){var y=new Uint8Array(b),C=++h;E.pending+=p,E.requests[C]={resolve:S,reject:w},E.object.postMessage({id:C,count:p,size:_,source:y,mode:x,filter:T},[y.buffer])})}function g(p){var _=p.data;if(!_.id)return self.close();self.ready.then(function(b){try{var x=new Uint8Array(_.count*_.size);c(b,b.exports[_.mode],x,_.count,_.size,_.source,b.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:x},[x.buffer])}catch(T){self.postMessage({id:_.id,count:_.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,_,b,x,T){c(r,r.exports.meshopt_decodeVertexBuffer,p,_,b,x,r.exports[l[T]])},decodeIndexBuffer:function(p,_,b,x){c(r,r.exports.meshopt_decodeIndexBuffer,p,_,b,x)},decodeIndexSequence:function(p,_,b,x){c(r,r.exports.meshopt_decodeIndexSequence,p,_,b,x)},decodeGltfBuffer:function(p,_,b,x,T,E){c(r,r.exports[u[T]],p,_,b,x,r.exports[l[E]])},decodeGltfBufferAsync:function(p,_,b,x,T){return f.length>0?v(p,_,b,u[x],l[T]):a.then(function(){var E=new Uint8Array(p*_);return c(r,r.exports[u[x]],E,p,_,b,r.exports[l[T]]),E})}}})();const kp={time:{value:0}},bw=kp.time,qc={plain:{keep:1,lift:1.15},mossy:{grit:["moss",2.4],keep:.9,lift:1.25,cap:7311148,from:[.5,.95]},stone:{low:4937328,mid:10727362,high:16185596,keep:.12,lift:1.3,cap:8176188,from:[.45,.8]},leaf:{low:1458702,mid:6136620,high:14873212,keep:.12,lift:1.55,glow:.3,sway:1},deepleaf:{low:799506,mid:4033072,high:12838506,keep:.12,lift:1.5,glow:.28,sway:1},needle:{low:668448,mid:3113032,high:11066494,keep:.1,lift:1.5,glow:.24,sway:.5},blossom:{low:8135760,mid:15761328,high:16773366,keep:.05,lift:1.7,glow:.3,sway:1},flower:{keep:1,lift:1.7,glow:.3,sway:1.4},blade:{low:2054674,mid:5609770,high:10933586,keep:.05,lift:1.5,glow:.3,sway:2},red:{grit:["cliff",5],low:5183244,mid:12867371,high:16761220,keep:.35,lift:1.1},ice:{grit:["ice",4.5],low:739974,mid:5220824,high:15399679,keep:.02,lift:1.25,gloss:.2,cap:15857919,from:[.42,.72],rim:3120096,deep:405583},basalt:{grit:["basalt",5],low:854285,mid:4207162,high:10190194,keep:.2,lift:1,hot:1},wet:{grit:["basalt",5],low:529176,mid:3953242,high:10730939,keep:.25,lift:1,gloss:.42,cap:5271599,from:[.72,1.02]},moon:{grit:["slab",5],low:2364959,mid:9069136,high:15781282,keep:.1,lift:1.15},slate:{grit:["basalt",5],low:1053215,mid:5068403,high:12175078,keep:.1,lift:1.1},geode:{grit:["ice",4],low:1772093,mid:6960560,high:16757742,keep:.05,lift:1.1,gloss:.35,rim:16736224},sea:{low:467002,mid:2846623,high:15333631,keep:.12,lift:1.5,gloss:.45,rim:6273279},chrome:{keep:0,low:7829367,mid:16777215,high:16777215,lift:1,oil:1},lost:{keep:.6,low:658968,mid:5596556,high:14082815,lift:1.25,rim:9416959,edge:1}};function xw(i,e,t=0){const n=qc[e]??qc.plain,s=!!n.oil,r=new vn({map:s?null:i.map,normalMap:i.normalMap,aoMap:i.aoMap,roughnessMap:n.gloss||s?null:i.roughnessMap,metalnessMap:n.gloss||s?null:i.metalnessMap,roughness:s?.07:n.gloss??i.roughness,metalness:s?1:n.gloss?0:i.metalness,color:i.color,side:i.side,alphaTest:n.sway?.34:i.alphaTest||(i.transparent?.5:0)});r.normalScale.copy(i.normalScale),n.sway&&(r.side=Mt,r.aoMap=r.roughnessMap=r.metalnessMap=r.normalMap=null,r.roughness=.85,r.metalness=0),i.map||r.color.setHex(s?16777215:9278630);const a=l=>({value:new ye(l??0)}),o={low3:a(n.low),mid3:a(n.mid),high3:a(n.high),cap3:a(n.cap),rim3:a(n.rim),deep3:a(n.deep),capFrom:{value:new ue(...n.from??[2,3])},keep:{value:n.keep},lift:{value:n.lift},time:kp.time,...of},c=n.keep===1||!qc[e];return r.onBeforeCompile=l=>{Object.assign(l.uniforms,o),l.vertexShader=`varying float tall; varying vec3 own, face; uniform float time;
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
          ${n.grit?`vec3 blend = pow(abs(normalize(face)), vec3(4.)); blend /= blend.x + blend.y + blend.z; vec3 g3 = own / ${n.grit[1].toFixed(2)}; const float gk = ${ls(n.grit[0])}.;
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
#include <opaque_fragment>`))},r.customProgramCacheKey=()=>["scan",c,n.cap,n.gloss,n.rim,n.edge,n.deep,n.hot,n.oil].map(Boolean).join()+n.grit+t+[n.sway,n.glow],r}function _w(i){const e=new ut;for(const t of["position","normal","uv"]){const n=i.geometry.attributes[t];if(!n)continue;const s=n.itemSize,r=new Float32Array(n.count*s);for(let a=0;a<n.count;a++)for(let o=0;o<s;o++)r[a*s+o]=n.getComponent(a,o);e.setAttribute(t,new Et(r,s))}return e.setIndex(i.geometry.index),e.applyMatrix4(i.matrixWorld)}async function yw(i,e){const t=await fetch(new URL(`./world/scans/${i}.glb`,document.baseURI),{signal:e});if(!t.ok)throw new Error(`${i} ${t.status}`);const n=new Lp().setMeshoptDecoder(vw),{scene:s}=await n.parseAsync(await t.arrayBuffer(),"");s.updateMatrixWorld(!0);const r={near:[],far:[]};return s.traverse(a=>{if(!a.isMesh)return;for(const c of[a.material.map,a.material.normalMap,a.material.aoMap])c&&(c.anisotropy=4);const o=a.name.startsWith("far")||a.parent?.name.startsWith("far");r[o?"far":"near"].push({geometry:_w(a),source:a.material})}),r.far.length||(r.far=r.near),r}const{sin:fi,PI:cf,floor:$h}=Math,un=cf*2,Ns=24,ww=(i,e,t)=>{let n=Math.imul(i+7,374761393)^Math.imul(e+13,668265263)^Math.imul(t+29,1103515245);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},no=[[{model:"oak",dress:"mossy",leaf:"leaf",n:1.2,x:[24,105],s:[13,23],tint:[12177286,16774848]},{model:"ash",dress:"mossy",leaf:"leaf",n:1.3,x:[22,110],s:[12,20],tint:[10275210,15925168]},{model:"spread",dress:"mossy",leaf:"blossom",n:.5,x:[22,60],s:[10,15],tint:[16765148,16777215]},{model:"fir",dress:"mossy",leaf:"needle",n:.9,x:[44,130],s:[17,30],tint:[11128750,15794134]},{model:"grass",dress:"plain",leaf:"blade",near:20,far:100,n:46,x:[14.4,34],s:[1.5,3]},{model:"gazania",dress:"plain",leaf:"flower",near:34,far:140,n:6,x:[15,28],s:[1.3,2.4]},{model:"periwinkle",dress:"plain",leaf:"flower",near:34,far:140,n:6,x:[15,28],s:[1.4,2.6]},{model:"fern",dress:"plain",leaf:"leaf",near:34,far:130,n:1.6,x:[17,34],s:[2,3.4]},{model:"basket",n:.24,x:[18.5,23],s:[1.05,1.2]},{model:"mossrock_1",dress:"stone",n:.45,x:[18.5,46],s:[2,5],sink:.12},{model:"mossrock_4",dress:"stone",n:.35,x:[18,60],s:[2,4.5],sink:.12},{model:"tree_stump_01",dress:"mossy",n:.15,x:[20,32],s:[4,6],sink:.08}],[{model:"giant",dress:"mossy",n:1.5,x:[25,78],s:[.8,1.35],tall:[1.35,1.8]},{model:"ash",dress:"mossy",leaf:"leaf",only:!0,n:2.6,x:[16,92],s:[46,70],y:[34,66],tint:[11131274,16777152]},{model:"oak",dress:"mossy",leaf:"deepleaf",n:.9,x:[21,60],s:[14,24],tint:[11127178,16056256]},{model:"spread",dress:"mossy",leaf:"deepleaf",n:.8,x:[20,50],s:[11,18],tint:[10470538,15400888]},{model:"fir",dress:"mossy",leaf:"needle",n:1.4,x:[30,90],s:[22,38],tint:[10273954,15138768]},{model:"fern",dress:"plain",leaf:"deepleaf",near:36,far:120,n:7,x:[15.2,30],s:[2,4]},{model:"grass",dress:"plain",leaf:"blade",near:18,far:70,n:10,x:[15,26],s:[.7,1.4],tint:[9416832,14217392]},{model:"root_cluster_01",dress:"mossy",n:.35,x:[22,32],s:[9,15],face:!0,sink:.1},{model:"mossrock_2",dress:"stone",n:.9,x:[18,40],s:[2.5,7],sink:.12},{model:"mossrock_4",dress:"stone",n:.5,x:[18,40],s:[2.5,6],sink:.12},{model:"tree_stump_01",dress:"mossy",n:.4,x:[19,30],s:[5,9],sink:.08},{model:"dead_tree_trunk_02",dress:"mossy",n:.4,x:[20,32],s:[9,16],sink:.03},{model:"log",dress:"mossy",over:5,s:[1,1.1],lift:17}],[{model:"namaqualand_cliff_02",dress:"red",n:.5,x:[38,62],s:[36,54],face:!0,sink:.1},{model:"mountainside",dress:"red",n:.3,x:[60,84],s:[44,62],face:!0,sink:.1},{model:"namaqualand_cliff_01",dress:"red",n:.45,x:[25,40],s:[14,24],face:!0,sink:.08},{model:"hoodoo",dress:"red",n:.55,x:[24,62],s:[.5,1.15]},{model:"namaqualand_boulder_02",dress:"red",n:.4,x:[18.5,30],s:[5,10],sink:.06},{model:"namaqualand_boulder_04",dress:"red",n:.6,x:[17.5,44],s:[2,7],sink:.15},{model:"namaqualand_boulder_06",dress:"red",n:.6,x:[17.5,44],s:[2,7],sink:.15},{model:"quiver_tree_02",dress:"plain",n:.5,x:[18.5,36],s:[5,9]},{model:"quiver_tree_01",dress:"plain",n:.35,x:[20,44],s:[8,13]},{model:"redArch",dress:"red",over:5,s:[1,1.15]}],[{model:"namaqualand_cliff_02",dress:"ice",n:.45,x:[40,66],s:[36,54],face:!0,sink:.1,tall:[1,1.6]},{model:"mountainside",dress:"ice",n:.35,x:[58,88],s:[44,66],face:!0,sink:.1,tall:[1,1.4]},{model:"namaqualand_boulder_03",dress:"ice",n:.8,x:[20,52],s:[4,13],sink:.15,tall:[1,2.6]},{model:"namaqualand_boulder_04",dress:"ice",n:.8,x:[18,48],s:[3,9],sink:.15,tall:[1,2]},{model:"boulder_01",dress:"ice",n:.5,x:[18,40],s:[3,9],sink:.1,tall:[1,1.8]},{model:"iceArch",dress:"ice",over:5,s:[1,1.1]}],[{model:"namaqualand_cliff_02",dress:"basalt",n:.45,x:[40,66],s:[36,56],face:!0,sink:.1,tall:[1,1.5]},{model:"mountainside",dress:"basalt",n:.4,x:[56,84],s:[44,66],face:!0,sink:.1,tall:[1,1.5]},{model:"seaStack",dress:"basalt",n:.35,x:[34,72],s:[.5,1.1]},{model:"boulder_01",dress:"basalt",n:.8,x:[18,44],s:[3,10],sink:.12},{model:"namaqualand_boulder_02",dress:"basalt",n:.4,x:[19,32],s:[6,11],sink:.06},{model:"lavaArch",dress:"basalt",over:6,s:[1,1.12]}],[{model:"seaStack",dress:"wet",n:.5,x:[36,95],s:[.5,1.25],y:-4},{model:"coast_rocks_05",dress:"wet",n:.5,x:[26,50],s:[14,26],y:-2.5},{model:"coastal_cliff_02",dress:"wet",n:.16,x:[80,120],s:[90,130],face:!0,y:-6},{model:"ship",dress:"plain",n:.1,x:[46,74],s:[40,52],y:-2.5,toss:!0},{model:"ocean_buoy",dress:"plain",n:.25,x:[21,34],s:[6,9],y:-1.5,toss:!0},{model:"breaker",over:4,s:[1,1.15],flip:!0,sway:!0}],[{model:"whale",dress:"sea",n:.14,x:[30,62],s:[26,40],y:[-4,20],swim:1},{model:"ray",dress:"sea",n:.3,x:[20,46],s:[8,15],y:[2,26],swim:1.6}],[{model:"voyager",dress:"plain",glow:.5,n:.12,x:[24,48],s:[16,24],y:[2,30],spin:.12,free:!0},{model:"cassini",dress:"plain",glow:.5,n:.12,x:[24,48],s:[16,24],y:[2,30],spin:.14,free:!0},{model:"lander",dress:"plain",glow:.5,n:.1,x:[22,40],s:[10,14],y:[0,24],spin:.16,free:!0},{model:"shuttle",dress:"plain",glow:.4,n:.08,x:[30,50],s:[26,34],y:[0,26],spin:.06,free:!0}],[{model:"moon_rock_01",dress:"moon",n:1.2,x:[22,90],s:[5,30],y:[-30,50],spin:.4,free:!0},{model:"moon_rock_03",dress:"moon",n:1.2,x:[20,90],s:[4,26],y:[-30,50],spin:.5,free:!0},{model:"moon_rock_04",dress:"moon",n:1.6,x:[18,70],s:[2,12],y:[-16,40],spin:.8,free:!0},{model:"moon_rock_06",dress:"moon",n:1.6,x:[18,70],s:[2,12],y:[-16,40],spin:.8,free:!0}],[{model:"moon_rock_01",dress:"geode",n:.5,x:[24,80],s:[5,22],y:[-24,44],spin:.3,free:!0},{model:"moon_rock_06",dress:"geode",n:.7,x:[20,70],s:[2,11],y:[-16,36],spin:.5,free:!0},{model:"star",n:3,x:[20,110],s:[.25,1.2],y:[-40,70],free:!0,pulse:!0}],[...[["marble_bust_01",.3,[10,24]],["horse_head",.25,[10,22]],["lion_head",.25,[10,24]],["chess_knight",.25,[9,20]],["chess_king",.2,[10,20]],["horse_statue_01",.25,[12,24]]].map(([i,e,t])=>({model:i,dress:"chrome",n:e,x:[20,60],s:t,y:[-10,38],spin:.35,free:!0}))],Mw().map(i=>({model:`lost_${i}`,dress:"lost",n:.24,x:[4,30],s:[1.2,3],y:[-4,24],spin:.3,free:!0,drift:!0}))];function Mw(){return"rubber_duck_toy alarm_clock schoolchair garden_gnome lightbulb korean_public_payphone pocket_watch carved_wooden_elephant concrete_cat_statue lantern television ladder_sectioned round_spectacles ukulele gamepad".split(" ")}function Sw(i,e,t){const n=e.quality==="low",s=n?250:400,r=new Map,a=new AbortController,o=new xt,c=new ye,l=new ye;let u=!0,f=!1;const h={};for(const S of no)for(const w of S){const y=Math.ceil((s+60)/Ns)+1;w.key=[w.model,w.dress,w.leaf,w.only&&"crown"].filter(Boolean).join(":"),h[w.key]=(h[w.key]??0)+(w.over?Math.ceil(y/w.over)+2:Math.ceil(w.n)*2*y)}function d(S,w,y=w){if(f)return;const C=[w,y].flatMap((I,O)=>I.map(({geometry:N,material:D,leaf:F})=>{const z=new aa(N,yi(D),h[S]),P=!D.isMeshBasicMaterial;return z.count=0,z.frustumCulled=!1,z.castShadow=!O&&P&&!n,z.receiveShadow=P,F&&z.setColorAt(0,c.set(16777215)),Object.assign(z.userData,{leaf:F,near:!O}),z}));t.admit(C,()=>{f||(i.add(...C),r.set(S,C),u=!0)})}const m=new Map,v=new Set,g=[],p=new Set;let _=0;function b(S){for(const{model:w,dress:y,key:C,glow:I,leaf:O,only:N}of no[S]??[]){if(v.has(C))continue;v.add(C);const D=F=>{p.add(C),f||console.warn("Scenery unavailable",F.message)};y?(m.has(w)||(_++,m.set(w,yw(w,a.signal).finally(()=>_--))),m.get(w).then(({near:F,far:z})=>{const P=new Map,B=({geometry:Y,source:K})=>{const W=O&&K.name.startsWith("leaves");return P.has(K)||P.set(K,xw(K,W?O:y,I)),{geometry:Y,material:P.get(K),leaf:!O||W?"all":"bark"}},V=Y=>Y.map(B).filter(K=>!N||K.leaf==="all");d(C,V(F),V(z))}).catch(D)):g.push(w)}}let x="",T=0;function E({run:S,clock:w,phase:y},{rate:C,warp:I,land:O}){if(b(O),_<4&&b(O+1),_<2&&b(O+2),g.length){const V=g.shift();d(V,Uy(V))}Pp.value=e.reduced?0:w,bw.value=e.reduced?0:w;const N=$h(S.z/Ns)-2;T=-(N+2)*Ns;const D=[N,C,I.toFixed(4),S.seed].join(),F=u||D!==x;x=D,u=!1;const z=e.reduced?0:w;for(const V of r.values())for(const Y of V)(F||Y.userData.moving)&&(Y.count=0);const P=new Set,B=N+Math.ceil((s+60)/Ns);for(let V=N;V<=B;V++){if(V<0)continue;const Y=(V+.5)*Ns,K=Bt(Y*C+I);no[K].forEach((W,J)=>{const me=r.get(W.key);if(!me)return;if(!!(W.spin||W.roll||W.drift||W.pulse||W.sway||W.toss||W.swim))P.add(W.key);else if(!F&&!me[0].userData.moving)return;const Q=ce=>ww(V,J*37+ce,K+S.seed);if(W.over){if(V%W.over!==2%W.over||V<3)return;const ce=W.s[0]+(W.s[1]-W.s[0])*Q(1);o.position.set(0,W.lift??0,-Y),o.rotation.set(0,W.flip&&Q(2)>.5?cf:0,W.roll?z*W.roll*(V%2?1:-1)+V*.3:0),W.sway&&(o.position.y=1.5*fi(z*.9+V)),o.scale.setScalar(ce),R(me,W,Q(3));return}for(const ce of[-1,1]){const ve=$h(W.n)+(Q(ce*3+11)<W.n%1?1:0);for(let be=0;be<ve;be++){const Re=ne=>Q(50+(ce>0?400:0)+be*11+ne),We=ce*(W.x[0]+(W.x[1]-W.x[0])*Re(1)**1.35),k=(V+Re(2))*Ns;if(W.far&&k>S.z+W.far)continue;const se=W.s[0]+(W.s[1]-W.s[0])*Re(3);let re=Array.isArray(W.y)?W.y[0]+(W.y[1]-W.y[0])*Re(4):Pw(K,We,-k)+(W.y??0);W.drift&&(re+=1.6*fi(z*.4+Re(5)*un)),W.sink&&(re-=W.sink*se),W.toss&&(re+=1.3*fi(z*.9+Re(5)*un)),W.swim&&(re+=se*.12*fi(z*.5*W.swim+Re(5)*un)),o.position.set(We,re,-k),W.free?o.rotation.set(Re(6)*un+z*(W.spin??0)*(Re(7)-.3),Re(8)*un+z*(W.spin??0)*.7,Re(9)*un):W.face?o.rotation.set(0,-ce*(cf/2-.45)+(Re(6)-.5)*.7,0):W.toss?o.rotation.set(.09*fi(z*.8+Re(5)*un),Re(6)*un,.13*fi(z*.63+Re(7)*un)):W.swim?o.rotation.set(.16*fi(z*.5*W.swim+Re(5)*un+1.4),(ce>0?.35:-.35)+Re(6)*.5,.14*fi(z*.9*W.swim+Re(7)*un)):o.rotation.set(0,Re(6)*un,0),o.scale.setScalar(se*(W.pulse?1+.25*fi(z*2.2+Re(5)*un):1)),W.tall&&(o.scale.y*=W.tall[0]+(W.tall[1]-W.tall[0])*Re(8)),R(me,W,Re(10))}}})}for(const[V,Y]of r)for(const K of Y)K.userData.moving=P.has(V),K.visible=K.count>0,K.instanceMatrix.needsUpdate=!0,K.instanceColor&&(K.instanceColor.needsUpdate=!0)}function R(S,w,y){o.updateMatrix();const C=o.position.z>T-(n?w.over?75:18:w.near??62);for(const I of S)I.userData.near!==C||I.count>=I.instanceMatrix.count||(I.userData.leaf&&I.setColorAt(I.count,w.tint&&I.userData.leaf!=="bark"?c.set(w.tint[0]).lerp(l.set(w.tint[1]),y):c.setScalar(w.dress?.82+.34*y:1)),I.setMatrixAt(I.count++,o.matrix))}return{update:E,settled:S=>(no[S]??[]).every(({key:w})=>r.has(w)||p.has(w)),dispose(){f=!0,a.abort()}}}const{sin:lf,floor:Nr,PI:Kh}=Math,io=30,Tw=[],Ew={1:[{n:.7,x:[0,70],y:[1,7],s:[34,60],lit:15990738,shade:9420938,thick:.2,flat:.45}],4:[{n:.9,x:[46,120],y:[16,62],s:[40,90],lit:13199434,shade:1904662,thick:.9},{n:.4,x:[20,60],y:[34,60],s:[40,70],lit:9389112,shade:1313810,thick:.7}],5:[{n:1.3,x:[0,130],y:[44,78],s:[60,110],lit:9414838,shade:1318699,thick:.95,flat:.6},{n:1.1,x:[24,60],y:[-9,0],s:[16,34],lit:15925247,shade:7315628,thick:.55,flat:.5}],6:[{n:3.2,x:[0,170],y:[-58,-26],s:[50,110],lit:16775920,shade:8825322,thick:1},{n:1.5,x:[30,120],y:[-14,24],s:[26,64],lit:16777215,shade:9417456,thick:1},{n:.5,x:[60,170],y:[20,74],s:[50,110],lit:16774111,shade:12166364,thick:.95}],8:[{n:.5,x:[30,130],y:[-40,50],s:[60,120],lit:12153407,shade:1838356,thick:.35}],9:[{n:1,x:[26,130],y:[-50,50],s:[50,120],lit:16744416,shade:2887534,thick:.75,glow:1.25},{n:.8,x:[30,140],y:[-40,60],s:[50,130],lit:7336959,shade:1057902,thick:.7,glow:1.2},{n:.3,x:[30,90],y:[-30,40],s:[30,70],lit:16767370,shade:9052010,thick:.75,glow:1.3}]},Yh=(i,e,t)=>{const n=lf(i*127.1+e*311.7+t*74.7)*43758.5453;return n-Nr(n)};function Aw(i,e){const t=e.quality==="low",n=t?60:190,s=t?300:470,r=new va;r.setAttribute("position",new je([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);const a=g=>{const p=new Mi(new Float32Array(n*g),g);return p.setUsage(ia),p},o=a(4),c=a(4),l=a(3),u=a(3);for(const[g,p]of Object.entries({at:o,form:c,lit:l,shade:u}))r.setAttribute(g,p);const f=new $f().load("./world/sky/clouds.webp");f.colorSpace=Lt,f.anisotropy=2;const h=new gt({transparent:!0,depthWrite:!1,uniforms:{map:{value:f},time:{value:0},mist:{value:new ye},haze:{value:new ue},flash:{value:0},bendCurve:Tn.curve,bendFrom:Tn.from},vertexShader:`attribute vec4 at, form; attribute vec3 lit, shade; varying vec2 uv2, own; varying vec3 bright, dark; varying vec4 body; varying float away;
      ${Fo}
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
      }`}),d=new Je(r,h);d.frustumCulled=!1,d.renderOrder=1,i.add(d);const m=new ye,v=[];return{update({run:g,clock:p},{rate:_,warp:b},x,T){const E=e.reduced?0:p,R=Nr(g.z/io);v.length=0;for(let y=R+Math.ceil(s/io);y>=R-1;y--){const C=Bt((y+.5)*io*_+b);for(const[I,O]of(Ew[C]??Tw).entries()){const N=Nr(O.n*(t?.5:1)+Yh(y,I,1+C));for(let D=0;D<N;D++){const F=z=>Yh(y*3+g.seed*.01,I*17+D,z+C*5);v.push({r:O,q:F,z:(y+F(1))*io,side:F(2)>.5?1:-1})}}}v.sort((y,C)=>C.z-y.z);const S=Math.min(n,v.length);for(let y=0;y<S;y++){const{r:C,q:I,z:O,side:N}=v[v.length-S+y],D=(B,V)=>B[0]+(B[1]-B[0])*I(V),F=D(C.s,3),z=C.flat?2+Nr(I(4)*2):Nr(I(4)*6),P=F*(C.flat??(z>3?1.15:z>1?.42:.62));o.setXYZW(y,N*D(C.x,5)+2*lf(E*.1+I(6)*Kh*2),D(C.y,7)+.8*lf(E*.23+I(8)*Kh*2),-O,(z+1)*(I(9)>.5?1:-1)),c.setXYZW(y,F*(z>3?.75:1),P,C.thick,C.glow??1),m.setHex(C.lit).toArray(l.array,y*3),m.setHex(C.shade).toArray(u.array,y*3)}r.instanceCount=S,d.visible=S>0;for(const y of[o,c,l,u])y.needsUpdate=!0;const w=h.uniforms;w.time.value=E,w.mist.value.copy(x.color),w.haze.value.set(x.near,x.far),w.flash.value=T},dispose:()=>f.dispose()}}const Jh=[{color:16774856,size:.05,vel:[.6,.15,0],long:0,amount:.3},{color:15324266,size:.11,vel:[.9,-.9,.3],long:0,amount:.5,flutter:1},{color:16767392,size:.06,vel:[5,.3,1],long:.05,amount:.5},{color:16777215,size:.09,vel:[2.2,-4,1],long:0,amount:1,flutter:.6},{color:16747052,size:.1,vel:[1.2,4.2,0],long:.06,amount:.9,flutter:1,glow:3},{color:12574962,size:.035,vel:[9,-46,4],long:.045,amount:1},{color:16777215,size:.16,vel:[3,.4,0],long:.25,amount:.35},{color:13626111,size:.05,vel:[0,0,0],long:.02,amount:.4,glow:1.5},{color:16763024,size:.07,vel:[.8,.4,0],long:.02,amount:.8,glow:1.2},{color:16751861,size:.08,vel:[.3,.6,0],long:.03,amount:.8,flutter:.5,glow:2.4},{color:16777215,size:.1,vel:[0,3,0],long:.03,amount:.7,flutter:2,glow:2},{color:9348304,size:.035,vel:[0,.1,0],long:0,amount:.25}];function Rw(i,e){const t=Math.round((e.quality==="low"?220:700)*(e.particles??1)),n=new va;n.setAttribute("position",new je([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);const s=new Float32Array(t*4);for(let l=0;l<s.length;l++)s[l]=Math.random();n.setAttribute("seed",new Mi(s,4));const r={time:{value:0},drift:{value:new U},wind:{value:new U},tint:{value:new ye},shape:{value:new at},rush:{value:0}},a=new Je(n,new gt({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 seed; uniform float time, rush; uniform vec3 drift, wind; uniform vec4 shape; varying vec2 p; varying float fade;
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
        }`}));a.frustumCulled=!1,a.renderOrder=4,i.add(a);const o=new ye,c=new U;return{update({run:l,clock:u,dt:f},h,d,m){const v=Jh[h],g=Jh[d],p=(b=0,x=0)=>b+(x-b)*m,_=e.reduced;c.set(p(v.vel[0],g.vel[0]),p(v.vel[1],g.vel[1]),p(v.vel[2],g.vel[2])),_||r.drift.value.addScaledVector(c,f),r.time.value=_?0:u,r.wind.value.copy(c),r.rush.value=l.done||_?0:l.vz*(l.time>0?1:0),r.tint.value.set(v.color).multiplyScalar(v.glow??1).lerp(o.set(g.color).multiplyScalar(g.glow??1),m),r.shape.value.set(p(v.size,g.size),p(v.long,g.long),p(v.flutter,g.flutter),p(v.amount,g.amount)*(_?.3:1))}}}const{lerp:is,smoothstep:ss}=Zn,{sin:hn,cos:Zh,floor:Up,max:Cw,min:Oo,abs:Ys}=Math,tn=Sn.length,Qh=14,ed=(i,e)=>.5*hn(i*.031+e*.021)+.3*hn(e*.047-i*.02+1.7)+.2*hn(i*.083+e*.061),Fs=(i,e,t)=>{const n=Oo(1,Cw(0,(t-i)/(e-i)));return n*n*(3-2*n)};function Pw(i,e,t){const n=Ys(e),s=ed(e,t);if(i===0)return Fs(20,95,n)*(7+9*s)-.35;if(i===1)return Fs(17,60,n)*(7+9*s)-.35;if(i===2){const r=Fs(20+9*s,62+16*s,n)*(40+22*s),a=Up(r/9);return(a+Fs(.62,1,r/9-a))*9-.5}return i===3?Fs(18,80,n)*(13+26*Ys(s))-.5:i===4?Fs(18,90,n)*(16+30*Ys(ed(t,e)))-.9:-12}const Lw=`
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
`,Cr=`
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float value(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
  float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * value(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= .5; } return s; }
  float cracks(vec2 p) { vec2 i = floor(p), f = fract(p); float a = 8., b = 8.;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y);
      vec2 o = vec2(hash(i + g), hash(i + g + 19.7)); float d = length(g + o - f);
      if (d < a) { b = a; a = d; } else b = min(b, d); } return b - a; }
`,jc=i=>`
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
`,Dw=i=>{const e=new ye(i),t=e.getHSL({});return e.setHSL(t.h,Oo(1,t.s*1.35),t.l).getHex()},Os=Sn.map(i=>i.sky.map(Dw)),rs=(i,e)=>Sn.map(t=>new ye(e===void 0?t[i]:t[i][e])),td=i=>Sn.map(e=>e[i]??0);function Iw(i,e={}){const{scene:t,gpu:n}=i,s=e.quality==="low",r=new zt;r.name="World",t.add(r);const a={time:{value:0},along:{value:0},rate:{value:1/$r},warp:{value:0},depth:{value:0},top:{value:new ye},middle:{value:new ye},horizon:{value:new ye},sunColor:{value:new ye},sunAt:{value:new U(-.72,.42,-.62).normalize()},clouds:{value:0},stars:{value:0},aurora:{value:0},nebula:{value:0},fold:{value:0},hole:{value:0},flash:{value:0},surge:{value:0},accent:{value:new ye},bendCurve:Tn.curve,bendFrom:Tn.from},o={floorA:{value:rs("floor",0)},floorB:{value:rs("floor",1)},floorC:{value:rs("floor",2)},roadA:{value:rs("road",0)},roadB:{value:rs("road",1)},roadC:{value:rs("road",2)},railA:{value:rs("rail")},railGlow:{value:td("railGlow")},bare:{value:td("bare")},flatSkin:{value:Sn.map(({ground:P})=>new ue(ls(P[0]),P[1]))},steepSkin:{value:Sn.map(({ground:P})=>new ue(ls(P[2]),P[3]))},pathSkin:{value:Sn.map(({path:P})=>new ue(ls(P[0]),P[1]))},kerbSkin:{value:Sn.map(({kerb:P=["bark",3,0,1]})=>new at(ls(P[0]),...P.slice(1)))}},c=gw(n,{low:s});o.coat=c.coat,o.form=c.form;const l=`
    uniform float along, rate, warp, time;
    float depthAt(float z) { return -z * rate + warp; }
  `,u=new Je(new ds(1,48,32),new gt({side:Gt,depthTest:!1,depthWrite:!1,uniforms:a,vertexShader:"varying vec3 ray; void main() { ray = position; gl_Position = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position * 10., 1.); }",fragmentShader:`varying vec3 ray;
        uniform vec3 top, middle, horizon, sunColor, sunAt, accent; uniform float surge;
        uniform float time, clouds, stars, aurora, nebula, fold, hole, flash, depth;
        ${Cr}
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
            c += (mix(sunColor, accent, .55) * ray * (.13 + .24 * surge) + mix(vec3(1.), accent, .5) * exp(-r * 7.) * (.04 + .12 * surge)) * (1. - fold) * (1. - hole);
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
        }`}));u.frustumCulled=!1,u.renderOrder=-10,r.add(u);const f=new Fn(1,1,s?70:170,s?70:170);{const P=f.attributes.position;for(let B=0;B<P.count;B++){const V=P.getX(B)*2,Y=P.getY(B)+.5;P.setXYZ(B,Math.sign(V)*(9*Ys(V)+211*Ys(V)**2.1),0,40-500*Y**1.35)}f.computeVertexNormals()}const h=new vn({roughness:.92,side:Mt});h.onBeforeCompile=P=>{Object.assign(P.uniforms,a,o),P.vertexShader=`varying vec3 spot, hill;
      ${l} ${Lw}
      float shape(float x, float z) { float d = clamp(depthAt(z), 0., ${dn}.);
        float i = floor(d), t = smoothstep(.0, 1., (d - i - 1.) * max(1., 1. / (rate * 46.)) + 1.);
        return mix(groundAt(int(i), x, z, time), groundAt(int(min(${dn}., i + 1.)), x, z, time), t); }
      `+P.vertexShader.replace("#include <beginnormal_vertex>",`vec3 base = (modelMatrix * vec4(position, 1.)).xyz; float e = 1.6;
          float h0 = shape(base.x, base.z);
          vec3 objectNormal = normalize(vec3(h0 - shape(base.x + e, base.z), e, h0 - shape(base.x, base.z + e)));
          hill = objectNormal;`).replace("#include <begin_vertex>","vec3 transformed = position; transformed.y += h0; spot = vec3(base.x, h0, base.z);"),P.fragmentShader=`varying vec3 spot, hill;
      ${l} ${Cr} ${jc(!s)}
      uniform vec3 floorA[${tn}], floorB[${tn}], floorC[${tn}]; uniform float bare[${tn}];
      uniform vec2 flatSkin[${tn}], steepSkin[${tn}];
      const vec3 X = vec3(1., 0., 0.), Y = vec3(0., 1., 0.), Z = vec3(0., 0., 1.);
      `+P.fragmentShader.replace("#include <color_fragment>",`float deep = clamp(depthAt(spot.z + (fbm(spot.xz * .09) - .5) * 26.), 0., ${dn}.999);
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
          diffuseColor.rgb = tone * mix(1., pit, .85);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gloss;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(up + bump * 1.15, 0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += shine;")};const d=new Je(f,yi(h));d.frustumCulled=!1,d.receiveShadow=!0,r.add(d);const m=560,v=new Fn(Qh*2,m,6,s?90:180).rotateX(-Math.PI/2),g=new vn({roughness:.7,side:Mt});g.onBeforeCompile=P=>{Object.assign(P.uniforms,a,o),P.vertexShader=`varying vec3 spot;
`+P.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 spot = (modelMatrix * vec4(position, 1.)).xyz;`),P.fragmentShader=`varying vec3 spot;
      ${l} ${Cr} ${jc(!s)}
      uniform vec3 accent; uniform float surge; uniform vec3 roadA[${tn}], roadB[${tn}], roadC[${tn}]; uniform vec2 pathSkin[${tn}];
      const vec3 X = vec3(1., 0., 0.), Y = vec3(0., 1., 0.), Z = vec3(0., 0., 1.);
      float line(float d, float w) { float e = fwidth(d); return 1. - smoothstep(w - e, w + e, abs(d)); }
      vec3 wheel(float h) { return .5 + .5 * cos(6.28318 * (h + vec3(0., .33, .67))); }
      `+P.fragmentShader.replace("#include <color_fragment>",`float deep = clamp(depthAt(spot.z), 0., ${dn}.999); int id = int(floor(deep));
          vec2 p = vec2(spot.x, -spot.z); vec3 tone, shine = vec3(0.); float gloss = .8, metal = 0., alpha = 1., paint = 0.;
          vec3 a = roadA[id], b = roadB[id], c3 = roadC[id], eye = cameraPosition - spot; float side = abs(p.x), n = fbm(p * .11), f = fbm(p * .9);
          vec2 k = pathSkin[id]; int K = int(k.x);
          if (id == 1 || id == 5) { vec2 uv = vec2(p.y, p.x) / k.y; tone = lay(relief(uv, vec3(-eye.z, eye.y, eye.x), K, .3 / k.y), K, 1., -Z, -X); tone *= .82 + .4 * n; gloss = id == 5 ? mix(.16, .6, smoothstep(.35, .6, n)) : .74; if (id == 5) tone *= mix(.55, 1., gloss); }
          else if (id < 10) { vec2 uv = vec2(p.x, -p.y) / k.y; tone = lay(relief(uv, eye, K, (id > 5 ? .12 : .5) / k.y), K, 1., X, -Z); if (id < 7) tone = mix(tone, texture(coat, vec3(mat2(.8, .6, -.6, .8) * uv * .29, K)).rgb, .3); }
          if (id == 0) { float mow = step(.5, fract(p.y / 12.)); tone *= mix(vec3(.92, 1., .78), vec3(1.34, 1.3, 1.), mow) * (.9 + .22 * n); paint = max(line(side - 12.6, .17), line(p.y - 2.2, .24) * step(side, 12.6)); tone = mix(tone, vec3(.95) * (.7 + .4 * pit), paint * smoothstep(.25, .5, pit)); gloss = .95; }
          else if (id == 2) tone *= .82 + .4 * n;
          else if (id == 3) { float drift = smoothstep(.5, .66, n + .22 * smoothstep(6., 13., side)); vec3 snow2 = texture(coat, vec3(p / 9., ${ls("snow")}.)).rgb; gloss = mix(.1, .8, drift); shine = vec3(.02, .13, .2) * (1. - drift) * (.5 + pit * .5); tone = mix(tone, snow2, drift); bump *= mix(.55, 1., drift); }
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
          if (alpha < .5) discard;
          diffuseColor.rgb = tone * mix(1., pit, id == 10 ? 0. : .8);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gloss;").replace("#include <metalnessmap_fragment>","float metalnessFactor = metal;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(Y + bump, 0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += shine;")},g.customProgramCacheKey=()=>"road";const p=new Je(v,yi(g));p.receiveShadow=!0,p.frustumCulled=!1,r.add(p);const _=new ut;{const P=s?8:16,B=[0];for(;B.at(-1)<m;)B.push(B.at(-1)+(B.at(-1)<(s?90:170)?s?1.8:.75:4.5));const V=[],Y=[],K=[];for(const J of B)for(let me=0;me<=P;me++){const G=-.9+me/P*(Math.PI+1.8),Q=G<0||G>Math.PI,ce=Q?Math.sign(Math.PI/2-G):Zh(G);V.push(ce*.6,Q?hn(G)*2:hn(G)*.8,50-J),Y.push(Q?ce:Zh(G),Q?0:hn(G),me/P)}const W=P+1;for(let J=0;J<B.length-1;J++)for(let me=0;me<P;me++){const G=J*W+me;K.push(G,G+W,G+1,G+1,G+W,G+W+1)}_.setAttribute("position",new je(V,3)),_.setAttribute("normal",new je(V,3)),_.setAttribute("rim",new je(Y,3)),_.setIndex(K)}const b=new vn({roughness:.5,side:Mt});b.onBeforeCompile=P=>{Object.assign(P.uniforms,a,o),P.vertexShader=`attribute vec3 rim; varying vec3 spot, hill, wrap; varying float arc; uniform vec4 kerbSkin[${tn}];
      ${l}
      float hash3(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
      float soft3(vec3 p) { vec3 i = floor(p), f = fract(p); f *= f * (3. - 2. * f);
        return mix(mix(mix(hash3(i), hash3(i + vec3(1, 0, 0)), f.x), mix(hash3(i + vec3(0, 1, 0)), hash3(i + vec3(1, 1, 0)), f.x), f.y),
          mix(mix(hash3(i + vec3(0, 0, 1)), hash3(i + vec3(1, 0, 1)), f.x), mix(hash3(i + vec3(0, 1, 1)), hash3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
      vec3 swell(vec2 at, vec2 out2, float z, vec4 k) { vec3 q = vec3(at * k.w, z); vec3 s = q + vec3(modelMatrix[3].x * 3.1, 0., 0.);
        float d = (soft3(s * vec3(.5, .5, .3) / max(.5, k.w * .55)) - .42) * 1.5 + (soft3(s * 1.1 / max(.5, k.w * .5)) - .5) * .55;
        return q + vec3(out2, 0.) * d * k.z; }
      `+P.vertexShader.replace("#include <beginnormal_vertex>",`float wz = position.z + modelMatrix[3].z; vec4 k = kerbSkin[int(clamp(depthAt(wz), 0., ${dn}.))];
          vec2 turn = vec2(-rim.y, rim.x);
          vec3 here = swell(position.xy, rim.xy, wz, k), next = swell(position.xy + turn * .2, rim.xy, wz, k), on = swell(position.xy, rim.xy, wz + .5, k);
          vec3 objectNormal = normalize(cross(next - here, on - here)); objectNormal *= dot(objectNormal.xy, rim.xy) < 0. ? -1. : 1.;
          float flip = sign(modelMatrix[0].x); hill = objectNormal * vec3(flip, 1., 1.); wrap = vec3(turn * vec2(flip, 1.), 0.); arc = rim.z * 4.4 * k.w;`).replace("#include <begin_vertex>","vec3 transformed = vec3(here.xy, position.z); spot = (modelMatrix * vec4(transformed, 1.)).xyz;"),P.fragmentShader=`varying vec3 spot, hill, wrap; varying float arc;
      ${l} ${Cr} ${jc(!1)}
      uniform vec3 railA[${tn}]; uniform float railGlow[${tn}]; uniform vec4 kerbSkin[${tn}];
      vec3 wheel(float h) { return .5 + .5 * cos(6.28318 * (h + vec3(0., .33, .67))); }
      `+P.fragmentShader.replace("#include <color_fragment>",`float deep = clamp(depthAt(spot.z), 0., ${dn}.999); int id = int(floor(deep)); if (id == 0 || id == 11) discard;
          vec4 k = kerbSkin[id]; vec3 out3 = normalize(hill), shine = vec3(0.); float gloss = .85, metal = 0., n = fbm(vec2(spot.z * .2, arc * .5)); float high = smoothstep(-.3, .6, spot.y);
          // Bark runs along a log, everything else lies as it fell.
          bool wood = id == 1 || id == 5; vec2 uv = (wood ? vec2(arc, spot.z) : vec2(spot.z, -arc)) / k.y;
          vec3 tone = wood ? lay(uv, int(k.x), 1., wrap, vec3(0., 0., -1.)) : lay(uv, int(k.x), 1., vec3(0., 0., 1.), wrap);
          tone *= .8 + .45 * n;
          if (id == 1) tone = mix(tone, texture(coat, vec3(spot.xz / 4., ${ls("moss")}.)).rgb, smoothstep(.55, .8, out3.y * .6 + n * .7));
          if (id == 2) tone *= 1.25; if (id == 3) gloss = .7; if (id == 5) { gloss = .35; tone *= .7; }
          if (id == 4) { float hot = smoothstep(.62, .36, pit) * smoothstep(1.5, -.2, spot.y); shine = railA[4] * hot * 2.4 * (.8 + .3 * sin(time * 1.6 + n * 12.)); }
          if (id == 6) { tone = mix(vec3(.5, .64, .96), vec3(.95, .93, .96), high); shine = vec3(.05, .06, .1) + vec3(.16, .07, .02) * max(0., out3.y); gloss = 1.; bump *= .45; }
          if (id >= 7 && id < 10) { float strip = smoothstep(.5, .62, out3.y) * smoothstep(.2, .3, .5 - abs(fract(spot.z / 9.) - .5) + .18); metal = .6; gloss = .35; tone *= .8; shine = railA[id] * railGlow[id] * strip; }
          if (id == 10) { tone = wheel(spot.z * .012 + n * .8 - time * .2); shine = tone * tone * .9; gloss = .1; metal = .4; }
          
          diffuseColor.rgb = tone * mix(1., pit, .85);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gloss;").replace("#include <metalnessmap_fragment>","float metalnessFactor = metal;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(out3 + bump * .9, 0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += shine;")},b.customProgramCacheKey=()=>"rail",yi(b);const x=[1,-1].map(P=>{const B=new Je(_,b);return B.scale.x=P,B.position.x=P*(Qh+.45),B.frustumCulled=!1,B.receiveShadow=!0,r.add(B),B}),T=(P,B)=>new Je(new ds(1,s?48:96,s?32:64),new gt({uniforms:{...a,shown:{value:0}},transparent:!0,vertexShader:"varying vec3 n, v, at; varying mat3 turn; void main() { at = position; turn = mat3(modelMatrix) / length(modelMatrix[0].xyz); n = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); v = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 n, v, at; varying mat3 turn; uniform vec3 sunAt; uniform float time, shown;
          ${Cr}
          float ball(vec3 p) { vec3 w = pow(abs(normalize(p)), vec3(4.)); w /= w.x + w.y + w.z; return fbm(p.yz + 3.) * w.x + fbm(p.zx + 11.) * w.y + fbm(p.xy + 23.) * w.z; }
          void main() { vec3 s = normalize(at);  float day = smoothstep(-.12, .45, dot(normalize(n), sunAt)); vec3 c; float rim = pow(1. - max(0., dot(normalize(n), normalize(v))), 3.);
            ${P}
            c += ${B} * rim * (.25 + day);
            gl_FragColor = vec4(c, shown);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`})),E=T(`float land = smoothstep(.5, .55, ball(s * 1.9)); float high = ball(s * 7.); vec3 sea = mix(vec3(.01, .07, .25), vec3(.02, .24, .5), ball(s * 5.));
     vec3 soil = mix(vec3(.08, .24, .05), vec3(.45, .34, .16), smoothstep(.4, .62, high)); soil = mix(soil, vec3(.92), smoothstep(.8, .92, abs(s.y)));
     c = mix(sea, soil, land); float cloud = smoothstep(.5, .7, ball(s * 3.4 + vec3(time * .004, 0., 0.) + ball(s * 8.) * .5)); c = mix(c, vec3(.96), cloud * .9);
     vec3 lights = vec3(1., .7, .3) * land * smoothstep(.6, .72, ball(s * 46.)) * 1.3; c = c * (day * 1.5 + .015) + lights * (1. - day) * (1. - cloud);`,"vec3(.25, .6, 1.5)"),R=T(`float bowl = 0., bright = 0.; vec3 tip = vec3(0.);
     for (int o = 0; o < 4; o++) {
       float size = 2.2 * pow(2.1, float(o)); vec3 q = s * size + float(o) * 7.3, i = floor(q);
       for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
         vec3 g = i + vec3(x, y, z); vec3 h = vec3(hash(g.xy + g.z * 3.1), hash(g.yz + g.x * 5.7), hash(g.zx + g.y * 2.3)); if (h.x > .62) continue;
         vec3 to = q - g - h.yzx * .7 - .15; float r = .22 + .3 * h.z, d = length(to) / r; if (d > 1.5) continue;
         float wall = smoothstep(.55, .95, d) * smoothstep(1.45, 1., d); tip += to / (r * d + .01) * (smoothstep(.45, .85, d) * smoothstep(1., .85, d) - .7 * smoothstep(.95, 1.1, d) * smoothstep(1.45, 1.1, d)) * (-.75 + .1 * float(o));
         bowl += (1. - smoothstep(.6, 1., d)) * .16; bright += wall * .1; } }
     vec3 m = normalize(normalize(n) + turn * tip); day = smoothstep(-.05, .8, dot(m, sunAt)) * smoothstep(-.2, .2, dot(normalize(n), sunAt));
     float sea = smoothstep(.42, .6, ball(s * 1.3 + 4.)); c = vec3(.62, .6, .58) * (.62 + .55 * ball(s * 6.)) * mix(1., .62, sea) * (1. + bright - bowl) * (day * 1.9 + .015);`,"vec3(.02)");for(const P of[E,R])P.frustumCulled=!1,P.visible=!1,r.add(P);const S=Sw(r,e,i),w=Rw(r,e),y=Aw(r,e),C=new tf(n),I=Sn.map(({sky:[P,B,V],light:Y,power:K})=>{const W=new rp,J=new Je(new ds(40,24,16),new gt({side:Gt,uniforms:{a:{value:new ye(P)},b:{value:new ye(B)},c:{value:new ye(V)}},vertexShader:"varying float h; void main() { h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying float h; uniform vec3 a, b, c; void main() { gl_FragColor = vec4(mix(c * .8, mix(b, a, smoothstep(.2, 1., h)), smoothstep(-.08, .3, h)), 1.); }"})),me=new Je(new Fn(18,12),new It({color:new ye(Y).multiplyScalar(K*2.4),side:Mt}));me.position.set(-16,22,-14),me.lookAt(0,0,0),W.add(J,me);const G=C.fromScene(W,.03,.1,100);for(const Q of[J,me])Q.geometry.dispose(),Q.material.dispose();return G});C.dispose();const O=new ye,N=new ye,D=new ye,F=new U;function z(P){const{run:B,clock:V,camera:Y}=P,K=a.time.value=e.reduced?0:V,W=B.depth,J=Bt(W),me=Oo(dn,J+1),G=B.rate/$r,Q=Oo(.45,90*G),ce=ss(W-J,1-Q,1),ve=Sn[J],be=Sn[me],Re=(Ee,L,M)=>M.copy(O.setHex(Ee)).lerp(N.setHex(L),ce),We=Ee=>is(ve[Ee]??0,be[Ee]??0,ce);a.along.value=B.z,a.rate.value=G,a.warp.value=W-B.z*G,a.depth.value=W,a.surge.value=P.surge??0,Re(ve.hoops[0],be.hoops[0],a.accent.value),Re(Os[J][0],Os[me][0],a.top.value),Re(Os[J][1],Os[me][1],a.middle.value),Re(Os[J][2],Os[me][2],a.horizon.value),Re(ve.sun,be.sun,a.sunColor.value);for(const Ee of["clouds","stars","aurora","nebula","fold","hole"])a[Ee].value=We(Ee);const k=K*.37%1,se=We("bolts")*(k<.1?Ys(hn(k*90))*(1-k*10):0);a.flash.value=e.reduced?0:se,t.fog.color.copy(a.horizon.value),t.fog.near=is(ve.fog[0],be.fog[0],ce),t.fog.far=is(ve.fog[1],be.fog[1],ce),t.background=t.fog.color,t.environment=I[ce>.5?me:J].texture,t.environmentIntensity=We("fill")+se*.8,Re(ve.light,be.light,D),F.set(-.72,.85,.5).normalize(),i.light(B.z,F,D,We("power")+se*3);const re=e.reduced?.25:1,ne=We("wild")*re*ss(B.z,10,190),oe=B.z;Tn.curve.value.set(72e-5*ne*(hn(oe/97)+.6*hn(oe/41+1)),52e-5*ne*(hn(oe/73+2)+.55*hn(oe/33))-12e-5,re*(We("twist")*(.011+.006*hn(oe/60))+6e-4*ne*hn(oe/83))),Tn.from.value=-B.z,d.visible=!(ve.bare&&be.bare),d.position.z=-B.z;const Z=Up(B.z/9)*9;p.position.z=-Z-m/2+50;for(const Ee of x)Ee.position.z=-Z;const fe=(Ee,L)=>{Ee.visible=L>.01,Ee.material.uniforms.shown.value=L},pe=W-6.55;if(fe(E,ss(pe,0,.5)*(1-ss(W,8.6,9))),E.visible){const Ee=ss(pe,0,2.4);E.scale.setScalar(is(2250,760,Ee)),E.position.set(Y.position.x-is(500,1500,Ee),Y.position.y-is(1900,900,Ee),Y.position.z-is(2300,2700,Ee)),E.rotation.set(.5,K*.008+1.2,.2)}const Se=W-7.15;fe(R,ss(Se,0,.25)*(1-ss(Se,1,1.25))),R.visible&&(R.scale.setScalar(150),R.position.set(Y.position.x+330+Se*130,Y.position.y+120,Y.position.z-900+Se*760),R.rotation.y=K*.01),S.update(P,{rate:G,warp:a.warp.value,land:J}),w.update(P,J,me,ce),y.update(P,{rate:G,warp:a.warp.value},t.fog,a.flash.value)}return{update:z,settled:S.settled,dispose(){r.removeFromParent(),S.dispose(),c.dispose(),y.dispose();for(const P of I)P.dispose();r.traverse(P=>{P.geometry?.dispose(),P.material?.dispose?.()})}}}let Np;function kw(){const i=new URL("./grip/glove.glb",document.baseURI);return Np??=new Lp().loadAsync(i.href).then(({scene:e})=>{const t=e.getObjectByName("Glove").geometry,{position:n,normal:s}=t.attributes;return t.morphAttributes.normal=t.morphAttributes.position.map(r=>{const a=n.clone();for(let l=0;l<a.array.length;l++)a.array[l]+=r.array[l];const o=new ut().setIndex(t.index).setAttribute("position",a);o.computeVertexNormals();const c=o.attributes.normal;for(let l=0;l<c.array.length;l++)c.array[l]-=s.array[l];return c}),t})}const ba=U,Fp=new ba(1.365,-.148,.651),Uw=new ba(.654,-.492,.599).normalize(),Nw=new ba(.34,-.25,.91).normalize(),{PI:To,cos:Fw,sin:ff}=Math,{smoothstep:Xc}=Zn;function Ow(){const i=new vn({roughness:.68});return i.onBeforeCompile=e=>{e.vertexShader=`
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
    `)},i}function zw(){const i=[[-.217,.104,.143,0],[-.175,.215,.26,0],[-.117,.253,.329,1],[-.08,.278,.353,2],[-.04,.281,.358,3],[.027,.289,.347,3],[.038,.318,.361,0],[.052,.329,.367,1],[.068,.329,.367,2],[.075,.329,.367,3],[.09,.325,.36,3],[.245,.331,.362,3],[.267,.334,.367,2],[.284,.333,.367,1],[.298,.314,.353,0],[.32,.306,.345,0],[.339,.323,.364,1],[.4,.328,.366,2],[.408,.325,.36,2],[.42,.321,.355,0],[.442,.323,.356,1],[.48,.343,.369,2],[.54,.351,.378,3],[.62,.36,.388,3],[.675,.372,.401,2],[.736,.375,.404,2],[.83,.393,.417,3],[1.1,.435,.453,3],[1.48,.467,.492,3],[1.9,.485,.496,3],[2.29,.478,.484,3],[2.48,.454,.466,3],[2.68,.44,.467,3],[3.22,.5,.53,3],[4.2,.527,.57,3]],e=[],t=[],n=[],s=[],r=Fp.clone(),a=64;for(let c=0;c<i.length;c++){const[l,u,f,h]=i[c],d=Nw.clone().lerp(Uw,Xc(l,-.2,.57)).normalize();r.addScaledVector(d,l-(c?i[c-1][0]:0));const m=d.clone().cross(new ba(-.66,.52,.61)).normalize(),v=m.clone().cross(d).normalize();for(let g=0;g<=a;g++){const p=2*To*(g/a-.5),_=ff(p),b=Fw(p),x=Xc(l,.43,.62)*(1-Xc(l,.64,1.15)),T=r.clone().addScaledVector(m,u*_*.964).addScaledVector(v,f*b*.937);T.addScaledVector(d,x*(.018*ff(p*4+l*16)+.036*_)),e.push(...T.toArray()),t.push(g/a,l);const E=[.24,.52,.82,1][h];n.push(E,E,E);const R=c*(a+1)+g,S=R+a+1;g<a&&c<i.length-1&&s.push(R,R+1,S,R+1,S+1,S)}}const o=new ut;return o.setAttribute("position",new je(e,3)),o.setAttribute("uv",new je(t,2)),o.setAttribute("color",new je(n,3)),o.setIndex(s),o.computeVertexNormals(),o}function Bw(){const i=document.createElement("canvas");i.width=1024,i.height=2048;const e=i.getContext("2d");e.scale(1,-1),e.translate(0,-2048),e.scale(1024,2048/4.6),e.translate(0,.3);const t="#132745",n="#09172b",s="#ffbe20",r="#00aeda",a="#ecf5ed";function o(f,h,d){e.fillStyle=d,e.fillRect(-.01,f,1.02,h-f)}o(-.3,4.3,t),o(-.11,-.064,r),o(.045,.29,n),o(.065,.08,s),o(.263,.287,s),o(.31,.45,n),o(.342,.391,a),o(.432,.63,"#1855a3"),o(.655,.713,r),o(.738,.762,a);for(let f=0;f<400;f++)e.fillStyle="#09172b49",e.fillRect(f/400,-.3,.001,.36),e.fillRect(f/400,.31,.001,.12);for(const f of[.093,.25]){e.fillStyle="#9dabca";for(let h=0;h<66;h++)e.fillRect(h/66,f,.01,.0035)}e.save(),e.translate(.5,.172),e.scale(1/1024,4.6/2048),e.fillStyle="#325480",e.beginPath(),e.roundRect(-97,-42,249,84,16),e.fill(),e.fillStyle=t,e.beginPath(),e.roundRect(-94,-39,243,78,13),e.fill(),e.fillStyle=s,e.beginPath(),e.ellipse(0,0,52,15,.23,0,2*To),e.fill(),e.fillStyle="#fbfcf4",e.beginPath(),e.ellipse(0,-6,50,11,.23,0,2*To),e.fill(),e.fillStyle=t,e.beginPath(),e.ellipse(3,-5,37,7,.23,0,2*To),e.fill();for(let f=0;f<3;f++)e.fillStyle=f===0?s:r,e.setTransform(1,0,0,-1,590+f*20,1838),e.transform(1,0,.38,1,0,0),e.fillRect(-5,-21,10,42);e.restore();for(let f=0;f<8;f++)e.strokeStyle=f===3?r:"#214878",e.lineWidth=f===3?.02:.01,e.beginPath(),e.moveTo(f*.125,.77),e.lineTo(f*.125+.25,2.6),e.lineTo(f*.125+.18,4.4),e.stroke();const c=document.createElement("canvas");c.width=c.height=8;const l=c.getContext("2d");for(const f of[0,4])l.fillStyle="rgba(255,255,255,.38)",l.fillRect(f,f,2,3),l.fillStyle="rgba(0,0,0,.32)",l.fillRect(f+2,f,2,4);e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="overlay",e.fillStyle=e.createPattern(c,"repeat"),e.fillRect(0,0,1024,2048);const u=new fp(i);return u.colorSpace=Lt,u.anisotropy=4,u.repeat.set(1,1/4.6),u.offset.set(0,.3/4.6),u}function Hw(){const i=new zt,e=new zt;e.visible=!1,i.add(e);const t=new ue,n=new ba,s=new zn;let r,a={},o=!1;kw().then(u=>{if(o)return;r=new Je(u.clone(),Ow()),e.add(r);const f=new vn({map:Bw(),vertexColors:!0,roughness:.79});f.onBeforeCompile=d=>{d.uniforms.wristTurn={value:t},d.uniforms.pivot={value:Fp},d.vertexShader=`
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
        `)};const h=new Je(zw(),f);e.add(h),e.visible=!0,c(a)}).catch(u=>{Np=null,o||console.warn("Could not initialize the throwing glove.",u)});function c(u={}){if(a=u,!r)return;const{type:f,open:h=0,draw:d=0,snap:m=0,time:v=0,reduced:g=!1}=u;n.set(0,1,0).applyQuaternion(s.copy(i.quaternion).invert());const p=Math.atan2(n.x,n.y),_=g?0:d*(1-m);t.set(-p*.55+(g?0:.012*ff(v*2.8)-h*.13),_*(f==="forehand"?.16:-.21));const{morphTargetInfluences:b}=r;b[0]=f==="forehand"?1-h:0,b[1]=f==="putt"||f==="approach"?1-h:0,b[2]=h}function l(){o=!0,i.traverse(u=>{u.geometry?.dispose(),u.material?.map?.dispose(),u.material?.dispose()}),i.removeFromParent()}return{group:i,update:c,dispose:l}}const{lerp:Gw,smoothstep:nd,degToRad:id}=Zn,{sin:sd,PI:Vw}=Math,Ww=.76,rd=new U(0,3.6,0);function qw(i,e){const t=Hw(),n=t.group;i.add(n),n.scale.setScalar(Ww);const s=rd.clone(),r=new U;let a=0,o;return{held:s,hold(c,l){const{aim:u,angle:f,clock:h,dt:d,draw:m=0,snap:v=0}=c,g=e.reduced,p=m*(1-v);a=g?p*.3:Gw(a,p,1-Math.exp(-16*d));const _=g?0:.018*sd(h*2.1);return s.set(-.62*a,rd.y+_-.12*a,.72*a-(g?0:.5*v*m)),l.position.copy(s),l.rotation.set(id(6+f*.32)-.1*a,-id(u)+.42*a,-.05-.2*a,"YXZ"),n.visible=!0,n.position.copy(s),n.quaternion.copy(l.quaternion),t.update({type:"backhand",draw:m,snap:v,open:0,time:h,reduced:g}),o=null,s},follow({run:c,clock:l}){o!==c&&(o=c,r.copy(s));const u=c.time/.34;if(n.visible=u<1&&!e.reduced,!n.visible)return;const f=nd(u,0,1);n.position.copy(r),n.position.x+=1.5*f,n.position.y-=.9*f*f,n.position.z-=1.15*sd(Vw*.62*f),n.rotation.set(.1-.3*f,-.95*f,-.1-.35*f,"YXZ"),t.update({type:"backhand",draw:1,snap:1,open:nd(c.time,0,.07),time:l,reduced:!1})},update(){},dispose(){t.dispose()}}}const jw=`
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
`,Xw=`
  float cord(float off, float along) { return cut(abs(off) - .009) * stripe(along, .68); }
`,Ui={ring:({pairs:i,split:e,fat:t,collars:n=!0,land:s=null})=>`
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
    }`,swoosh:`
    {
      float side = abs(abs(spot.y - .5) * 2. - .5) * 2.; // 0 on the faces, 1 on the edges
      float arrow = stripe(spot.x * 6.5 - side * .55 - toyTime * 2.4, .36) * smoothstep(.04, .2, spot.x) * smoothstep(.97, .8, spot.x);
      skin = mix(skin, mix(skin, vec3(1.), .62), arrow); bulge += .04 * arrow; lamp += skin * arrow * .28;
      float keel = cut(.83 - side); skin = mix(skin, vec3(.02, .12, .55), keel); bulge -= .03 * keel;
    }`},$w=jw+Xw,{sin:wi,cos:Vi,PI:qn,min:qr,max:Kw,sqrt:Op}=Math,lr=qn*2,zo=U,Bo=(i,e,t)=>Zn.smoothstep(t,i,e);function xa(){const i=[],e=[],t=[],n=[],s=new ye;return{get count(){return i.length/3},put(r,a,o,c,l=1,u=[0,0,0]){s.set(c).multiplyScalar(l),i.push(r,a,o),e.push(s.r,s.g,s.b),t.push(...u)},grid(r,a,o){for(let c=0;c<a;c++)for(let l=0;l<o;l++){const u=r+c*(o+1)+l,f=u+o+1;n.push(u,f,u+1,u+1,f,f+1)}},done(){const r=new ut;return r.setAttribute("position",new je(i,3)),r.setAttribute("tone",new je(e,3)),r.setAttribute("spot0",new je(t,3)),n.length&&r.setIndex(n),r.computeVertexNormals(),r}}}function Ho(i,e="normal"){const t=i.attributes.position,n=i.attributes.normal,s=new Map,r=c=>[t.getX(c),t.getY(c),t.getZ(c)].map(l=>Math.round(l*2e3)).join(),a=new zo;for(let c=0;c<t.count;c++){const l=r(c);s.has(l)||s.set(l,new zo),s.get(l).add(a.fromBufferAttribute(n,c))}const o=new Float32Array(t.count*3);for(let c=0;c<t.count;c++)a.copy(s.get(r(c))).normalize().toArray(o,c*3);return i.setAttribute(e,new Et(o,3)),i}const ua=i=>Ho(Ho(i),"swell");function ad(i,e){const t=new ye(e),n=new Float32Array(i.attributes.position.count*3);for(let s=0;s<n.length;s+=3)t.toArray(n,s);return i.setAttribute("tone",new Et(n,3)),i.deleteAttribute("uv"),i.index?i.toNonIndexed():i}function uf({pairs:i=8,split:e=.75,fat:t=.16,around:n=144,over:s=20,collars:r=!0}={}){const a=xa();for(let o=0;o<=n;o++){const c=o/n*lr,l=o/n*i%1,u=l>=e,f=u?1-e:e,h=(l-(u?e:0))/f,d=qr(1,qr(h,1-h)*f/(u&&r?.045:.1)),m=u&&r?1.1:1,v=.8+(m-.8)*Op(1-(1-d)**2);for(let g=0;g<=s;g++){const p=g/s*lr,_=1.03+t+t*v*Vi(p)*(Vi(p)<0?qr(1,1/m):1);a.put(Vi(c)*_,wi(c)*_,t*v*1.12*wi(p),16777215,.62+.38*Bo(0,.6,d),[o/n*i,g/s,0])}}return a.grid(0,n,s),ua(a.done())}function Yw({around:i=96,over:e=16}={}){const t=uf({pairs:5,split:.5,fat:.2,around:i,over:e,collars:!1});t.scale(.72,.72,.95).rotateX(-qn/2).translate(0,.2,0);const n=xa(),s=16;for(let r=0;r<=s;r++)for(let a=0;a<=i;a++){const o=r/s*.78,c=a/i*lr;n.put(Vi(c)*o,.24+.13*(1-(o/.78)**2),wi(c)*o,16777215,1,[0,0,1])}return n.grid(0,s,i),ua(eu([t,n.done()].map(Go)))}function Go(i){const e=i.index?i.toNonIndexed():i;for(const t of Object.keys(e.attributes))["position","normal","tone","spot0"].includes(t)||e.deleteAttribute(t);return e}const wn=(1+Op(5))/2,fr=[[0,1,wn],[0,1,-wn],[0,-1,wn],[0,-1,-wn],[1,wn,0],[1,-wn,0],[-1,wn,0],[-1,-wn,0],[wn,0,1],[-wn,0,1],[wn,0,-1],[-wn,0,-1]].map(i=>new zo(...i).normalize());function od(i=24,e=-1){const n=new da(1,i).attributes.position,s=xa(),r=new zo,a=[];for(let u=0;u<n.count;u+=3){const f=[0,1,2].map(h=>{r.fromBufferAttribute(n,u+h).normalize();const d=fr.map((m,v)=>[m.dot(r),v]).sort((m,v)=>v[0]-m[0]);return{at:r.clone(),panel:d[0][1],edge:d[0][0]-d[1][0]}});if(!(e>=0&&!f.every(h=>h.panel===e)))for(const h of f){const m=.84+.16*wi(qn/2*qr(1,h.edge*2.4))**.75,v=new ye(h.panel%3?16721732:16742938);s.put(h.at.x*m,h.at.y*m,h.at.z*m,v),a.push(a.length)}}const o=s.done();if(o.setIndex(a),o.computeVertexNormals(),e>=0)return o.translate(...fr[e].clone().multiplyScalar(-.85).toArray()),ua(Go(o));const c=ua(Go(o)),l=c.attributes.swell;for(let u=0;u<l.count;u++){r.fromBufferAttribute(c.attributes.position,u);const f=Bo(.86,.95,r.length());r.normalize().multiplyScalar(f),l.setXYZ(u,r.x,r.y,r.z)}return c}function Jw(i=48){const e=[[0,.11],[.7,.11],[.75,.13],[.78,.2],[.84,.24],[.94,.22],[1,.14]],t=[...e.map(([l,u])=>[l,-u]),...e.toReversed()].map(l=>new ue(...l)),n=ad(new pa(t,i).rotateX(qn/2),16757760),s=n.attributes.position,r=n.attributes.tone,a=new ye(16767034);for(let l=0;l<s.count;l++)Math.hypot(s.getX(l),s.getY(l))<.76&&r.setXYZ(l,a.r,a.g,a.b);const o=new qf([[.14,.58],[-.36,-.08],[-.03,-.08],[-.14,-.58],[.36,.1],[.03,.1]].map(l=>new ue(...l))),c=new $o(o,{depth:.34,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3}).translate(0,0,-.17);return Ho(eu([n,ad(c,16776160)].map(Go)),"swell")}function Zw(){const e=(f,h,d=0)=>Array.from({length:9},(m,v)=>{const g=(v+d)/9*lr;return[Vi(g)*f,h,wi(g)*f]}),t=e(.54,.52),n=e(.84,.36,.5),s=e(1,.1),r=e(.62,-.38,.5),a=[0,-.95,0],o=[0,.52,0],c=xa(),l=(f,h,d,m)=>[f,h,d].forEach(v=>c.put(...v,m));for(let f=0;f<9;f++){const h=(f+1)%9;l(o,t[h],t[f],16767487),l(t[f],t[h],n[f],f%2?14917887:15973887),l(n[f],t[h],n[h],f%2?13137151:14060287),l(n[f],s[h],s[f],f%2?10767359:11689215),l(n[f],n[h],s[h],f%2?12282111:11031551),l(s[f],s[h],r[f],f%2?9121274:8003568),l(r[f],s[h],r[h],f%2?6952158:8463602),l(r[f],r[h],a,f%2?6032585:9647871)}const u=c.done();return u.computeVertexNormals(),Ho(u,"swell")}function Qw(i=48,e=10){const t=xa();for(let n=0;n<3;n++){const s=t.count;for(let r=0;r<=i;r++){const a=r/i,o=n/3*lr+a*2.5,c=.02+.44*wi(qn*a**.62)**.8,l=new ye(689919).lerp(new ye(4191487),Bo(0,.5,a));l.lerp(new ye(16777215),Bo(.5,.95,a));for(let u=0;u<=e;u++){const f=u/e*lr,h=.98+c*.4*Vi(f);t.put(Vi(o)*h,wi(o)*h,1.15-a*2.3+c*wi(f),l,1,[a,u/e,0])}}t.grid(s,i,e)}return ua(t.done())}const hf={value:0};function ki(i={},{lift:e=.14,craft:t="",colors:n=[16777215,16774884],lands:s=!1}={}){const r=new an({roughness:.3,clearcoat:.7,clearcoatRoughness:.1,envMapIntensity:.7,side:Mt,...i}),a={toyTime:hf,mainColor:{value:new ye(n[0])},toyTrim:{value:new ye(n[1])}},o="varying vec3 toyColor, toyAt, toyMain, spot; varying float toyLand;";return r.onBeforeCompile=c=>{Object.assign(c.uniforms,a),c.vertexShader=`attribute vec3 tone; ${t?"attribute vec3 spot0;":""} ${s?"attribute float land;":""} uniform vec3 mainColor; ${o}
`+c.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
        toyColor = tone; toyAt = position; toyMain = mainColor;
        spot = ${t?"spot0":"vec3(0.)"}; toyLand = ${s?"land":"0."};
        #ifdef USE_INSTANCING_COLOR
          toyMain = instanceColor;
        #endif`),c.fragmentShader=`${o} uniform vec3 toyTrim; ${t?$w:""}
`+c.fragmentShader.replace("#include <color_fragment>",`vec3 skin = toyColor, lamp = vec3(0.); float bulge = 0., sheen = roughness, metal = 0.;
          ${t}
          diffuseColor.rgb *= skin * .9;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = sheen;").replace("#include <metalnessmap_fragment>","float metalnessFactor = metal;").replace("#include <normal_fragment_maps>",t?`{ // Tilt the light by the slope of the raised work.
            vec3 vx = dFdx(-vViewPosition), vy = dFdy(-vViewPosition), r1 = cross(vy, normal), r2 = cross(normal, vx);
            float det = dot(vx, r1); vec3 slope = sign(det) * (clamp(dFdx(bulge), -.06, .06) * r1 + clamp(dFdy(bulge), -.06, .06) * r2);
            normal = normalize(abs(det) * normal - slope); }`:"").replace("#include <emissivemap_fragment>",`float toward = abs(dot(normal, normalize(vViewPosition)));
          totalEmissiveRadiance += diffuseColor.rgb * (${e.toFixed(2)} + .6 * pow(1. - toward, 2.5)) + lamp;`)},r.customProgramCacheKey=()=>["toy",e,s,t].join(),yi(r)}const eM=Ui.ball(fr.map(i=>`{ vec3 w = vec3(${i.toArray().map(e=>e.toFixed(5)).join()}); float k = dot(d, w); if (k > one) { two = one; one = k; c = w; } else two = max(two, k); }`).join(`
`));function tM(){const i=new It({color:1773381,side:Gt});return i.onBeforeCompile=e=>{e.vertexShader=`attribute vec3 swell;
`+e.vertexShader.replace("#include <begin_vertex>",`#ifdef USE_INSTANCING
          mat4 stand = modelMatrix * instanceMatrix;
        #else
          mat4 stand = modelMatrix;
        #endif
        float far = distance(stand[3].xyz, cameraPosition);
        vec3 transformed = position + swell * (.035 + .0032 * far) / vec3(length(stand[0].xyz), length(stand[1].xyz), length(stand[2].xyz));`)},i.customProgramCacheKey=()=>"ink",yi(i)}function $c(i,e,t,n=96,s=4){const r=qr(e,t)*.45,a=[],o=[[r,-t/2+r,qn],[e-r,-t/2+r,qn*1.5],[e-r,t/2-r,0],[r,t/2-r,qn/2]];for(const[c,l,u]of o)for(let f=0;f<=s;f++){const h=u+f/s*(qn/2);a.push(new ue(i+c+r*Vi(h),l+r*wi(h)))}return a.push(a[0].clone()),new pa(a,Kw(12,n)).rotateX(qn/2)}const{sin:so,cos:nM,max:iM,min:sM}=Math,{smoothstep:as,lerp:rM}=Zn,cd=125,aM=fr.length;function oM(i,e){const t=e.quality==="low",n=new zt;n.name="Hoops and pickups",i.add(n);const s=[],r=new xt,a=new ye,o=new ye,c=new ye(16777215);function l(ce,ve,be,{colored:Re=!1,shadow:We=!0,edge:k=null}={}){const se=new aa(ce,ve,be);if(se.count=0,se.frustumCulled=!1,se.castShadow=We,se.receiveShadow=We,Re&&se.setColorAt(0,a.set(16777215)),s.push(se),n.add(se),k){const re=new aa(ce,k,be);re.instanceMatrix=se.instanceMatrix,re.frustumCulled=!1,se.userData.line=re,n.add(re)}return se}function u(ce,ve,be=1){ce.count>=ce.instanceMatrix.count||(r.updateMatrix(),ve&&ce.setColorAt(ce.count,a.copy(ve).multiplyScalar(be)),ce.setMatrixAt(ce.count++,r.matrix))}const f=ki(),h=tM(),d=yi(new It),m=t?64:160,v=t?9:16,g=14,p={pairs:8,split:.75,fat:.16},_=uf({...p,around:m,over:v}),b=new Mi(new Float32Array(g),1);_.setAttribute("land",b);const x=l(_,ki({},{lift:.24,craft:Ui.ring(p),lands:!0}),g,{colored:!0,edge:h}),T=l(new Fn(5.2,5.2),new gt({transparent:!0,depthWrite:!1,blending:Co,uniforms:{time:hf,bendCurve:Tn.curve,bendFrom:Tn.from},vertexShader:`varying vec2 p; varying vec3 tint; ${Fo}
        void main() { p = position.xy; tint = instanceColor; gl_Position = projectionMatrix * viewMatrix * vec4(bent((modelMatrix * instanceMatrix * vec4(position, 1.)).xyz), 1.); }`,fragmentShader:`varying vec2 p; varying vec3 tint; uniform float time;
        void main() {
          float r = length(p), a = atan(p.y, p.x) / 6.28318; if (r < 1. || r > 2.6) discard;
          float ray = .35 + .65 * pow(.5 + .5 * cos(6.28318 * (a * 12. + time * .35)), 2.);
          gl_FragColor = vec4(tint * ray * smoothstep(1.02, 1.35, r) * exp(-max(0., r - 1.3) * 2.6) * smoothstep(2.6, 1.9, r) * .5, 1.);
        }`}),g,{colored:!0,shadow:!1}),E=l($c(.985,.05,.16,m),d,g,{colored:!0,shadow:!1}),R=l(Jw(t?24:48),ki({},{lift:.62,craft:Ui.coin}),30,{edge:h}),S=ki({roughness:.12,flatShading:!0},{lift:.4,craft:Ui.gem}),w=l(Zw(),S,3,{edge:h}),y=l(new oa(.09,.09,1,10,1,!0),yi(new It({color:13794303,transparent:!0,opacity:.4,depthWrite:!1})),3,{shadow:!1}),C=ki({},{lift:.22,craft:Ui.ring({pairs:5,split:.5,fat:.2,collars:!1,land:12})+Ui.mat,colors:[16724823,16774884]}),I=l(Yw({around:t?50:100,over:t?8:16}),C,12,{edge:h}),O=l(od(t?9:20),ki({},{lift:.24,craft:eM}),9,{edge:h}),N=l(od(t?6:12,0),f,4*aM,{shadow:!1,edge:h}),D=l(new ds(1,t?16:32,t?10:20),d,9,{colored:!0,shadow:!1}),F=l(Qw(t?24:52,t?8:12),ki({},{craft:Ui.swoosh}),12,{edge:h}),z=new zt;z.visible=!1,n.add(z);const P=yi(new It({color:new ye(10767871).multiplyScalar(2.2)})),B={pairs:10,split:.75,fat:.13},V=uf({...B,around:t?80:160,over:v}),Y=ki({},{craft:Ui.ring({...B,land:9}),colors:[8072191,16744408]}),K=[new Je($c(4.62,.12,.34,m),P),new Je($c(6.25,.16,.3,m),P),new Je(V,Y),new Je(V,h)];for(const ce of K.slice(2))ce.userData.wide=4.7;K[2].castShadow=!0,z.add(...K);const W=new Je(new zf(4.75,72),new gt({transparent:!0,side:Mt,uniforms:{time:{value:0},open:{value:0},bendCurve:Tn.curve,bendFrom:Tn.from},vertexShader:`varying vec2 p; ${Fo}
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
        }`}));z.add(W);const J=new zn,me=new U,G=new U;function Q({run:ce,objects:ve=ce.objects,clock:be,surge:Re}){const We=e.reduced,k=We?0:be;for(const Z of s)Z.count=0;const se=new Map;for(let Z=ce.events.length-1;Z>=0;Z--){const fe=ce.events[Z];if(ce.time-fe.time>.5)break;fe.objectId!=null&&se.set(fe.objectId,ce.time-fe.time)}let re=!0;for(const Z of ve){const fe=Z.z-ce.z,pe=se.get(Z.id);if(fe>cd||fe<-14||Z.hit&&(pe===void 0||We)||!Z.hit&&fe<-1.5)continue;const Se=Z.r*as(cd-fe,0,16),Ee=pe??0;if(r.rotation.set(0,0,0),r.position.set(Z.x,Z.y,-Z.z),r.scale.setScalar(Se),Z.type==="hoop"){const L=Z.hit?1+as(Ee,0,.15)*.45:1;if(Z.hit&&(Ee>.15||fe<-4.5))continue;r.scale.set(Se*L,Se*L,Se*(Z.hit?1-Ee/.15:1));const M=!Z.hit&&re;Z.hit||(re=!1);const q=Bt(ce.depth+fe*ce.rate/$r),ee=Sn[q].hoops,de=q===dn?.3:1;r.rotation.z=k*.25*(Z.id%2?1:-1),b.setX(x.count,q),u(x,o.setHex(ee[(Z.row??0)%2]).offsetHSL(0,.3,0)),r.position.z-=.3,u(T,o.setHex(ee[(Z.row??0)%2]),de*((M?1.3:.8)+.7*(Re??0))),r.position.z+=.3,o.setHex(ee[(Z.row??0)%2]).lerp(c,.45),u(E,o,M?2.7+.35*so(k*7):1.6)}else if(Z.type==="coin"){if(Z.hit)continue;r.scale.setScalar(Se*1.05),r.rotation.set(0,k*2.8+Z.id*.6,0),u(R)}else if(Z.type==="gem"){if(Z.hit)continue;r.position.y+=.18*so(k*2),r.rotation.set(.16,k*1.3,0),r.scale.setScalar(Se*.78),u(w),r.rotation.set(0,0,0),r.position.y=30,r.scale.set(1,60,1),u(y)}else if(Z.type==="trampoline"){const L=Z.hit?Math.exp(-Ee*9)*nM(Ee*34):0,M=We?0:.03*so(k*2.6+Z.id),q=Se*(1+.16*L);r.position.y=.05,r.rotation.y=Z.id,r.scale.set(q,Se*(1+M-.55*L),q),u(I)}else if(Z.type==="bomb"){if(Z.hit&&Ee>.42)continue;const L=1-as(fe,4,40),M=Se*1.02*(1+(We?0:(.03+.05*L)*so(k*(5+9*L)+Z.id)));if(r.rotation.set(Z.id,k*.7+Z.id,0),!Z.hit){r.scale.setScalar(M),u(O);continue}const q=as(Ee,0,.42);J.setFromEuler(r.rotation),r.scale.setScalar(M*(.72+q*.5)*(1-q)),u(D,o.setHex(16742938),2.4);for(const ee of fr)me.copy(ee).applyQuaternion(J),r.position.set(Z.x,Z.y,-Z.z).addScaledVector(me,M*(.85+q*3.6)),r.quaternion.setFromUnitVectors(G.copy(fr[0]),me),r.scale.setScalar(M*(1-q*q)),u(N)}else if(Z.type==="rocket"){if(Z.hit)continue;r.rotation.z=-k*5,u(F)}}b.needsUpdate=!0,hf.value=k;for(const Z of s){Z.visible=Z.count>0;const{line:fe}=Z.userData;fe&&(fe.visible=Z.visible,fe.count=Z.count),Z.visible&&(Z.instanceMatrix.needsUpdate=!0,Z.instanceColor&&(Z.instanceColor.needsUpdate=!0))}const ne=ce.gate;if(z.visible=!!ne,!ne)return;const oe=Zn.clamp((ce.z-ne.from)/(ne.z-ne.from),0,1);z.position.set(ne.x,ne.y,-ne.z),K.forEach((Z,fe)=>{const pe=sM(fe,2),Se=as(oe,pe*.07,.34+pe*.07),Ee=1-as(oe,.1,.62);Z.scale.setScalar(iM(.001,(Z.userData.wide??1)*Se*(1+.5*Ee*(pe%2?1:-.5)))),Z.rotation.set(Ee*(pe%2?2.6:-2.1),Ee*(pe%2?-1.7:2.9),k*(pe%2?.8:-.6))}),W.material.uniforms.time.value=k,W.material.uniforms.open.value=rM(0,1.06,as(oe,.16,.56))}return{update:Q,dispose(){n.removeFromParent();const ce=new Set;n.traverse(ve=>{ve.geometry?.dispose(),ve.material&&ce.add(ve.material),ve.isInstancedMesh&&ve.dispose()});for(const ve of ce)ve.dispose()}}}const{sin:Ln,cos:zs,PI:Gn,random:wt,floor:ro,max:cM,min:Bs}=Math,Kc=Gn*2,Yc=0,ld=1,lM=2,fM=3,fd=4,Jc=5,nn=(i=1)=>(wt()-.5)*2*i,ui=(i,e=.95,t=.6)=>new ye().setHSL((i%1+1)%1,e,t);function uM(i,e){const t=e.quality==="low",n=t?220:620,s=new va;s.setAttribute("position",new je([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]);const r=(D,F)=>{const z=new Mi(new Float32Array(n*F),F).setUsage(ia);return s.setAttribute(D,z),z},a=r("spot",3),o=r("form",4),c=r("tone",3),l=new Je(s,new gt({transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 spot, tone; attribute vec4 form; varying vec2 p; varying vec3 c; varying vec2 k;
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
          #include <colorspace_fragment> }`}));l.frustumCulled=!1,l.renderOrder=5,i.add(l);const u=Array.from({length:n},()=>({life:0}));let f=0;function h(D,F,z){const P=u[f++%n];Object.assign(P,{x:D.x,y:D.y,z:D.z,vx:F[0],vy:F[1],vz:F[2],age:0,life:.6,size:.2,grow:0,turn:nn(Gn),spin:0,shape:Yc,drag:1.5,fall:0,alpha:1,pull:null},z),P.color=z.color}const d=new zt;i.add(d);const m=(D,F=1.8)=>new It({color:new ye(D).multiplyScalar(F)}),v={none:()=>()=>{},halo(){const D=[1.05,1.22,1.4].map((F,z)=>{const P=new Je(new ma(F,.022,8,80),m([16769658,16777215,16754236][z]));return d.add(P),P});return F=>D.forEach((z,P)=>z.rotation.set(Gn/2+.5*Ln(F*(1.1+P*.3)+P),.5*zs(F*(.9+P*.4)+P*2),F))},moons(){const D=[14278376,16757626,9425151].map((F,z)=>{const P=new Je(new da(.15-z*.028,3),new vn({color:F,roughness:.7,emissive:F,emissiveIntensity:.25}));return d.add(P),P});return F=>D.forEach((z,P)=>{const B=F*(2.2-P*.45)+P*2.1;z.position.set(zs(B)*(1.1+P*.2),Ln(B+P)*.32,Ln(B)*(1.1+P*.2))})},static(){const F=new ut,z=new Float32Array(270);F.setAttribute("position",new Et(z,3));const P=new cp(F,m(9425151,2.6));P.frustumCulled=!1,d.add(P);let B=-1;return V=>{if(ro(V*18)===B)return;B=ro(V*18);let Y=0;for(let K=0;K<5;K++){const W=wt()*Kc,J=.7+wt()*1.1;let me;for(let G=0;G<10;G++){const Q=G/9,ce=.84+.42*Ln(Q*Gn)*wt(),ve=[zs(W+Q*J)*ce,nn(.2)*Ln(Q*Gn),Ln(W+Q*J)*ce];me&&(z.set([...me,...ve],Y),Y+=6),me=ve}}F.attributes.position.needsUpdate=!0}},petals(){const D=new qf;D.moveTo(0,0),D.bezierCurveTo(.24,.2,.2,.65,0,.95),D.bezierCurveTo(-.08,.6,-.1,.25,0,0);const F=new $o(D,{depth:.02,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:10}).rotateX(-Gn/2),z=new an({color:16732038,roughness:.2,clearcoat:1,emissive:16719710,emissiveIntensity:.55,side:Mt}),P=Array.from({length:9},()=>{const V=new Je(F,z);return d.add(V),V});let B=0;return(V,Y)=>{B+=((Y.done?0:Bs(1,Y.vz/55))-B)*.06,P.forEach((K,W)=>{const J=W/P.length*Kc+V*(.8+B*3);K.position.set(zs(J)*.74,-.03,Ln(J)*.74),K.rotation.set(0,-J-Gn/2-.9+B*.75,.15+B*.2),K.scale.setScalar(.45+.65*B)})}},gravity(){const D=new Je(new jf(.8,1.95,96,1),new gt({transparent:!0,side:Mt,depthWrite:!1,uniforms:{time:{value:0}},vertexShader:"varying vec2 p; void main() { p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 p; uniform float time;
            void main() { float r = length(p), a = atan(p.y, p.x); float s = .5 + .5 * sin(a * 3. + 9. / r - time * 7.); float f = .5 + .5 * sin(a * 11. - 24. / r + time * 11.);
              vec3 c = mix(vec3(.35, .05, 1.), vec3(1., .55, .25), smoothstep(1.5, .85, r)) * (.5 + 1.6 * s * s + .8 * f * f * f); gl_FragColor = vec4(c, smoothstep(1.95, 1.05, r) * (.35 + .65 * s));
              #include <tonemapping_fragment>
              #include <colorspace_fragment> }`}));return D.rotation.x=Gn/2,d.add(D),F=>{D.material.uniforms.time.value=F,D.rotation.z=.2*Ln(F)}}};let g,p=v.none();function _(D){g!==D&&(g=D,d.traverse(F=>{F.geometry?.dispose(),F.material?.dispose()}),d.clear(),p=(v[D]??v.none)())}const b=[];let x=0;const T=new U,E=new U;function R(D,F,z,P,B,V){const Y={pixel:46,bubble:20,fire:90,bolt:26,ink:44,prism:110,echo:0}[D];if(Y!==void 0){for(x=Bs(20,x+z*Y*(t?.5:1)*Bs(1,B.vz/20));x>=1;){x--;const K=wt();T.lerpVectors(E,F,K);const W=nn(.55);if(T.x+=W,D==="pixel")h(T,[nn(1.2),nn(1),0],{shape:ld,size:.1+wt()*.13,color:ui(.38+wt()*.22),life:.9,turn:0,grow:-.1,drag:.5});else if(D==="bubble")h(T,[nn(.9),.6+wt()*1.3,0],{shape:lM,size:.1+wt()*.24,color:ui(.5+wt()*.3,.8,.8),life:1.5,grow:.12,drag:.8});else if(D==="fire")h(T,[nn(.7),.8+wt()*1.8,1],{shape:fM,size:.34,color:new ye(1.9,.5+wt()*.35,.06),life:.5,grow:-.4,spin:nn(5)});else if(D==="bolt")h(T,[nn(6),nn(6),0],{shape:Jc,size:.5+wt()*.6,color:new ye(.9,1.5,2.6),life:.16,drag:0});else if(D==="ink")h(T,[nn(1.3),nn(.8),0],{shape:fd,size:.16,color:ui(.62+.18*Ln(P*1.5)+wt()*.08,.9,.5),life:1.2,grow:.55,spin:nn(1),alpha:.75});else if(D==="prism"){const J=(W+.55)/1.1;h(T,[W*1.6,0,0],{shape:Yc,size:.17,color:ui(J*.85,1,.58).multiplyScalar(1.5),life:.75,grow:.05,drag:0})}}if(D==="echo"){if(x=0,!b.length)for(let K=0;K<6;K++){const W=new Je(V.geometry,new It({transparent:!0,depthWrite:!1}));W.userData.trail=[],i.add(W),b.push(W)}S.unshift([F.x,F.y,F.z,B.time]),S.length>60&&S.pop(),b.forEach((K,W)=>{const J=S.find(([,,,me])=>B.time-me>=(W+1)*.045);K.visible=!!J,J&&(K.position.set(J[0],J[1],J[2]),K.material.color.copy(ui(.55+W*.07,.9,.65)).multiplyScalar(1.3),K.material.opacity=.42*(1-W/6),K.scale.setScalar(1-W*.07))})}}}const S=[],w=()=>b.forEach(D=>D.visible=!1),y=new U;function C(D,F,z){if(D==="spark")return;y.set(F.x,F.y,-F.z);const P=ro((z?56:30)*(t?.4:1)*(e.particles??1)),B=wt();for(let V=0;V<P;V++){const Y=V/P*Kc,K=4+wt()*9,W=[zs(Y)*K,Ln(Y)*K,-26-wt()*12];if(D==="paint")h(y,W,{shape:fd,size:.25+wt()*.65,color:ui(B+V%3*.3,1,.56),life:.9,drag:3,fall:9,grow:.3});else if(D==="blocks")h(y,W,{shape:ld,size:.14+wt()*.3,color:ui(B+wt()*.12,.9,.6),life:1,drag:1.2,fall:20,spin:nn(9)});else if(D==="works")h(y,[W[0]*1.5,W[1]*1.5,W[2]],{shape:V%4?Yc:Jc,size:V%4?.2:.7,turn:Y-Gn/2,color:ui(B+ro(V/(P/3))*.33,1,.62).multiplyScalar(1.9),life:.75+wt()*.4,drag:2.2,fall:5,grow:-.1});else if(D==="implode"){const J=5+wt()*3;T.set(F.x+zs(Y)*J,F.y+Ln(Y)*J,-F.z-6),h(T,[0,0,-34],{shape:Jc,size:.9,turn:Y-Gn/2,color:ui(.72+wt()*.14,1,.65).multiplyScalar(1.8),life:.55,drag:0,pull:F})}}}let I=0,O;function N({run:D,phase:F,clock:z,dt:P,flair:B={}},V,Y){const K=e.reduced;for(_(K&&B.aura!=="none"?"halo":B.aura??"none"),d.position.copy(V.position),d.rotation.copy(V.rotation),d.scale.setScalar(F==="flight"||F==="over"?Bs(1,.55+D.time*1.5):.9),p(K?1:z,D),O!==D&&(O=D,I=0,S.length=0,E.copy(V.position),w()),F==="flight"&&!D.done&&!D.warp&&!K?R(B.trail,V.position,P,z,D,Y):w(),E.copy(V.position);I<D.events.length;I++){const J=D.events[I];!K&&["hoop","bomb","trampoline","rocket","charge","gem"].includes(J.type)&&C(B.impact,J,J.type!=="hoop")}let W=0;for(const J of u){if(J.life<=0)continue;J.age+=P;const me=J.age/J.life;if(me>=1){J.life=0;continue}const G=Math.exp(-J.drag*P);J.vx*=G,J.vy=J.vy*G-J.fall*P,J.x+=J.vx*P,J.y+=J.vy*P,J.z+=J.vz*P,J.pull&&(J.x+=(J.pull.x-J.x)*Bs(1,P*7),J.y+=(J.pull.y-J.y)*Bs(1,P*7)),a.setXYZ(W,J.x,J.y,J.z),o.setXYZW(W,cM(.01,J.size+J.grow*J.age),J.turn+J.spin*J.age,J.shape,J.alpha*(1-me*me)),c.setXYZ(W,J.color.r,J.color.g,J.color.b),W++}s.instanceCount=W,l.visible=W>0,a.needsUpdate=o.needsUpdate=c.needsUpdate=!0}return{update:N,dispose(){_("none");for(const D of b)D.material.dispose(),D.removeFromParent();d.removeFromParent(),l.removeFromParent(),s.dispose(),l.material.dispose()}}}const jr=.78,{PI:ao}=Math;function hM(i){const e=[[0,.104],[.34,.1],[.6,.087],[.74,.068],[.765,.078],[.8,.079],[.83,.058],[.9,.034],[.965,-.004],[.998,-.05],[.994,-.088],[.955,-.132],[.89,-.158],[.83,-.16],[.795,-.14],[.783,-.08],[.77,-.01],[.7,.022],[.45,.046],[0,.052]].map(([s,r])=>new ue(s,r)),t=new Wf(e).getPoints(i?40:110);t[0].x=t.at(-1).x=0;const n=new pa(t.reverse(),i?64:160);return n.scale(jr,jr,jr),n}const dM=`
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
`,ud={basic:{code:`paint = vec3(.9, .91, .9); rough = .42;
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
      float trim = ring(r, .79, .012); paint = mix(paint, vec3(.9, .16, .02), trim);`},ice:{physical:{clearcoat:1,clearcoatRoughness:.02,transparent:!0,opacity:.66,side:Yn},code:`float deep = fbm(p * 2.2 + .5 * look);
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
      light += vec3(4.2, 2.7, 1.5) * ring(r, .735, .007 + .007 * fire);`}};function pM(i,{low:e=!1}={}){const{code:t,physical:n}=ud[i]??ud.basic,s={value:0},r=n&&!e?an:vn,{clearcoat:a,clearcoatRoughness:o,...c}=n??{},l=new r(e?c:n??{});l.onBeforeCompile=f=>{f.uniforms.time=s,f.vertexShader=`varying vec3 mold, across;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        mold = position / ${jr.toFixed(3)};
        across = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz - position;`),f.fragmentShader=`varying vec3 mold, across;
      uniform float time;
      ${dM}
      `+f.fragmentShader.replace("#include <map_fragment>",`vec2 p = mold.xz; float r = length(p), a = atan(p.y, p.x + 1e-5);
          vec2 look = normalize(across).xz;
          vec3 paint = vec3(.8), light = vec3(0.); float rough = .5, metal = 0.;
          ${t}
          // Hollow underside and a fine parting line around the nose.
          float under = smoothstep(.0, -.06, mold.y) * (1. - smoothstep(.76, .83, r));
          paint *= 1. - .55 * under; light *= 1. - .7 * under;
          paint *= 1. - .25 * (1. - smoothstep(.0, .006, abs(mold.y + .05))) * step(.9, r);
          diffuseColor.rgb = paint;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = rough;").replace("#include <metalnessmap_fragment>","float metalnessFactor = metal;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += light;")},l.customProgramCacheKey=()=>i+e;const u=new Je(hM(e),l);return u.castShadow=u.receiveShadow=!0,{mesh:u,time:s}}const mM=Object.fromEntries(ur.map(i=>[i.id,new ye(i.color)]));function gM(i,e){const t=uM(i,e),n=e.quality==="low",s=new zt;i.add(s);const r=new zt;s.add(r);const a=Array.from({length:3},(m,v)=>{const g=new Je(new ma(jr*.985,.0135,n?5:8,n?16:40,2*ao/3-.34),new It);return g.rotation.set(ao/2,0,v*2*ao/3+.17-ao/2),g.position.y=-.118,s.add(g),g}),o=[-1,1].map(m=>{const v=new zt;return v.userData.side=m,i.add(v),v});let c,l,u=0;const f=[new U,new U];function h(m){if(c!==m){if(c=m,l){r.clear();for(const v of o)v.clear();l.mesh.geometry.dispose(),l.mesh.material.dispose()}l=pM(m,{low:n}),r.add(l.mesh);for(const v of o){const g=new Je(l.mesh.geometry,l.mesh.material);g.scale.setScalar(.4),g.castShadow=!0,v.add(g)}}}function d(m){const{run:v,skin:g,phase:p,clock:_,dt:b}=m;h(g);const x=e.reduced;l.time.value=x?4:_,p==="flight"&&!v.done&&!x&&(u-=b*(9+v.vz*.16)),r.rotation.y=u;const E=Object.keys(v.powers??{});a.forEach((S,w)=>{const y=E[w];if(S.visible=!!y,!y)return;const C=v.uses[y],I=y==="rockets"&&v.rocket>0||y==="warp"&&(v.gate||v.warp);S.material.color.copy(mM[y]).multiplyScalar(C===0&&!I?.16:I?4:1.7)});const R=v.powers?.wingmen??0;o.forEach((S,w)=>{if(S.visible=R>0&&p==="flight",!S.visible)return;const{side:y}=S.userData,C=1.25+.28*R,I=f[w],O=s.position.x+y*C,N=s.position.y+.1+(x?0:.08*Math.sin(_*3+w*2));(I.lengthSq()===0||Math.abs(I.z-s.position.z)>8)&&I.set(O,N,s.position.z);const D=1-Math.exp(-11*b);I.x+=(O-I.x)*D,I.y+=(N-I.y)*D,I.z=s.position.z+.5,S.position.copy(I),S.rotation.set(s.rotation.x,-u*y,s.rotation.z*1.3)})}return{model:s,update:d,follow:m=>t.update(m,s,l.mesh),dispose(){t.dispose(),l?.mesh.geometry.dispose(),l?.mesh.material.dispose();for(const m of a)m.geometry.dispose(),m.material.dispose();for(const m of o)m.removeFromParent();s.removeFromParent()}}}const{sin:Dn,cos:Pr,PI:fs,exp:vM}=Math,{clamp:df,smoothstep:oo}=Zn,co=U,hd=fs*2,Ni=i=>df(i,0,1),Ft=16776424,Ot=16766748,Hi=16725871,Vo=10765055,Xr=5177261,Oi=1953791,Zc=0,bM=1,xM=2,Qc=4,lo=5,el=6,tl=7,fo=8,_M=9,yM=[Ot,Hi,Xr,Oi,Ft,Vo],dd=Object.fromEntries([...Kn,...Js.disc].map(({id:i,color:e})=>{const t=new ye(e);return[i,[t.getHex(),16776168,t.clone().offsetHSL(.06,0,-.14).getHex()]]})),wM={launch:[Ft,Ot,Hi],coin:[Ot,Ft],hoop:[Xr,Ot,Ft,Oi],boost:[Ot,Oi,Ft],bounce:[Ot,Ft],slam:[16738345,Ot,Ft],dive:[Hi,Ft,16744756],finish:yM,bomb:[16729363,16751115,Ot],trampoline:[Xr,Oi,Ft],rocket:[16733994,Ot,Ft],gate:[Vo,Hi,Oi],gem:[Vo,Ft,Hi],rockets:[16733994,Ot,Ft],charge:[16729363,16751115,Ot],spring:[Xr,Ft,Ot],save:[Oi,Ft]};function zp(i,e,t,n){const s=new gt({transparent:!0,depthWrite:!1,side:Mt,forceSinglePass:!0,...t}),r=new Je(e,s);return r.name="Frenzy • "+i,r.frustumCulled=r.visible=!1,r.renderOrder=n,r}function MM(){const e=new va;e.setAttribute("position",new je([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);function t(f){const h=new Mi(new Float32Array(3600),4).setUsage(ia);return e.setAttribute(f,h),h}const n=t("anchor"),s=t("scaleSpin"),r=t("tint"),a=typeof document>"u"?null:new $f().load("./arcade/effects/stamps.webp"),o=new at,c=zp("Fireworks",e,{uniforms:{stamps:{value:a},riderView:{value:o}},vertexShader:`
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
      }`},8),l=new ye;function u(f,h,d,m,v,g,p,_,b,x=0){if(e.instanceCount>=900||b<=.012||v<=0||g<=0)return;const T=e.instanceCount++;n.setXYZW(T,h,d,m,f),s.setXYZW(T,v,g,p,x),l.set(_),r.setXYZW(T,l.r,l.g,l.b,Ni(b))}return{mesh:c,add:u,focus(f,h){o.set(h.x,h.y,h.z,1).applyMatrix4(f.matrixWorldInverse).applyMatrix4(f.projectionMatrix);const d=Math.max(.1,o.w),m=f.projectionMatrix.elements;o.set(o.x/d,o.y/d,d/m[0],d/m[5])},begin(){e.instanceCount=0},end(){c.visible=e.instanceCount>0,c.visible&&(n.needsUpdate=s.needsUpdate=r.needsUpdate=!0)},dispose(){a?.dispose()}}}function SM(){const i=new ut,e=(u,f)=>{const h=new Et(new Float32Array(768*f),f).setUsage(ia);return i.setAttribute(u,h),h},t=e("position",3),n=e("tint",4),s=e("edge",1),r=new Et(new Uint16Array(768*3),1).setUsage(ia);i.setIndex(r);const a=zp("Contrails",i,{vertexShader:`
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
      }`},7);let o,c;function l(u,f,h,d,m){if(!(o+2>t.count)){u||(r.setXYZ(c,o-2,o-1,o),r.setXYZ(c+3,o-1,o+1,o),c+=6);for(let v=-1;v<=1;v+=2)s.setX(o,v),t.setXYZ(o,f.x+v*h.x,f.y+v*h.y,f.z+v*h.z),n.setXYZW(o++,d.r,d.g,d.b,m)}}return{mesh:a,point:l,begin(){o=c=0},end(){a.visible=c>0,a.visible&&(i.setDrawRange(0,c),t.needsUpdate=n.needsUpdate=s.needsUpdate=r.needsUpdate=!0)}}}function TM(i,e){const t=MM(),n=SM();i.add(t.mesh,n.mesh);const s=t.add;let r,a=0,o=!1,c=0,l=1,u=0,f;function h(){return f=Math.imul(f,1664525)+1013904223>>>0,f/4294967296}const d=C=>C[Math.floor(h()*C.length)],m=new co,v=new co,g=new ye,p=new co,_=Array.from({length:64},()=>new co);let b=0;function x(C,I,O){if(!(O>=.22||!C.levels?.magnet))for(const N of C.objects){if(N.id!==I.objectId)continue;const D=Ni(O/.22);let F,z,P;for(let V=0;V<=10;V++){const Y=D*(D*.2+.8*V/10),K=Dn(Y*fs);F=N.x+(p.x-N.x)*Y,z=N.y+(p.y-N.y)*Y+K*1.7,P=-N.z+(p.z+N.z)*Y,m.set(F,z,P),v.set(.026+.064*Y,.08*Y,0),g.setHex(V<7?Xr:Ot),n.point(!V,m,v,g,(1-D)*.89)}const B=.26+.11*Dn(D*fs);s(lo,F,z,P,B,B,O*8,Ot,1-D*D),s(Zc,F,z,P,1,1,0,Ot,.67*(1-D));return}}function T(C,I,O){const N=c-I.time;if(N<0||N>.92)return;const D=I.extra==="slam"||I.extra==="skip"?"slam":I.type,F=wM[D];if(!F)return;const z=I.x,P=I.y,B=-I.z;f=C.seed^Math.imul(41596+O,2654435761);const V=D==="coin",Y=D==="bomb"||D==="charge",K=D==="bounce"||D==="slam"||D==="trampoline",W=D==="boost"||D==="dive"||D==="launch",J=Y||D==="slam",G=Ni(N/(V?.37:J?.71:.57)),Q=1-(1-G)**3,ce=1-oo(G,.19,1),ve=V?1.2:J?7:K?5:5.6,be=.22+ve*Q,Re=F[0];if(e.reduced){s(Zc,z,P,B,.9,.9,0,Re,ce*.46);return}if(V&&x(C,I,N),D==="finish")return;if(V||(s(Qc,z,K?.1:P,B,be,be,N,Re,ce*.82,K?1:0),(J||D==="gate")&&s(Qc,z,P,B,be*.72,be*.72,N,Ft,ce*.67)),s(Zc,z,P,B,be*1.4,be*1.4,0,Re,ce*(V?.52:.7)),J){if(N<.28){const k=Math.min(1,N*17+.19)*(D==="bomb"?2.14:1.55);s(_M,z,P,B,k,k,N*1.5,16725014,.9*(1-oo(N,.09,.28)))}for(let k=0;k<Math.ceil(8*l);k++){const se=hd*k/8+h()*.5,re=.38+Q*(.4+h()*.97),ne=Q*(1.64+h()*1.61);s(xM,z+Pr(se)*ne,P+Dn(se)*ne+N,B+.8,re,re,se,Y?16764601:Ft,.8*ce)}}const We=Math.round((V?8:W?20:J?56:D==="hoop"?50:40)*l);for(let k=0;k<We;k++){const se=hd*(k+h())/We,re=Pr(se),ne=Dn(se),oe=Ni(G*(.81+h()*.64)),Z=ve*(1-(1-oe)**2)*(.49+.94*h()),pe=(V?.065:J?.22:.16)*(.65+1.3*h()),Se=V?.69:.36+h()*.54,Ee=z+re*Z+(C.x-z)*Se,L=P+(K?Math.abs(ne):ne)*Z+.4*N+(C.y-P)*Se-5.5*N*N,M=B-(C.z+B)*Se,q=k+N*(h()-.5)*14,ee=1-oo(oe,.28,1),de=V?k%2?lo:el:k%5===0?lo:k%3===0?el:J||W?fo:tl,ae=d(F);de===fo?s(fo,Ee,L,M,pe*.53,pe*3.8,se-fs/2,ae,ee):de===tl?s(tl,Ee,L,M,pe*(.21+.53*Math.abs(Pr(q))),pe,q,ae,ee):s(de,Ee,L,M,pe,pe,de===lo?q*.6:.21,ae,ee)}}function E(C){if(e.reduced||C.done)return;const I=Ni((C.vz-25)*.022+u*.68);if(I<.04)return;const O=Math.round(64*l);for(let N=0;N<O;N++){const D=N*2.3999632,F=(c*(1.53+I+.4*Dn(N))+N*.3561)%1,z=Pr(D),P=Dn(D),B=(.57+.16*Dn(N*7)+F*.88)/Math.max(Math.abs(z),Math.abs(P)),V=(.0036+.0095*I)*(.75+.38*Pr(N));s(fo,B*z,B*P,0,V,(.075+.19*I)*F,D-fs/2,C.gate?N%2?Oi:Hi:[Ft,Ot,16731546,4253951][N%4],I*Dn(F*fs)*.86,2)}}function R(C){const{run:I,skin:O,surge:N=0}=C,D=dd[O]??dd.basic,F=I.combo>=3,z=!!I.gate,P=I.rocket>0||I.boosting,B=Ni(I.vz/12)*(1-oo(a,0,.24));if(!b||_[0].distanceToSquared(p)>.018){const K=_[0],W=b?df(Math.ceil(K.distanceTo(p)/.19),1,36):1;for(let J=1;J<=W;J++){const me=_.pop();me.lerpVectors(K,p,J/W),_.unshift(me),b=Math.min(b+1,_.length)}}if(b<2||!B)return;const V=e.reduced||(C.flair?.trail??"ribbon")==="ribbon",Y=e.reduced?2.7:7+3*u+2*Number(F);for(let K=-1;V&&K<=1;K++){if(e.reduced&&K)continue;const W=!K;let J=0;for(let me=0;me<b;me++){me&&(J+=_[me-1].distanceTo(_[me]));const G=Ni(J/Y),Q=e.reduced?0:.23*Dn(J*1.37-c*10.8),ve=(e.reduced?W?.3:.085:(W?.5:.17)*(1+.35*N))*(1-G*.8)*(1+u*.25),be=K*(.49+.48*G+Q*G)+Q*G*.51;if(m.copy(_[me]),m.x+=be,m.y+=.085*K-.085+G*Q,v.set(ve,ve*(.3*K+Q*G),0),e.reduced?I.diving?g.setHex(W?Hi:Ot):P?g.setHex(W?Ot:K===1?Hi:16739082):g.setHex(D[K+1]):g.setHSL((c*.6+G*.5+K*.22+1)%1,1,.6).multiplyScalar(1.15+.6*N),n.point(!me,m,v,g,B*(1-G*G)*(e.reduced?W?.21:.36:W?.72:.95)),me%9===2&&!W&&!e.reduced&&l>.5){const Re=.066+.074*u;s(el,m.x+K*.11,m.y+.17*Dn(me+c*11),m.z,Re,Re,G,Ft,(1-G)*B)}if(G>=1)break}}if(!e.reduced){if(P)for(let K=-1;K<=1;K+=2){const W=.57+.12*Dn(c*58+K);s(bM,I.x+K*.39,I.y-.39,-I.z+.77,W,W*1.12,fs+K*.31,16754208,.86)}if(z)for(let K=0;K<4;K++){const W=(c*3.1+K*.25)%1,J=.98+W*3.8;s(Qc,I.x,I.y,-I.z+W*4,J,J,0,K%2?Vo:Oi,(1-W)*.49)}}}const S={type:"launch",x:0,y:3.6,z:0,time:0};function w(C){const{run:I,phase:O,dt:N}=C,D=O==="flight"||O==="over";if(l=Ni(e.particles??1)*(e.quality==="low"?.54:1),(I!==r||!D)&&(r=I,o=!1,b=a=u=0),t.begin(),n.begin(),D&&l>0){I.done&&(a+=df(N,0,.125)),c=I.time+a,o||(_[0].set(0,3.6,0),b=1,o=!0),C.disc?.position?p.copy(C.disc.position):p.set(I.x,I.y,-I.z),t.focus(C.camera,p);let F=I.boosting||I.diving||I.rocket>0||I.gate?1:0;c<.92&&T(I,S,-1);for(let z=I.events.length-1;z>=0;z--){const P=I.events[z];if(c-P.time>.92)break;P.type!=="coin"&&P.type!=="miss"&&(F=Math.max(F,1-2.5*(c-P.time))),T(I,P,z)}u+=(F-u)*(1-vM(-N*17)),R(C),E(I)}t.end(),n.end()}function y(){t.dispose();for(const C of[t.mesh,n.mesh])i.remove(C),C.material.dispose(),C.geometry.dispose()}return{update:w,dispose:y}}const{smoothstep:uo,clamp:ho}=Zn,EM=Math.PI*2,Bp=`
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
`,Hp=`
  uniform float opacity, mode, travel, speed, motion, boost;
  uniform vec3 rider, plasma, arc, shade;
  float clearance(vec2 p){ return length((p-rider.xy)*vec2(1.,1.33))/rider.z; }
`;function AM(){const e=new Uint8Array(16384);let t=9281;for(let s=0;s<e.length;s++)t=Math.imul(1664525,t)+1013904223>>>0,e[s]=t>>>24;const n=new kf(e,128,128,jo);return n.wrapS=n.wrapT=qi,n.magFilter=qt,n.minFilter=x0,n.generateMipmaps=n.needsUpdate=!0,n}const RM=Bp+`
  varying vec2 position2;
  varying vec2 polar;
  void main() {
    float r=.065*(exp(uv.y*log(1.+(length(screen)+.9)/.065))-1.);
    float a=tau*uv.x;
    polar=vec2(a,r);
    position2=axis(r)+r*radial(a);
    gl_Position=vec4(position2/screen,0.,1.);
  }
`,CM=Hp+`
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
`;function PM(i){const e=new va;e.setAttribute("position",new je([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);let t=8941;const n=new Float32Array(i*4);for(let s=0;s<n.length;s++)t=Math.imul(1664525,t)+1013904223>>>0,n[s]=t/4294967296;return e.setAttribute("orbit",new Mi(n,4)),e.instanceCount=i,e}const LM=Bp+`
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
`,DM=Hp+`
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
`;function IM(i,e){const t=e.quality==="low",n=AM(),s={},r=new ue,a=new U,o=new U;for(const[m,v]of Object.entries({randomMap:n,screen:r,rider:a,riderDepth:.992,travel:0,mode:0,jump:0,speed:1,motion:1,opacity:0,boost:0,plasma:new U,arc:new U,shade:new U}))s[m]={value:v};const c=new zt;c.name="Frenzy • Hyperspace",c.visible=!1,i.add(c);function l(m,v,g,p,_=!0,b=!1){const x=new gt({uniforms:s,vertexShader:v,fragmentShader:g,transparent:!0,depthTest:_,depthWrite:b,side:Mt,forceSinglePass:!0}),T=new Je(m,x);return T.frustumCulled=!1,T.renderOrder=p,c.add(T),T}l(new Fn(1,1,t?80:144,t?34:66),RM,CM,30);const u=t?270:680,f=l(PM(u),LM,DM,31,!1);function h({run:m,camera:v,disc:g}){const p=m.warp;if(c.visible=!!(p&&p.progress>0&&p.progress<1),!c.visible)return;const _=ho(p.progress,0,1),b=e.reduced,x=ho((p.tier??1)/8,0,1),T=p.boostAt==null?0:ho((_-p.boostAt)/(1-p.boostAt),0,1),E=uo(T,0,1),R=uo(_,0,1),S=p.type==="supernova"?2:1,w=v.aspect,y=Math.min(1,w*1.34);r.set(w/y,1/y),g?o.copy(g.position):o.set(m.x,m.y,-m.z),o.applyMatrix4(v.matrixWorldInverse);const C=Math.max(.1,-o.z);o.applyMatrix4(v.projectionMatrix),a.set(o.x*r.x,o.y*r.y,r.y*v.projectionMatrix.elements[5]*1.21/C),o.set(0,0,-C-1.31).applyMatrix4(v.projectionMatrix),s.riderDepth.value=.5+.5*o.z,s.opacity.value=uo(_,0,b?.28:.035)*(1-uo(_,b?.72:.838,1)),s.motion.value=b?0:1,s.travel.value=b?.2:R*(.98+.24*x)+E*.45,s.jump.value=(Math.imul((m.seed??0)^(m.jumps??0),2654435761)>>>0)/4294967296*EM,s.mode.value=S,s.speed.value=b?0:Math.min(1.55,4*_*(1-_)+2.4*T*(1-T)),s.boost.value=b?0:E;const{plasma:I,arc:O,shade:N}=s;S===1?(I.value.set(.95,.18,.96),O.value.set(.13,1,.95),N.value.set(.323,.032,.58)):(I.value.set(1,.54,.04),O.value.set(.21,.7,1),N.value.set(.57,.036,.22)),f.geometry.instanceCount=Math.round(u*ho(e.particles??1,0,1)*(b?.32:1)),f.visible=f.geometry.instanceCount>0}function d(){c.removeFromParent(),n.dispose();for(const m of c.children)m.geometry.dispose(),m.material.dispose()}return{update:h,dispose:d}}const{clamp:zi,lerp:Hs,smoothstep:Eo,degToRad:kM,damp:Fi}=Zn,{sin:nl,cos:UM,atan2:pd}=Math,Fr=U,md={bomb:1,box:.55,trampoline:.6,bounce:.28,hoop:.15,rocket:.65,rockets:.6,charge:1,spring:.6,gate:.5,gem:.4,dive:.22},NM={hoop:.55,coin:.06,gem:1,bomb:1,charge:1,rocket:.8,rockets:.8,gate:1};function FM(i){const e=new Jt(60,1,.1,6e3),t=new Fr,n=new Fr,s=new zn,r=new Fr,a=new Fr;let o,c=0,l=0,u=0,f=0,h=0,d=0,m=0,v=0,g=0,p=0;function _(b){const{run:x,dt:T,angle:E,aim:R,phase:S,clock:w}=b,y=e.aspect,C=Eo(1/y,1,2.1),I=i.reduced,O=Hs(1,1.22,C),N=Hs(50,64,C);o!==x&&(o=x,c=0,u=f=h=d=m=v=g=p=0,l=S==="flight"?.3:0);const D=S==="ready"||S==="charging",F=I?0:(b.draw||0)*(1-(b.snap||0)),z=!I&&D?.07*nl(w*.63):0;if(t.set(.45+z,4.62+.06*F,3.75+C*.75+F*.42),n.set(.12+R*.1,2.55-.15*C+(E-21)*.045,-8),e.position.copy(t),e.lookAt(n),e.fov=N-F*2.5,!D){s.copy(e.quaternion);const P=Eo(x.time,0,I?.33:.61),B=x.done?0:x.warp?1.25:x.gate?1:x.boosting||x.rocket?.8:0,V=zi((x.vz-20)/38,0,1),Y=zi(i.camera||1,.7,1.35);x.done&&(v+=T);const K=Eo(v,0,1.15),W=I?0:1;m=Fi(m,B,6,T),u=Fi(u,x.vx*(.036+.018*C),7,T),d=Fi(d,x.vx*.026,4.5,T),f=Fi(f,zi(-x.vy*.048+x.y*.085,-.43,2.45),8,T),h=Fi(h,zi(-x.vx*.004,-.085,.085),6,T);const J=Y*(7.85+O*.7+V*.83+m*.72-K*1.7),me=Y*(2.87+f+C*.57);for(e.position.set(x.x-d,x.y+me,-x.z+J),e.position.x=Hs(t.x,e.position.x,P),e.position.y=Hs(t.y,e.position.y,P),e.position.z=Hs(t.z-x.z,e.position.z,P),a.set(x.x+u*.62,x.y+J*(.14-.052*K),-x.z),e.lookAt(a),e.quaternion.slerp(s,1-P),e.rotateZ(h*P*W),e.fov=Hs(N,60+C*12+(V*8+m*9+g*4)*W-K*6,P);c<x.events.length;){const{type:Q}=x.events[c++];l=Math.max(l,md[Q]||0),g=Math.max(g,NM[Q]??(md[Q]||0))}g*=Math.exp(-3.4*T);const G=x.done?0:V*.22+m*.55+Math.min(x.combo,6)*.05;p=Fi(p,G,5,T),!I&&l>.015&&(r.set(.092*nl(w*98),.088*nl(w*131),.06*UM(w*105)),e.position.addScaledVector(r,l),l*=Math.exp(-10*T))}if(b.surge=(D?0:zi(p+g*.5,0,1))*(I?.15:1),b.shot){const{from:P,at:B,fov:V}=b.shot;e.position.set(x.x+P[0],x.y+P[1],-x.z+P[2]),e.fov=V,e.lookAt(x.x+B[0],x.y+B[1],-x.z+B[2])}e.updateProjectionMatrix(),e.updateMatrixWorld()}return{camera:e,update:_}}function OM(i){const e=new aa(new ds(1,10,6),new It({color:16776144}),32);e.frustumCulled=!1;const t=document.createElement("canvas");t.width=t.height=128;const n=t.getContext("2d"),s=n.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"#131735c4"),s.addColorStop(.68,"#1511378c"),s.addColorStop(1,"#25104400"),n.fillStyle=s,n.fillRect(0,0,128,128);const r=new Je(new Fn(2,2),new It({map:new fp(t),transparent:!0,depthWrite:!1}));r.rotation.x=-Math.PI/2;const a=new Ze;i.add(r,e);let o,c;return{update({run:l,angle:u,aim:f,power:h,phase:d,clock:m}){if(r.visible=d==="flight"||d==="over",r.visible&&(r.position.set(l.x,.065,-l.z),r.scale.setScalar(.95+Math.min(1.15,l.y*.075)),r.material.opacity=zi(.95-l.y*.026,.25,.95)),e.visible=!r.visible,!e.visible)return;const v=[u,f,h,l.levels.launch,l.ride].join(",");o!==v&&(o=v,c=am(l,{angle:u,aim:f,power:h}).filter(_=>_.z>1.2&&_.z<19.5));let g=0,p=0;for(const _ of c){if(_.z-p<1.04||g>=32)continue;p=_.z;const b=.081+_.z*.0028;a.makeScale(b,b,b).setPosition(_.x,_.y,-_.z),e.setMatrixAt(g++,a)}e.count=g,e.instanceMatrix.needsUpdate=!0},dispose(){r.geometry.dispose(),r.material.map.dispose(),r.material.dispose(),e.geometry.dispose(),e.material.dispose(),e.dispose()}}}function zM(i,e){const t=e.quality==="low",n=i.getContext("webgl2",{antialias:t,alpha:!1,powerPreference:"high-performance"});if(!n)throw new Error("WebGL 2 is unavailable");const s=Ly(i,n,e),{scene:r}=s,a=FM(e),o=a.camera,c=Iw(s,e),l=qw(r,e),u=gM(r,e),f=[c,l,u,OM(r),oM(r,e),TM(r,e),IM(r,e)],h=u.model,d=new Fr;let m,v,g=0,p=0,_,b=0,x=0;function T(){if(x++%20)return;let N=0;r.traverse(()=>N++),N!==b&&(b=N,s.warm(o))}const E=Math.min(window.devicePixelRatio||1,t?1:1.65),R=performance.now();let S=!1,w=0,y=E,C=0,I=0;function O(N){const{run:D,dt:F,phase:z,angle:P,aim:B}=N,V=z==="ready"||z==="charging",Y=Math.max(1,i.clientWidth),K=Math.max(1,i.clientHeight);F>.035?(C++,I=0,C>=6&&(y=Math.max(Math.min(.64,E),y*(F>.078?.68:.87)),C=0)):F<.021&&(C=Math.max(0,C-1),++I>=120&&(y=Math.min(E,y*1.12),I=0));const W=z==="flight"?y:E;if((w!==W||Y!==m||K!==v)&&(m=Y,v=K,w=W,s.resize(Y,K,W),o.aspect=Y/K),a.update(N),N.camera=o,N.disc=h,_!==D&&(_=D,g=0,p=kM(P)),V)d.copy(l.hold(N,h));else{l.follow(N);const J=Eo(D.time,0,.16);h.position.set(D.x,D.y,-D.z).lerp(d,1-J),g=Fi(g,zi(-D.vx*.032,-.62,.62),10,F),p=Fi(p,zi(pd(D.vy,Math.max(7,D.vz))*.56,-.76,.63),12,F),h.rotation.set(p,-pd(D.vx,Math.max(14,D.vz))*.42,g,"YXZ")}for(const J of f)J.update(N);u.follow(N),V&&T(),s.render(o,e.reduced||D.warp?0:N.surge),!S&&(c.settled(Bt(D.depth))||performance.now()-R>6e3)&&(S=!0,i.dataset.shown="")}return{draw:O,info(){const{calls:N,triangles:D}=s.gpu.info.render;return{calls:N,triangles:D,settled:F=>c.settled(F)}},dispose(){for(const N of f.reverse())N.dispose();s.dispose()}}}const hi=(i,e,t)=>Math.min(t,Math.max(e,i)),pi=i=>Math.round(i).toLocaleString("en-US"),BM=()=>Math.floor(Math.random()*4294967296),gd=(i,e)=>pi(i)+" "+e+(i===1?"":"s"),il='<svg viewBox="0 0 46 42" class="fr-ring" aria-hidden="true"><g fill="none" transform="rotate(25 22 21)" stroke-width="9"><ellipse cx="22" cy="21" rx="12" ry="16" stroke="#361655"/><ellipse cx="22" cy="21" rx="12" ry="16" stroke="#ff6739" stroke-width="6"/><ellipse cx="21" cy="20" rx="12" ry="16" stroke="#ffef67" stroke-width="3"/></g><path fill="white" d="M36 0l2 7 7 2-7 2-2 6-2-6-7-2 7-2z"/></svg>',$t=(i,e,t="",n="")=>`<button type="button" data-fr="${i}" class="fr-btn ${t}" ${n}>${e}</button>`,po=(i,e,t)=>$t(i,mt(e,22),"fr-round",`aria-label="${t}" title="${t}"`),vd={bomb:"POP!",trampoline:"BOING!",rocket:"SWOOSH!",rockets:"AFTERBURN!",charge:"SHOCKWAVE!",spring:"SECOND WIND!",save:"CHAIN SAVED!",dive:"SLAM!"},mo=i=>`<kbd>${i}</kbd>`,go=(i,e,t)=>`<div class="fr-stat"><small>${i}</small><strong data-stat="${t}">${e}</strong></div>`;function GM(i){const{root:e,save:t,commit:n}=i,s=t.settings,r=s.units==="m",a=$=>$<1e7?pi($):mi($),o=$=>r?a($)+" m":a($/.3048)+" ft",c=$=>r?a($*3.6)+" km/h":a($/.44704)+" mph",l=rn(t),u=document.querySelector("#dialog"),f=new AbortController,h=($,le,Ae)=>$.addEventListener(le,Ae,{signal:f.signal});e.innerHTML=`<section class="fr" aria-label="Disc Golf Frenzy">
 <canvas class="fr-field" aria-label="Pull the disc back, then flick forward to throw. Or hold Throw and release."></canvas>
 <canvas class="fr-trace" aria-hidden="true"></canvas>
 <div class="fr-interface"></div><div class="fr-shouts" aria-live="polite"></div></section>`;const d=e.firstElementChild,m=$=>d.querySelector($),v=m(".fr-field"),g=m(".fr-trace"),p=m(".fr-interface"),_=m(".fr-shouts"),b=zM(v,s),x=Vm(s),T=new Set,E=new Map;let R,S,w,y,C,I,O,N,D=0,F=0,z=0,P=!1,B=!1,V=0,Y=21,K=.8,W=!1,J=null,me=0,G=null,Q=null,ce=0,ve=0,be=!1,Re=0,We=-1,k,se,re,ne=0,oe=0,Z=0,fe=!1,pe=performance.now(),Se={};const Ee={};function L($,le){const Ae=Se[$];Ae&&Ee[$]!==le&&(Ee[$]=le,Ae.textContent=le)}function M(){return`<div class="fr-tools">${po("audio",s.muted?"VolumeX":"Volume2",s.muted?"Unmute":"Mute")}${R==="flight"?po("pause","Pause","Pause"):po("help","CircleHelp","How to play")}${R==="flight"?"":po("settings","Settings","Settings")}</div>`}function q(){const $=(Ae,nt)=>Ae!==null&&nt>=Ae,le=ps.some(({id:Ae})=>$(Ao(Ae,l.levels[Ae]),l.bank))||Kn.some(({id:Ae,price:nt})=>!l.owned.includes(Ae)&&$(nt,l.bank))||ur.some(({id:Ae})=>$(bf(Ae,l.powers[Ae]),l.gems))||l.slots<vf&&$(xf(l.slots),l.gems);return $t("garage",mt("Wrench",22)+" Garage"+(le?"<i>!</i>":""),"fr-aqua fr-shop")}const ee=()=>`<div class="fr-bank" title="Coins">${Dr}<strong>${mi(l.bank)}</strong></div>
     <div class="fr-bank" title="Gems">${Vs}<strong>${mi(l.gems)}</strong></div>`;function de(){const[$]=[...ps.map(({id:Ae,name:nt})=>({name:nt,cost:Ao(Ae,l.levels[Ae])})),...Kn.filter(({id:Ae})=>!l.owned.includes(Ae)).map(({name:Ae,price:nt})=>({name:Ae,cost:nt}))].filter(({cost:Ae})=>Ae!==null).sort((Ae,nt)=>Ae.cost-nt.cost);if(!$)return"";const le=Math.min(1,l.bank/$.cost);return`<div class="fr-goal"><span>${le<1?`${mi($.cost-l.bank)} coins to ${$.name}`:`You can afford ${$.name}!`}</span><div><i style="width:${le*100}%"></i></div></div>`}function ae(){return'<h1 class="fr-title"><img src="./logo.webp" alt="Disc Golf Frenzy" draggable="false"></h1>'}function Oe(){return`<div class="fr-top">
     ${ae()}
     <div class="fr-side">${ee()}${M()}</div>
   </div>
   <div class="fr-prepare">
    ${q()}
    <div class="fr-launch-box">
     <div class="fr-guide" data-stat="message">Pull back and flick</div>
     ${$t("launch",'<span data-stat="fire">THROW!</span>'+mo("Space"),"fr-gold fr-launch",'aria-label="Hold and release to throw"')}
     <div class="fr-charge"><span></span><i></i></div>
    </div>
    <div class="fr-best">${go("Best",o(l.best.distance),"best")}
      <div class="fr-loft">${$t("lower",mt("Minus",18),"fr-round",'aria-label="Throw lower"')}<small data-stat="sight"></small>${$t("higher",mt("Plus",18),"fr-round",'aria-label="Throw higher"')}</div>
    </div>
   </div>`}const Me=["KeyE","KeyQ","KeyR"],Ue=()=>Object.keys(S.powers).map(Wi).filter($=>$.active);function Fe(){return`<div class="fr-top fr-air">
     <div class="fr-count">${il}<strong data-stat="rings">0</strong><div class="fr-chain" hidden><b data-stat="combo"></b><i></i></div></div>
     <div class="fr-run-range"><strong data-stat="distance"></strong><small data-stat="speed"></small></div>
     <div class="fr-side"><div class="fr-bank">${Dr}<strong data-stat="coins"></strong></div>${S.powers.warp?`<div class="fr-bank" title="Gems">${Vs}<strong data-stat="gems"></strong></div>`:""}${M()}</div>
   </div>
   <div class="fr-warp" hidden><strong data-stat="jump"></strong><b data-stat="range"></b><span data-stat="trick"></span></div>
   <div class="fr-drive">
     <div class="fr-steer">
       ${$t("left",mt("ChevronLeft",36),"",'aria-label="Steer left"')}
       ${$t("right",mt("ChevronRight",36),"",'aria-label="Steer right"')}
     </div>
     <div class="fr-thrust">
       ${Ue().map(({id:$,name:le},Ae)=>$t("use-"+$,`${mt(Wi($).icon,24)}<span data-stat="use-${$}"></span>${mo(Me[Ae].slice(3))}`,"fr-purple fr-use",`aria-label="Use ${le}"`)).join("")}
       ${$t("slam",mt("ArrowDown",28)+'<span data-stat="slam">Slam</span>'+mo("S"),"fr-pink fr-slam")}
       ${$t("boost",mt("Zap",25)+"<span>Boost</span>"+mo("Space")+'<div class="fr-fuel"><i></i></div>',"fr-aqua fr-boost")}
     </div>
   </div>`}function xe($){const le=Math.max(Bt($),Bt(Or(l.best.distance))),Ae=sn[Bt($)+1];return`<div class="fr-journey"><p>You reached <b>${sn[Bt($)].name}</b>${Ae?` · Next: <b>${le>Bt($)?Ae.name:"???"}</b> at ${o(Ae.feet*.3048)}`:""}</p>
      <div style="--at:${Math.min(1,$/dn)}">${sn.map((nt,Qe)=>`<i class="${Qe<=$?"on":Qe<=le?"seen":""}"></i>`).join("")}</div></div>`}function Le(){const le=Bt(S.depth)>Bt(Or(k)),Ae=nt=>w.records.includes(nt)?"<i>NEW BEST</i>":"";return`<div class="fr-top">${ae()}<div class="fr-side">${ee()}${M()}</div></div>
     <div class="fr-results"><section class="fr-bill">
       <div class="fr-finish">${le?"NEW LAND!":w.records.length?"NEW RECORD!":"NICE THROW!"}</div>
       <h2 data-stat="reach">${o(S.distance)} ${Ae("distance")}</h2>
       ${xe(S.depth)}
       <div class="fr-totals">
          <div>${mt("Trophy",23)}${go("Score",pi(S.score),"score")}${Ae("score")}</div>
          <div>${il}${go("Hoops",pi(S.hoops),"hoops")}${Ae("hoops")}</div>
          <div>${mt("Zap",25)}${go("Best chain","×"+S.maxCombo,"chain")}${Ae("combo")}</div>
       </div>
       <div class="fr-details">${S.time.toFixed(1)} s · ${S.jumps?gd(S.jumps,"wormhole")+" · "+c(S.peakSpeed)+" top speed":gd(S.bounces,"bounce")+" · "+o(S.peak)+" peak"}</div>
       <div class="fr-earned"><span>${Dr} +${mi(w.earned)}</span>${w.gems?`<span class="gem">${Vs} +${pi(w.gems)}</span>`:""}</div>
       ${de()}
       <div class="fr-again">${$t("again",mt("RotateCcw")+" Same track","fr-light",'title="Same track"')}${$t("new",mt("Disc3",24)+" Throw again","fr-gold")}</div>
       ${q()}
     </section></div>`}function He(){d.dataset.phase=R,re=_m(t),p.innerHTML=R==="over"?Le():R==="flight"?Fe():Oe(),Se=Object.fromEntries([...p.querySelectorAll("[data-stat]")].map($=>[$.dataset.stat,$]));for(const $ of Object.keys(Ee))delete Ee[$];if(R==="flight"){Se.chain=m(".fr-chain"),Se.chainTime=m(".fr-chain i"),Se.fuel=m(".fr-fuel i"),Se.warp=m(".fr-warp"),Se.slamBtn=m(".fr-slam"),Se.boostBtn=m(".fr-boost");for(const{id:$}of Ue())Se["btn-"+$]=m(`[data-fr=use-${$}]`)}else R!=="over"&&(Se.chargeFill=m(".fr-charge span"),ze(V,Y));Ce()}function ze($,le){V=hi($,-16,16),Y=hi(le,8,46),L("sight",`Loft ${Math.round(Y)}° · Aim ${Math.round(V)}°`)}function Ce(){if(R==="charging"||R==="ready"){const le=Math.round(K*100);Se.chargeFill.style.width=le+"%",L("fire",R==="charging"?le>=98?"PERFECT!":le+"%":"THROW!");return}if(R!=="flight")return;L("rings",pi(S.hoops)),L("coins",pi(S.coins)),L("distance",o(S.distance));const $=S.warp;Se.distance.classList.toggle("long",S.distance>30479.9),L("speed",c(S.speed)),Se.warp.hidden=!$,$&&(L("jump",$.type==="supernova"?"Supernova! ×1.5":"Wormhole!"),L("range",sn[Bt(S.depth)].name),L("trick",$.extra?"Slingshot! +50%":$.progress>.73?"Back to the track!":pf($.progress)?"Boost now! +50%":"Hold boost for +50%"),Se.warp.classList.toggle("hit",!!$.extra)),Se.chain.hidden=S.combo<2,L("combo","×"+S.combo),Se.chainTime.style.transform="scaleX("+hi(S.comboTime/4,0,1)+")",L("gems",pi(S.gems));for(const{id:le}of Ue()){const Ae=Se["btn-"+le],nt=le==="warp"&&(S.gate||$),Qe=sl(S.jumps),Ct=le==="warp"?rl(S)&&S.gems>=Qe:S.uses[le]>0&&!S.gate&&!$;L("use-"+le,le!=="warp"?"×"+S.uses[le]:nt?"···":Qe+(mf(S.wormholes+S.jumps)===1?" ×1.5":"")),Ae.classList.toggle("empty",!Ct),Ae.classList.toggle("on",!!nt||le==="rockets"&&S.rocket>0)}Se.slamBtn.classList.toggle("empty",!!$||!S.diveReady),Se.boostBtn.classList.toggle("empty",!$&&S.fuel<=0),Se.boostBtn.classList.toggle("on",S.boosting||!!$?.extra),Se.slamBtn.classList.toggle("on",S.diving),L("slam",S.diveReady||S.diving?"Slam":S.diveCooldown?S.diveCooldown.toFixed(1)+"s":"Slam"),Se.fuel.style.transform="scaleX("+S.fuel/100+")"}function Ve($,le="",Ae="hoop"){const nt=document.createElement("div");nt.className="fr-pop "+Ae,nt.style.setProperty("--at",Z++%2===0?"28%":"72%");const Qe=document.createElement("b");if(Qe.textContent=$,nt.append(Qe),le){const Ct=document.createElement("span");Ct.textContent=le,nt.append(Ct)}for(nt.dataset.until=D+.87,_.append(nt);_.children.length>1;)_.firstChild.remove()}function H(){for(;z<S.events.length;){const le=S.events[z++],Ae=le.type==="box"?le.extra:le.type,nt=le.points?"+"+pi(le.points):"";Ae==="hoop"?le.combo>=3&&le.combo%3===0&&Ve(le.combo+" IN A ROW!",nt,Ae):Ae==="gem"?Ve("GEM!","+1",Ae):Ae==="bounce"&&le.extra?Ve(le.extra==="skip"?"SKIP SHOT!":"REBOUND!",nt,"slam"):vd[Ae]&&Ae!=="dive"&&Ve(vd[Ae],nt,Ae),["hoop","bomb","rocket","gate","gem","box","trampoline","rockets","charge","spring"].includes(le.type)&&(oe=D+.17)}const $=Bt(S.depth);if($!==se){se=$;const le=$>Bt(Or(k));S.warp||Ve(sn[$].name,le?"NEW LAND DISCOVERED!":"","zone"),le&&(oe=D+.5)}else!S.warp&&!fe&&k>0&&S.distance>k&&(fe=!0,Ve("NEW BEST!",o(S.distance),"zone"));d.classList.toggle("fr-warping",!!S.warp),d.classList.toggle("fr-hot",D<oe||S.boosting||!!S.gate)}function _e($){if(!(!S.powers[$]||S.gate||S.warp)){if($==="warp"){const le=sl(S.jumps);if(S.gems<le)return Ve("NOT ENOUGH GEMS",`${S.gems} of ${le}`,"gem");if(!rl(S))return Ve("NOT YET","Fly a little farther","gem")}else if(!S.uses[$])return Ve("ALL USED UP","","gem");J=$}}function Te(){E.clear(),T.clear(),be=W=!1,J=G=null,g.hidden=!0,ne=0,ce=ve=0,O=null,Q=null}function Ie($=!0){Te(),R="ready",$&&(y=BM(),V=0,Y=21),K=.8,k=l.best.distance,S=ec({seed:y,...tc(t),angle:Y,aim:V,power:K,flick:me}),w=null,se=z=F=Z=oe=0,fe=!1,d.classList.remove("fr-hot","fr-warping"),_.replaceChildren(),He()}function ge($){R!=="ready"||P||u.open||(R="charging",d.dataset.phase=R,N=performance.now(),O=$,Ce())}function he(){const $=(performance.now()-N)/1e3;return $<.56?.8+.2*$/.56:$<.8?1:.74+.26*Math.cos(($-.8)*Math.PI*1.28)}function ke(){R==="charging"&&(R="ready",d.dataset.phase=R,K=.8,O=G=null,g.hidden=!0,Ce())}function Xe($){if(!(R!=="charging"||$!==O||P||u.open)){if(me=0,$!=="swing")K=he();else{const le=Hm(G);if(!le)return ke();K=Math.max(.35,le.power),me=le.releaseKind==="Flick"?hi((le.spinFactor-.8)/.4,0,1):0,V=hi(V+le.timing*9,-16,16)}S=ec({seed:y,...tc(t),angle:Y,aim:V,power:K,flick:me}),Te(),R="flight",me>.85&&Ve("CLEAN FLICK!","","zone"),F=0,pe=performance.now(),He()}}function ht(){R="over",w=Rm(t,S),n(),Te(),d.classList.remove("fr-hot","fr-warping"),_.replaceChildren(),He()}function ot(){n(),R==="ready"&&(S=ec({seed:y,...tc(t),angle:Y,aim:V,power:K,flick:me})),He()}function An(){const $=R==="flight",le=i.modal($?"Run paused":"How to play",`
     <div class="fr-info">
       <p><b>One throw. Go as far as you can.</b> Grab the disc, pull back for power and flick forward. A straight, fast flick adds speed. You can also hold Throw or Space and let go at full charge. Arrow keys set loft and aim.</p>
       <p>${il}<span><b>Chain the hoops.</b> Steer with the arrows, A/D or a drag. Each hoop refills fuel. Miss one and the chain resets.</span></p>
       <p>${mt("Zap",36)}<span><b>Hold Boost</b> or Space to climb. Press <b>Slam</b> or S to dive for a rebound. Land on bounce pads and poppers, and fly through blue swooshes.</span></p>
       <p>${Dr}<span><b>Coins</b> buy discs and upgrades. Rarer discs multiply every coin you earn.</span></p>
       <p>${Vs}<span><b>Gems</b> are very rare. They unlock styles and powers like wormholes. Some powers get a button in flight (E, Q or R).</span></p>
       <small>Gamepad · Left stick aims and steers. A throws and boosts. B slams. Y, X and RB use powers. Start pauses.</small>
     </div>
     <div class="dialog-footer">${$?$t("exit","Give up","fr-light"):""}${$t("resume",$?"Resume":"Got it","fr-gold")}</div>`);le.querySelector("[data-fr=resume]").onclick=i.close;const Ae=le.querySelector("[data-fr=exit]");Ae&&(Ae.onclick=()=>{i.close(),Ie(!1)})}function bn(){const $=(Qe,Ct)=>`<label>${Ct}<input type="range" min="0" max="100" step="5" data-set="${Qe}" value="${s[Qe]*100}"></label>`,le=(Qe,Ct,ni)=>`<label>${Ct}<select data-set="${Qe}">${ni.map(([ii,A])=>`<option value="${ii}" ${s[Qe]===ii?"selected":""}>${A}</option>`).join("")}</select></label>`,Ae=(Qe,Ct)=>`<label>${Ct}<input type="checkbox" data-set="${Qe}" ${s[Qe]?"checked":""}></label>`,nt=i.modal("Settings",`<div class="fr-settings">
        ${$("music","Music")}${$("sfx","Sound effects")}
        ${le("units","Distance",[["ft","Feet"],["m","Meters"]])}
        ${le("quality","Graphics",[["high","High"],["low","Low"]])}
        ${Ae("reduced","Reduce motion")}
        <small>Distance and graphics change the next time you open the game.</small>
      </div>
      <div class="dialog-footer">${$t("resume","Done","fr-gold")}</div>`);nt.querySelector("[data-fr=resume]").onclick=i.close;for(const Qe of nt.querySelectorAll("[data-set]"))Qe.onchange=()=>{const{set:Ct}=Qe.dataset;s[Ct]=Qe.type==="checkbox"?Qe.checked:Qe.type==="range"?Qe.value/100:Qe.value,i.applySettings(),n()}}function Ti($="help"){P||u.open||(ke(),Te(),P=!0,x.pause(),nu("pause"),$==="garage"?zm(i,ot):$==="settings"?bn():An())}h(u,"close",()=>{!P||u.open||B||(P=!1,Te(),pe=performance.now(),nu("arcade"))});function ti(){s.muted=!s.muted,Vp(s),n();const $=m("[data-fr=audio]");$.innerHTML=mt(s.muted?"VolumeX":"Volume2",22),$.title=s.muted?"Unmute":"Mute",$.setAttribute("aria-label",$.title)}function vr($){switch($){case"help":case"pause":case"garage":case"settings":Ti($);break;case"audio":ti();break;case"again":Ie(!1);break;case"new":Ie();break}}h(d,"click",$=>{const le=$.target.closest("[data-fr]")?.dataset.fr;!le||P||u.open||(le==="launch"&&$.detail===0?(ge("assist"),Xe("assist")):le==="slam"&&$.detail===0?W=!0:le.startsWith("use-")?_e(le.slice(4)):le==="lower"||le==="higher"?ze(V,Y+(le==="higher"?3:-3)):le==="boost"&&$.detail===0?ne=S.time+.1:vr(le))}),h(d,"pointerdown",$=>{if($.button!==0||P||u.open)return;const le=$.target.closest("[data-fr]")?.dataset.fr,Ae=$.pointerId;$.target===v&&R==="ready"&&!G?(G=Bm($.clientX,$.clientY,$.timeStamp,v.clientHeight,.8),G.id=Ae,v.setPointerCapture(Ae),ge("swing"),g.hidden=!1,uu(g,G)):$.target===v&&!Q&&R==="flight"?(Q={id:Ae,x:$.clientX,steer:0},v.setPointerCapture(Ae)):["launch","left","right","boost","slam"].includes(le)&&($.target.closest("button").setPointerCapture(Ae),E.set(Ae,le),le==="launch"&&ge(Ae),le==="slam"&&(W=!0),le==="boost"&&(ne=S.time+.1))}),h(d,"pointermove",$=>{if(G?.id===$.pointerId){for(const le of $.getCoalescedEvents?.()??[$])fu(G,le.clientX,le.clientY,le.timeStamp);K=Math.max(.35,G.power),uu(g,G)}Q?.id===$.pointerId&&(Q.steer=hi(($.clientX-Q.x)/Math.min(92,v.clientWidth*.16),-1,1))});for(const $ of["pointerup","pointercancel","lostpointercapture"])h(d,$,le=>{const Ae=le.pointerId;Ae===Q?.id&&(Q=null),Ae===G?.id&&($==="pointerup"?(fu(G,le.clientX,le.clientY,le.timeStamp),Xe("swing")):ke(),g.hidden=!0,G=null),E.delete(Ae),O===Ae&&($==="pointerup"?Xe(Ae):ke())});const _a=new Set(["Space","Enter","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","KeyA","KeyD","KeyS","KeyW","KeyR","KeyG","KeyE","KeyQ","Escape","ShiftLeft","ShiftRight"]);h(window,"keydown",$=>{if($.altKey||$.ctrlKey||$.metaKey||u.open||P||!_a.has($.code)||$.target.matches("button:focus-visible")&&$.code==="Enter"||$.target.matches("input")&&$.code.startsWith("Arrow")||($.preventDefault(),$.repeat))return;const le=$.code;if(T.add(le),R==="flight"&&["Space","KeyW","ArrowUp"].includes(le)&&(ne=S.time+.1),le==="Escape")R==="charging"?ke():R==="flight"&&Ti();else if(R==="over"&&["Space","Enter","KeyR"].includes(le))Ie(le!=="KeyR");else if(R!=="flight"&&le==="KeyG")Ti("garage");else if(le==="Enter"||le==="Space")ge(le);else if(R==="flight"&&["KeyS","ShiftLeft","ShiftRight","ArrowDown"].includes(le))W=!0;else if(R==="flight"&&Me.includes(le)){const Ae=Ue()[Me.indexOf(le)];Ae&&_e(Ae.id)}}),h(window,"keyup",$=>{T.delete($.code),Xe($.code)});function vs(){ke(),Te(),R==="flight"&&!P&&Ti()}h(window,"blur",vs),h(document,"visibilitychange",()=>{document.hidden&&vs()}),h(v,"webglcontextlost",$=>{$.preventDefault(),vs(),i.toast("Graphics interrupted. Reload to restart Frenzy.")});function bs(){try{I=Array.from(navigator.getGamepads?.()||[]).find(Qe=>Qe?.mapping==="standard")}catch{I=null}if(!I){O==="pad"&&ke(),We=-1,ce=ve=0,be=!1;return}let $=0;for(let Qe=0;Qe<16;Qe++)I.buttons[Qe]?.pressed&&($|=1<<Qe);const le=I.index===We?$&~Re:0,Ae=Re&~$;if(Re=$,We=I.index,u.open||P){le&514?i.close():le&1&&u.querySelector("[data-fr=resume]")?.click();return}const nt=Qe=>Math.abs(Qe)>.19?Qe:0;if(ce=nt(I.axes[0])||+!!($&32768)-+!!($&16384),ve=-nt(I.axes[1]),le&512)return Ti();if(R==="over"&&le&3){Ie(!!(le&1));return}le&1&&ge("pad"),Ae&1&&Xe("pad"),be=!!($&1),R==="flight"&&le&2&&(W=!0),R==="flight"&&[8,4,32].forEach((Qe,Ct)=>{const ni=le&Qe&&Ue()[Ct];ni&&_e(ni.id)})}const Ei=(...$)=>$.some(le=>T.has(le));function Xi($){if(B)return;const le=hi(($-pe)/1e3,0,.12);if(pe=$,bs(),!P&&!u.open){D+=le;const Ae=Array.from(E.values()),nt=Ei("KeyA","ArrowLeft")||Ae.includes("left"),Qe=Ei("KeyD","ArrowRight")||Ae.includes("right"),Ct=hi(Number(Qe)-Number(nt)+ce+(Q?.steer||0),-1,1);if(R==="flight"){const ii=Ei("Space","KeyW","ArrowUp")||Ae.includes("boost")||be;for(F+=le;F>=At&&!S.done;)Ad(S,{steer:Ct,boost:ii||S.time<ne,dive:W,use:J}),W=!1,J=null,F-=At;H(),S.done&&ht()}else if(R!=="over"){const ii=Number(Ei("KeyW","ArrowUp"))-Number(Ei("KeyS","ArrowDown"))+ve;(Ct||ii)&&ze(V+Ct*le*22,Y+ii*le*28),R==="charging"&&!G&&(K=he())}for(;_.firstChild&&+_.firstChild.dataset.until<=D;)_.firstChild.remove();Ce();const ni={run:S,dt:le,clock:D,phase:R,angle:Y,aim:V,power:K,...re,draw:G?G.draw:R==="charging"?hi((K-.35)/.65,0,1):0,snap:G?.snap??0,objects:S.objects};x.update(ni),b.draw(ni)}C=requestAnimationFrame(Xi)}return Ie(),C=requestAnimationFrame(Xi),()=>{B=!0,f.abort(),cancelAnimationFrame(C),x.dispose(),b.dispose()}}export{GM as playArcade};
