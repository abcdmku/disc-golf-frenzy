import{i as mt,f as Ip,s as Gf,u as Np}from"./index-DktroQaJ.js";const an=[{id:"course",name:"Home Course",feet:0},{id:"forest",name:"Deep Forest",feet:2e3},{id:"canyon",name:"Red Canyon",feet:1e4},{id:"glacier",name:"The Glacier",feet:5e4},{id:"volcano",name:"Fire Mountain",feet:25e4},{id:"storm",name:"Storm Coast",feet:1e6},{id:"clouds",name:"Above the Clouds",feet:5e6},{id:"orbit",name:"Leaving Earth",feet:25e6},{id:"belt",name:"Asteroid Run",feet:15e7},{id:"nebula",name:"The Nebula",feet:1e9},{id:"fourth",name:"The 4th Dimension",feet:1e10},{id:"singularity",name:"The Singularity",feet:2e11}],Mn=an.length-1,Br=850,td=.3048,It=i=>Math.min(Mn,Math.max(0,Math.floor(i)));function Up(i){const e=It(i),t=an[e].feet,n=i-e;if(!e)return an[1].feet*n;const s=e===Mn?8:an[e+1].feet/t;return t*s**n}const kp=i=>Up(i)*td;function Lr(i){const e=Math.max(0,i/td);let t=Mn;for(;t&&an[t].feet>e;)t--;if(!t)return e/an[1].feet;const n=t===Mn?8:an[t+1].feet/an[t].feet;return t+Math.log(e/an[t].feet)/Math.log(n)}const nd=[0,.3,.4,.5,.6,.7,.8,.9,1],Fp=i=>Math.min(nd.length-1,Math.max(0,Math.trunc(i)||0)),id=(i,e=0)=>nd[Fp(i)]*.6**e,Ql=i=>i>=.32&&i<=.73,jc=i=>2**i,Op=180,zp=34,Vf=8,ef=i=>Vf-i%Vf;function Xc(i){return!!i.powers.warp&&!i.gate&&!i.warp&&!i.grounded&&!i.done&&i.time>.7&&i.vz>9&&i.z>=i.nextGate}function Bp(i){const e=jc(i.jumps);if(!Xc(i)||i.gems<e)return!1;i.gems-=e,i.gemsSpent+=e,i.gate={x:Math.max(-7,Math.min(7,i.x+i.vx*.3)),y:Math.max(6,Math.min(13,i.y+1)),z:i.z+zp,from:i.z,time:i.time},i.diving=i.boosting=!1;for(const t of i.objects)Math.abs(t.z-i.gate.z)<11&&(t.hit=!0);return e}function Hp(i){const e=i.gate;i.vz=Math.max(i.vz,34);const t=Math.max(1/120,(e.z-i.z)/i.vz),n=Math.min(1,.05+((i.z-e.from)/(e.z-e.from))**2);i.vx+=((e.x-i.x)/t-i.vx)*n,i.vy+=((e.y-i.y)/t-i.vy)*n}function Gp(i){const e=i.powers.warp,t=ef(i.wormholes+i.jumps)===1?"supernova":"wormhole";return i.warp={progress:0,elapsed:0,duration:i.jumps===0?1.65:1.4,type:t,tier:e,skip:id(e,i.jumps)*(t==="supernova"?1.5:1),extra:0,boostAt:null},i.gate=null,i.jumps++,i.nextGate=i.z+Op,i.boosting=!1,t}const Wf=i=>i*i*(3-2*i);function Vp(i,e,t){const n=i.warp;n.elapsed+=e;const s=Math.min(1,n.elapsed/n.duration);n.progress=s,t&&n.boostAt===null&&Ql(s)&&(n.boostAt=s,n.extra=n.skip*.5,i.slingshots++);const r=n.boostAt===null?0:(s-n.boostAt)/(1-n.boostAt),a=i.z*i.rate/Br+i.warpDepth+n.skip*Wf(s)+n.extra*Wf(r);return s<1||(i.warpDepth+=n.skip+n.extra,i.warp=null,i.vz=Math.min(i.speedLimit,i.vz+2+n.tier*.32+(n.extra?3:0)),i.vx*=.3,i.vy=Math.min(4,6-i.y*.36),i.fuel=Math.min(100,i.fuel+(n.extra?10:4))),a}function qc(i){const e=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296;for(let t=0;t<4;t++)e();return e}const Wp=[[[0,8],[4,11,-7,9],[7,12,-6,7],[3,8]],[[0,7],[4,6,-6,11],[3,5.5,-7,13],[-2,6]],[[0,7],[4,8,-5,15],[1,10,-6,17],[-3,9]],[[0,8],[2,12,-6,6],[3,16,-5,7],[1,12]],[[0,8],[-4,9,6,13],[0,8,8,15],[4,6]],[[0,8],[2,7,4,18],[5,7,6,21],[4,8]]],$c=i=>i()<.5?-1:1;function jf(i,e){const t=Math.floor(e/4),n=e%4,s=qc(i^Math.imul(t,2654435761)),r=$c(s);if(!t)return[{x:0,y:8,r:4.3},{x:r*(1+s()),y:9,r:4.2},{x:r*(2.2+s()),y:10,r:4.2},{x:r*1.6,y:10,r:4.3}][n];const a=Math.floor(e*zs/300)%3,o=Math.floor(qc(i^Math.imul(Math.floor(t/3)+1,668265261))()*3),c=(t+o)%3+(s()<.5?0:3),[l,f,u,h]=Wp[c][n],d=a===2?1.4:0,g=(s()+n/2)%1<.42;return{x:r*l||0,y:f+d,r:f<=6?3.6:3.9+s()*.5,wing:u===void 0||!g?null:[r*u,h+d]}}const zs=36,zo=17,jp=.002;function Xp(i,e,t){const n=qc(e^Math.imul(t+1,2246822507)),s=t*zs,r=jf(e,t),a=t?jf(e,t-1):{x:0,y:3.6},o=[],c=(l,f,u,h,d)=>o.push({type:l,x:f,y:u,z:s+h,r:d,row:t,hit:!1});if(c("hoop",r.x,r.y,zo,r.r),r.wing&&c("hoop",...r.wing,zo,3.7),t===2||t===3)for(const l of t===2?[-1,13.5]:[-8,6.5])c("trampoline",$c(n)*.6,1.2,l,3.2);else if(t){const l=$c(n),f=-2+n()*4;if(t>5&&n()<jp){const u=-Math.sign(r.x+a.x||l);c("gem",u*(4.5+n()*3.5),6.5+n()*4.5,f,2)}else if(t===1||n()<.56){const u=t===1||n()<.5,h=l*(t===1?1.5:1.8+n()*6.5);c(u?"trampoline":"bomb",h,u?1.2:2.1,f,u?2.9:2.5)}else{const u=n()<.6,h=u?(r.x+a.x)*.5:l*(5+n()*4),d=u?Math.max(8,(r.y+a.y)*.5+1):8+n()*7;c("rocket",h,d,f,2.3)}}if(t&&n()<.5){const[l,f]=r.wing&&n()<.5?r.wing:[r.x,r.y];for(const u of[4.5,7.5,10.5]){const h=(u+zs-zo)/zs,d=a.x+(l-a.x)*h,g=a.y+(f-a.y)*h+Math.sin(Math.PI*h);o.some(v=>Math.hypot(d-v.x,g-v.y,u+s-v.z)<v.r+1.05)||c("coin",d,g,u,1)}}o.sort((l,f)=>l.z-f.z),o.forEach((l,f)=>{l.id=t*16+f+1,i.push(l)})}function sd(i){const e=i.objects??=[],t=i.z-24;let n=Math.max(i.nextRow??0,Math.floor(t/zs));for(;n*zs<=i.z+195;)Xp(e,i.seed,n++);i.nextRow=n;let s=0;for(;s<e.length&&e[s].z<t;)s++;return s&&e.splice(0,s),e}const Xn=[{id:"basic",name:"Basic",rarity:"Common",price:0,coins:1,stats:{speed:5,glide:5,bounce:5,steer:5},description:"Plain white plastic. Everyone starts here.",color:"#dfe8f5"},{id:"swirl",name:"Swirl",rarity:"Common",price:500,coins:1.1,stats:{speed:5,glide:5,bounce:8,steer:5},description:"Two plastics poured together. Lively off the deck.",color:"#ff6a2e"},{id:"dye",name:"Tie-Dye",rarity:"Uncommon",price:1500,coins:1.2,stats:{speed:5,glide:8,bounce:5,steer:6},description:"Hand-dyed and light, so it floats.",color:"#ff5fb0"},{id:"glow",name:"Glow",rarity:"Uncommon",price:5e3,coins:1.35,stats:{speed:6,glide:6,bounce:6,steer:8},description:"Soft glow plastic that answers quickly.",color:"#4dffa0"},{id:"carbon",name:"Carbon",rarity:"Rare",price:12e3,coins:1.5,stats:{speed:7,glide:4,bounce:10,steer:6},description:"Woven carbon. Stiff, quick and bouncy.",color:"#ff7a33"},{id:"ice",name:"Ice",rarity:"Rare",price:3e4,coins:1.75,stats:{speed:9,glide:5,bounce:6,steer:6},description:"Clear, cold and very fast.",color:"#8fe4ff"},{id:"chrome",name:"Chrome",rarity:"Epic",price:75e3,coins:2,stats:{speed:7,glide:9,bounce:5,steer:8},description:"A flying mirror with a long glide.",color:"#d5e6ff"},{id:"holo",name:"Hologram",rarity:"Epic",price:2e5,coins:2.5,stats:{speed:7,glide:7,bounce:8,steer:7},description:"Shifts colour as it turns.",color:"#b58cff"},{id:"gold",name:"Gold",rarity:"Legendary",price:5e5,coins:3,stats:{speed:8,glide:7,bounce:7,steer:10},description:"Solid gold, perfectly balanced.",color:"#ffc83d"},{id:"magma",name:"Magma",rarity:"Legendary",price:125e4,coins:3.5,stats:{speed:10,glide:5,bounce:10,steer:7},description:"A crust of rock over something molten.",color:"#ff5a1f"},{id:"galaxy",name:"Galaxy",rarity:"Mythic",price:3e6,coins:4.25,stats:{speed:9,glide:10,bounce:7,steer:8},description:"Stars turning deep inside the plate.",color:"#8a6bff"},{id:"eclipse",name:"Eclipse",rarity:"Secret",price:1e7,coins:5,stats:{speed:10,glide:10,bounce:10,steer:10},description:"A black sun with its edge on fire.",color:"#ff9a3d"}],qp={stock:"basic",donut:"swirl",vinyl:"dye",pizza:"glow",tire:"carbon",saw:"ice",ufo:"chrome",gold:"holo",shark:"gold",meteor:"magma",halo:"galaxy",void:"eclipse"},Hr={Common:"#c3cad9",Uncommon:"#56dd6b",Rare:"#3ea6ff",Epic:"#b25cff",Legendary:"#ffb51f",Mythic:"#ff4d6d",Limited:"#27e0d0",Secret:"#ff7af6",Signature:"#7df9ff"},rd=i=>Xn.find(e=>e.id===i)??Xn[0],sr=[{id:"warp",icon:"Orbit",name:"Warp Drive",rarity:"Signature",active:!0,prices:[5,15,30,60,100,160,240,350],description:"Spend a gem in flight to open a wormhole.",color:"#a04dff"},{id:"rockets",icon:"Flame",name:"Afterburn",rarity:"Rare",active:!0,prices:[25,50,100],description:"Burn hard for two seconds.",levels:["1 burn a run","2 burns a run","3 burns a run"],color:"#ff5a3c"},{id:"charge",icon:"Waves",name:"Shockwave",rarity:"Uncommon",active:!0,prices:[15,35,70],description:"A blast that kicks you back into the sky.",levels:["1 blast a run","2 blasts a run","3 blasts a run"],color:"#ffb02e"},{id:"wings",icon:"Feather",name:"Featherweight",rarity:"Common",prices:[10,25,50],description:"Fall slower and carry farther.",levels:["12% slower fall","24% slower fall","36% slower fall"],color:"#4de3ff"},{id:"spring",icon:"ChevronsUp",name:"Second Wind",rarity:"Epic",prices:[40,80,140],description:"Springs you back up when you would have stopped.",levels:["1 rescue a run","1 big rescue","2 big rescues"],color:"#5dffa6"},{id:"wingmen",icon:"CircleDot",name:"Wingmen",rarity:"Rare",prices:[25,50,100],description:"Two small discs fly beside you and widen your reach.",levels:["Small reach","Medium reach","Huge reach"],color:"#ff86d3"},{id:"gyro",icon:"RefreshCw",name:"Steady Spin",rarity:"Uncommon",prices:[15,35,70],description:"Keeps your chain alive when you miss a hoop.",levels:["1 save a run","2 saves a run","3 saves a run"],color:"#7f9bff"},{id:"lucky",icon:"Coins",name:"Payday",rarity:"Legendary",prices:[60,120,200],description:"Every run pays extra coins.",levels:["+20% coins","+35% coins","+50% coins"],color:"#ffe14a"}],ad=[30,90],Ui=i=>sr.find(e=>e.id===i),$p=[{gems:50,robux:49},{gems:160,robux:129},{gems:450,robux:299},{gems:1200,robux:699}],Tt=1/120,la=Math.PI/180,od=.65,Xf=13,Ht=(i,e,t)=>Math.max(e,Math.min(i,t)),Yt=i=>i*i,Sr={launch:40,bounce:10,boost:10,magnet:10},Kp=i=>1+.11*i,Yp=(i,e)=>Ht(Math.trunc(i||0),0,e),fa=i=>i<=Tt+1e-9?0:i-Tt,cd=i=>i.levels.bounce+(i.stats.bounce-5)*.8;function ld({levels:i,stats:e,flick:t},n,s,r){r=Ht(r,0,1),n=Ht(n,8,46),s=Ht(s,-16,16);const a=(32.7+i.launch*.32+(e.speed-5)*1.1)*(.65+.35*r)*(1+.06*Ht(t,0,1)),o=a*Math.cos(n*la);return{power:r,angle:n,aim:s,x:0,y:3.6,z:0,vx:o*Math.sin(s*la),vy:a*Math.sin(n*la),vz:o*Math.cos(s*la)}}function Bo({seed:i=1,levels:e={},powers:t={},ride:n="basic",angle:s=21,aim:r=0,power:a=1,flick:o=0,gems:c=0,wormholes:l=0}={}){e=Object.fromEntries(Object.entries(Sr).map(([d,g])=>[d,Yp(e[d],g)]));const{id:f,stats:u}=rd(n);t=Object.fromEntries(sr.filter(d=>t[d.id]>0).map(d=>[d.id,Ht(Math.trunc(t[d.id]),1,d.prices.length)]));const h={seed:i>>>0,ride:f,stats:u,levels:e,powers:t,uses:{rockets:t.rockets??0,charge:t.charge??0,spring:t.spring?Math.max(1,t.spring-1):0,gyro:t.gyro??0},useHeld:null,flick:o,...ld({levels:e,stats:u,flick:o},s,r,a),rate:Kp(e.launch),depth:0,warpDepth:0,speed:0,speedLimit:60+e.launch*.4+(u.speed-5),warp:null,jumps:0,slingshots:0,distance:0,peakSpeed:0,warpSpeed:0,gems:c,wormholes:l,gemsFound:0,gemsSpent:0,gate:null,nextGate:0,tick:0,time:0,done:!1,grounded:!1,score:0,bonus:0,hoops:0,combo:0,maxCombo:0,comboTime:0,coins:0,peak:3.6,bounces:0,hot:!0,fuel:100,boosting:!1,diving:!1,diveReady:!0,diveHeld:!1,diveCooldown:0,rocket:0,boostSound:0,objects:[],events:[]};return sd(h),h}function Jp(i,{angle:e=i.angle,aim:t=i.aim,power:n=i.power}={}){const s={...i,...ld(i,e,t,n),time:0,tick:0,events:[],objects:[],nextRow:1/0,warp:null,gate:null,done:!1,grounded:!1,diving:!1,rocket:0},r=[];for(;s.z<26&&s.time<2&&(s.tick%5===0&&r.push({x:s.x,y:s.y,z:s.z}),fd(s),!(s.bounces>i.bounces)););return r}function mn(i,e,t=0,n,s){i.bonus+=t,i.events.push({type:e,x:i.x,y:i.y,z:i.z,time:i.time,combo:i.combo,points:t,objectId:n?.id,extra:s})}function Zp(i,e){const{type:t}=e;mn(i,t,125,e);const n=(s,r)=>{i.hot=!1,i.diving=!1,i.grounded=!1,i.vy=Math.max(i.vy+2,s),i.vz=Math.max(i.vz,14)+r};switch(t){case"bomb":n(17.5,9);break;case"trampoline":n(21+.225*cd(i),6);break;case"rocket":i.rocket=1.1,i.fuel=Math.min(100,i.fuel+8),n(6,7);break;case"gem":i.gems++,i.gemsFound++,i.fuel=Math.min(100,i.fuel+20);break}}function Qp(i,e){i.hoops++,i.combo++,i.maxCombo=Math.max(i.combo,i.maxCombo),i.comboTime=4,i.diveCooldown=0,i.fuel=Math.min(100,i.fuel+11),i.vz+=2.6,i.diving||(i.vy+=Math.min(4,Math.max(0,3-i.vy*.16))),i.grounded&&(i.grounded=!1,i.vy=9),mn(i,"hoop",200+100*Math.min(9,i.combo-1),e)}function em(i,e,t,n){const s=i.x-e,r=i.y-t,a=i.z-n,o=Yt(s)+Yt(r)+Yt(a);for(const c of i.objects){if(c.hit||c.z<n-12||c.z>i.z+12)continue;if(c.type==="hoop"){if(c.z<=n||c.z>i.z)continue;const g=(c.z-n)/a,v=e+g*s,m=t+g*r,p=b=>Yt(b.x-v)+Yt(b.y-m)<=Yt(b.r+.12+.5*(i.powers.wingmen??0));let x=p(c)?c:null;if(c.hit=!0,c.row!=null)for(const b of i.objects)b.hit||b.type!=="hoop"||b.row!==c.row||(b.hit=!0,!x&&p(b)&&(x=b));if(x)Qp(i,x);else{if(i.gate)continue;i.combo>1&&i.uses.gyro>0?(i.uses.gyro--,i.comboTime=4,mn(i,"save",0,c)):(i.combo=i.comboTime=0,mn(i,"miss",0,c))}continue}const l=Ht(((c.x-e)*s+(c.y-t)*r+(c.z-n)*a)/(o||1),0,1),f=c.type==="coin",u=f||c.type==="gem",d=.8+(i.levels.magnet*(f?.325:u?.2:0)+(i.powers.wingmen??0)*.45);Yt(e+l*s-c.x)+Yt(t+l*r-c.y)+Yt(n+l*a-c.z)>Yt(c.r+d)||(c.hit=!0,f?(i.coins++,mn(i,"coin",20,c)):Zp(i,c))}}function tm(i,e,t,n){const s=i.time<.8&&Math.abs(e)<.01,r=(16+(i.stats.steer-5)*.7+Ht((i.vz-30)*.2,0,6))*Ht(i.vz/13,0,1);i.vx+=(e*r-i.vx)*(s?.008:.058),n&&!i.diveHeld&&i.diveReady&&(i.diving=!0,i.diveReady=!1,i.diveCooldown=3.2,i.vy=-28,mn(i,"dive")),i.diveHeld=!!n,i.boosting=!!t&&i.fuel>(i.grounded?6:0)&&!i.diving,i.boosting&&(i.boostSound||mn(i,"boost"),i.boostSound=.32,i.fuel=Math.max(0,i.fuel-Tt*42/(1+i.levels.boost*.04)),i.vz+=Tt*(9+i.levels.boost*.2),i.grounded&&(i.grounded=!1,i.fuel-=5,i.vz=Math.max(8,i.vz),i.vy=4),i.vy+=Tt*(25+.55*i.levels.boost)*Ht((16-i.vy)/9,0,1))}function nm(i,e){if(i.grounded||i.diving||Math.abs(e)>.12||!i.levels.magnet)return;const t=.04*i.levels.magnet;let n,s=1/0;for(const r of i.objects){const a=r.z-i.z;if(r.hit||r.type!=="hoop"||a<=0||a>16)continue;const o=Yt(r.x-i.x)+Yt(r.y-i.y);o>Yt(r.r+1.5+t*4)||o+a*4>=s||(n=r,s=o+a*4)}n&&(i.vx+=Ht(n.x-i.x,-5,5)*t*Tt*24,i.boosting||(i.vy+=Ht(n.y-i.y,-4,4)*t*Tt*4.5))}function im(i,e){if(e==="warp"){const t=Bp(i);t&&mn(i,"gate",0,void 0,t);return}!i.uses[e]||i.gate||e!=="rockets"&&e!=="charge"||(i.uses[e]--,i.diving=i.grounded=!1,e==="rockets"?(i.rocket=2,i.vy=Math.max(i.vy,5)):(i.vy=Math.max(i.vy+2,19),i.vz=Math.max(i.vz,16)+8),mn(i,e,100))}function sm(i){i.uses.spring--,i.grounded=!1,i.vy=12+2*i.powers.spring,i.vz=Math.max(i.vz,17+3*i.powers.spring),i.fuel=Math.min(100,i.fuel+25),mn(i,"spring",100)}function rm(i){const e=cd(i);if(i.y=od,i.grounded||i.vy>0)return;const t=i.diving,n=-i.vy,s=i.hot&&i.vz>15;i.hot=i.diving=!1,t?(i.vy=14.5+e*.14,i.vz*=Math.min(1,.82+.016*e)):s?(i.vy=Math.max(n*.8,20+e*.25),i.vz+=3):(i.vy=n*(.53+.0125*e),i.vz*=Math.min(.96,.76+.0125*e)),i.vy<2.7||i.vz<7?(i.grounded=!0,i.vy=0):(i.bounces++,mn(i,"bounce",t?75:s?50:0,void 0,t?"slam":s?"skip":void 0))}function qf(i,e){const t=kp(e);i.speed=Math.max(0,(t-i.distance)/Tt),i.peakSpeed=Math.max(i.peakSpeed,i.speed),i.depth=e,i.distance=t}function fd(i,{steer:e=0,boost:t=!1,dive:n=!1,use:s=null}={}){if(i.done)return i;const{x:r,y:a,z:o}=i;if(i.time=++i.tick*Tt,i.warp)return qf(i,Vp(i,Tt,t)),i;if(i.diveCooldown=fa(i.diveCooldown),i.boostSound=fa(i.boostSound),i.rocket=fa(i.rocket),i.comboTime=fa(i.comboTime),i.comboTime||(i.combo=0),e=Ht(e,-1,1),s&&s!==i.useHeld&&im(i,s),i.useHeld=s,i.gate?Hp(i):(tm(i,e,t,n),nm(i,e)),!i.gate)if(i.grounded)i.vz=Math.max(0,i.vz-Tt*16);else{const l=Ht(Yt(i.vz/32),0,1.5)*(1.35+(i.stats.glide-5)*.3),f=i.vy<0&&!i.diving?1-.12*(i.powers.wings??0):1;i.vy-=(14-l)*f*Tt,i.rocket&&(i.vz+=Tt*16,i.diving||(i.vy+=Tt*17)),i.y>23&&(i.vy-=Tt*((i.y-23)*4.5+Math.max(i.vy,0)*1.9));const u=Math.max(0,i.z-80)/(140+2.4*i.levels.launch),h=.026*i.vz+.0011*Yt(i.vz)+u;i.vz-=Tt*h*Ht((i.vz-5)/8,0,1)}return i.vz=Ht(i.vz,0,i.speedLimit),i.vy=Ht(i.vy,-35,24),i.x+=i.vx*Tt,Math.abs(i.x)>Xf&&(i.x=Math.sign(i.x)*Xf,i.vx*=-.25),i.y+=i.vy*Tt,i.z+=i.vz*Tt,em(i,r,a,o),i.vz=Math.min(i.speedLimit,i.vz),i.vy=Math.min(24,i.vy),i.y<=od&&rm(i),qf(i,i.z*i.rate/Br+i.warpDepth),i.gate&&i.z>=i.gate.z&&mn(i,"warp",500*i.powers.warp,void 0,Gp(i)),i.peak=Math.max(i.peak,i.y),i.score=Math.floor(i.z)+i.bonus,i.diveReady=!i.diveCooldown&&!i.diving&&!i.grounded&&i.y>1.1&&i.vz>11,i.grounded&&i.vz<3&&i.uses.spring>0&&sm(i),i.grounded&&i.vz<=0?(i.done=!0,i.vx=i.vy=i.vz=0,i.boosting=i.diveReady=!1,mn(i,"finish")):sd(i),i}const js={disc:[{id:"neon",name:"Neon Grid",rarity:"Rare",gems:40,color:"#2ff3ff",text:"Live wires under clear plastic."},{id:"lava",name:"Lava Lamp",rarity:"Rare",gems:60,color:"#ff7a3c",text:"Slow blobs that never stop rising."},{id:"clock",name:"Clockwork",rarity:"Epic",gems:110,color:"#f2c14e",text:"Brass gears turning under glass."},{id:"glass",name:"Cathedral",rarity:"Epic",gems:140,color:"#ff5fae",text:"Lit stained glass."},{id:"glitch",name:"Glitch",rarity:"Legendary",gems:220,color:"#7dff5a",text:"Not fully loaded. Never will be."},{id:"eye",name:"The Watcher",rarity:"Mythic",gems:400,color:"#c04bff",text:"It looks where you look."}],trail:[{id:"ribbon",name:"Ribbons",rarity:"Common",gems:0,color:"#dfe8ff",text:"Two clean lines."},{id:"pixel",name:"Pixel Dust",rarity:"Uncommon",gems:20,color:"#5dffa6",text:"Chunky blocks that pop."},{id:"bubble",name:"Bubbles",rarity:"Uncommon",gems:25,color:"#8fe4ff",text:"They wobble, then burst."},{id:"fire",name:"Burnout",rarity:"Rare",gems:50,color:"#ff7a1c",text:"Real heat behind you."},{id:"bolt",name:"Live Wire",rarity:"Epic",gems:90,color:"#7fb8ff",text:"Lightning that keeps missing."},{id:"ink",name:"Ink",rarity:"Epic",gems:120,color:"#5a3cff",text:"Colour bleeding through water."},{id:"prism",name:"Prism",rarity:"Legendary",gems:200,color:"#ff6ff0",text:"Splits light into every colour."},{id:"echo",name:"Time Echo",rarity:"Mythic",gems:350,color:"#ffffff",text:"The disc you were a moment ago."}],aura:[{id:"none",name:"No aura",rarity:"Common",gems:0,color:"#8a93ad",text:"Just the disc."},{id:"halo",name:"Halo Rings",rarity:"Uncommon",gems:25,color:"#ffe27a",text:"Three rings that never agree."},{id:"moons",name:"Pocket Moons",rarity:"Rare",gems:55,color:"#cfd8ea",text:"Your own tiny orbit."},{id:"static",name:"Static",rarity:"Epic",gems:100,color:"#6fc3ff",text:"Arcs that jump around the rim."},{id:"petals",name:"Blade Bloom",rarity:"Legendary",gems:190,color:"#ff5f8f",text:"Opens wider the faster you go."},{id:"gravity",name:"Event Horizon",rarity:"Mythic",gems:380,color:"#a44dff",text:"Light falls in and forgets to leave."}],impact:[{id:"spark",name:"Sparks",rarity:"Common",gems:0,color:"#ffe27a",text:"The classic."},{id:"paint",name:"Paint Bomb",rarity:"Uncommon",gems:25,color:"#ff4fa3",text:"Every hoop gets splattered."},{id:"blocks",name:"Brick Break",rarity:"Rare",gems:50,color:"#4dd3ff",text:"Shatters into cubes."},{id:"works",name:"Fireworks",rarity:"Epic",gems:100,color:"#ffb02e",text:"A finale at every hoop."},{id:"implode",name:"Collapse",rarity:"Legendary",gems:210,color:"#8a5cff",text:"Everything rushes in first."}]},ud=Object.keys(js),hd={disc:null,trail:"ribbon",aura:"none",impact:"spark"},tf=(i,e)=>js[i]?.find(t=>t.id===e),ua=(i,e,t)=>Array.from({length:t},(n,s)=>{const r=i*e**s,a=10**Math.max(1,Math.floor(Math.log10(r))-1);return Math.round(r/a)*a}),dd={launch:ua(150,1.45,Sr.launch),bounce:ua(200,2.9,Sr.bounce),boost:ua(200,2.9,Sr.boost),magnet:ua(150,2.9,Sr.magnet)},os=[{id:"launch",icon:"Gauge",name:"Throw Power",description:"Leave your hand faster and cover more ground."},{id:"bounce",icon:"MoveVertical",name:"Bounce",description:"Rebound higher and keep more speed."},{id:"boost",icon:"Zap",name:"Boost",description:"More thrust for less fuel."},{id:"magnet",icon:"Magnet",name:"Magnet",description:"Pull in loot and drift toward hoops."}].map(i=>({...i,maxLevel:dd[i.id].length})),nf=ad.length+1,At=i=>Number.isSafeInteger(i)&&i>=0,Us=i=>!!i&&typeof i=="object"&&!Array.isArray(i),Kc=i=>Number.isFinite(i)&&i>=0&&i<=Number.MAX_SAFE_INTEGER;function am(i){if(Us(i.levels)){for(const{id:e}of os)At(i.levels[e])&&i.levels[e]<=5&&(i.levels[e]*=2);At(i.levels.drive)&&i.levels.drive>0&&(i.powers={warp:i.levels.drive},i.attached=["warp"]),delete i.levels.drive}At(i.bank)&&At(i.bank*5)&&(i.bank*=5),At(i.spent)&&At(i.spent*5)&&(i.spent*=5),i.rev=2}function om(i){const e=t=>qp[t]??t;Array.isArray(i.owned)&&(i.owned=i.owned.map(e)),i.skin=e(i.skin),At(i.cores)&&(i.gems=i.cores),delete i.cores,i.club=gd(i.best?.distance),Us(i.levels)&&At(i.levels.launch)&&(i.levels.launch*=2),i.rev=3}function on(i){Us(i.arcade)||(i.arcade={});const e=i.arcade;e.rev||am(e),e.rev===2&&om(e);for(const o of["runs","bank","gems","spent","wormholes","club"])At(e[o])||(e[o]=0);At(e.bank+e.spent)||(e.spent=0),Us(e.best)||(e.best={});for(const o of["score","hoops","combo"])At(e.best[o])||(e.best[o]=0);Kc(e.best.distance)||(e.best.distance=0),Us(e.levels)||(e.levels={});for(const{id:o,maxLevel:c}of os)(!At(e.levels[o])||e.levels[o]>c)&&(e.levels[o]=0);Us(e.powers)||(e.powers={});for(const{id:o,prices:c}of sr)(!At(e.powers[o])||e.powers[o]>c.length)&&(e.powers[o]=0);(!At(e.slots)||e.slots<1||e.slots>nf)&&(e.slots=1);const t=(o,c)=>[...new Set(Array.isArray(o)?o.filter(c):[])],n=t(e.attached,o=>e.powers[o]>0&&!!Ui(o)).slice(0,e.slots);(!Array.isArray(e.attached)||n.join()!==e.attached.join())&&(e.attached=n);const s=t(["basic",...Array.isArray(e.owned)?e.owned:[]],o=>Xn.some(c=>c.id===o));(!Array.isArray(e.owned)||s.join()!==e.owned.join())&&(e.owned=s),e.owned.includes(e.skin)||(e.skin="basic");const{styles:r,worn:a}=e;e.styles={},e.worn={};for(const o of ud){const c=Array.isArray(r?.[o])?r[o]:[],l=js[o].filter(f=>!f.gems).map(f=>f.id);e.styles[o]=t([...l,...c],f=>!!tf(o,f)),e.worn[o]=e.styles[o].includes(a?.[o])?a[o]:hd[o]}return e}function Ho(i){const e=on(i);return{ride:e.skin,levels:{...e.levels},powers:Object.fromEntries(e.attached.map(t=>[t,e.powers[t]])),gems:e.gems,wormholes:e.wormholes}}const pd=(i,e)=>At(e)?i[e]??null:null,bo=(i,e)=>os.some(t=>t.id===i)?pd(dd[i],e):null,sf=(i,e)=>{const t=Ui(i);return t?pd(t.prices,e):null},rf=i=>ad[i-1]??null;function md(i,e){return e===null||i.bank<e?!1:(i.bank-=e,i.spent+=e,!0)}function af(i,e){return e===null||i.gems<e?!1:(i.gems-=e,!0)}function cm(i,e){const t=on(i);return md(t,bo(e,t.levels[e]))?(t.levels[e]++,!0):!1}function lm(i,e){const t=Xn.find(s=>s.id===e);if(!t)return!1;const n=on(i);if(!n.owned.includes(e)){if(!md(n,t.price))return!1;n.owned.push(e)}return n.skin=e,!0}function fm(i,e,t){if(!ud.includes(e))return!1;const n=on(i);if(t!==hd[e]&&!n.styles[e].includes(t)){const s=tf(e,t);if(!s||!af(n,s.gems))return!1;n.styles[e].push(t)}return n.worn[e]=t,!0}function um(i){const{skin:e,worn:t}=on(i),{disc:n,...s}=t;return{skin:n??e,flair:s}}function hm(i,e){const t=on(i);return!Ui(e)||!af(t,sf(e,t.powers[e]))?!1:(t.powers[e]++,t.powers[e]===1&&t.attached.length<t.slots&&t.attached.push(e),!0)}function dm(i,e){const t=on(i);if(!Ui(e)||!t.powers[e])return!1;const n=t.attached.indexOf(e);return n>=0?t.attached.splice(n,1):(t.attached.length>=t.slots&&t.attached.shift(),t.attached.push(e)),!0}function pm(i){const e=on(i);return af(e,rf(e.slots))?(e.slots++,!0):!1}function mm(i){const e=on(i);for(const t of Object.keys(e))delete e[t];return e.rev=3,on(i)}const gm=[0,1,3,4,5,6,8,10,12,15,20,50],gd=i=>It(Lr(i||0));function vm(i,e){const t=on(i);return!At(e)||!At(t.gems+e)?!1:(t.gems+=e,!0)}const bm=i=>1.7**Lr(i),$f=new WeakSet;function xm(i,e){const t={earned:0,gems:0,records:[]};if(e?.done!==!0||$f.has(e)||!Kc(e.z)||e.z===0)return t;const{score:n,hoops:s,maxCombo:r,coins:a,jumps:o=0,gemsFound:c=0,gemsSpent:l=0}=e,f=e.distance??e.z,u=e.powers?.lucky??0;if(!Kc(f)||![n,s,r,a,o,c,l,u].every(At)||u>3)return t;const h=20+2*a+Math.floor(e.z/10)+6*s+2*r,d=(u?1.05+.15*u:1)*rd(e.ride).coins,g=Math.round(h*bm(f)*d),v=on(i),m=Math.max(v.club,gd(f)),p=gm.slice(v.club+1,m+1).reduce((_,E)=>_+E,0),x=v.gems+c-l+p;if(!At(v.bank+v.spent+g)||!At(x)||!At(v.runs+1))return t;$f.add(e),v.runs++,v.bank+=g,v.gems=x,v.club=m,v.wormholes+=o;const b=[];for(const[_,E]of Object.entries({score:n,distance:f,hoops:s,combo:r}))E>v.best[_]&&(v.best[_]=E,b.push(_));return{earned:g,gems:c+p,records:b}}const pi=i=>Math.round(i).toLocaleString("en-US");function hi(i){if(i<1e4)return pi(i);const e=Math.min(4,Math.floor(Math.log10(i)/3)),t=i/1e3**e,n=t<10?100:t<100?10:1;return Math.floor(t*n+1e-9)/n+"KMBT"[e-1]}const Er='<svg class="fr-bolt" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="21" r="17" fill="#ef7d06" stroke="#2b144a" stroke-width="3"/><circle cx="20" cy="19" r="16" fill="#ffcb21" stroke="#fff285" stroke-width="2"/><path fill="#ff9305" d="M8 25A13 13 0 0 0 32 14Z"/><path d="M18 6h11l-7 10h7L13 33l4-11H10Z" stroke-width="2" stroke-linejoin="round" stroke="#8d4307" fill="#fff599"/></svg>',ks='<svg class="fr-gem" viewBox="0 0 40 40" aria-hidden="true" stroke="#2b144a" stroke-width="2.600" stroke-linejoin="round"><path d="M10 7h20l8 11-18 17L2 18z" fill="#b83bff"/><path d="M10 7h20l-5 11H15z" fill="#f0b3ff" stroke="none"/><path d="M10 7L2 18h13z" fill="#d97bff" stroke="none"/><path d="M15 18h10l-5 17z" fill="#9320ea" stroke="none"/><path d="M10 7h20l8 11-18 17L2 18zM2 18h36" fill="none"/></svg>',xo=i=>`${Er}${hi(i)}<span class="sr-only"> coins</span>`,Gr=i=>`${ks}${hi(i)}<span class="sr-only"> Gems</span>`,_m="./",Yc=i=>`<img src="${_m}arcade/${i}.webp" alt="" draggable="false" loading="lazy">`,vd=(i,e)=>`<div class="fg-pips" aria-hidden="true">${Array.from({length:e},(t,n)=>`<i class="${n<i?"on":""}"></i>`).join("")}</div>`,of=i=>`<span class="fg-rarity" data-rarity="${i}" style="--tier:${Hr[i]}">${i}</span>`,Co=(i,e,t,n="")=>`<button class="fg-buy ${t?"":"short"}" ${i} ${t?"":'aria-disabled="true"'} ${n}>${e}</button>`,ym=[["speed","Speed"],["glide","Glide"],["bounce","Bounce"],["steer","Steering"]];function Mm(i,e){const t=r=>Yc("discs/"+r),n=i.owned.includes(e.id),s=i.skin===e.id?`<button class="fg-buy owned" disabled>${mt("Check",18)} In your hand</button>`:n?'<button class="fg-buy" data-throw>Throw this</button>':Co("data-throw",xo(e.price),i.bank>=e.price);return`<div class="fg-stage" style="--tier:${Hr[e.rarity]}">
    <div class="fg-stage-art">${t(e.id)}</div>
    <div class="fg-stage-info">
      ${of(e.rarity)}
      <h3>${e.name}</h3>
      <p>${e.description}</p>
      <strong class="fg-multiplier">×${e.coins} coins</strong>
      <dl>${ym.map(([r,a])=>`<div><dt>${a}</dt><dd aria-label="${e.stats[r]} out of 10"><i style="width:${e.stats[r]*10}%"></i></dd></div>`).join("")}</dl>
      ${s}
    </div>
  </div>
  <div class="fg-discs" role="group" aria-label="Discs">${Xn.map(r=>{const a=i.owned.includes(r.id);return`<button data-disc="${r.id}" aria-pressed="${r.id===e.id}" class="${a?"mine":""}" style="--tier:${Hr[r.rarity]}" aria-label="${r.name}, ${r.rarity}, ${i.skin===r.id?"in your hand":a?"owned":pi(r.price)+" coins"}">
      ${t(r.id)}<span>${i.skin===r.id?mt("Check",15):a?"Owned":xo(r.price)}</span>
    </button>`}).join("")}</div>`}function wm(i){return`<div class="fg-list">${os.map(({id:e,name:t,description:n,maxLevel:s,icon:r})=>{const a=i.levels[e],o=bo(e,a);return`<article class="fg-row">
      <div class="fg-icon">${mt(r,34)}</div>
      <div class="fg-text"><h3>${t}</h3><p>${n}</p>${vd(a,s)}</div>
      ${o===null?`<button class="fg-buy owned" disabled>${mt("Check",16)} Max</button>`:Co(`data-upgrade="${e}"`,xo(o),i.bank>=o,`aria-label="Upgrade ${t}, ${pi(o)} coins"`)}
    </article>`}).join("")}</div>`}function Sm(i){const e=rf(i.slots),t=Array.from({length:nf},(s,r)=>{const a=Ui(i.attached[r]);return a?`<button class="fg-slot full" data-attach="${a.id}" aria-label="Remove ${a.name}">${mt(a.icon,26)}<span>${a.name}</span></button>`:r<i.slots?`<div class="fg-slot">${mt("Plus",22)}<span>Empty slot</span></div>`:r===i.slots?`<button class="fg-slot locked ${i.gems>=e?"":"short"}" data-slot ${i.gems>=e?"":'aria-disabled="true"'}>${mt("Lock",20)}<span>${Gr(e)}</span></button>`:`<div class="fg-slot locked">${mt("Lock",20)}<span>Locked</span></div>`}),n=(s,r)=>s.id==="warp"?`Skips ${Math.round(id(r)*100)}% of a land`:s.levels[r-1];return`<div class="fg-slots" role="group" aria-label="Equipped powers">${t.join("")}</div>
  <div class="fg-list two">${sr.map(s=>{const{id:r,name:a,rarity:o,description:c,prices:l,icon:f}=s,u=i.powers[r],h=sf(r,u),d=i.attached.includes(r);return`<article class="fg-row ${u?"":"new"}" style="--tier:${Hr[o]}">
      <div class="fg-icon">${mt(f,34)}</div>
      <div class="fg-text">
        <h3>${a}</h3>${of(o)}
        <p>${c}${r==="warp"&&u?` Supernova in ${ef(i.wormholes)}.`:""}</p>
        <p class="fg-effect">${u?n(s,u):""}${u&&h!==null?" → ":""}${h===null?"":n(s,u+1)}</p>
        ${vd(u,l.length)}
      </div>
      <div class="fg-actions">
        ${u?`<button class="fg-clip" data-attach="${r}" aria-pressed="${d}">${d?"Remove":"Equip"}</button>`:""}
        ${h===null?`<button class="fg-buy owned" disabled>${mt("Check",16)} Max</button>`:Co(`data-power="${r}"`,Gr(h),i.gems>=h,`aria-label="${u?"Upgrade":"Unlock"} ${a}, ${h} Gems"`)}
      </div>
    </article>`}).join("")}</div>`}const Kf=[["disc","Discs"],["trail","Trails"],["aura","Auras"],["impact","Impacts"]],Em={id:null,name:"Your own disc",gems:0,color:"#c3cad9",text:"No look on top."},Jc={...js,disc:[Em,...js.disc]},Go=(i,e)=>Jc[i].find(t=>t.id===e);function Tm(i,e,t){const n=({id:o})=>e==="disc"?Yc("discs/"+(o??i.skin)):Yc(`styles/${e}-${o}`).replace("<img",'<img class="scene"'),s=({id:o})=>o===null||i.styles[e].includes(o),r=({rarity:o,color:c})=>`style="--tier:${Hr[o]??c}"`,a=i.worn[e]===t.id?`<button class="fg-buy owned" disabled>${mt("Check",18)} Equipped</button>`:s(t)?`<button class="fg-buy" data-wear aria-label="Equip ${t.name}">Equip</button>`:Co("data-wear",Gr(t.gems),i.gems>=t.gems,`aria-label="Buy ${t.name}, ${t.gems} gems"`);return`<div class="fg-kinds" role="group" aria-label="Kinds of style">${Kf.map(([o,c])=>`<button data-kind="${o}" aria-pressed="${o===e}">${c}</button>`).join("")}</div>
  <div class="fg-stage" ${r(t)}>
    <div class="fg-stage-art">${n(t)}</div>
    <div class="fg-stage-info">
      ${t.rarity?of(t.rarity):""}
      <h3>${t.name}</h3>
      <p>${t.text}</p>
      ${a}
    </div>
  </div>
  <div class="fg-discs fg-styles" style="--count:${Jc[e].length}" role="group" aria-label="${Kf.find(([o])=>o===e)[1]}">${Jc[e].map(o=>{const c=i.worn[e]===o.id,l=c?"equipped":s(o)?"owned":pi(o.gems)+" gems";return`<button data-style="${o.id??""}" aria-pressed="${o===t}" ${r(o)} aria-label="${[o.name,o.rarity,l].filter(Boolean).join(", ")}">
      ${n(o)}<span>${c?mt("Check",15):s(o)?"Owned":Gr(o.gems)}</span>
    </button>`}).join("")}</div>`}function Am(){return`<p class="fg-test"><b>Test shop.</b> No real money. In the Roblox game these cost Robux. Here they're free, so you can try powers and styles.</p>
  <div class="fg-packs">${$p.map(({gems:i,robux:e})=>`<button data-pack="${i}" aria-label="Add ${i} gems for testing">
      <span class="fg-pile">${ks}</span><strong>${pi(i)}</strong><span class="fg-price">R$ ${e}</span>
    </button>`).join("")}</div>`}const Rm=[["discs","Disc3","Discs"],["upgrades","Gauge","Upgrades"],["powers","Orbit","Powers"],["styles","Sparkles","Style"],["gems","Gem","Gems"]],Cm={discs:"Rarer discs multiply every coin a run earns.",upgrades:"Upgrades work with every disc.",powers:"Gems are very rare on the track. Each new land you reach pays some too.",styles:"Styles only change how things look, never how far you throw.",gems:""};function Pm(i,e,t="discs"){const n=on(i.save),s=i.modal("Garage",'<section class="fg-garage"></section>'),r=s.querySelector(".fg-garage"),a=s.ownerDocument.createElement("span");a.className="fg-balance",s.querySelector(".dialog-header h2").after(a);const o=d=>i.save.settings.units==="m"?hi(Math.round(d))+" m":hi(Math.round(d/.3048))+" ft";let c=Xn.find(d=>d.id===n.skin),l="disc",f=Go(l,n.worn[l]);function u(d,g=""){a.innerHTML=`<span>${xo(n.bank)}</span><span>${Gr(n.gems)}</span>`;const v={discs:()=>Mm(n,c),upgrades:()=>wm(n),powers:()=>Sm(n),styles:()=>Tm(n,l,f),gems:Am},{best:m}=n;if(r.innerHTML=`
      <div class="fg-tabs" role="group" aria-label="Garage sections">${Rm.map(([x,b,_])=>`<button data-garage-tab="${x}" aria-pressed="${t===x}">${mt(b,20)} ${_}</button>`).join("")}</div>
      ${v[t]()}
      <p role="status" class="fg-caption ${g?"fg-success":""}">${g||Cm[t]}</p>
      <p class="fg-totals">Best ${o(m.distance)} · ${pi(m.hoops)} hoops · ×${pi(m.combo)} chain · ${pi(n.runs)} ${n.runs===1?"run":"runs"}
        ${n.runs?"<button data-garage-reset>Start over</button>":""}</p>`,!d)return;const p=r.querySelector(d)??r.querySelector("[aria-pressed=true]");p.focus({preventScroll:!0}),p.scrollIntoView({block:"nearest"})}function h(d,g,v){d&&(i.sound("xp"),e(),u(g,v))}return r.onclick=d=>{const g=d.target.closest("button");if(!g||g.disabled)return;const{garageTab:v,disc:m,upgrade:p,power:x,attach:b,pack:_}=g.dataset,E=tf("disc",n.worn.disc);if(v)t=v,u(`[data-garage-tab="${t}"]`);else if(m)c=Xn.find(T=>T.id===m),u(`[data-disc="${m}"]`);else if(g.dataset.kind)l=g.dataset.kind,f=Go(l,n.worn[l]),u(`[data-kind="${l}"]`);else if("style"in g.dataset)f=Go(l,g.dataset.style||null),u(`[data-style="${f.id??""}"]`);else if(g.getAttribute("aria-disabled"))u(null,t==="discs"||t==="upgrades"?"Not enough coins yet. Keep throwing!":"Not enough gems yet.");else if("wear"in g.dataset)h(fm(i.save,l,f.id),`[data-style="${f.id??""}"]`,`${f.name} equipped!`);else if("throw"in g.dataset)h(lm(i.save,c.id),`[data-disc="${c.id}"]`,`${c.name} is in your hand${E?`, with the ${E.name} look`:""}!`);else if(p){const{name:T}=os.find(A=>A.id===p);h(cm(i.save,p),`[data-upgrade="${p}"]`,`${T} is now level ${n.levels[p]}!`)}else if(x){const{name:T}=Ui(x),A=hm(i.save,x),S=n.attached.includes(x);h(A,`[data-power="${x}"]`,n.powers[x]>1?`${T} is now level ${n.powers[x]}!`:`${T} unlocked${S?" and equipped!":". Equip it to use it."}`)}else _?h(vm(i.save,+_),`[data-pack="${_}"]`,`Added ${pi(+_)} gems.`):b?h(dm(i.save,b),`[data-attach="${b}"]`):"slot"in g.dataset?h(pm(i.save),".fg-slot","New slot open!"):"garageReset"in g.dataset&&i.confirm("Start over?","<p>This clears your coins, gems, discs, upgrades, power-ups, styles and records.</p>",()=>{mm(i.save),e(),i.toast("Fresh start. Good luck!")},"Start over")},u(),s}const Xs=(i,e,t)=>Math.max(e,Math.min(t,i)),Dr=i=>Xs(i,0,1);function Lm(i,e,t,n,s){const r=Xs(Math.min(n*.235,n-e-19),48,225);return{x:i,y:e,time:t,target:s,length:r,draw:0,snap:0,power:s,peak:{x:i,y:e,time:t},drift:0,samples:[{x:i,y:e,time:t}]}}function Yf(i,e,t,n){if(n<i.samples.at(-1).time)return;const s={x:e,y:t,time:n},r=i.samples.at(-1);(r.x!==e||r.y!==t)&&i.samples.push(s),t>i.peak.y&&(i.peak=s);const a=i.peak.y-i.y,o=i.peak.y-t,c=a>Math.max(9,i.length*.085);i.draw=Dr(a/i.length),i.snap=Dr(o/(i.length*.82)),i.pulling=c,i.power=c?Xs(i.draw,.05,1):i.target,i.drift=(e-i.peak.x)/Math.max(35,o),i.forward=o,i.current=s}function Dm(i){const{samples:e,length:t,peak:n,forward:s=0,pulling:r,power:a}=i,o=s>Math.max(16,t*.18);if(!o&&!r)return null;let c=0,l=0,f=0,u=n,h=Math.max(e.indexOf(n),0);for(let x=h+1;x<e.length;x++){const b=e[x];for(;h<x-1&&e[h+1].time<=b.time-55;)h++;const _=e[h],E=(_.y-b.y)/Math.max(34,b.time-_.time);c=Math.max(c,E);const T=Math.hypot(b.x-u.x,b.y-u.y);l+=T,T>0&&(f+=Math.abs(b.x-u.x-i.drift*(u.y-b.y))),u=b}const d=Dr(c*135/t),g=Dr(f/Math.max(25,l)*1.6),v=o?i.drift:(i.x-n.x)/Math.max(30,n.y-i.y),m=Xs(Math.sign(v)*Math.max(0,Math.abs(v)-.022)*2.45,-1,1),p=1-g*.41-Math.abs(m)*.16;return{power:a,timing:m,spinFactor:Xs((.81+.4*d)*p,.68,1.24),launchWobble:Dr(.06+g*.72+Math.abs(m)*.4),releaseKind:o?"Flick":"Pull"}}function Jf(i,e){const t=i.clientWidth,n=i.clientHeight,s=Math.min(devicePixelRatio||1,2);(i.width!==Math.round(t*s)||i.height!==Math.round(n*s))&&(i.width=Math.round(t*s),i.height=Math.round(n*s));const r=i.getContext("2d");r.setTransform(s,0,0,s,0,0),r.clearRect(0,0,t,n);const{x:a,y:o,length:c,peak:l}=e,f=a>t*.55?-1:1,u=Xs(a+f*Math.min(t*.26,165),46,t-46),h="#ffd546",d="#76ffdc";r.lineCap="round",r.lineJoin="round";function g(b,_,E){r.beginPath();for(const[T,A]of b)r.lineTo(T,A);r.strokeStyle=_,r.lineWidth=E,r.stroke()}const v="#fffff4";r.shadowColor="#061a35aa",r.shadowBlur=5,g([[u,o],[u,o+c]],"#061c35dd",19);for(let b=0;b<=10;b++){const _=o+b*c/10;g([[u+8,_],[u+(b%5?12:17),_]],v,1.5)}e.draw>0&&g([[u,o],[u,o+c*e.draw]],h,10);const m=o+e.target*c;g([[u-14,m],[u+14,m]],d,3),r.fillStyle="#0a1e39ed",r.beginPath(),r.roundRect(u-39,o-49,78,37,13),r.fill(),r.font='23px "Lilita One", sans-serif',r.textAlign="center",r.fillStyle=h,r.fillText(Math.round(e.power*100)+"%",u,o-22);const p=l.y,x=Math.max(44,p-c*.85);r.setLineDash([4,9]),g([[l.x,p],[l.x,x]],v,2.4),r.setLineDash([]),g([[l.x-12,x+12],[l.x,x],[l.x+12,x+12]],v,4),g(e.samples.slice(-80).map(b=>[b.x,b.y]),e.snap>.15?d:h,4),r.beginPath(),r.arc(e.current?.x??a,e.current?.y??o,10,0,Math.PI*2),r.strokeStyle=v,r.lineWidth=3,r.stroke()}const Zf={charge:[.025,.14],launch:[.22,.88],hoop:[1.16,.63],coin:[1.85,.245],bomb:[2.16,1.09],rocket:[3.3,.73],trampoline:[4.09,.52],portal:[4.67,.87],magnet:[5.6,.59],box:[6.25,.51],balloon:[6.82,.45],bounce:[7.33,.28],dive:[7.67,.51],finish:[8.23,.98],miss:[9.27,.29],air:[9.63,1.98],engine:[11.69,1.23]},ha=new WeakMap,On=i=>Math.max(0,Math.min(1,i||0));function Im(i){if(!ha.has(i)){const e={};ha.set(i,e),fetch(new URL("arcade/sound/blast.mp3",document.baseURI)).then(t=>t.ok?t.arrayBuffer():Promise.reject()).then(t=>i.decodeAudioData(t)).then(t=>{e.buffer=t}).catch(()=>ha.delete(i))}return ha.get(i)}function Nm(i){let e,t,n,s,r,a,o,c,l,f=0,u=0,h=-1,d=0,g=-1,v=!1;const m=new Set,p=(O,k,D=.035)=>O.setTargetAtTime(k,t.currentTime,D);function x(){e||typeof document>"u"||(e=Ip(),e&&(t=e.context,n=Im(t)))}x();function b(O,k,D=1,N=0,z=0,L=!1){const[H,j]=Zf[O],X=t.createBufferSource();X.buffer=n.buffer,X.playbackRate.value=D;const Q=t.createStereoPanner();Q.pan.value=N;const q=t.createGain();q.gain.value=k*(i.reduced?.58:1);const V={node:X,gain:q.gain,pan:Q.pan};m.add(V),X.onended=()=>{q.disconnect(),m.delete(V)},Q.connect(q).connect(e);const ce=H+(n.buffer.duration>13.02?1105/48e3:0);if(L){const B=t.createBiquadFilter();B.frequency.value=900,B.Q.value=.55,V.cutoff=B.frequency,X.connect(B).connect(Q),X.loop=!0,X.loopStart=ce,X.loopEnd=ce+j,X.start(0,ce)}else X.connect(Q),X.start(t.currentTime+z,ce,j);return V}function _(O){!O||!m.delete(O)||(p(O.gain,0,.005),O.node.stop(t.currentTime+.035))}function E(){for(const O of m)_(O);a=o=c=null}function T(O){const k=i.reduced?0:.46,D=b("portal",.44,O==="wormhole"?.48:.67,k);p(D.node.playbackRate,1.88,.37),p(D.pan,-k,.23),O==="supernova"?b("bomb",.57,.81):O==="wormhole"?b("dive",.32,.7,-k,.1):b("launch",.38,1.32,0,.06)}function A(O,k){const D=On(O.progress),N=On((O.tier-1)/7),z=O.type==="wormhole",L=O.boostAt==null?0:.52,H=On(D*4)*On((1-D)*6),j=Math.sin(D*Math.PI*(z?4:2)),X=i.reduced?0:j*.54;o??=b("engine",0,.52,0,0,!0),p(a.gain,k*(.03+.39*H)),p(a.cutoff,420+9e3*D*D),p(a.node.playbackRate,.58+2.46*D),p(a.pan,X),p(o.gain,k*(.31+.09*N)*H),p(o.cutoff,550+4900*H),p(o.node.playbackRate,.43+L+(2.6+N)*D*D+(z?.19*j:0)),p(o.pan,-X)}function S(O){if(O==="supernova")b("launch",.66,.82),b("finish",.5,1.27,0,.11);else if(O==="wormhole"){const k=b("portal",.54,2.26);p(k.node.playbackRate,.58,.25),b("magnet",.37,1.35,0,.09)}else b("rocket",.57,1.08),b("hoop",.39,1.36,0,.08)}function M(O){const k=Math.tanh(O.x*.083)*.49,D=1+Math.sin(O.time*32)*.05;if(O.type==="warp")T(O.extra);else if(O.type==="hoop"){const N=Math.max(1,O.combo);b("hoop",.57,.86+.064*Math.min(N,10),k),N%5===0&&b("finish",.32,1.44,-k,.075)}else if(O.type==="coin"){if(O.time-h<.052)return;d=O.time-h<.32?Math.min(d+1,6):0,h=O.time,b("coin",.44-.025*d,.96+.063*d,k)}else if(O.type==="miss")u>=2&&b("miss",.22,.81,k);else if(O.type==="boost")b("rocket",.34,1.58,k);else if(O.type==="dive")b("dive",.45,1.18,k);else if(O.type==="bounce")if(O.extra)b("bomb",.39,1.53,k),b("trampoline",.56,1.29,k,.035);else{const N=On(s.vy/13);b("bounce",.25+.43*N,1.32-.43*N,k)}else O.type==="finish"?b("finish",.65,1,0,.06):O.type==="rockets"?(b("rocket",.8,.82,k),b("launch",.34,1.3,-k,.04)):O.type==="charge"?b("bomb",.85,.9,k):O.type==="spring"?(b("trampoline",.8,.84,k),b("finish",.3,1.5,0,.1)):O.type==="save"?b("magnet",.5,1.3,k):O.type==="gate"?(b("portal",.52,.72,k),b("charge",.4,.7,-k,.1)):O.type==="gem"?(b("coin",.5,.72,k),b("magnet",.42,1.5,-k,.06),b("finish",.3,1.7,0,.12)):Object.hasOwn(Zf,O.type)&&b(O.type,.68,D,k)}function y(){const O=On(Math.hypot(s.vz,s.vy,s.vx)/58),k=Math.tanh(s.vx*.055),D=On(-s.vy/28),N=i.reduced?.58:1;if(a??=b("air",0,.84,0,0,!0),s.warp)return c=s.warp.type,A(s.warp,N);if(c&&(S(c),c=null),p(a.gain,N*O*(.115+.08*O+.09*D)),p(a.node.playbackRate,.67+1.34*O+.48*D),p(a.pan,-k*.42,.09),p(a.cutoff,620+3100*O+1750*D),s.boosting||s.rocket>0||s.gate){o??=b("engine",0,1,0,0,!0);const z=!!s.gate,L=s.rocket>0;p(o.gain,N*(L?.34:z?.18:.26),.016),p(o.node.playbackRate,.8+O*.61+(z?.87:L?.28:0)),p(o.cutoff,z?1300:L?7500:4500),p(o.pan,k*.32)}else o&&(_(o),o=null)}function P({run:O,phase:k,power:D}){if(v)return;x();const N=n?.buffer&&!document.hidden&&!i.muted&&i.sfx!==0;s!==O&&((r==="over"||r==="flight")&&E(),s=O,u=f=d=0,h=-1,l=null);const z=k==="flight"&&r!=="flight";r=k;const L=s.warp,H=L?.boostAt!=null?"hit":L&&Ql(L.progress)?"open":null;if(N&&l!==H&&(H==="hit"?(b("trampoline",.43,1.42),b("coin",.38,1.18,0,.07)):H==="open"&&b("charge",.42,1.24)),l=H,!N){f=s.events.length,u=s.combo,E();return}if(k==="charging"){const j=Math.floor(On(D)*10);j!==g&&(b("charge",.2+.14*On(D),.71+.81*On(D)),j===10&&b("coin",.27,1.33),g=j)}else g=-1;for(z&&(b("dive",.5+.2*s.power,1.35-.2*s.power),b("bounce",.24,1.9)),k==="flight"&&!s.done?y():(a||o)&&(_(a),_(o),a=o=null);f<s.events.length;f++){const j=s.events[f];M(j),u=j.combo}}function I(){v=!0,E()}return{update:P,pause:E,dispose:I}}const cf="180",Um=0,Qf=1,km=2,bd=1,xd=2,fi=3,qn=0,jt=1,_t=2,gi=0,Bs=1,_o=2,eu=3,tu=4,Fm=5,ns=100,Om=101,zm=102,Bm=103,Hm=104,Gm=200,Vm=201,Wm=202,jm=203,Zc=204,Qc=205,Xm=206,qm=207,$m=208,Km=209,Ym=210,Jm=211,Zm=212,Qm=213,e0=214,el=0,tl=1,nl=2,qs=3,il=4,sl=5,rl=6,al=7,_d=0,t0=1,n0=2,Ni=0,yd=1,Md=2,wd=3,Sd=4,Ed=5,Td=6,lf=7,nu="attached",i0="detached",Ad=300,$s=301,Ks=302,ol=303,cl=304,Po=306,ki=1e3,Li=1001,yo=1002,Zt=1003,Rd=1004,Tr=1005,Wt=1006,ro=1007,Gn=1008,s0=1008,kn=1009,Cd=1010,Pd=1011,Vr=1012,ff=1013,Fi=1014,Nn=1015,Un=1016,uf=1017,hf=1018,Wr=1020,Ld=35902,Dd=35899,Id=1021,Nd=1022,pn=1023,jr=1026,Xr=1027,Lo=1028,df=1029,Ud=1030,pf=1031,mf=1033,ao=33776,oo=33777,co=33778,lo=33779,ll=35840,fl=35841,ul=35842,hl=35843,dl=36196,pl=37492,ml=37496,gl=37808,vl=37809,bl=37810,xl=37811,_l=37812,yl=37813,Ml=37814,wl=37815,Sl=37816,El=37817,Tl=37818,Al=37819,Rl=37820,Cl=37821,Pl=36492,Ll=36494,Dl=36495,Il=36283,Nl=36284,Ul=36285,kl=36286,qr=2300,$r=2301,Vo=2302,iu=2400,su=2401,ru=2402,r0=2500,a0=0,kd=1,Fl=2,o0=3200,c0=3201,Fd=0,l0=1,di="",Pt="srgb",en="srgb-linear",Mo="linear",lt="srgb",ds=7680,au=519,f0=512,u0=513,h0=514,Od=515,d0=516,p0=517,m0=518,g0=519,Ol=35044,Kr=35048,ou="300 es",Vn=2e3,wo=2001;class rr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let cu=1234567;const Ir=Math.PI/180,Ys=180/Math.PI;function En(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function gf(i,e){return(i%e+e)%e}function v0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function b0(i,e,t){return i!==e?(t-i)/(e-i):0}function Nr(i,e,t){return(1-t)*i+t*e}function x0(i,e,t,n){return Nr(i,e,1-Math.exp(-t*n))}function _0(i,e=1){return e-Math.abs(gf(i,e*2)-e)}function y0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function M0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function w0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function S0(i,e){return i+Math.random()*(e-i)}function E0(i){return i*(.5-Math.random())}function T0(i){i!==void 0&&(cu=i);let e=cu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function A0(i){return i*Ir}function R0(i){return i*Ys}function C0(i){return(i&i-1)===0&&i!==0}function P0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function L0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function D0(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),f=a((e+n)/2),u=r((e-n)/2),h=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*f,c*u,c*h,o*l);break;case"YZY":i.set(c*h,o*f,c*u,o*l);break;case"ZXZ":i.set(c*u,c*h,o*f,o*l);break;case"XZX":i.set(o*f,c*g,c*d,o*l);break;case"YXY":i.set(c*d,o*f,c*g,o*l);break;case"ZYZ":i.set(c*g,c*d,o*f,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Dn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const bi={DEG2RAD:Ir,RAD2DEG:Ys,generateUUID:En,clamp:et,euclideanModulo:gf,mapLinear:v0,inverseLerp:b0,lerp:Nr,damp:x0,pingpong:_0,smoothstep:y0,smootherstep:M0,randInt:w0,randFloat:S0,randFloatSpread:E0,seededRandom:T0,degToRad:A0,radToDeg:R0,isPowerOfTwo:C0,ceilPowerOfTwo:P0,floorPowerOfTwo:L0,setQuaternionFromProperEuler:D0,normalize:ft,denormalize:Dn};class de{constructor(e=0,t=0){de.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],f=n[s+2],u=n[s+3];const h=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u;return}if(o===1){e[t+0]=h,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==h||l!==d||f!==g){let m=1-o;const p=c*h+l*d+f*g+u*v,x=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const E=Math.sqrt(b),T=Math.atan2(E,p*x);m=Math.sin(m*T)/E,o=Math.sin(o*T)/E}const _=o*x;if(c=c*m+h*_,l=l*m+d*_,f=f*m+g*_,u=u*m+v*_,m===1-o){const E=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=E,l*=E,f*=E,u*=E}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],f=n[s+3],u=r[a],h=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+f*u+c*d-l*h,e[t+1]=c*g+f*h+l*u-o*d,e[t+2]=l*g+f*d+o*h-c*u,e[t+3]=f*g-o*u-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),f=o(s/2),u=o(r/2),h=c(n/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=h*f*u+l*d*g,this._y=l*d*u-h*f*g,this._z=l*f*g+h*d*u,this._w=l*f*u-h*d*g;break;case"YXZ":this._x=h*f*u+l*d*g,this._y=l*d*u-h*f*g,this._z=l*f*g-h*d*u,this._w=l*f*u+h*d*g;break;case"ZXY":this._x=h*f*u-l*d*g,this._y=l*d*u+h*f*g,this._z=l*f*g+h*d*u,this._w=l*f*u-h*d*g;break;case"ZYX":this._x=h*f*u-l*d*g,this._y=l*d*u+h*f*g,this._z=l*f*g-h*d*u,this._w=l*f*u+h*d*g;break;case"YZX":this._x=h*f*u+l*d*g,this._y=l*d*u+h*f*g,this._z=l*f*g-h*d*u,this._w=l*f*u-h*d*g;break;case"XZY":this._x=h*f*u-l*d*g,this._y=l*d*u-h*f*g,this._z=l*f*g+h*d*u,this._w=l*f*u+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],f=t[6],u=t[10],h=n+o+u;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(f-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+f)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-n*l,this._z=r*f+a*l+n*c-s*o,this._w=a*f-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,o),u=Math.sin((1-t)*f)/l,h=Math.sin(t*f)/l;return this._w=a*u+this._w*h,this._x=n*u+this._x*h,this._y=s*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,n=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),f=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*f,this.y=n+c*f+o*l-r*u,this.z=s+c*u+r*f-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wo.copy(this).projectOnVector(e),this.sub(Wo)}reflect(e){return this.sub(Wo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Wo=new F,lu=new Kn;class Qe{constructor(e,t,n,s,r,a,o,c,l){Qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],f=n[4],u=n[7],h=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],x=s[1],b=s[4],_=s[7],E=s[2],T=s[5],A=s[8];return r[0]=a*v+o*x+c*E,r[3]=a*m+o*b+c*T,r[6]=a*p+o*_+c*A,r[1]=l*v+f*x+u*E,r[4]=l*m+f*b+u*T,r[7]=l*p+f*_+u*A,r[2]=h*v+d*x+g*E,r[5]=h*m+d*b+g*T,r[8]=h*p+d*_+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8];return t*a*f-t*o*l-n*r*f+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],u=f*a-o*l,h=o*c-f*r,d=l*r-a*c,g=t*u+n*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(s*l-f*n)*v,e[2]=(o*n-s*a)*v,e[3]=h*v,e[4]=(f*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(jo.makeScale(e,t)),this}rotate(e){return this.premultiply(jo.makeRotation(-e)),this}translate(e,t){return this.premultiply(jo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const jo=new Qe;function zd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function I0(){const i=Yr("canvas");return i.style.display="block",i}const fu={};function Jr(i){i in fu||(fu[i]=!0,console.warn(i))}function N0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const uu=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hu=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function U0(){const i={enabled:!0,workingColorSpace:en,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===lt&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===lt&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?Mo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Jr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Jr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[en]:{primaries:e,whitePoint:n,transfer:Mo,toXYZ:uu,fromXYZ:hu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:uu,fromXYZ:hu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),i}const rt=U0();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ps;class k0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ps===void 0&&(ps=Yr("canvas")),ps.width=e.width,ps.height=e.height;const s=ps.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Yr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let F0=0;class vf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=En(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xo(s[a].image)):r.push(Xo(s[a]))}else r=Xo(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Xo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?k0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let O0=0;const qo=new F;class Lt extends rr{constructor(e=Lt.DEFAULT_IMAGE,t=Lt.DEFAULT_MAPPING,n=Li,s=Li,r=Wt,a=Gn,o=pn,c=kn,l=Lt.DEFAULT_ANISOTROPY,f=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=En(),this.name="",this.source=new vf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(qo).x}get height(){return this.source.getSize(qo).y}get depth(){return this.source.getSize(qo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ad)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ki:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ki:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=Ad;Lt.DEFAULT_ANISOTROPY=1;class at{constructor(e=0,t=0,n=0,s=1){at.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],f=c[4],u=c[8],h=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(f-h)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,_=(d+1)/2,E=(p+1)/2,T=(f+h)/4,A=(u+v)/4,S=(g+m)/4;return b>_&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=A/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=A/r,s=S/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(h-f)*(h-f));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(h-f)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class z0 extends rr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Lt(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new vf(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gn extends z0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class bf extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class B0 extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xi{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),da.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),da.copy(n.boundingBox)),da.applyMatrix4(e.matrixWorld),this.union(da)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hr),pa.subVectors(this.max,hr),ms.subVectors(e.a,hr),gs.subVectors(e.b,hr),vs.subVectors(e.c,hr),Mi.subVectors(gs,ms),wi.subVectors(vs,gs),Hi.subVectors(ms,vs);let t=[0,-Mi.z,Mi.y,0,-wi.z,wi.y,0,-Hi.z,Hi.y,Mi.z,0,-Mi.x,wi.z,0,-wi.x,Hi.z,0,-Hi.x,-Mi.y,Mi.x,0,-wi.y,wi.x,0,-Hi.y,Hi.x,0];return!$o(t,ms,gs,vs,pa)||(t=[1,0,0,0,1,0,0,0,1],!$o(t,ms,gs,vs,pa))?!1:(ma.crossVectors(Mi,wi),t=[ma.x,ma.y,ma.z],$o(t,ms,gs,vs,pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ti=[new F,new F,new F,new F,new F,new F,new F,new F],An=new F,da=new xi,ms=new F,gs=new F,vs=new F,Mi=new F,wi=new F,Hi=new F,hr=new F,pa=new F,ma=new F,Gi=new F;function $o(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gi.fromArray(i,r);const o=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),c=e.dot(Gi),l=t.dot(Gi),f=n.dot(Gi);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}const H0=new xi,dr=new F,Ko=new F;class Yn{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):H0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dr.subVectors(e,this.center);const t=dr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(dr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ko.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dr.copy(e.center).add(Ko)),this.expandByPoint(dr.copy(e.center).sub(Ko))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ni=new F,Yo=new F,ga=new F,Si=new F,Jo=new F,va=new F,Zo=new F;class Do{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Yo.copy(e).add(t).multiplyScalar(.5),ga.copy(t).sub(e).normalize(),Si.copy(this.origin).sub(Yo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ga),o=Si.dot(this.direction),c=-Si.dot(ga),l=Si.lengthSq(),f=Math.abs(1-a*a);let u,h,d,g;if(f>0)if(u=a*c-o,h=a*o-c,g=r*f,u>=0)if(h>=-g)if(h<=g){const v=1/f;u*=v,h*=v,d=u*(u+a*h+2*o)+h*(a*u+h+2*c)+l}else h=r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;else h=-r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;else h<=-g?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+h*(h+2*c)+l):h<=g?(u=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+h*(h+2*c)+l);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Yo).addScaledVector(ga,h),d}intersectSphere(e,t){ni.subVectors(e.center,this.origin);const n=ni.dot(this.direction),s=ni.dot(ni)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),f>=0?(r=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(r=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-h.z)*u,c=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,c=(e.min.z-h.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,n,s,r){Jo.subVectors(t,e),va.subVectors(n,e),Zo.crossVectors(Jo,va);let a=this.direction.dot(Zo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Si.subVectors(this.origin,e);const c=o*this.direction.dot(va.crossVectors(Si,va));if(c<0)return null;const l=o*this.direction.dot(Jo.cross(Si));if(l<0||c+l>a)return null;const f=-o*Si.dot(Zo);return f<0?null:this.at(f/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Je{constructor(e,t,n,s,r,a,o,c,l,f,u,h,d,g,v,m){Je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,f,u,h,d,g,v,m)}set(e,t,n,s,r,a,o,c,l,f,u,h,d,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=f,p[10]=u,p[14]=h,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Je().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/bs.setFromMatrixColumn(e,0).length(),r=1/bs.setFromMatrixColumn(e,1).length(),a=1/bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const h=a*f,d=a*u,g=o*f,v=o*u;t[0]=c*f,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=h-v*l,t[9]=-o*c,t[2]=v-h*l,t[6]=g+d*l,t[10]=a*c}else if(e.order==="YXZ"){const h=c*f,d=c*u,g=l*f,v=l*u;t[0]=h+v*o,t[4]=g*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*f,t[9]=-o,t[2]=d*o-g,t[6]=v+h*o,t[10]=a*c}else if(e.order==="ZXY"){const h=c*f,d=c*u,g=l*f,v=l*u;t[0]=h-v*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*f,t[9]=v-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const h=a*f,d=a*u,g=o*f,v=o*u;t[0]=c*f,t[4]=g*l-d,t[8]=h*l+v,t[1]=c*u,t[5]=v*l+h,t[9]=d*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const h=a*c,d=a*l,g=o*c,v=o*l;t[0]=c*f,t[4]=v-h*u,t[8]=g*u+d,t[1]=u,t[5]=a*f,t[9]=-o*f,t[2]=-l*f,t[6]=d*u+g,t[10]=h-v*u}else if(e.order==="XZY"){const h=a*c,d=a*l,g=o*c,v=o*l;t[0]=c*f,t[4]=-u,t[8]=l*f,t[1]=h*u+v,t[5]=a*f,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*f,t[10]=v*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(G0,e,V0)}lookAt(e,t,n){const s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Ei.crossVectors(n,fn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Ei.crossVectors(n,fn)),Ei.normalize(),ba.crossVectors(fn,Ei),s[0]=Ei.x,s[4]=ba.x,s[8]=fn.x,s[1]=Ei.y,s[5]=ba.y,s[9]=fn.y,s[2]=Ei.z,s[6]=ba.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],f=n[1],u=n[5],h=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],b=n[7],_=n[11],E=n[15],T=s[0],A=s[4],S=s[8],M=s[12],y=s[1],P=s[5],I=s[9],O=s[13],k=s[2],D=s[6],N=s[10],z=s[14],L=s[3],H=s[7],j=s[11],X=s[15];return r[0]=a*T+o*y+c*k+l*L,r[4]=a*A+o*P+c*D+l*H,r[8]=a*S+o*I+c*N+l*j,r[12]=a*M+o*O+c*z+l*X,r[1]=f*T+u*y+h*k+d*L,r[5]=f*A+u*P+h*D+d*H,r[9]=f*S+u*I+h*N+d*j,r[13]=f*M+u*O+h*z+d*X,r[2]=g*T+v*y+m*k+p*L,r[6]=g*A+v*P+m*D+p*H,r[10]=g*S+v*I+m*N+p*j,r[14]=g*M+v*O+m*z+p*X,r[3]=x*T+b*y+_*k+E*L,r[7]=x*A+b*P+_*D+E*H,r[11]=x*S+b*I+_*N+E*j,r[15]=x*M+b*O+_*z+E*X,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],f=e[2],u=e[6],h=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*o*h+n*l*h+s*o*d-n*c*d)+v*(+t*c*d-t*l*h+r*a*h-s*a*d+s*l*f-r*c*f)+m*(+t*l*u-t*o*d-r*a*u+n*a*d+r*o*f-n*l*f)+p*(-s*o*f-t*c*u+t*o*h+s*a*u-n*a*h+n*c*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],u=e[9],h=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],x=u*m*l-v*h*l+v*c*d-o*m*d-u*c*p+o*h*p,b=g*h*l-f*m*l-g*c*d+a*m*d+f*c*p-a*h*p,_=f*v*l-g*u*l+g*o*d-a*v*d-f*o*p+a*u*p,E=g*u*c-f*v*c-g*o*h+a*v*h+f*o*m-a*u*m,T=t*x+n*b+s*_+r*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=x*A,e[1]=(v*h*r-u*m*r-v*s*d+n*m*d+u*s*p-n*h*p)*A,e[2]=(o*m*r-v*c*r+v*s*l-n*m*l-o*s*p+n*c*p)*A,e[3]=(u*c*r-o*h*r-u*s*l+n*h*l+o*s*d-n*c*d)*A,e[4]=b*A,e[5]=(f*m*r-g*h*r+g*s*d-t*m*d-f*s*p+t*h*p)*A,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*p-t*c*p)*A,e[7]=(a*h*r-f*c*r+f*s*l-t*h*l-a*s*d+t*c*d)*A,e[8]=_*A,e[9]=(g*u*r-f*v*r-g*n*d+t*v*d+f*n*p-t*u*p)*A,e[10]=(a*v*r-g*o*r+g*n*l-t*v*l-a*n*p+t*o*p)*A,e[11]=(f*o*r-a*u*r-f*n*l+t*u*l+a*n*d-t*o*d)*A,e[12]=E*A,e[13]=(f*v*s-g*u*s+g*n*h-t*v*h-f*n*m+t*u*m)*A,e[14]=(g*o*s-a*v*s-g*n*c+t*v*c+a*n*m-t*o*m)*A,e[15]=(a*u*s-f*o*s+f*n*c-t*u*c-a*n*h+t*o*h)*A,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,f=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+n,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,f=a+a,u=o+o,h=r*l,d=r*f,g=r*u,v=a*f,m=a*u,p=o*u,x=c*l,b=c*f,_=c*u,E=n.x,T=n.y,A=n.z;return s[0]=(1-(v+p))*E,s[1]=(d+_)*E,s[2]=(g-b)*E,s[3]=0,s[4]=(d-_)*T,s[5]=(1-(h+p))*T,s[6]=(m+x)*T,s[7]=0,s[8]=(g+b)*A,s[9]=(m-x)*A,s[10]=(1-(h+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=bs.set(s[0],s[1],s[2]).length();const a=bs.set(s[4],s[5],s[6]).length(),o=bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Rn.copy(this);const l=1/r,f=1/a,u=1/o;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=f,Rn.elements[5]*=f,Rn.elements[6]*=f,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,t.setFromRotationMatrix(Rn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Vn,c=!1){const l=this.elements,f=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s);let g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===Vn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===wo)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Vn,c=!1){const l=this.elements,f=2/(t-e),u=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s);let g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===Vn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===wo)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const bs=new F,Rn=new Je,G0=new F(0,0,0),V0=new F(1,1,1),Ei=new F,ba=new F,fn=new F,du=new Je,pu=new Kn;class $n{constructor(e=0,t=0,n=0,s=$n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return du.makeRotationFromQuaternion(e),this.setFromRotationMatrix(du,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pu.setFromEuler(this),this.setFromQuaternion(pu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$n.DEFAULT_ORDER="XYZ";class Bd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let W0=0;const mu=new F,xs=new Kn,ii=new Je,xa=new F,pr=new F,j0=new F,X0=new Kn,gu=new F(1,0,0),vu=new F(0,1,0),bu=new F(0,0,1),xu={type:"added"},q0={type:"removed"},_s={type:"childadded",child:null},Qo={type:"childremoved",child:null};class xt extends rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=En(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xt.DEFAULT_UP.clone();const e=new F,t=new $n,n=new Kn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new Qe}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(gu,e)}rotateY(e){return this.rotateOnAxis(vu,e)}rotateZ(e){return this.rotateOnAxis(bu,e)}translateOnAxis(e,t){return mu.copy(e).applyQuaternion(this.quaternion),this.position.add(mu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gu,e)}translateY(e){return this.translateOnAxis(vu,e)}translateZ(e){return this.translateOnAxis(bu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xa.copy(e):xa.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(pr,xa,this.up):ii.lookAt(xa,pr,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(ii),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xu),_s.child=e,this.dispatchEvent(_s),_s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(q0),Qo.child=e,this.dispatchEvent(Qo),Qo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xu),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,e,j0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,X0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),f=a(e.images),u=a(e.shapes),h=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const f=o[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}xt.DEFAULT_UP=new F(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Cn=new F,si=new F,ec=new F,ri=new F,ys=new F,Ms=new F,_u=new F,tc=new F,nc=new F,ic=new F,sc=new at,rc=new at,ac=new at;class In{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Cn.subVectors(e,t),s.cross(Cn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Cn.subVectors(s,t),si.subVectors(n,t),ec.subVectors(e,t);const a=Cn.dot(Cn),o=Cn.dot(si),c=Cn.dot(ec),l=si.dot(si),f=si.dot(ec),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const h=1/u,d=(l*c-o*f)*h,g=(a*f-o*c)*h;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ri.x),c.addScaledVector(a,ri.y),c.addScaledVector(o,ri.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return sc.setScalar(0),rc.setScalar(0),ac.setScalar(0),sc.fromBufferAttribute(e,t),rc.fromBufferAttribute(e,n),ac.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(sc,r.x),a.addScaledVector(rc,r.y),a.addScaledVector(ac,r.z),a}static isFrontFacing(e,t,n,s){return Cn.subVectors(n,t),si.subVectors(e,t),Cn.cross(si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Cn.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return In.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return In.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return In.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return In.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return In.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;ys.subVectors(s,n),Ms.subVectors(r,n),tc.subVectors(e,n);const c=ys.dot(tc),l=Ms.dot(tc);if(c<=0&&l<=0)return t.copy(n);nc.subVectors(e,s);const f=ys.dot(nc),u=Ms.dot(nc);if(f>=0&&u<=f)return t.copy(s);const h=c*u-f*l;if(h<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(n).addScaledVector(ys,a);ic.subVectors(e,r);const d=ys.dot(ic),g=Ms.dot(ic);if(g>=0&&d<=g)return t.copy(r);const v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Ms,o);const m=f*g-d*u;if(m<=0&&u-f>=0&&d-g>=0)return _u.subVectors(r,s),o=(u-f)/(u-f+(d-g)),t.copy(s).addScaledVector(_u,o);const p=1/(m+v+h);return a=v*p,o=h*p,t.copy(n).addScaledVector(ys,a).addScaledVector(Ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},_a={h:0,s:0,l:0};function oc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ee{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=gf(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=oc(a,r,e+1/3),this.g=oc(a,r,e),this.b=oc(a,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){const n=Hd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return rt.workingToColorSpace(Vt.copy(this),e),Math.round(et(Vt.r*255,0,255))*65536+Math.round(et(Vt.g*255,0,255))*256+Math.round(et(Vt.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(Vt.copy(this),t);const n=Vt.r,s=Vt.g,r=Vt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const f=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=f<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=Pt){rt.workingToColorSpace(Vt.copy(this),e);const t=Vt.r,n=Vt.g,s=Vt.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(_a);const n=Nr(Ti.h,_a.h,t),s=Nr(Ti.s,_a.s,t),r=Nr(Ti.l,_a.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vt=new Ee;Ee.NAMES=Hd;let $0=0;class Wn extends rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=En(),this.name="",this.type="Material",this.blending=Bs,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=Qc,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=au,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zc&&(n.blendSrc=this.blendSrc),this.blendDst!==Qc&&(n.blendDst=this.blendDst),this.blendEquation!==ns&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==au&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class zt extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=_d,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ct=new F,ya=new de;let K0=0;class Dt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:K0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ol,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXY(t,ya.x,ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ol&&(e.usage=this.usage),e}}class Gd extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Vd extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class je extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Y0=0;const _n=new Je,cc=new xt,ws=new F,un=new xi,mr=new xi,kt=new F;class ht extends rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=En(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zd(e)?Vd:Gd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return cc.lookAt(e),cc.updateMatrix(),this.applyMatrix4(cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new je(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];mr.setFromBufferAttribute(o),this.morphTargetsRelative?(kt.addVectors(un.min,mr.min),un.expandByPoint(kt),kt.addVectors(un.max,mr.max),un.expandByPoint(kt)):(un.expandByPoint(mr.min),un.expandByPoint(mr.max))}un.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(kt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)kt.fromBufferAttribute(o,l),c&&(ws.fromBufferAttribute(e,l),kt.add(ws)),s=Math.max(s,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let S=0;S<n.count;S++)o[S]=new F,c[S]=new F;const l=new F,f=new F,u=new F,h=new de,d=new de,g=new de,v=new F,m=new F;function p(S,M,y){l.fromBufferAttribute(n,S),f.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),h.fromBufferAttribute(r,S),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),f.sub(l),u.sub(l),d.sub(h),g.sub(h);const P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(v.copy(f).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(f,-g.x).multiplyScalar(P),o[S].add(v),o[M].add(v),o[y].add(v),c[S].add(m),c[M].add(m),c[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let S=0,M=x.length;S<M;++S){const y=x[S],P=y.start,I=y.count;for(let O=P,k=P+I;O<k;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const b=new F,_=new F,E=new F,T=new F;function A(S){E.fromBufferAttribute(s,S),T.copy(E);const M=o[S];b.copy(M),b.sub(E.multiplyScalar(E.dot(M))).normalize(),_.crossVectors(T,M);const P=_.dot(c[S])<0?-1:1;a.setXYZW(S,b.x,b.y,b.z,P)}for(let S=0,M=x.length;S<M;++S){const y=x[S],P=y.start,I=y.count;for(let O=P,k=P+I;O<k;O+=3)A(e.getX(O+0)),A(e.getX(O+1)),A(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);const s=new F,r=new F,a=new F,o=new F,c=new F,l=new F,f=new F,u=new F;if(e)for(let h=0,d=e.count;h<d;h+=3){const g=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(f),c.add(f),l.add(f),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(o,c){const l=o.array,f=o.itemSize,u=o.normalized,h=new l.constructor(c.length*f);let d=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*f;for(let p=0;p<f;p++)h[g++]=l[d++]}return new Dt(h,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ht,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let f=0,u=l.length;f<u;f++){const h=l[f],d=e(h,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let u=0,h=l.length;u<h;u++){const d=l[u];f.push(d.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const f=s[l];this.setAttribute(l,f.clone(t))}const r=e.morphAttributes;for(const l in r){const f=[],u=r[l];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,f=a.length;l<f;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yu=new Je,Vi=new Do,Ma=new Yn,Mu=new F,wa=new F,Sa=new F,Ea=new F,lc=new F,Ta=new F,wu=new F,Aa=new F;class tt extends xt{constructor(e=new ht,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Ta.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const f=o[c],u=r[c];f!==0&&(lc.fromBufferAttribute(u,e),a?Ta.addScaledVector(lc,f):Ta.addScaledVector(lc.sub(t),f))}t.add(Ta)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(r),Vi.copy(e.ray).recast(e.near),!(Ma.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(Ma,Mu)===null||Vi.origin.distanceToSquared(Mu)>(e.far-e.near)**2))&&(yu.copy(r).invert(),Vi.copy(e.ray).applyMatrix4(yu),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,E=b;_<E;_+=3){const T=o.getX(_),A=o.getX(_+1),S=o.getX(_+2);s=Ra(this,p,e,n,l,f,u,T,A,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const x=o.getX(m),b=o.getX(m+1),_=o.getX(m+2);s=Ra(this,a,e,n,l,f,u,x,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),b=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,E=b;_<E;_+=3){const T=_,A=_+1,S=_+2;s=Ra(this,p,e,n,l,f,u,T,A,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const x=m,b=m+1,_=m+2;s=Ra(this,a,e,n,l,f,u,x,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function J0(i,e,t,n,s,r,a,o){let c;if(e.side===jt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===qn,o),c===null)return null;Aa.copy(o),Aa.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Aa);return l<t.near||l>t.far?null:{distance:l,point:Aa.clone(),object:i}}function Ra(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,wa),i.getVertexPosition(c,Sa),i.getVertexPosition(l,Ea);const f=J0(i,e,t,n,wa,Sa,Ea,wu);if(f){const u=new F;In.getBarycoord(wu,wa,Sa,Ea,u),s&&(f.uv=In.getInterpolatedAttribute(s,o,c,l,u,new de)),r&&(f.uv1=In.getInterpolatedAttribute(r,o,c,l,u,new de)),a&&(f.normal=In.getInterpolatedAttribute(a,o,c,l,u,new F),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new F,materialIndex:0};In.getNormal(wa,Sa,Ea,h.normal),f.face=h,f.barycoord=u}return f}class na extends ht{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],f=[],u=[];let h=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(f,3)),this.setAttribute("uv",new je(u,2));function g(v,m,p,x,b,_,E,T,A,S,M){const y=_/A,P=E/S,I=_/2,O=E/2,k=T/2,D=A+1,N=S+1;let z=0,L=0;const H=new F;for(let j=0;j<N;j++){const X=j*P-O;for(let Q=0;Q<D;Q++){const q=Q*y-I;H[v]=q*x,H[m]=X*b,H[p]=k,l.push(H.x,H.y,H.z),H[v]=0,H[m]=0,H[p]=T>0?1:-1,f.push(H.x,H.y,H.z),u.push(Q/A),u.push(1-j/S),z+=1}}for(let j=0;j<S;j++)for(let X=0;X<A;X++){const Q=h+X+D*j,q=h+X+D*(j+1),V=h+(X+1)+D*(j+1),ce=h+(X+1)+D*j;c.push(Q,q,ce),c.push(q,V,ce),L+=6}o.addGroup(d,L,M),d+=L,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new na(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Js(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Kt(i){const e={};for(let t=0;t<i.length;t++){const n=Js(i[t]);for(const s in n)e[s]=n[s]}return e}function Z0(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}const Zr={clone:Js,merge:Kt};var Q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gt extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q0,this.fragmentShader=eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Js(e.uniforms),this.uniformsGroups=Z0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class jd extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ai=new F,Su=new de,Eu=new de;class Jt extends jd{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z)}getViewSize(e,t){return this.getViewBounds(e,Su,Eu),t.subVectors(Eu,Su)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ir*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ss=-90,Es=1;class tg extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Jt(Ss,Es,e,t);s.layers=this.layers,this.add(s);const r=new Jt(Ss,Es,e,t);r.layers=this.layers,this.add(r);const a=new Jt(Ss,Es,e,t);a.layers=this.layers,this.add(a);const o=new Jt(Ss,Es,e,t);o.layers=this.layers,this.add(o);const c=new Jt(Ss,Es,e,t);c.layers=this.layers,this.add(c);const l=new Jt(Ss,Es,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,f),e.setRenderTarget(u,h,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Xd extends Lt{constructor(e=[],t=$s,n,s,r,a,o,c,l,f){super(e,t,n,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ng extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Xd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new na(5,5,5),r=new gt({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:gi});r.uniforms.tEquirect.value=t;const a=new tt(s,r),o=t.minFilter;return t.minFilter===Gn&&(t.minFilter=Wt),new tg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class Bt extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ig={type:"move"};class fc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&h>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ig)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class xf{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ee(e),this.near=t,this.far=n}clone(){return new xf(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class qd extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class sg{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ol,this.updateRanges=[],this.version=0,this.uuid=En()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const qt=new F;class _f{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Dn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Dn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Dn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Dn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new _f(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Tu=new F,Au=new at,Ru=new at,rg=new F,Cu=new Je,Ca=new F,uc=new Yn,Pu=new Je,hc=new Do;class ag extends tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nu,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ca),this.boundingBox.expandByPoint(Ca)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ca),this.boundingSphere.expandByPoint(Ca)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uc.copy(this.boundingSphere),uc.applyMatrix4(s),e.ray.intersectsSphere(uc)!==!1&&(Pu.copy(s).invert(),hc.copy(e.ray).applyMatrix4(Pu),!(this.boundingBox!==null&&hc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,hc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===i0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Au.fromBufferAttribute(s.attributes.skinIndex,e),Ru.fromBufferAttribute(s.attributes.skinWeight,e),Tu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=Ru.getComponent(r);if(a!==0){const o=Au.getComponent(r);Cu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(rg.copy(Tu).applyMatrix4(Cu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class $d extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class yf extends Lt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Zt,f=Zt,u,h){super(null,a,o,c,l,f,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Lu=new Je,og=new Je;class Mf{constructor(e=[],t=[]){this.uuid=En(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:og;Lu.multiplyMatrices(o,t[r]),Lu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Mf(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new yf(t,e,e,pn,Nn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new $d),this.bones.push(a),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Oi extends Dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ts=new Je,Du=new Je,Pa=[],Iu=new xi,cg=new Je,gr=new tt,vr=new Yn;class Io extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Oi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),Iu.copy(e.boundingBox).applyMatrix4(Ts),this.boundingBox.union(Iu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),vr.copy(e.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(vr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(gr.geometry=this.geometry,gr.material=this.material,gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(n),e.ray.intersectsSphere(vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),Du.multiplyMatrices(n,Ts),gr.matrixWorld=Du,gr.raycast(e,Pa);for(let a=0,o=Pa.length;a<o;a++){const c=Pa[a];c.instanceId=r,c.object=this,t.push(c)}Pa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yf(new Float32Array(s*this.count),s,this.count,Lo,Nn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const dc=new F,lg=new F,fg=new Qe;class Zi{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=dc.subVectors(n,t).cross(lg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(dc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||fg.getNormalMatrix(e),s=this.coplanarPoint(dc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wi=new Yn,ug=new de(.5,.5),La=new F;class wf{constructor(e=new Zi,t=new Zi,n=new Zi,s=new Zi,r=new Zi,a=new Zi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],u=r[5],h=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],x=r[12],b=r[13],_=r[14],E=r[15];if(s[0].setComponents(l-a,d-f,p-g,E-x).normalize(),s[1].setComponents(l+a,d+f,p+g,E+x).normalize(),s[2].setComponents(l+o,d+u,p+v,E+b).normalize(),s[3].setComponents(l-o,d-u,p-v,E-b).normalize(),n)s[4].setComponents(c,h,m,_).normalize(),s[5].setComponents(l-c,d-h,p-m,E-_).normalize();else if(s[4].setComponents(l-c,d-h,p-m,E-_).normalize(),t===Vn)s[5].setComponents(l+c,d+h,p+m,E+_).normalize();else if(t===wo)s[5].setComponents(c,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){Wi.center.set(0,0,0);const t=ug.distanceTo(e.center);return Wi.radius=.7071067811865476+t,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(La.x=s.normal.x>0?e.max.x:e.min.x,La.y=s.normal.y>0?e.max.y:e.min.y,La.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(La)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Kd extends Wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const So=new F,Eo=new F,Nu=new Je,br=new Do,Da=new Yn,pc=new F,Uu=new F;class Sf extends xt{constructor(e=new ht,t=new Kd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)So.fromBufferAttribute(t,s-1),Eo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=So.distanceTo(Eo);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(s),Da.radius+=r,e.ray.intersectsSphere(Da)===!1)return;Nu.copy(s).invert(),br.copy(e.ray).applyMatrix4(Nu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=l){const p=f.getX(v),x=f.getX(v+1),b=Ia(this,e,br,c,p,x,v);b&&t.push(b)}if(this.isLineLoop){const v=f.getX(g-1),m=f.getX(d),p=Ia(this,e,br,c,v,m,g-1);p&&t.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=l){const p=Ia(this,e,br,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=Ia(this,e,br,c,g-1,d,g-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ia(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(So.fromBufferAttribute(o,s),Eo.fromBufferAttribute(o,r),t.distanceSqToSegment(So,Eo,pc,Uu)>n)return;pc.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(pc);if(!(l<e.near||l>e.far))return{distance:l,point:Uu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const ku=new F,Fu=new F;class Yd extends Sf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ku.fromBufferAttribute(t,s),Fu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ku.distanceTo(Fu);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class hg extends Sf{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Jd extends Wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ou=new Je,zl=new Do,Na=new Yn,Ua=new F;class dg extends xt{constructor(e=new ht,t=new Jd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,e.ray.intersectsSphere(Na)===!1)return;Ou.copy(s).invert(),zl.copy(e.ray).applyMatrix4(Ou);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const h=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=h,v=d;g<v;g++){const m=l.getX(g);Ua.fromBufferAttribute(u,m),zu(Ua,m,c,s,e,t,this)}}else{const h=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=h,v=d;g<v;g++)Ua.fromBufferAttribute(u,g),zu(Ua,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function zu(i,e,t,n,s,r,a){const o=zl.distanceSqToPoint(i);if(o<t){const c=new F;zl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Zd extends Lt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ef extends Lt{constructor(e,t,n=Fi,s,r,a,o=Zt,c=Zt,l,f=jr,u=1){if(f!==jr&&f!==Xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,s,r,a,o,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Qd extends Lt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Tf extends ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new F,f=new de;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){const d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),f.x=(a[h]/e+1)/2,f.y=(a[h+1]/e+1)/2,c.push(f.x,f.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(o,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tf(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Zs extends ht{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const f=[],u=[],h=[],d=[];let g=0;const v=[],m=n/2;let p=0;x(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(d,2));function x(){const _=new F,E=new F;let T=0;const A=(t-e)/n;for(let S=0;S<=r;S++){const M=[],y=S/r,P=y*(t-e)+e;for(let I=0;I<=s;I++){const O=I/s,k=O*c+o,D=Math.sin(k),N=Math.cos(k);E.x=P*D,E.y=-y*n+m,E.z=P*N,u.push(E.x,E.y,E.z),_.set(D,A,N).normalize(),h.push(_.x,_.y,_.z),d.push(O,1-y),M.push(g++)}v.push(M)}for(let S=0;S<s;S++)for(let M=0;M<r;M++){const y=v[M][S],P=v[M+1][S],I=v[M+1][S+1],O=v[M][S+1];(e>0||M!==0)&&(f.push(y,P,O),T+=3),(t>0||M!==r-1)&&(f.push(P,I,O),T+=3)}l.addGroup(p,T,0),p+=T}function b(_){const E=g,T=new de,A=new F;let S=0;const M=_===!0?e:t,y=_===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*y,0),h.push(0,y,0),d.push(.5,.5),g++;const P=g;for(let I=0;I<=s;I++){const k=I/s*c+o,D=Math.cos(k),N=Math.sin(k);A.x=M*N,A.y=m*y,A.z=M*D,u.push(A.x,A.y,A.z),h.push(0,y,0),T.x=D*.5+.5,T.y=N*.5*y+.5,d.push(T.x,T.y),g++}for(let I=0;I<s;I++){const O=E+I,k=P+I;_===!0?f.push(k,k+1,O):f.push(k+1,k,O),S+=3}l.addGroup(p,S,_===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Af extends ht{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),l(n),f(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const b=new F,_=new F,E=new F;for(let T=0;T<t.length;T+=3)d(t[T+0],b),d(t[T+1],_),d(t[T+2],E),c(b,_,E,x)}function c(x,b,_,E){const T=E+1,A=[];for(let S=0;S<=T;S++){A[S]=[];const M=x.clone().lerp(_,S/T),y=b.clone().lerp(_,S/T),P=T-S;for(let I=0;I<=P;I++)I===0&&S===T?A[S][I]=M:A[S][I]=M.clone().lerp(y,I/P)}for(let S=0;S<T;S++)for(let M=0;M<2*(T-S)-1;M++){const y=Math.floor(M/2);M%2===0?(h(A[S][y+1]),h(A[S+1][y]),h(A[S][y])):(h(A[S][y+1]),h(A[S+1][y+1]),h(A[S+1][y]))}}function l(x){const b=new F;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(x),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function f(){const x=new F;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];const _=m(x)/2/Math.PI+.5,E=p(x)/Math.PI+.5;a.push(_,1-E)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){const b=a[x+0],_=a[x+2],E=a[x+4],T=Math.max(b,_,E),A=Math.min(b,_,E);T>.9&&A<.1&&(b<.2&&(a[x+0]+=1),_<.2&&(a[x+2]+=1),E<.2&&(a[x+4]+=1))}}function h(x){r.push(x.x,x.y,x.z)}function d(x,b){const _=x*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function g(){const x=new F,b=new F,_=new F,E=new F,T=new de,A=new de,S=new de;for(let M=0,y=0;M<r.length;M+=9,y+=6){x.set(r[M+0],r[M+1],r[M+2]),b.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),T.set(a[y+0],a[y+1]),A.set(a[y+2],a[y+3]),S.set(a[y+4],a[y+5]),E.copy(x).add(b).add(_).divideScalar(3);const P=m(E);v(T,y+0,x,P),v(A,y+2,b,P),v(S,y+4,_,P)}}function v(x,b,_,E){E<0&&x.x===1&&(a[b]=x.x-1),_.x===0&&_.z===0&&(a[b]=E/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Af(e.vertices,e.indices,e.radius,e.details)}}class Jn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const f=n[s],h=n[s+1]-f,d=(a-f)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new de:new F);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new F,s=[],r=[],a=[],o=new F,c=new Je;for(let d=0;d<=e;d++){const g=d/e;s[d]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let l=Number.MAX_VALUE;const f=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=l&&(l=f,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(et(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(et(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Rf extends Jn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new de){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*f-d*u+this.aX,l=h*u+d*f+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class pg extends Rf{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Cf(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,f,u){let h=(a-r)/l-(o-r)/(l+f)+(o-a)/f,d=(o-a)/f-(c-a)/(f+u)+(c-o)/u;h*=f,d*=f,s(a,o,h,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const ka=new F,mc=new Cf,gc=new Cf,vc=new Cf;class Pf extends Jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,f;this.closed||o>0?l=s[(o-1)%r]:(ka.subVectors(s[0],s[1]).add(s[0]),l=ka);const u=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(ka.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=ka),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(f),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),mc.initNonuniformCatmullRom(l.x,u.x,h.x,f.x,g,v,m),gc.initNonuniformCatmullRom(l.y,u.y,h.y,f.y,g,v,m),vc.initNonuniformCatmullRom(l.z,u.z,h.z,f.z,g,v,m)}else this.curveType==="catmullrom"&&(mc.initCatmullRom(l.x,u.x,h.x,f.x,this.tension),gc.initCatmullRom(l.y,u.y,h.y,f.y,this.tension),vc.initCatmullRom(l.z,u.z,h.z,f.z,this.tension));return n.set(mc.calc(c),gc.calc(c),vc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Bu(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function mg(i,e){const t=1-i;return t*t*e}function gg(i,e){return 2*(1-i)*i*e}function vg(i,e){return i*i*e}function Ur(i,e,t,n){return mg(i,e)+gg(i,t)+vg(i,n)}function bg(i,e){const t=1-i;return t*t*t*e}function xg(i,e){const t=1-i;return 3*t*t*i*e}function _g(i,e){return 3*(1-i)*i*i*e}function yg(i,e){return i*i*i*e}function kr(i,e,t,n,s){return bg(i,e)+xg(i,t)+_g(i,n)+yg(i,s)}class ep extends Jn{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(kr(e,s.x,r.x,a.x,o.x),kr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Mg extends Jn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(kr(e,s.x,r.x,a.x,o.x),kr(e,s.y,r.y,a.y,o.y),kr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class tp extends Jn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wg extends Jn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class np extends Jn{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ur(e,s.x,r.x,a.x),Ur(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ip extends Jn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ur(e,s.x,r.x,a.x),Ur(e,s.y,r.y,a.y),Ur(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Lf extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],f=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Bu(o,c.x,l.x,f.x,u.x),Bu(o,c.y,l.y,f.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new de().fromArray(s))}return this}}var To=Object.freeze({__proto__:null,ArcCurve:pg,CatmullRomCurve3:Pf,CubicBezierCurve:ep,CubicBezierCurve3:Mg,EllipseCurve:Rf,LineCurve:tp,LineCurve3:wg,QuadraticBezierCurve:np,QuadraticBezierCurve3:ip,SplineCurve:Lf});class Sg extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new To[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const f=c[l];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new To[s.type]().fromJSON(s))}return this}}class Hu extends Sg{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new tp(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new np(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new ep(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Lf(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){const l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+l,t+f,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){const l=new Rf(e,t,n,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class sp extends Hu{constructor(e){super(e),this.uuid=En(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Hu().fromJSON(s))}return this}}function Eg(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=rp(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Pg(i,e,r,t)),i.length>80*t){o=1/0,c=1/0;let f=-1/0,u=-1/0;for(let h=t;h<s;h+=t){const d=i[h],g=i[h+1];d<o&&(o=d),g<c&&(c=g),d>f&&(f=d),g>u&&(u=g)}l=Math.max(f-o,u-c),l=l!==0?32767/l:0}return Qr(r,a,t,o,c,l,0),a}function rp(i,e,t,n,s){let r;if(s===Hg(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Gu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Gu(a/n|0,i[a],i[a+1],r);return r&&Qs(r,r.next)&&(ta(r),r=r.next),r}function cs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Qs(t,t.next)||St(t.prev,t,t.next)===0)){if(ta(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Qr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Ug(i,n,s,r);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Ag(i,n,s,r):Tg(i)){e.push(c.i,i.i,l.i),ta(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Rg(cs(i),e),Qr(i,e,t,n,s,r,2)):a===2&&Cg(i,e,t,n,s,r):Qr(cs(i),e,t,n,s,r,1);break}}}function Tg(i){const e=i.prev,t=i,n=i.next;if(St(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,f=Math.min(s,r,a),u=Math.min(o,c,l),h=Math.max(s,r,a),d=Math.max(o,c,l);let g=n.next;for(;g!==e;){if(g.x>=f&&g.x<=h&&g.y>=u&&g.y<=d&&Ar(s,o,r,c,a,l,g.x,g.y)&&St(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ag(i,e,t,n){const s=i.prev,r=i,a=i.next;if(St(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,f=s.y,u=r.y,h=a.y,d=Math.min(o,c,l),g=Math.min(f,u,h),v=Math.max(o,c,l),m=Math.max(f,u,h),p=Bl(d,g,e,t,n),x=Bl(v,m,e,t,n);let b=i.prevZ,_=i.nextZ;for(;b&&b.z>=p&&_&&_.z<=x;){if(b.x>=d&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Ar(o,f,c,u,l,h,b.x,b.y)&&St(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Ar(o,f,c,u,l,h,_.x,_.y)&&St(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Ar(o,f,c,u,l,h,b.x,b.y)&&St(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=x;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Ar(o,f,c,u,l,h,_.x,_.y)&&St(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Rg(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Qs(n,s)&&op(n,t,t.next,s)&&ea(n,s)&&ea(s,n)&&(e.push(n.i,t.i,s.i),ta(t),ta(t.next),t=i=s),t=t.next}while(t!==i);return cs(t)}function Cg(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Og(a,o)){let c=cp(a,o);a=cs(a,a.next),c=cs(c,c.next),Qr(a,e,t,n,s,r,0),Qr(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Pg(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=rp(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Fg(l))}s.sort(Lg);for(let r=0;r<s.length;r++)t=Dg(s[r],t);return t}function Lg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Dg(i,e){const t=Ig(i,e);if(!t)return e;const n=cp(t,i);return cs(n,n.next),cs(t,t.next)}function Ig(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Qs(i,t))return t;do{if(Qs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let f=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&ap(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);ea(t,i)&&(u<f||u===f&&(t.x>a.x||t.x===a.x&&Ng(a,t)))&&(a=t,f=u)}t=t.next}while(t!==o);return a}function Ng(i,e){return St(i.prev,i,e.prev)<0&&St(e.next,i,i.next)<0}function Ug(i,e,t,n){let s=i;do s.z===0&&(s.z=Bl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,kg(s)}function kg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Bl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Fg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ap(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ar(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&ap(i,e,t,n,s,r,a,o)}function Og(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!zg(i,e)&&(ea(i,e)&&ea(e,i)&&Bg(i,e)&&(St(i.prev,i,e.prev)||St(i,e.prev,e))||Qs(i,e)&&St(i.prev,i,i.next)>0&&St(e.prev,e,e.next)>0)}function St(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Qs(i,e){return i.x===e.x&&i.y===e.y}function op(i,e,t,n){const s=Oa(St(i,e,t)),r=Oa(St(i,e,n)),a=Oa(St(t,n,i)),o=Oa(St(t,n,e));return!!(s!==r&&a!==o||s===0&&Fa(i,t,e)||r===0&&Fa(i,n,e)||a===0&&Fa(t,i,n)||o===0&&Fa(t,e,n))}function Fa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Oa(i){return i>0?1:i<0?-1:0}function zg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&op(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ea(i,e){return St(i.prev,i,i.next)<0?St(i,e,i.next)>=0&&St(i,i.prev,e)>=0:St(i,e,i.prev)<0||St(i,i.next,e)<0}function Bg(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function cp(i,e){const t=Hl(i.i,i.x,i.y),n=Hl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Gu(i,e,t,n){const s=Hl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Hl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hg(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Gg{static triangulate(e,t,n=2){return Eg(e,t,n)}}class Fs{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Fs.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Vu(e),Wu(n,e);let a=e.length;t.forEach(Vu);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Wu(n,t[c]);const o=Gg.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Vu(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Wu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Df extends ht{constructor(e=new sp([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new je(s,3)),this.setAttribute("uv",new je(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Vg;let b,_=!1,E,T,A,S;p&&(b=p.getSpacedPoints(f),_=!0,h=!1,E=p.computeFrenetFrames(f,!1),T=new F,A=new F,S=new F),h||(m=0,d=0,g=0,v=0);const M=o.extractPoints(l);let y=M.shape;const P=M.holes;if(!Fs.isClockWise(y)){y=y.reverse();for(let re=0,ae=P.length;re<ae;re++){const W=P[re];Fs.isClockWise(W)&&(P[re]=W.reverse())}}function O(re){const W=10000000000000001e-36;let ee=re[0];for(let ve=1;ve<=re.length;ve++){const fe=ve%re.length,pe=re[fe],ye=pe.x-ee.x,Ae=pe.y-ee.y,C=ye*ye+Ae*Ae,w=Math.max(Math.abs(pe.x),Math.abs(pe.y),Math.abs(ee.x),Math.abs(ee.y)),$=W*w*w;if(C<=$){re.splice(fe,1),ve--;continue}ee=pe}}O(y),P.forEach(O);const k=P.length,D=y;for(let re=0;re<k;re++){const ae=P[re];y=y.concat(ae)}function N(re,ae,W){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(ae,W)}const z=y.length;function L(re,ae,W){let ee,ve,fe;const pe=re.x-ae.x,ye=re.y-ae.y,Ae=W.x-re.x,C=W.y-re.y,w=pe*pe+ye*ye,$=pe*C-ye*Ae;if(Math.abs($)>Number.EPSILON){const te=Math.sqrt(w),ue=Math.sqrt(Ae*Ae+C*C),se=ae.x-ye/te,Oe=ae.y+pe/te,we=W.x-C/ue,Ue=W.y+Ae/ue,Fe=((we-se)*C-(Ue-Oe)*Ae)/(pe*C-ye*Ae);ee=se+pe*Fe-re.x,ve=Oe+ye*Fe-re.y;const xe=ee*ee+ve*ve;if(xe<=2)return new de(ee,ve);fe=Math.sqrt(xe/2)}else{let te=!1;pe>Number.EPSILON?Ae>Number.EPSILON&&(te=!0):pe<-Number.EPSILON?Ae<-Number.EPSILON&&(te=!0):Math.sign(ye)===Math.sign(C)&&(te=!0),te?(ee=-ye,ve=pe,fe=Math.sqrt(w)):(ee=pe,ve=ye,fe=Math.sqrt(w/2))}return new de(ee/fe,ve/fe)}const H=[];for(let re=0,ae=D.length,W=ae-1,ee=re+1;re<ae;re++,W++,ee++)W===ae&&(W=0),ee===ae&&(ee=0),H[re]=L(D[re],D[W],D[ee]);const j=[];let X,Q=H.concat();for(let re=0,ae=k;re<ae;re++){const W=P[re];X=[];for(let ee=0,ve=W.length,fe=ve-1,pe=ee+1;ee<ve;ee++,fe++,pe++)fe===ve&&(fe=0),pe===ve&&(pe=0),X[ee]=L(W[ee],W[fe],W[pe]);j.push(X),Q=Q.concat(X)}let q;if(m===0)q=Fs.triangulateShape(D,P);else{const re=[],ae=[];for(let W=0;W<m;W++){const ee=W/m,ve=d*Math.cos(ee*Math.PI/2),fe=g*Math.sin(ee*Math.PI/2)+v;for(let pe=0,ye=D.length;pe<ye;pe++){const Ae=N(D[pe],H[pe],fe);me(Ae.x,Ae.y,-ve),ee===0&&re.push(Ae)}for(let pe=0,ye=k;pe<ye;pe++){const Ae=P[pe];X=j[pe];const C=[];for(let w=0,$=Ae.length;w<$;w++){const te=N(Ae[w],X[w],fe);me(te.x,te.y,-ve),ee===0&&C.push(te)}ee===0&&ae.push(C)}}q=Fs.triangulateShape(re,ae)}const V=q.length,ce=g+v;for(let re=0;re<z;re++){const ae=h?N(y[re],Q[re],ce):y[re];_?(A.copy(E.normals[0]).multiplyScalar(ae.x),T.copy(E.binormals[0]).multiplyScalar(ae.y),S.copy(b[0]).add(A).add(T),me(S.x,S.y,S.z)):me(ae.x,ae.y,0)}for(let re=1;re<=f;re++)for(let ae=0;ae<z;ae++){const W=h?N(y[ae],Q[ae],ce):y[ae];_?(A.copy(E.normals[re]).multiplyScalar(W.x),T.copy(E.binormals[re]).multiplyScalar(W.y),S.copy(b[re]).add(A).add(T),me(S.x,S.y,S.z)):me(W.x,W.y,u/f*re)}for(let re=m-1;re>=0;re--){const ae=re/m,W=d*Math.cos(ae*Math.PI/2),ee=g*Math.sin(ae*Math.PI/2)+v;for(let ve=0,fe=D.length;ve<fe;ve++){const pe=N(D[ve],H[ve],ee);me(pe.x,pe.y,u+W)}for(let ve=0,fe=P.length;ve<fe;ve++){const pe=P[ve];X=j[ve];for(let ye=0,Ae=pe.length;ye<Ae;ye++){const C=N(pe[ye],X[ye],ee);_?me(C.x,C.y+b[f-1].y,b[f-1].x+W):me(C.x,C.y,u+W)}}}B(),Z();function B(){const re=s.length/3;if(h){let ae=0,W=z*ae;for(let ee=0;ee<V;ee++){const ve=q[ee];be(ve[2]+W,ve[1]+W,ve[0]+W)}ae=f+m*2,W=z*ae;for(let ee=0;ee<V;ee++){const ve=q[ee];be(ve[0]+W,ve[1]+W,ve[2]+W)}}else{for(let ae=0;ae<V;ae++){const W=q[ae];be(W[2],W[1],W[0])}for(let ae=0;ae<V;ae++){const W=q[ae];be(W[0]+z*f,W[1]+z*f,W[2]+z*f)}}n.addGroup(re,s.length/3-re,0)}function Z(){const re=s.length/3;let ae=0;le(D,ae),ae+=D.length;for(let W=0,ee=P.length;W<ee;W++){const ve=P[W];le(ve,ae),ae+=ve.length}n.addGroup(re,s.length/3-re,1)}function le(re,ae){let W=re.length;for(;--W>=0;){const ee=W;let ve=W-1;ve<0&&(ve=re.length-1);for(let fe=0,pe=f+m*2;fe<pe;fe++){const ye=z*fe,Ae=z*(fe+1),C=ae+ee+ye,w=ae+ve+ye,$=ae+ve+Ae,te=ae+ee+Ae;Ce(C,w,$,te)}}}function me(re,ae,W){c.push(re),c.push(ae),c.push(W)}function be(re,ae,W){Ke(re),Ke(ae),Ke(W);const ee=s.length/3,ve=x.generateTopUV(n,s,ee-3,ee-2,ee-1);U(ve[0]),U(ve[1]),U(ve[2])}function Ce(re,ae,W,ee){Ke(re),Ke(ae),Ke(ee),Ke(ae),Ke(W),Ke(ee);const ve=s.length/3,fe=x.generateSideWallUV(n,s,ve-6,ve-3,ve-2,ve-1);U(fe[0]),U(fe[1]),U(fe[3]),U(fe[1]),U(fe[2]),U(fe[3])}function Ke(re){s.push(c[re*3+0]),s.push(c[re*3+1]),s.push(c[re*3+2])}function U(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Wg(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new To[s.type]().fromJSON(s)),new Df(n,e.options)}}const Vg={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],f=e[s*3+1];return[new de(r,a),new de(o,c),new de(l,f)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],f=e[n*3+1],u=e[n*3+2],h=e[s*3],d=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-f)<Math.abs(a-l)?[new de(a,1-c),new de(l,1-u),new de(h,1-g),new de(v,1-p)]:[new de(o,1-c),new de(f,1-u),new de(d,1-g),new de(m,1-p)]}};function Wg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class No extends Af{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new No(e.radius,e.detail)}}class ia extends ht{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=et(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],f=1/t,u=new F,h=new de,d=new F,g=new F,v=new F;let m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let x=0;x<=t;x++){const b=n+x*f*s,_=Math.sin(b),E=Math.cos(b);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*_,u.y=e[T].y,u.z=e[T].x*E,a.push(u.x,u.y,u.z),h.x=x/t,h.y=T/(e.length-1),o.push(h.x,h.y);const A=c[3*T+0]*_,S=c[3*T+1],M=c[3*T+0]*E;l.push(A,S,M)}}for(let x=0;x<t;x++)for(let b=0;b<e.length-1;b++){const _=b+x*e.length,E=_,T=_+e.length,A=_+e.length+1,S=_+1;r.push(E,T,S),r.push(A,S,T)}this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("uv",new je(o,2)),this.setAttribute("normal",new je(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ia(e.points,e.segments,e.phiStart,e.phiLength)}}class jn extends ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,f=c+1,u=e/o,h=t/c,d=[],g=[],v=[],m=[];for(let p=0;p<f;p++){const x=p*h-a;for(let b=0;b<l;b++){const _=b*u-r;g.push(_,-x,0),v.push(0,0,1),m.push(b/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){const b=x+l*p,_=x+l*(p+1),E=x+1+l*(p+1),T=x+1+l*p;d.push(b,_,T),d.push(_,E,T)}this.setIndex(d),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(v,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jn(e.width,e.height,e.widthSegments,e.heightSegments)}}class If extends ht{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],f=[];let u=e;const h=(t-e)/s,d=new F,g=new de;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const p=r+m/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,f.push(g.x,g.y)}u+=h}for(let v=0;v<s;v++){const m=v*(n+1);for(let p=0;p<n;p++){const x=p+m,b=x,_=x+n+1,E=x+n+2,T=x+1;o.push(b,_,T),o.push(_,E,T)}}this.setIndex(o),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new If(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class as extends ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const f=[],u=new F,h=new F,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const x=[],b=p/n;let _=0;p===0&&a===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){const T=E/t;u.x=-e*Math.cos(s+T*r)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(s+T*r)*Math.sin(a+b*o),g.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),m.push(T+_,1-b),x.push(l++)}f.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const b=f[p][x+1],_=f[p][x],E=f[p+1][x],T=f[p+1][x+1];(p!==0||a>0)&&d.push(b,_,T),(p!==n-1||c<Math.PI)&&d.push(_,E,T)}this.setIndex(d),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(v,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new as(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class sa extends ht{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],l=[],f=new F,u=new F,h=new F;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const v=g/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),h.subVectors(u,f).normalize(),c.push(h.x,h.y,h.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,x=(s+1)*d+g;a.push(v,m,x),a.push(m,p,x)}this.setIndex(a),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sa(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Nf extends ht{constructor(e=new ip(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new F,c=new F,l=new de;let f=new F;const u=[],h=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(d,2));function v(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),x(),p()}function m(b){f=e.getPointAt(b/t,f);const _=a.normals[b],E=a.binormals[b];for(let T=0;T<=s;T++){const A=T/s*Math.PI*2,S=Math.sin(A),M=-Math.cos(A);c.x=M*_.x+S*E.x,c.y=M*_.y+S*E.y,c.z=M*_.z+S*E.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=f.x+n*c.x,o.y=f.y+n*c.y,o.z=f.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=t;b++)for(let _=1;_<=s;_++){const E=(s+1)*(b-1)+(_-1),T=(s+1)*b+(_-1),A=(s+1)*b+_,S=(s+1)*(b-1)+_;g.push(E,T,S),g.push(T,A,S)}}function x(){for(let b=0;b<=t;b++)for(let _=0;_<=s;_++)l.x=b/t,l.y=_/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Nf(new To[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class jg extends gt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Qt extends Wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fd,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class tn extends Qt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Xg extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=o0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class qg extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function za(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function $g(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Kg(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ju(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function lp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class ra{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Yg extends ra{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:iu,endingEnd:iu}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case su:r=e,o=2*t-n;break;case ru:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case su:a=e,c=2*n-t;break;case ru:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}const l=(n-t)*.5,f=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-h*m+2*h*v-h*g,x=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*g+1,b=(-1-d)*m+(1.5+d)*v+.5*g,_=d*m-d*v;for(let E=0;E!==o;++E)r[E]=p*a[f+E]+x*a[l+E]+b*a[c+E]+_*a[u+E];return r}}class Jg extends ra{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=(n-t)/(s-t),u=1-f;for(let h=0;h!==o;++h)r[h]=a[l+h]*u+a[c+h]*f;return r}}class Zg extends ra{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Fn{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=za(t,this.TimeBufferType),this.values=za(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:za(e.times,Array),values:za(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yg(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case qr:t=this.InterpolantFactoryMethodDiscrete;break;case $r:t=this.InterpolantFactoryMethodLinear;break;case Vo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qr;case this.InterpolantFactoryMethodLinear:return $r;case this.InterpolantFactoryMethodSmooth:return Vo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&$g(s))for(let o=0,c=s.length;o!==c;++o){const l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vo,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],f=e[o+1];if(l!==f&&(o!==1||l!==e[0]))if(s)c=!0;else{const u=o*n,h=u-n,d=u+n;for(let g=0;g!==n;++g){const v=t[u+g];if(v!==t[h+g]||v!==t[d+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const u=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=$r;class ar extends Fn{constructor(e,t,n){super(e,t,n)}}ar.prototype.ValueTypeName="bool";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=qr;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;class fp extends Fn{constructor(e,t,n,s){super(e,t,n,s)}}fp.prototype.ValueTypeName="color";class er extends Fn{constructor(e,t,n,s){super(e,t,n,s)}}er.prototype.ValueTypeName="number";class Qg extends ra{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t);let l=e*o;for(let f=l+o;l!==f;l+=4)Kn.slerpFlat(r,0,a,l-o,a,l,c);return r}}class tr extends Fn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Qg(this.times,this.values,this.getValueSize(),e)}}tr.prototype.ValueTypeName="quaternion";tr.prototype.InterpolantFactoryMethodSmooth=void 0;class or extends Fn{constructor(e,t,n){super(e,t,n)}}or.prototype.ValueTypeName="string";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=qr;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;class nr extends Fn{constructor(e,t,n,s){super(e,t,n,s)}}nr.prototype.ValueTypeName="vector";class ev{constructor(e="",t=-1,n=[],s=r0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=En(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(nv(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Fn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const f=Kg(c);c=ju(c,1,f),l=ju(l,1,f),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new er(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],f=l.name.match(r);if(f&&f.length>1){const u=f[1];let h=s[u];h||(s[u]=h=[]),h.push(l)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,h,d,g,v){if(d.length!==0){const m=[],p=[];lp(d,m,p,g),m.length!==0&&v.push(new u(h,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const h=l[u].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const d={};let g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let v=0;v<h[g].morphTargets.length;v++)d[h[g].morphTargets[v]]=-1;for(const v in d){const m=[],p=[];for(let x=0;x!==h[g].morphTargets.length;++x){const b=h[g];m.push(b.time),p.push(b.morphTarget===v?1:0)}s.push(new er(".morphTargetInfluence["+v+"]",m,p))}c=d.length*a}else{const d=".bones["+t[u].name+"]";n(nr,d+".position",h,"pos",s),n(tr,d+".quaternion",h,"rot",s),n(nr,d+".scale",h,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function tv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return er;case"vector":case"vector2":case"vector3":case"vector4":return nr;case"color":return fp;case"quaternion":return tr;case"bool":case"boolean":return ar;case"string":return or}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function nv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=tv(i.type);if(i.times===void 0){const t=[],n=[];lp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const mi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class iv{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){const u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=l.length;u<h;u+=2){const d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const sv=new iv;class cr{constructor(e){this.manager=e!==void 0?e:sv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}cr.DEFAULT_MATERIAL_NAME="__DEFAULT";const ai={};class rv extends Error{constructor(e,t){super(e),this.response=t}}class up extends cr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=mi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ai[e]!==void 0){ai[e].push({onLoad:t,onProgress:n,onError:s});return}ai[e]=[],ai[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const f=ai[e],u=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=h?parseInt(h):0,g=d!==0;let v=0;const m=new ReadableStream({start(p){x();function x(){u.read().then(({done:b,value:_})=>{if(b)p.close();else{v+=_.byteLength;const E=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let T=0,A=f.length;T<A;T++){const S=f[T];S.onProgress&&S.onProgress(E)}p.enqueue(_),x()}},b=>{p.error(b)})}}});return new Response(m)}else throw new rv(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(f=>new DOMParser().parseFromString(f,o));case"json":return l.json();default:if(o==="")return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),h=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{mi.add(`file:${e}`,l);const f=ai[e];delete ai[e];for(let u=0,h=f.length;u<h;u++){const d=f[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{const f=ai[e];if(f===void 0)throw this.manager.itemError(e),l;delete ai[e];for(let u=0,h=f.length;u<h;u++){const d=f[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const As=new WeakMap;class av extends cr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=mi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=As.get(a);u===void 0&&(u=[],As.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=Yr("img");function c(){f(),t&&t(this);const u=As.get(this)||[];for(let h=0;h<u.length;h++){const d=u[h];d.onLoad&&d.onLoad(this)}As.delete(this),r.manager.itemEnd(e)}function l(u){f(),s&&s(u),mi.remove(`image:${e}`);const h=As.get(this)||[];for(let d=0;d<h.length;d++){const g=h[d];g.onError&&g.onError(u)}As.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),mi.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class Uf extends cr{constructor(e){super(e)}load(e,t,n,s){const r=new Lt,a=new av(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class kf extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const bc=new Je,Xu=new F,qu=new F;class Ff{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wf,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Xu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xu),qu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qu),t.updateMatrixWorld(),bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(bc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class ov extends Ff{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Ys*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class cv extends kf{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ov}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const $u=new Je,xr=new F,xc=new F;class lv extends Ff{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new de(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),xr.setFromMatrixPosition(e.matrixWorld),n.position.copy(xr),xc.copy(n.position),xc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(xc),n.updateMatrixWorld(),s.makeTranslation(-xr.x,-xr.y,-xr.z),$u.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($u,n.coordinateSystem,n.reversedDepth)}}class fv extends kf{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new lv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Uo extends jd{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class uv extends Ff{constructor(){super(new Uo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hp extends kf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new uv}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Fr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class aa extends ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const _c=new WeakMap;class hv extends cr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=mi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{if(_c.has(a)===!0)s&&s(_c.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return mi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),_c.set(c,l),mi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});mi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class dv extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class pv{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Of="\\[\\]\\.:\\/",mv=new RegExp("["+Of+"]","g"),zf="[^"+Of+"]",gv="[^"+Of.replace("\\.","")+"]",vv=/((?:WC+[\/:])*)/.source.replace("WC",zf),bv=/(WCOD+)?/.source.replace("WCOD",gv),xv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zf),_v=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zf),yv=new RegExp("^"+vv+bv+xv+_v+"$"),Mv=["material","materials","bones","map"];class wv{constructor(e,t,n){const s=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ut{constructor(e,t,n){this.path=t,this.parsedPath=n||ut.parseTrackName(t),this.node=ut.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ut.Composite(e,t,n):new ut(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mv,"")}static parseTrackName(e){const t=yv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Mv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=ut.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[s];if(a===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ut.Composite=wv;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Ku(i,e,t,n){const s=Sv(n);switch(t){case Id:return i*e;case Lo:return i*e/s.components*s.byteLength;case df:return i*e/s.components*s.byteLength;case Ud:return i*e*2/s.components*s.byteLength;case pf:return i*e*2/s.components*s.byteLength;case Nd:return i*e*3/s.components*s.byteLength;case pn:return i*e*4/s.components*s.byteLength;case mf:return i*e*4/s.components*s.byteLength;case ao:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case co:case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fl:case hl:return Math.max(i,16)*Math.max(e,8)/4;case ll:case ul:return Math.max(i,8)*Math.max(e,8)/2;case dl:case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Pl:case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Il:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ul:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sv(i){switch(i){case kn:case Cd:return{byteLength:1,components:1};case Vr:case Pd:case Un:return{byteLength:2,components:1};case uf:case hf:return{byteLength:2,components:4};case Fi:case ff:case Nn:return{byteLength:4,components:1};case Ld:case Dd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cf);function dp(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ev(i){const e=new WeakMap;function t(o,c){const l=o.array,f=o.usage,u=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,f),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const f=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,f);else{u.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<u.length;d++){const g=u[h],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,u[h]=v)}u.length=h+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];i.bufferSubData(l,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Tv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Av=`#ifdef USE_ALPHAHASH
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
#endif`,Rv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dv=`#ifdef USE_AOMAP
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
#endif`,Iv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nv=`#ifdef USE_BATCHING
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
#endif`,Uv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ov=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zv=`#ifdef USE_IRIDESCENCE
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
#endif`,Bv=`#ifdef USE_BUMPMAP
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
#endif`,Hv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$v=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kv=`#define PI 3.141592653589793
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
} // validated`,Yv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jv=`vec3 transformedNormal = objectNormal;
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
#endif`,Zv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nb="gl_FragColor = linearToOutputTexel( gl_FragColor );",ib=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sb=`#ifdef USE_ENVMAP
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
#endif`,rb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ab=`#ifdef USE_ENVMAP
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
#endif`,ob=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cb=`#ifdef USE_ENVMAP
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
#endif`,lb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ub=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,db=`#ifdef USE_GRADIENTMAP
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
}`,pb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vb=`uniform bool receiveShadow;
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
#endif`,bb=`#ifdef USE_ENVMAP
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
#endif`,xb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_b=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wb=`PhysicalMaterial material;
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
#endif`,Sb=`struct PhysicalMaterial {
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
}`,Eb=`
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
#endif`,Tb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ab=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Db=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ib=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ub=`#if defined( USE_POINTS_UV )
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
#endif`,kb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ob=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hb=`#ifdef USE_MORPHTARGETS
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
#endif`,Gb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$b=`#ifdef USE_NORMALMAP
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
#endif`,Kb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ex=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ix=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fx=`float getShadowMask() {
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
}`,ux=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hx=`#ifdef USE_SKINNING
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
#endif`,dx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,px=`#ifdef USE_SKINNING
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
#endif`,mx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xx=`#ifdef USE_TRANSMISSION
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
#endif`,_x=`#ifdef USE_TRANSMISSION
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tx=`uniform sampler2D t2D;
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Px=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`#include <common>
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
}`,Dx=`#if DEPTH_PACKING == 3200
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
}`,Ix=`#define DISTANCE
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
}`,Nx=`#define DISTANCE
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`uniform float scale;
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
}`,Ox=`uniform vec3 diffuse;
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
}`,zx=`#include <common>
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
}`,Bx=`uniform vec3 diffuse;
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
}`,Hx=`#define LAMBERT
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
}`,Gx=`#define LAMBERT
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
}`,Vx=`#define MATCAP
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
}`,Wx=`#define MATCAP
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
}`,jx=`#define NORMAL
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
}`,Xx=`#define NORMAL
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
}`,qx=`#define PHONG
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
}`,$x=`#define PHONG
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
}`,Kx=`#define STANDARD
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
}`,Yx=`#define STANDARD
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
}`,Jx=`#define TOON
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
}`,Zx=`#define TOON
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
}`,Qx=`uniform float size;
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
}`,e_=`uniform vec3 diffuse;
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
}`,t_=`#include <common>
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
}`,n_=`uniform vec3 color;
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
}`,i_=`uniform float rotation;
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
}`,s_=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Tv,alphahash_pars_fragment:Av,alphamap_fragment:Rv,alphamap_pars_fragment:Cv,alphatest_fragment:Pv,alphatest_pars_fragment:Lv,aomap_fragment:Dv,aomap_pars_fragment:Iv,batching_pars_vertex:Nv,batching_vertex:Uv,begin_vertex:kv,beginnormal_vertex:Fv,bsdfs:Ov,iridescence_fragment:zv,bumpmap_pars_fragment:Bv,clipping_planes_fragment:Hv,clipping_planes_pars_fragment:Gv,clipping_planes_pars_vertex:Vv,clipping_planes_vertex:Wv,color_fragment:jv,color_pars_fragment:Xv,color_pars_vertex:qv,color_vertex:$v,common:Kv,cube_uv_reflection_fragment:Yv,defaultnormal_vertex:Jv,displacementmap_pars_vertex:Zv,displacementmap_vertex:Qv,emissivemap_fragment:eb,emissivemap_pars_fragment:tb,colorspace_fragment:nb,colorspace_pars_fragment:ib,envmap_fragment:sb,envmap_common_pars_fragment:rb,envmap_pars_fragment:ab,envmap_pars_vertex:ob,envmap_physical_pars_fragment:bb,envmap_vertex:cb,fog_vertex:lb,fog_pars_vertex:fb,fog_fragment:ub,fog_pars_fragment:hb,gradientmap_pars_fragment:db,lightmap_pars_fragment:pb,lights_lambert_fragment:mb,lights_lambert_pars_fragment:gb,lights_pars_begin:vb,lights_toon_fragment:xb,lights_toon_pars_fragment:_b,lights_phong_fragment:yb,lights_phong_pars_fragment:Mb,lights_physical_fragment:wb,lights_physical_pars_fragment:Sb,lights_fragment_begin:Eb,lights_fragment_maps:Tb,lights_fragment_end:Ab,logdepthbuf_fragment:Rb,logdepthbuf_pars_fragment:Cb,logdepthbuf_pars_vertex:Pb,logdepthbuf_vertex:Lb,map_fragment:Db,map_pars_fragment:Ib,map_particle_fragment:Nb,map_particle_pars_fragment:Ub,metalnessmap_fragment:kb,metalnessmap_pars_fragment:Fb,morphinstance_vertex:Ob,morphcolor_vertex:zb,morphnormal_vertex:Bb,morphtarget_pars_vertex:Hb,morphtarget_vertex:Gb,normal_fragment_begin:Vb,normal_fragment_maps:Wb,normal_pars_fragment:jb,normal_pars_vertex:Xb,normal_vertex:qb,normalmap_pars_fragment:$b,clearcoat_normal_fragment_begin:Kb,clearcoat_normal_fragment_maps:Yb,clearcoat_pars_fragment:Jb,iridescence_pars_fragment:Zb,opaque_fragment:Qb,packing:ex,premultiplied_alpha_fragment:tx,project_vertex:nx,dithering_fragment:ix,dithering_pars_fragment:sx,roughnessmap_fragment:rx,roughnessmap_pars_fragment:ax,shadowmap_pars_fragment:ox,shadowmap_pars_vertex:cx,shadowmap_vertex:lx,shadowmask_pars_fragment:fx,skinbase_vertex:ux,skinning_pars_vertex:hx,skinning_vertex:dx,skinnormal_vertex:px,specularmap_fragment:mx,specularmap_pars_fragment:gx,tonemapping_fragment:vx,tonemapping_pars_fragment:bx,transmission_fragment:xx,transmission_pars_fragment:_x,uv_pars_fragment:yx,uv_pars_vertex:Mx,uv_vertex:wx,worldpos_vertex:Sx,background_vert:Ex,background_frag:Tx,backgroundCube_vert:Ax,backgroundCube_frag:Rx,cube_vert:Cx,cube_frag:Px,depth_vert:Lx,depth_frag:Dx,distanceRGBA_vert:Ix,distanceRGBA_frag:Nx,equirect_vert:Ux,equirect_frag:kx,linedashed_vert:Fx,linedashed_frag:Ox,meshbasic_vert:zx,meshbasic_frag:Bx,meshlambert_vert:Hx,meshlambert_frag:Gx,meshmatcap_vert:Vx,meshmatcap_frag:Wx,meshnormal_vert:jx,meshnormal_frag:Xx,meshphong_vert:qx,meshphong_frag:$x,meshphysical_vert:Kx,meshphysical_frag:Yx,meshtoon_vert:Jx,meshtoon_frag:Zx,points_vert:Qx,points_frag:e_,shadow_vert:t_,shadow_frag:n_,sprite_vert:i_,sprite_frag:s_},Pe={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Hn={basic:{uniforms:Kt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Kt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Kt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Kt([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Kt([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Kt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Kt([Pe.points,Pe.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Kt([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Kt([Pe.common,Pe.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Kt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Kt([Pe.sprite,Pe.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Kt([Pe.common,Pe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Kt([Pe.lights,Pe.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Hn.physical={uniforms:Kt([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const Ba={r:0,b:0,g:0},ji=new $n,r_=new Je;function a_(i,e,t,n,s,r,a){const o=new Ee(0);let c=r===!0?0:1,l,f,u=null,h=0,d=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function v(b){let _=!1;const E=g(b);E===null?p(o,c):E&&E.isColor&&(p(E,1),_=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,_){const E=g(_);E&&(E.isCubeTexture||E.mapping===Po)?(f===void 0&&(f=new tt(new na(1,1,1),new gt({name:"BackgroundCubeMaterial",uniforms:Js(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(T,A,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),ji.copy(_.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),f.material.uniforms.envMap.value=E,f.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(r_.makeRotationFromEuler(ji)),f.material.toneMapped=rt.getTransfer(E.colorSpace)!==lt,(u!==E||h!==E.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,u=E,h=E.version,d=i.toneMapping),f.layers.enableAll(),b.unshift(f,f.geometry,f.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new tt(new jn(2,2),new gt({name:"BackgroundMaterial",uniforms:Js(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=rt.getTransfer(E.colorSpace)!==lt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||h!==E.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,h=E.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,_){b.getRGB(Ba,Wd(i)),n.buffers.color.setClear(Ba.r,Ba.g,Ba.b,_,a)}function x(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,_=1){o.set(b),c=_,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(o,c)},render:v,addToRenderList:m,dispose:x}}function o_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(y,P,I,O,k){let D=!1;const N=u(O,I,P);r!==N&&(r=N,l(r.object)),D=d(y,O,I,k),D&&g(y,O,I,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,_(y,P,I,O),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function f(y){return i.deleteVertexArray(y)}function u(y,P,I){const O=I.wireframe===!0;let k=n[y.id];k===void 0&&(k={},n[y.id]=k);let D=k[P.id];D===void 0&&(D={},k[P.id]=D);let N=D[O];return N===void 0&&(N=h(c()),D[O]=N),N}function h(y){const P=[],I=[],O=[];for(let k=0;k<t;k++)P[k]=0,I[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:O,object:y,attributes:{},index:null}}function d(y,P,I,O){const k=r.attributes,D=P.attributes;let N=0;const z=I.getAttributes();for(const L in z)if(z[L].location>=0){const j=k[L];let X=D[L];if(X===void 0&&(L==="instanceMatrix"&&y.instanceMatrix&&(X=y.instanceMatrix),L==="instanceColor"&&y.instanceColor&&(X=y.instanceColor)),j===void 0||j.attribute!==X||X&&j.data!==X.data)return!0;N++}return r.attributesNum!==N||r.index!==O}function g(y,P,I,O){const k={},D=P.attributes;let N=0;const z=I.getAttributes();for(const L in z)if(z[L].location>=0){let j=D[L];j===void 0&&(L==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),L==="instanceColor"&&y.instanceColor&&(j=y.instanceColor));const X={};X.attribute=j,j&&j.data&&(X.data=j.data),k[L]=X,N++}r.attributes=k,r.attributesNum=N,r.index=O}function v(){const y=r.newAttributes;for(let P=0,I=y.length;P<I;P++)y[P]=0}function m(y){p(y,0)}function p(y,P){const I=r.newAttributes,O=r.enabledAttributes,k=r.attributeDivisors;I[y]=1,O[y]===0&&(i.enableVertexAttribArray(y),O[y]=1),k[y]!==P&&(i.vertexAttribDivisor(y,P),k[y]=P)}function x(){const y=r.newAttributes,P=r.enabledAttributes;for(let I=0,O=P.length;I<O;I++)P[I]!==y[I]&&(i.disableVertexAttribArray(I),P[I]=0)}function b(y,P,I,O,k,D,N){N===!0?i.vertexAttribIPointer(y,P,I,k,D):i.vertexAttribPointer(y,P,I,O,k,D)}function _(y,P,I,O){v();const k=O.attributes,D=I.getAttributes(),N=P.defaultAttributeValues;for(const z in D){const L=D[z];if(L.location>=0){let H=k[z];if(H===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(H=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(H=y.instanceColor)),H!==void 0){const j=H.normalized,X=H.itemSize,Q=e.get(H);if(Q===void 0)continue;const q=Q.buffer,V=Q.type,ce=Q.bytesPerElement,B=V===i.INT||V===i.UNSIGNED_INT||H.gpuType===ff;if(H.isInterleavedBufferAttribute){const Z=H.data,le=Z.stride,me=H.offset;if(Z.isInstancedInterleavedBuffer){for(let be=0;be<L.locationSize;be++)p(L.location+be,Z.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let be=0;be<L.locationSize;be++)m(L.location+be);i.bindBuffer(i.ARRAY_BUFFER,q);for(let be=0;be<L.locationSize;be++)b(L.location+be,X/L.locationSize,V,j,le*ce,(me+X/L.locationSize*be)*ce,B)}else{if(H.isInstancedBufferAttribute){for(let Z=0;Z<L.locationSize;Z++)p(L.location+Z,H.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Z=0;Z<L.locationSize;Z++)m(L.location+Z);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Z=0;Z<L.locationSize;Z++)b(L.location+Z,X/L.locationSize,V,j,X*ce,X/L.locationSize*Z*ce,B)}}else if(N!==void 0){const j=N[z];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(L.location,j);break;case 3:i.vertexAttrib3fv(L.location,j);break;case 4:i.vertexAttrib4fv(L.location,j);break;default:i.vertexAttrib1fv(L.location,j)}}}}x()}function E(){S();for(const y in n){const P=n[y];for(const I in P){const O=P[I];for(const k in O)f(O[k].object),delete O[k];delete P[I]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const I in P){const O=P[I];for(const k in O)f(O[k].object),delete O[k];delete P[I]}delete n[y.id]}function A(y){for(const P in n){const I=n[P];if(I[y.id]===void 0)continue;const O=I[y.id];for(const k in O)f(O[k].object),delete O[k];delete I[y.id]}}function S(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function c_(i,e,t){let n;function s(l){n=l}function r(l,f){i.drawArrays(n,l,f),t.update(f,n,1)}function a(l,f,u){u!==0&&(i.drawArraysInstanced(n,l,f,u),t.update(f,n,u))}function o(l,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,u);let d=0;for(let g=0;g<u;g++)d+=f[g];t.update(d,n,1)}function c(l,f,u,h){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],f[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,f,0,h,0,u);let g=0;for(let v=0;v<u;v++)g+=f[v]*h[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function l_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==pn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const S=A===Un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==kn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Nn&&!S)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const u=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:E,maxSamples:T}}function f_(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Zi,o=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const d=u.length!==0||h||n!==0||s;return s=h,n=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=f(u,h,0)},this.setState=function(u,h,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?f(null):l();else{const x=r?0:n,b=x*4;let _=p.clippingState||null;c.value=_,_=f(g,h,b,d);for(let E=0;E!==b;++E)_[E]=t[E];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,h,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=d+v*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,_=d;b!==v;++b,_+=4)a.copy(u[b]).applyMatrix4(x,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function u_(i){let e=new WeakMap;function t(a,o){return o===ol?a.mapping=$s:o===cl&&(a.mapping=Ks),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ol||o===cl)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new ng(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Os=4,Yu=[.125,.215,.35,.446,.526,.582],is=20,yc=new Uo,Ju=new Ee;let Mc=null,wc=0,Sc=0,Ec=!1;const Qi=(1+Math.sqrt(5))/2,Rs=1/Qi,Zu=[new F(-Qi,Rs,0),new F(Qi,Rs,0),new F(-Rs,0,Qi),new F(Rs,0,Qi),new F(0,Qi,-Rs),new F(0,Qi,Rs),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],h_=new F;class Gl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=h_}=r;Mc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),Ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Mc,wc,Sc),this._renderer.xr.enabled=Ec,e.scissorTest=!1,Ha(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$s||e.mapping===Ks?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Mc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),Ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Wt,minFilter:Wt,generateMipmaps:!1,type:Un,format:pn,colorSpace:en,depthBuffer:!1},s=Qu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qu(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=d_(r)),this._blurMaterial=p_(r,e,t)}return s}_compileMaterial(e){const t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,yc)}_sceneToCubeUV(e,t,n,s,r){const c=new Jt(90,1,t,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Ju),u.toneMapping=Ni,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const v=new zt({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),m=new tt(new na,v);let p=!1;const x=e.background;x?x.isColor&&(v.color.copy(x),e.background=null,p=!0):(v.color.copy(Ju),p=!0);for(let b=0;b<6;b++){const _=b%3;_===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[b],r.y,r.z)):_===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[b]));const E=this._cubeSize;Ha(s,_*E,b>2?E:0,E,E),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===$s||e.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=th()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=eh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new tt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;Ha(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,yc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Zu[(s-r-1)%Zu.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new tt(this._lodPlanes[s],l),h=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*is-1),v=r/g,m=isFinite(r)?1+Math.floor(f*v):is;m>is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${is}`);const p=[];let x=0;for(let A=0;A<is;++A){const S=A/v,M=Math.exp(-S*S/2);p.push(M),A===0?x+=M:A<m&&(x+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:b}=this;h.dTheta.value=g,h.mipInt.value=b-n;const _=this._sizeLods[s],E=3*_*(s>b-Os?s-b+Os:0),T=4*(this._cubeSize-_);Ha(t,E,T,3*_,2*_),c.setRenderTarget(t),c.render(u,yc)}}function d_(i){const e=[],t=[],n=[];let s=i;const r=i-Os+1+Yu.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Os?c=Yu[a-i+Os-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),f=-l,u=1+l,h=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*d),b=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let T=0;T<d;T++){const A=T%3*2/3-1,S=T>2?0:-1,M=[A,S,0,A+2/3,S,0,A+2/3,S+1,0,A,S,0,A+2/3,S+1,0,A,S+1,0];x.set(M,v*g*T),b.set(h,m*g*T);const y=[T,T,T,T,T,T];_.set(y,p*g*T)}const E=new ht;E.setAttribute("position",new Dt(x,v)),E.setAttribute("uv",new Dt(b,m)),E.setAttribute("faceIndex",new Dt(_,p)),e.push(E),s>Os&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Qu(i,e,t){const n=new gn(i,e,t);return n.texture.mapping=Po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ha(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function p_(i,e,t){const n=new Float32Array(is),s=new F(0,1,0);return new gt({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bf(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function eh(){return new gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bf(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function th(){return new gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Bf(){return`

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
	`}function m_(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===ol||c===cl,f=c===$s||c===Ks;if(l||f){let u=e.get(o);const h=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Gl(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||f&&d&&s(d)?(t===null&&(t=new Gl(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let f=0;f<l;f++)o[f]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function g_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Jr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function v_(i,e,t,n){const s={},r=new WeakMap;function a(u){const h=u.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete s[h.id];const d=r.get(h);d&&(e.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(u,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function c(u){const h=u.attributes;for(const d in h)e.update(h[d],i.ARRAY_BUFFER)}function l(u){const h=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const x=d.array;v=d.version;for(let b=0,_=x.length;b<_;b+=3){const E=x[b+0],T=x[b+1],A=x[b+2];h.push(E,T,T,A,A,E)}}else if(g!==void 0){const x=g.array;v=g.version;for(let b=0,_=x.length/3-1;b<_;b+=3){const E=b+0,T=b+1,A=b+2;h.push(E,T,T,A,A,E)}}else return;const m=new(zd(h)?Vd:Gd)(h,1);m.version=v;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function f(u){const h=r.get(u);if(h){const d=u.index;d!==null&&h.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:f}}function b_(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function l(h,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,h*a,g),t.update(d,n,g))}function f(h,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(h,d,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)l(h[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,h,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*v[x];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function x_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function __(i,e,t){const n=new WeakMap,s=new at;function r(a,o,c){const l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0;let h=n.get(o);if(h===void 0||h.count!==u){let M=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();const d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let b=0;d===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let _=o.attributes.position.count*b,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const T=new Float32Array(_*E*4*u),A=new bf(T,_,E,u);A.type=Nn,A.needsUpdate=!0;const S=b*4;for(let y=0;y<u;y++){const P=m[y],I=p[y],O=x[y],k=_*E*4*y;for(let D=0;D<P.count;D++){const N=D*S;d===!0&&(s.fromBufferAttribute(P,D),T[k+N+0]=s.x,T[k+N+1]=s.y,T[k+N+2]=s.z,T[k+N+3]=0),g===!0&&(s.fromBufferAttribute(I,D),T[k+N+4]=s.x,T[k+N+5]=s.y,T[k+N+6]=s.z,T[k+N+7]=0),v===!0&&(s.fromBufferAttribute(O,D),T[k+N+8]=s.x,T[k+N+9]=s.y,T[k+N+10]=s.z,T[k+N+11]=O.itemSize===4?s.w:1)}}h={count:u,texture:A,size:new de(_,E)},n.set(o,h),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];const g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function y_(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,f=c.geometry,u=e.get(c,f);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}const pp=new Lt,nh=new Ef(1,1),mp=new bf,gp=new B0,vp=new Xd,ih=[],sh=[],rh=new Float32Array(16),ah=new Float32Array(9),oh=new Float32Array(4);function lr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=ih[s];if(r===void 0&&(r=new Float32Array(s),ih[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ko(i,e){let t=sh[e];t===void 0&&(t=new Int32Array(e),sh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function M_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function w_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function S_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function E_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function T_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;oh.set(n),i.uniformMatrix2fv(this.addr,!1,oh),Ut(t,n)}}function A_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;ah.set(n),i.uniformMatrix3fv(this.addr,!1,ah),Ut(t,n)}}function R_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;rh.set(n),i.uniformMatrix4fv(this.addr,!1,rh),Ut(t,n)}}function C_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function P_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function L_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function D_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function I_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function N_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function U_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function k_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function F_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(nh.compareFunction=Od,r=nh):r=pp,t.setTexture2D(e||r,s)}function O_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||gp,s)}function z_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||vp,s)}function B_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||mp,s)}function H_(i){switch(i){case 5126:return M_;case 35664:return w_;case 35665:return S_;case 35666:return E_;case 35674:return T_;case 35675:return A_;case 35676:return R_;case 5124:case 35670:return C_;case 35667:case 35671:return P_;case 35668:case 35672:return L_;case 35669:case 35673:return D_;case 5125:return I_;case 36294:return N_;case 36295:return U_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return F_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return B_}}function G_(i,e){i.uniform1fv(this.addr,e)}function V_(i,e){const t=lr(e,this.size,2);i.uniform2fv(this.addr,t)}function W_(i,e){const t=lr(e,this.size,3);i.uniform3fv(this.addr,t)}function j_(i,e){const t=lr(e,this.size,4);i.uniform4fv(this.addr,t)}function X_(i,e){const t=lr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function q_(i,e){const t=lr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $_(i,e){const t=lr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function K_(i,e){i.uniform1iv(this.addr,e)}function Y_(i,e){i.uniform2iv(this.addr,e)}function J_(i,e){i.uniform3iv(this.addr,e)}function Z_(i,e){i.uniform4iv(this.addr,e)}function Q_(i,e){i.uniform1uiv(this.addr,e)}function e1(i,e){i.uniform2uiv(this.addr,e)}function t1(i,e){i.uniform3uiv(this.addr,e)}function n1(i,e){i.uniform4uiv(this.addr,e)}function i1(i,e,t){const n=this.cache,s=e.length,r=ko(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||pp,r[a])}function s1(i,e,t){const n=this.cache,s=e.length,r=ko(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||gp,r[a])}function r1(i,e,t){const n=this.cache,s=e.length,r=ko(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||vp,r[a])}function a1(i,e,t){const n=this.cache,s=e.length,r=ko(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||mp,r[a])}function o1(i){switch(i){case 5126:return G_;case 35664:return V_;case 35665:return W_;case 35666:return j_;case 35674:return X_;case 35675:return q_;case 35676:return $_;case 5124:case 35670:return K_;case 35667:case 35671:return Y_;case 35668:case 35672:return J_;case 35669:case 35673:return Z_;case 5125:return Q_;case 36294:return e1;case 36295:return t1;case 36296:return n1;case 35678:case 36198:case 36298:case 36306:case 35682:return i1;case 35679:case 36299:case 36307:return s1;case 35680:case 36300:case 36308:case 36293:return r1;case 36289:case 36303:case 36311:case 36292:return a1}}class c1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=H_(t.type)}}class l1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o1(t.type)}}class f1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Tc=/(\w+)(\])?(\[|\.)?/g;function ch(i,e){i.seq.push(e),i.map[e.id]=e}function u1(i,e,t){const n=i.name,s=n.length;for(Tc.lastIndex=0;;){const r=Tc.exec(n),a=Tc.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){ch(t,l===void 0?new c1(o,i,e):new l1(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new f1(o),ch(t,u)),t=u}}}class fo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);u1(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function lh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const h1=37297;let d1=0;function p1(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const fh=new Qe;function m1(i){rt._getMatrix(fh,rt.workingColorSpace,i);const e=`mat3( ${fh.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case Mo:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function uh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+p1(i.getShaderSource(e),o)}else return r}function g1(i,e){const t=m1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function v1(i,e){let t;switch(e){case yd:t="Linear";break;case Md:t="Reinhard";break;case wd:t="Cineon";break;case Sd:t="ACESFilmic";break;case Td:t="AgX";break;case lf:t="Neutral";break;case Ed:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ga=new F;function b1(){rt.getLuminanceCoefficients(Ga);const i=Ga.x.toFixed(4),e=Ga.y.toFixed(4),t=Ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function _1(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function y1(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Rr(i){return i!==""}function hh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const M1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vl(i){return i.replace(M1,S1)}const w1=new Map;function S1(i,e){let t=Ye[e];if(t===void 0){const n=w1.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Vl(t)}const E1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ph(i){return i.replace(E1,T1)}function T1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function A1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===xd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===fi&&(e="SHADOWMAP_TYPE_VSM"),e}function R1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $s:case Ks:e="ENVMAP_TYPE_CUBE";break;case Po:e="ENVMAP_TYPE_CUBE_UV";break}return e}function C1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ks&&(e="ENVMAP_MODE_REFRACTION"),e}function P1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case _d:e="ENVMAP_BLENDING_MULTIPLY";break;case t0:e="ENVMAP_BLENDING_MIX";break;case n0:e="ENVMAP_BLENDING_ADD";break}return e}function L1(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function D1(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=A1(t),l=R1(t),f=C1(t),u=P1(t),h=L1(t),d=x1(t),g=_1(r),v=s.createProgram();let m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Rr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Rr).join(`
`),p.length>0&&(p+=`
`)):(m=[mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),p=[mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Ni?v1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,g1("linearToOutputTexel",t.outputColorSpace),b1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rr).join(`
`)),a=Vl(a),a=hh(a,t),a=dh(a,t),o=Vl(o),o=hh(o,t),o=dh(o,t),a=ph(a),o=ph(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=x+m+a,_=x+p+o,E=lh(s,s.VERTEX_SHADER,b),T=lh(s,s.FRAGMENT_SHADER,_);s.attachShader(v,E),s.attachShader(v,T),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(P){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(v)||"",O=s.getShaderInfoLog(E)||"",k=s.getShaderInfoLog(T)||"",D=I.trim(),N=O.trim(),z=k.trim();let L=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,E,T);else{const j=uh(s,E,"vertex"),X=uh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+D+`
`+j+`
`+X)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(N===""||z==="")&&(H=!1);H&&(P.diagnostics={runnable:L,programLog:D,vertexShader:{log:N,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(E),s.deleteShader(T),S=new fo(s,v),M=y1(s,v)}let S;this.getUniforms=function(){return S===void 0&&A(this),S};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,h1)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=d1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=T,this}let I1=0;class N1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new U1(e),t.set(e,n)),n}}class U1{constructor(e){this.id=I1++,this.code=e,this.usedTimes=0}}function k1(i,e,t,n,s,r,a){const o=new Bd,c=new N1,l=new Set,f=[],u=s.logarithmicDepthBuffer,h=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,y,P,I,O){const k=I.fog,D=O.geometry,N=M.isMeshStandardMaterial?I.environment:null,z=(M.isMeshStandardMaterial?t:e).get(M.envMap||N),L=z&&z.mapping===Po?z.image.height:null,H=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const j=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,X=j!==void 0?j.length:0;let Q=0;D.morphAttributes.position!==void 0&&(Q=1),D.morphAttributes.normal!==void 0&&(Q=2),D.morphAttributes.color!==void 0&&(Q=3);let q,V,ce,B;if(H){const ot=Hn[H];q=ot.vertexShader,V=ot.fragmentShader}else q=M.vertexShader,V=M.fragmentShader,c.update(M),ce=c.getVertexShaderID(M),B=c.getFragmentShaderID(M);const Z=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),me=O.isInstancedMesh===!0,be=O.isBatchedMesh===!0,Ce=!!M.map,Ke=!!M.matcap,U=!!z,re=!!M.aoMap,ae=!!M.lightMap,W=!!M.bumpMap,ee=!!M.normalMap,ve=!!M.displacementMap,fe=!!M.emissiveMap,pe=!!M.metalnessMap,ye=!!M.roughnessMap,Ae=M.anisotropy>0,C=M.clearcoat>0,w=M.dispersion>0,$=M.iridescence>0,te=M.sheen>0,ue=M.transmission>0,se=Ae&&!!M.anisotropyMap,Oe=C&&!!M.clearcoatMap,we=C&&!!M.clearcoatNormalMap,Ue=C&&!!M.clearcoatRoughnessMap,Fe=$&&!!M.iridescenceMap,xe=$&&!!M.iridescenceThicknessMap,Le=te&&!!M.sheenColorMap,He=te&&!!M.sheenRoughnessMap,ze=!!M.specularMap,Re=!!M.specularColorMap,Ve=!!M.specularIntensityMap,G=ue&&!!M.transmissionMap,_e=ue&&!!M.thicknessMap,Se=!!M.gradientMap,Ie=!!M.alphaMap,ge=M.alphaTest>0,he=!!M.alphaHash,Ne=!!M.extensions;let Xe=Ni;M.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Xe=i.toneMapping);const dt={shaderID:H,shaderType:M.type,shaderName:M.name,vertexShader:q,fragmentShader:V,defines:M.defines,customVertexShaderID:ce,customFragmentShaderID:B,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:be,batchingColor:be&&O._colorsTexture!==null,instancing:me,instancingColor:me&&O.instanceColor!==null,instancingMorph:me&&O.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:en,alphaToCoverage:!!M.alphaToCoverage,map:Ce,matcap:Ke,envMap:U,envMapMode:U&&z.mapping,envMapCubeUVHeight:L,aoMap:re,lightMap:ae,bumpMap:W,normalMap:ee,displacementMap:h&&ve,emissiveMap:fe,normalMapObjectSpace:ee&&M.normalMapType===l0,normalMapTangentSpace:ee&&M.normalMapType===Fd,metalnessMap:pe,roughnessMap:ye,anisotropy:Ae,anisotropyMap:se,clearcoat:C,clearcoatMap:Oe,clearcoatNormalMap:we,clearcoatRoughnessMap:Ue,dispersion:w,iridescence:$,iridescenceMap:Fe,iridescenceThicknessMap:xe,sheen:te,sheenColorMap:Le,sheenRoughnessMap:He,specularMap:ze,specularColorMap:Re,specularIntensityMap:Ve,transmission:ue,transmissionMap:G,thicknessMap:_e,gradientMap:Se,opaque:M.transparent===!1&&M.blending===Bs&&M.alphaToCoverage===!1,alphaMap:Ie,alphaTest:ge,alphaHash:he,combine:M.combine,mapUv:Ce&&v(M.map.channel),aoMapUv:re&&v(M.aoMap.channel),lightMapUv:ae&&v(M.lightMap.channel),bumpMapUv:W&&v(M.bumpMap.channel),normalMapUv:ee&&v(M.normalMap.channel),displacementMapUv:ve&&v(M.displacementMap.channel),emissiveMapUv:fe&&v(M.emissiveMap.channel),metalnessMapUv:pe&&v(M.metalnessMap.channel),roughnessMapUv:ye&&v(M.roughnessMap.channel),anisotropyMapUv:se&&v(M.anisotropyMap.channel),clearcoatMapUv:Oe&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:we&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:He&&v(M.sheenRoughnessMap.channel),specularMapUv:ze&&v(M.specularMap.channel),specularColorMapUv:Re&&v(M.specularColorMap.channel),specularIntensityMapUv:Ve&&v(M.specularIntensityMap.channel),transmissionMapUv:G&&v(M.transmissionMap.channel),thicknessMapUv:_e&&v(M.thicknessMap.channel),alphaMapUv:Ie&&v(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ee||Ae),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!D.attributes.uv&&(Ce||Ie),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:le,skinning:O.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:Q,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:Ce&&M.map.isVideoTexture===!0&&rt.getTransfer(M.map.colorSpace)===lt,decodeVideoTextureEmissive:fe&&M.emissiveMap.isVideoTexture===!0&&rt.getTransfer(M.emissiveMap.colorSpace)===lt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===_t,flipSided:M.side===jt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ne&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&M.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return dt.vertexUv1s=l.has(1),dt.vertexUv2s=l.has(2),dt.vertexUv3s=l.has(3),l.clear(),dt}function p(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const P in M.defines)y.push(P),y.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(x(y,M),b(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function x(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function b(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function _(M){const y=g[M.type];let P;if(y){const I=Hn[y];P=Zr.clone(I.uniforms)}else P=M.uniforms;return P}function E(M,y){let P;for(let I=0,O=f.length;I<O;I++){const k=f[I];if(k.cacheKey===y){P=k,++P.usedTimes;break}}return P===void 0&&(P=new D1(i,y,M,r),f.push(P)),P}function T(M){if(--M.usedTimes===0){const y=f.indexOf(M);f[y]=f[f.length-1],f.pop(),M.destroy()}}function A(M){c.remove(M)}function S(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:T,releaseShaderCache:A,programs:f,dispose:S}}function F1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function O1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function gh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,h,d,g,v,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:h,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function o(u,h,d,g,v,m){const p=a(u,h,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,h,d,g,v,m){const p=a(u,h,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,h){t.length>1&&t.sort(u||O1),n.length>1&&n.sort(h||gh),s.length>1&&s.sort(h||gh)}function f(){for(let u=e,h=i.length;u<h;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:f,sort:l}}function z1(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new vh,i.set(n,[a])):s>=r.length?(a=new vh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function B1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Ee};break;case"SpotLight":t={position:new F,direction:new F,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function H1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let G1=0;function V1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function W1(i){const e=new B1,t=H1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);const s=new F,r=new Je,a=new Je;function o(l){let f=0,u=0,h=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,x=0,b=0,_=0,E=0,T=0,A=0;l.sort(V1);for(let M=0,y=l.length;M<y;M++){const P=l[M],I=P.color,O=P.intensity,k=P.distance,D=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=I.r*O,u+=I.g*O,h+=I.b*O;else if(P.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(P.sh.coefficients[N],O);A++}else if(P.isDirectionalLight){const N=e.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const z=P.shadow,L=t.get(P);L.shadowIntensity=z.intensity,L.shadowBias=z.bias,L.shadowNormalBias=z.normalBias,L.shadowRadius=z.radius,L.shadowMapSize=z.mapSize,n.directionalShadow[d]=L,n.directionalShadowMap[d]=D,n.directionalShadowMatrix[d]=P.shadow.matrix,x++}n.directional[d]=N,d++}else if(P.isSpotLight){const N=e.get(P);N.position.setFromMatrixPosition(P.matrixWorld),N.color.copy(I).multiplyScalar(O),N.distance=k,N.coneCos=Math.cos(P.angle),N.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),N.decay=P.decay,n.spot[v]=N;const z=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,z.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[v]=z.matrix,P.castShadow){const L=t.get(P);L.shadowIntensity=z.intensity,L.shadowBias=z.bias,L.shadowNormalBias=z.normalBias,L.shadowRadius=z.radius,L.shadowMapSize=z.mapSize,n.spotShadow[v]=L,n.spotShadowMap[v]=D,_++}v++}else if(P.isRectAreaLight){const N=e.get(P);N.color.copy(I).multiplyScalar(O),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=N,m++}else if(P.isPointLight){const N=e.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),N.distance=P.distance,N.decay=P.decay,P.castShadow){const z=P.shadow,L=t.get(P);L.shadowIntensity=z.intensity,L.shadowBias=z.bias,L.shadowNormalBias=z.normalBias,L.shadowRadius=z.radius,L.shadowMapSize=z.mapSize,L.shadowCameraNear=z.camera.near,L.shadowCameraFar=z.camera.far,n.pointShadow[g]=L,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=P.shadow.matrix,b++}n.point[g]=N,g++}else if(P.isHemisphereLight){const N=e.get(P);N.skyColor.copy(P.color).multiplyScalar(O),N.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[p]=N,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;const S=n.hash;(S.directionalLength!==d||S.pointLength!==g||S.spotLength!==v||S.rectAreaLength!==m||S.hemiLength!==p||S.numDirectionalShadows!==x||S.numPointShadows!==b||S.numSpotShadows!==_||S.numSpotMaps!==E||S.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,S.directionalLength=d,S.pointLength=g,S.spotLength=v,S.rectAreaLength=m,S.hemiLength=p,S.numDirectionalShadows=x,S.numPointShadows=b,S.numSpotShadows=_,S.numSpotMaps=E,S.numLightProbes=A,n.version=G1++)}function c(l,f){let u=0,h=0,d=0,g=0,v=0;const m=f.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const b=l[p];if(b.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(b.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(b.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const _=n.point[h];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),h++}else if(b.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function bh(i){const e=new W1(i),t=[],n=[];function s(f){l.camera=f,t.length=0,n.length=0}function r(f){t.push(f)}function a(f){n.push(f)}function o(){e.setup(t)}function c(f){e.setupView(t,f)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function j1(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new bh(i),e.set(s,[o])):r>=a.length?(o=new bh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const X1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q1=`uniform sampler2D shadow_pass;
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
}`;function $1(i,e,t){let n=new wf;const s=new de,r=new de,a=new at,o=new Xg({depthPacking:c0}),c=new qg,l={},f=t.maxTextureSize,u={[qn]:jt,[jt]:qn,[_t]:_t},h=new gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:X1,fragmentShader:q1}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const g=new ht;g.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new tt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bd;let p=this.type;this.render=function(T,A,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const M=i.getRenderTarget(),y=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),I=i.state;I.setBlending(gi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const O=p!==fi&&this.type===fi,k=p===fi&&this.type!==fi;for(let D=0,N=T.length;D<N;D++){const z=T[D],L=z.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);const H=L.getFrameExtents();if(s.multiply(H),r.copy(L.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/H.x),s.x=r.x*H.x,L.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/H.y),s.y=r.y*H.y,L.mapSize.y=r.y)),L.map===null||O===!0||k===!0){const X=this.type!==fi?{minFilter:Zt,magFilter:Zt}:{};L.map!==null&&L.map.dispose(),L.map=new gn(s.x,s.y,X),L.map.texture.name=z.name+".shadowMap",L.camera.updateProjectionMatrix()}i.setRenderTarget(L.map),i.clear();const j=L.getViewportCount();for(let X=0;X<j;X++){const Q=L.getViewport(X);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),I.viewport(a),L.updateMatrices(z,X),n=L.getFrustum(),_(A,S,L.camera,z,this.type)}L.isPointLightShadow!==!0&&this.type===fi&&x(L,S),L.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,y,P)};function x(T,A){const S=e.update(v);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new gn(s.x,s.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,S,h,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,S,d,v,null)}function b(T,A,S,M){let y=null;const P=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)y=P;else if(y=S.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const I=y.uuid,O=A.uuid;let k=l[I];k===void 0&&(k={},l[I]=k);let D=k[O];D===void 0&&(D=y.clone(),k[O]=D,A.addEventListener("dispose",E)),y=D}if(y.visible=A.visible,y.wireframe=A.wireframe,M===fi?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,S.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const I=i.properties.get(y);I.light=S}return y}function _(T,A,S,M,y){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===fi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);const O=e.update(T),k=T.material;if(Array.isArray(k)){const D=O.groups;for(let N=0,z=D.length;N<z;N++){const L=D[N],H=k[L.materialIndex];if(H&&H.visible){const j=b(T,H,M,y);T.onBeforeShadow(i,T,A,S,O,j,L),i.renderBufferDirect(S,null,O,j,T,L),T.onAfterShadow(i,T,A,S,O,j,L)}}}else if(k.visible){const D=b(T,k,M,y);T.onBeforeShadow(i,T,A,S,O,D,null),i.renderBufferDirect(S,null,O,D,T,null),T.onAfterShadow(i,T,A,S,O,D,null)}}const I=T.children;for(let O=0,k=I.length;O<k;O++)_(I[O],A,S,M,y)}function E(T){T.target.removeEventListener("dispose",E);for(const S in l){const M=l[S],y=T.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const K1={[el]:tl,[nl]:rl,[il]:al,[qs]:sl,[tl]:el,[rl]:nl,[al]:il,[sl]:qs};function Y1(i,e){function t(){let G=!1;const _e=new at;let Se=null;const Ie=new at(0,0,0,0);return{setMask:function(ge){Se!==ge&&!G&&(i.colorMask(ge,ge,ge,ge),Se=ge)},setLocked:function(ge){G=ge},setClear:function(ge,he,Ne,Xe,dt){dt===!0&&(ge*=Xe,he*=Xe,Ne*=Xe),_e.set(ge,he,Ne,Xe),Ie.equals(_e)===!1&&(i.clearColor(ge,he,Ne,Xe),Ie.copy(_e))},reset:function(){G=!1,Se=null,Ie.set(-1,0,0,0)}}}function n(){let G=!1,_e=!1,Se=null,Ie=null,ge=null;return{setReversed:function(he){if(_e!==he){const Ne=e.get("EXT_clip_control");he?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),_e=he;const Xe=ge;ge=null,this.setClear(Xe)}},getReversed:function(){return _e},setTest:function(he){he?Z(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(he){Se!==he&&!G&&(i.depthMask(he),Se=he)},setFunc:function(he){if(_e&&(he=K1[he]),Ie!==he){switch(he){case el:i.depthFunc(i.NEVER);break;case tl:i.depthFunc(i.ALWAYS);break;case nl:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case il:i.depthFunc(i.EQUAL);break;case sl:i.depthFunc(i.GEQUAL);break;case rl:i.depthFunc(i.GREATER);break;case al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=he}},setLocked:function(he){G=he},setClear:function(he){ge!==he&&(_e&&(he=1-he),i.clearDepth(he),ge=he)},reset:function(){G=!1,Se=null,Ie=null,ge=null,_e=!1}}}function s(){let G=!1,_e=null,Se=null,Ie=null,ge=null,he=null,Ne=null,Xe=null,dt=null;return{setTest:function(ot){G||(ot?Z(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(ot){_e!==ot&&!G&&(i.stencilMask(ot),_e=ot)},setFunc:function(ot,Tn,vn){(Se!==ot||Ie!==Tn||ge!==vn)&&(i.stencilFunc(ot,Tn,vn),Se=ot,Ie=Tn,ge=vn)},setOp:function(ot,Tn,vn){(he!==ot||Ne!==Tn||Xe!==vn)&&(i.stencilOp(ot,Tn,vn),he=ot,Ne=Tn,Xe=vn)},setLocked:function(ot){G=ot},setClear:function(ot){dt!==ot&&(i.clearStencil(ot),dt=ot)},reset:function(){G=!1,_e=null,Se=null,Ie=null,ge=null,he=null,Ne=null,Xe=null,dt=null}}}const r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let f={},u={},h=new WeakMap,d=[],g=null,v=!1,m=null,p=null,x=null,b=null,_=null,E=null,T=null,A=new Ee(0,0,0),S=0,M=!1,y=null,P=null,I=null,O=null,k=null;const D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,z=0;const L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(L)[1]),N=z>=1):L.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),N=z>=2);let H=null,j={};const X=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),q=new at().fromArray(X),V=new at().fromArray(Q);function ce(G,_e,Se,Ie){const ge=new Uint8Array(4),he=i.createTexture();i.bindTexture(G,he),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<Se;Ne++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(_e+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return he}const B={};B[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),B[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),B[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(qs),W(!1),ee(Qf),Z(i.CULL_FACE),re(gi);function Z(G){f[G]!==!0&&(i.enable(G),f[G]=!0)}function le(G){f[G]!==!1&&(i.disable(G),f[G]=!1)}function me(G,_e){return u[G]!==_e?(i.bindFramebuffer(G,_e),u[G]=_e,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_e),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function be(G,_e){let Se=d,Ie=!1;if(G){Se=h.get(_e),Se===void 0&&(Se=[],h.set(_e,Se));const ge=G.textures;if(Se.length!==ge.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Ne=ge.length;he<Ne;he++)Se[he]=i.COLOR_ATTACHMENT0+he;Se.length=ge.length,Ie=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(Se)}function Ce(G){return g!==G?(i.useProgram(G),g=G,!0):!1}const Ke={[ns]:i.FUNC_ADD,[Om]:i.FUNC_SUBTRACT,[zm]:i.FUNC_REVERSE_SUBTRACT};Ke[Bm]=i.MIN,Ke[Hm]=i.MAX;const U={[Gm]:i.ZERO,[Vm]:i.ONE,[Wm]:i.SRC_COLOR,[Zc]:i.SRC_ALPHA,[Ym]:i.SRC_ALPHA_SATURATE,[$m]:i.DST_COLOR,[Xm]:i.DST_ALPHA,[jm]:i.ONE_MINUS_SRC_COLOR,[Qc]:i.ONE_MINUS_SRC_ALPHA,[Km]:i.ONE_MINUS_DST_COLOR,[qm]:i.ONE_MINUS_DST_ALPHA,[Jm]:i.CONSTANT_COLOR,[Zm]:i.ONE_MINUS_CONSTANT_COLOR,[Qm]:i.CONSTANT_ALPHA,[e0]:i.ONE_MINUS_CONSTANT_ALPHA};function re(G,_e,Se,Ie,ge,he,Ne,Xe,dt,ot){if(G===gi){v===!0&&(le(i.BLEND),v=!1);return}if(v===!1&&(Z(i.BLEND),v=!0),G!==Fm){if(G!==m||ot!==M){if((p!==ns||_!==ns)&&(i.blendEquation(i.FUNC_ADD),p=ns,_=ns),ot)switch(G){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _o:i.blendFunc(i.ONE,i.ONE);break;case eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case eu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}x=null,b=null,E=null,T=null,A.set(0,0,0),S=0,m=G,M=ot}return}ge=ge||_e,he=he||Se,Ne=Ne||Ie,(_e!==p||ge!==_)&&(i.blendEquationSeparate(Ke[_e],Ke[ge]),p=_e,_=ge),(Se!==x||Ie!==b||he!==E||Ne!==T)&&(i.blendFuncSeparate(U[Se],U[Ie],U[he],U[Ne]),x=Se,b=Ie,E=he,T=Ne),(Xe.equals(A)===!1||dt!==S)&&(i.blendColor(Xe.r,Xe.g,Xe.b,dt),A.copy(Xe),S=dt),m=G,M=!1}function ae(G,_e){G.side===_t?le(i.CULL_FACE):Z(i.CULL_FACE);let Se=G.side===jt;_e&&(Se=!Se),W(Se),G.blending===Bs&&G.transparent===!1?re(gi):re(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);const Ie=G.stencilWrite;o.setTest(Ie),Ie&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),fe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function W(G){y!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),y=G)}function ee(G){G!==Um?(Z(i.CULL_FACE),G!==P&&(G===Qf?i.cullFace(i.BACK):G===km?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),P=G}function ve(G){G!==I&&(N&&i.lineWidth(G),I=G)}function fe(G,_e,Se){G?(Z(i.POLYGON_OFFSET_FILL),(O!==_e||k!==Se)&&(i.polygonOffset(_e,Se),O=_e,k=Se)):le(i.POLYGON_OFFSET_FILL)}function pe(G){G?Z(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function ye(G){G===void 0&&(G=i.TEXTURE0+D-1),H!==G&&(i.activeTexture(G),H=G)}function Ae(G,_e,Se){Se===void 0&&(H===null?Se=i.TEXTURE0+D-1:Se=H);let Ie=j[Se];Ie===void 0&&(Ie={type:void 0,texture:void 0},j[Se]=Ie),(Ie.type!==G||Ie.texture!==_e)&&(H!==Se&&(i.activeTexture(Se),H=Se),i.bindTexture(G,_e||B[G]),Ie.type=G,Ie.texture=_e)}function C(){const G=j[H];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function te(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ue(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function se(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function we(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ue(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Fe(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xe(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Le(G){q.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),q.copy(G))}function He(G){V.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),V.copy(G))}function ze(G,_e){let Se=l.get(_e);Se===void 0&&(Se=new WeakMap,l.set(_e,Se));let Ie=Se.get(G);Ie===void 0&&(Ie=i.getUniformBlockIndex(_e,G.name),Se.set(G,Ie))}function Re(G,_e){const Ie=l.get(_e).get(G);c.get(_e)!==Ie&&(i.uniformBlockBinding(_e,Ie,G.__bindingPointIndex),c.set(_e,Ie))}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},H=null,j={},u={},h=new WeakMap,d=[],g=null,v=!1,m=null,p=null,x=null,b=null,_=null,E=null,T=null,A=new Ee(0,0,0),S=0,M=!1,y=null,P=null,I=null,O=null,k=null,q.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:le,bindFramebuffer:me,drawBuffers:be,useProgram:Ce,setBlending:re,setMaterial:ae,setFlipSided:W,setCullFace:ee,setLineWidth:ve,setPolygonOffset:fe,setScissorTest:pe,activeTexture:ye,bindTexture:Ae,unbindTexture:C,compressedTexImage2D:w,compressedTexImage3D:$,texImage2D:Fe,texImage3D:xe,updateUBOMapping:ze,uniformBlockBinding:Re,texStorage2D:we,texStorage3D:Ue,texSubImage2D:te,texSubImage3D:ue,compressedTexSubImage2D:se,compressedTexSubImage3D:Oe,scissor:Le,viewport:He,reset:Ve}}function J1(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new de,f=new WeakMap;let u;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return d?new OffscreenCanvas(C,w):Yr("canvas")}function v(C,w,$){let te=1;const ue=Ae(C);if((ue.width>$||ue.height>$)&&(te=$/Math.max(ue.width,ue.height)),te<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const se=Math.floor(te*ue.width),Oe=Math.floor(te*ue.height);u===void 0&&(u=g(se,Oe));const we=w?g(se,Oe):u;return we.width=se,we.height=Oe,we.getContext("2d").drawImage(C,0,0,se,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+se+"x"+Oe+")."),we}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,w,$,te,ue=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let se=w;if(w===i.RED&&($===i.FLOAT&&(se=i.R32F),$===i.HALF_FLOAT&&(se=i.R16F),$===i.UNSIGNED_BYTE&&(se=i.R8)),w===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(se=i.R8UI),$===i.UNSIGNED_SHORT&&(se=i.R16UI),$===i.UNSIGNED_INT&&(se=i.R32UI),$===i.BYTE&&(se=i.R8I),$===i.SHORT&&(se=i.R16I),$===i.INT&&(se=i.R32I)),w===i.RG&&($===i.FLOAT&&(se=i.RG32F),$===i.HALF_FLOAT&&(se=i.RG16F),$===i.UNSIGNED_BYTE&&(se=i.RG8)),w===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(se=i.RG8UI),$===i.UNSIGNED_SHORT&&(se=i.RG16UI),$===i.UNSIGNED_INT&&(se=i.RG32UI),$===i.BYTE&&(se=i.RG8I),$===i.SHORT&&(se=i.RG16I),$===i.INT&&(se=i.RG32I)),w===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(se=i.RGB8UI),$===i.UNSIGNED_SHORT&&(se=i.RGB16UI),$===i.UNSIGNED_INT&&(se=i.RGB32UI),$===i.BYTE&&(se=i.RGB8I),$===i.SHORT&&(se=i.RGB16I),$===i.INT&&(se=i.RGB32I)),w===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),$===i.UNSIGNED_INT&&(se=i.RGBA32UI),$===i.BYTE&&(se=i.RGBA8I),$===i.SHORT&&(se=i.RGBA16I),$===i.INT&&(se=i.RGBA32I)),w===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),w===i.RGBA){const Oe=ue?Mo:rt.getTransfer(te);$===i.FLOAT&&(se=i.RGBA32F),$===i.HALF_FLOAT&&(se=i.RGBA16F),$===i.UNSIGNED_BYTE&&(se=Oe===lt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function _(C,w){let $;return C?w===null||w===Fi||w===Wr?$=i.DEPTH24_STENCIL8:w===Nn?$=i.DEPTH32F_STENCIL8:w===Vr&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Fi||w===Wr?$=i.DEPTH_COMPONENT24:w===Nn?$=i.DEPTH_COMPONENT32F:w===Vr&&($=i.DEPTH_COMPONENT16),$}function E(C,w){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Zt&&C.minFilter!==Wt?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function T(C){const w=C.target;w.removeEventListener("dispose",T),S(w),w.isVideoTexture&&f.delete(w)}function A(C){const w=C.target;w.removeEventListener("dispose",A),y(w)}function S(C){const w=n.get(C);if(w.__webglInit===void 0)return;const $=C.source,te=h.get($);if(te){const ue=te[w.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&M(C),Object.keys(te).length===0&&h.delete($)}n.remove(C)}function M(C){const w=n.get(C);i.deleteTexture(w.__webglTexture);const $=C.source,te=h.get($);delete te[w.__cacheKey],a.memory.textures--}function y(C){const w=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(w.__webglFramebuffer[te]))for(let ue=0;ue<w.__webglFramebuffer[te].length;ue++)i.deleteFramebuffer(w.__webglFramebuffer[te][ue]);else i.deleteFramebuffer(w.__webglFramebuffer[te]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[te])}else{if(Array.isArray(w.__webglFramebuffer))for(let te=0;te<w.__webglFramebuffer.length;te++)i.deleteFramebuffer(w.__webglFramebuffer[te]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let te=0;te<w.__webglColorRenderbuffer.length;te++)w.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[te]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const $=C.textures;for(let te=0,ue=$.length;te<ue;te++){const se=n.get($[te]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),a.memory.textures--),n.remove($[te])}n.remove(C)}let P=0;function I(){P=0}function O(){const C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function k(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function D(C,w){const $=n.get(C);if(C.isVideoTexture&&pe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&$.__version!==C.version){const te=C.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B($,C,w);return}}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+w)}function N(C,w){const $=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){B($,C,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+w)}function z(C,w){const $=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){B($,C,w);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+w)}function L(C,w){const $=n.get(C);if(C.version>0&&$.__version!==C.version){Z($,C,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+w)}const H={[ki]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[yo]:i.MIRRORED_REPEAT},j={[Zt]:i.NEAREST,[Rd]:i.NEAREST_MIPMAP_NEAREST,[Tr]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[ro]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},X={[f0]:i.NEVER,[g0]:i.ALWAYS,[u0]:i.LESS,[Od]:i.LEQUAL,[h0]:i.EQUAL,[m0]:i.GEQUAL,[d0]:i.GREATER,[p0]:i.NOTEQUAL};function Q(C,w){if(w.type===Nn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Wt||w.magFilter===ro||w.magFilter===Tr||w.magFilter===Gn||w.minFilter===Wt||w.minFilter===ro||w.minFilter===Tr||w.minFilter===Gn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,H[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,H[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,H[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,j[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,j[w.minFilter]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,X[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Zt||w.minFilter!==Tr&&w.minFilter!==Gn||w.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function q(C,w){let $=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",T));const te=w.source;let ue=h.get(te);ue===void 0&&(ue={},h.set(te,ue));const se=k(w);if(se!==C.__cacheKey){ue[se]===void 0&&(ue[se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ue[se].usedTimes++;const Oe=ue[C.__cacheKey];Oe!==void 0&&(ue[C.__cacheKey].usedTimes--,Oe.usedTimes===0&&M(w)),C.__cacheKey=se,C.__webglTexture=ue[se].texture}return $}function V(C,w,$){return Math.floor(Math.floor(C/$)/w)}function ce(C,w,$,te){const se=C.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,$,te,w.data);else{se.sort((xe,Le)=>xe.start-Le.start);let Oe=0;for(let xe=1;xe<se.length;xe++){const Le=se[Oe],He=se[xe],ze=Le.start+Le.count,Re=V(He.start,w.width,4),Ve=V(Le.start,w.width,4);He.start<=ze+1&&Re===Ve&&V(He.start+He.count-1,w.width,4)===Re?Le.count=Math.max(Le.count,He.start+He.count-Le.start):(++Oe,se[Oe]=He)}se.length=Oe+1;const we=i.getParameter(i.UNPACK_ROW_LENGTH),Ue=i.getParameter(i.UNPACK_SKIP_PIXELS),Fe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let xe=0,Le=se.length;xe<Le;xe++){const He=se[xe],ze=Math.floor(He.start/4),Re=Math.ceil(He.count/4),Ve=ze%w.width,G=Math.floor(ze/w.width),_e=Re,Se=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,G),t.texSubImage2D(i.TEXTURE_2D,0,Ve,G,_e,Se,$,te,w.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,we),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),i.pixelStorei(i.UNPACK_SKIP_ROWS,Fe)}}function B(C,w,$){let te=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(te=i.TEXTURE_3D);const ue=q(C,w),se=w.source;t.bindTexture(te,C.__webglTexture,i.TEXTURE0+$);const Oe=n.get(se);if(se.version!==Oe.__version||ue===!0){t.activeTexture(i.TEXTURE0+$);const we=rt.getPrimaries(rt.workingColorSpace),Ue=w.colorSpace===di?null:rt.getPrimaries(w.colorSpace),Fe=w.colorSpace===di||we===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let xe=v(w.image,!1,s.maxTextureSize);xe=ye(w,xe);const Le=r.convert(w.format,w.colorSpace),He=r.convert(w.type);let ze=b(w.internalFormat,Le,He,w.colorSpace,w.isVideoTexture);Q(te,w);let Re;const Ve=w.mipmaps,G=w.isVideoTexture!==!0,_e=Oe.__version===void 0||ue===!0,Se=se.dataReady,Ie=E(w,xe);if(w.isDepthTexture)ze=_(w.format===Xr,w.type),_e&&(G?t.texStorage2D(i.TEXTURE_2D,1,ze,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,ze,xe.width,xe.height,0,Le,He,null));else if(w.isDataTexture)if(Ve.length>0){G&&_e&&t.texStorage2D(i.TEXTURE_2D,Ie,ze,Ve[0].width,Ve[0].height);for(let ge=0,he=Ve.length;ge<he;ge++)Re=Ve[ge],G?Se&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Re.width,Re.height,Le,He,Re.data):t.texImage2D(i.TEXTURE_2D,ge,ze,Re.width,Re.height,0,Le,He,Re.data);w.generateMipmaps=!1}else G?(_e&&t.texStorage2D(i.TEXTURE_2D,Ie,ze,xe.width,xe.height),Se&&ce(w,xe,Le,He)):t.texImage2D(i.TEXTURE_2D,0,ze,xe.width,xe.height,0,Le,He,xe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){G&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,ze,Ve[0].width,Ve[0].height,xe.depth);for(let ge=0,he=Ve.length;ge<he;ge++)if(Re=Ve[ge],w.format!==pn)if(Le!==null)if(G){if(Se)if(w.layerUpdates.size>0){const Ne=Ku(Re.width,Re.height,w.format,w.type);for(const Xe of w.layerUpdates){const dt=Re.data.subarray(Xe*Ne/Re.data.BYTES_PER_ELEMENT,(Xe+1)*Ne/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,Xe,Re.width,Re.height,1,Le,dt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Re.width,Re.height,xe.depth,Le,Re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,ze,Re.width,Re.height,xe.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Re.width,Re.height,xe.depth,Le,He,Re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,ze,Re.width,Re.height,xe.depth,0,Le,He,Re.data)}else{G&&_e&&t.texStorage2D(i.TEXTURE_2D,Ie,ze,Ve[0].width,Ve[0].height);for(let ge=0,he=Ve.length;ge<he;ge++)Re=Ve[ge],w.format!==pn?Le!==null?G?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,Re.width,Re.height,Le,Re.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,ze,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Se&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Re.width,Re.height,Le,He,Re.data):t.texImage2D(i.TEXTURE_2D,ge,ze,Re.width,Re.height,0,Le,He,Re.data)}else if(w.isDataArrayTexture)if(G){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,ze,xe.width,xe.height,xe.depth),Se)if(w.layerUpdates.size>0){const ge=Ku(xe.width,xe.height,w.format,w.type);for(const he of w.layerUpdates){const Ne=xe.data.subarray(he*ge/xe.data.BYTES_PER_ELEMENT,(he+1)*ge/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,xe.width,xe.height,1,Le,He,Ne)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Le,He,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,xe.width,xe.height,xe.depth,0,Le,He,xe.data);else if(w.isData3DTexture)G?(_e&&t.texStorage3D(i.TEXTURE_3D,Ie,ze,xe.width,xe.height,xe.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Le,He,xe.data)):t.texImage3D(i.TEXTURE_3D,0,ze,xe.width,xe.height,xe.depth,0,Le,He,xe.data);else if(w.isFramebufferTexture){if(_e)if(G)t.texStorage2D(i.TEXTURE_2D,Ie,ze,xe.width,xe.height);else{let ge=xe.width,he=xe.height;for(let Ne=0;Ne<Ie;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,ze,ge,he,0,Le,He,null),ge>>=1,he>>=1}}else if(Ve.length>0){if(G&&_e){const ge=Ae(Ve[0]);t.texStorage2D(i.TEXTURE_2D,Ie,ze,ge.width,ge.height)}for(let ge=0,he=Ve.length;ge<he;ge++)Re=Ve[ge],G?Se&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Le,He,Re):t.texImage2D(i.TEXTURE_2D,ge,ze,Le,He,Re);w.generateMipmaps=!1}else if(G){if(_e){const ge=Ae(xe);t.texStorage2D(i.TEXTURE_2D,Ie,ze,ge.width,ge.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Le,He,xe)}else t.texImage2D(i.TEXTURE_2D,0,ze,Le,He,xe);m(w)&&p(te),Oe.__version=se.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Z(C,w,$){if(w.image.length!==6)return;const te=q(C,w),ue=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+$);const se=n.get(ue);if(ue.version!==se.__version||te===!0){t.activeTexture(i.TEXTURE0+$);const Oe=rt.getPrimaries(rt.workingColorSpace),we=w.colorSpace===di?null:rt.getPrimaries(w.colorSpace),Ue=w.colorSpace===di||Oe===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const Fe=w.isCompressedTexture||w.image[0].isCompressedTexture,xe=w.image[0]&&w.image[0].isDataTexture,Le=[];for(let he=0;he<6;he++)!Fe&&!xe?Le[he]=v(w.image[he],!0,s.maxCubemapSize):Le[he]=xe?w.image[he].image:w.image[he],Le[he]=ye(w,Le[he]);const He=Le[0],ze=r.convert(w.format,w.colorSpace),Re=r.convert(w.type),Ve=b(w.internalFormat,ze,Re,w.colorSpace),G=w.isVideoTexture!==!0,_e=se.__version===void 0||te===!0,Se=ue.dataReady;let Ie=E(w,He);Q(i.TEXTURE_CUBE_MAP,w);let ge;if(Fe){G&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,Ve,He.width,He.height);for(let he=0;he<6;he++){ge=Le[he].mipmaps;for(let Ne=0;Ne<ge.length;Ne++){const Xe=ge[Ne];w.format!==pn?ze!==null?G?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ne,0,0,Xe.width,Xe.height,ze,Xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ne,Ve,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ne,0,0,Xe.width,Xe.height,ze,Re,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ne,Ve,Xe.width,Xe.height,0,ze,Re,Xe.data)}}}else{if(ge=w.mipmaps,G&&_e){ge.length>0&&Ie++;const he=Ae(Le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,Ve,he.width,he.height)}for(let he=0;he<6;he++)if(xe){G?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Le[he].width,Le[he].height,ze,Re,Le[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ve,Le[he].width,Le[he].height,0,ze,Re,Le[he].data);for(let Ne=0;Ne<ge.length;Ne++){const dt=ge[Ne].image[he].image;G?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ne+1,0,0,dt.width,dt.height,ze,Re,dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ne+1,Ve,dt.width,dt.height,0,ze,Re,dt.data)}}else{G?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ze,Re,Le[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ve,ze,Re,Le[he]);for(let Ne=0;Ne<ge.length;Ne++){const Xe=ge[Ne];G?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ne+1,0,0,ze,Re,Xe.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ne+1,Ve,ze,Re,Xe.image[he])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),se.__version=ue.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function le(C,w,$,te,ue,se){const Oe=r.convert($.format,$.colorSpace),we=r.convert($.type),Ue=b($.internalFormat,Oe,we,$.colorSpace),Fe=n.get(w),xe=n.get($);if(xe.__renderTarget=w,!Fe.__hasExternalTextures){const Le=Math.max(1,w.width>>se),He=Math.max(1,w.height>>se);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,se,Ue,Le,He,w.depth,0,Oe,we,null):t.texImage2D(ue,se,Ue,Le,He,0,Oe,we,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),fe(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,ue,xe.__webglTexture,0,ve(w)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,ue,xe.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(C,w,$){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){const te=w.depthTexture,ue=te&&te.isDepthTexture?te.type:null,se=_(w.stencilBuffer,ue),Oe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=ve(w);fe(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,se,w.width,w.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,se,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,se,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,C)}else{const te=w.textures;for(let ue=0;ue<te.length;ue++){const se=te[ue],Oe=r.convert(se.format,se.colorSpace),we=r.convert(se.type),Ue=b(se.internalFormat,Oe,we,se.colorSpace),Fe=ve(w);$&&fe(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Ue,w.width,w.height):fe(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe,Ue,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ue,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=n.get(w.depthTexture);te.__renderTarget=w,(!te.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),D(w.depthTexture,0);const ue=te.__webglTexture,se=ve(w);if(w.depthTexture.format===jr)fe(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(w.depthTexture.format===Xr)fe(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function Ce(C){const w=n.get(C),$=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){const te=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),te){const ue=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,te.removeEventListener("dispose",ue)};te.addEventListener("dispose",ue),w.__depthDisposeCallback=ue}w.__boundDepthTexture=te}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const te=C.texture.mipmaps;te&&te.length>0?be(w.__webglFramebuffer[0],C):be(w.__webglFramebuffer,C)}else if($){w.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[te]),w.__webglDepthbuffer[te]===void 0)w.__webglDepthbuffer[te]=i.createRenderbuffer(),me(w.__webglDepthbuffer[te],C,!1);else{const ue=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=w.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,se)}}else{const te=C.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),me(w.__webglDepthbuffer,C,!1);else{const ue=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,se)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(C,w,$){const te=n.get(C);w!==void 0&&le(te.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Ce(C)}function U(C){const w=C.texture,$=n.get(C),te=n.get(w);C.addEventListener("dispose",A);const ue=C.textures,se=C.isWebGLCubeRenderTarget===!0,Oe=ue.length>1;if(Oe||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=w.version,a.memory.textures++),se){$.__webglFramebuffer=[];for(let we=0;we<6;we++)if(w.mipmaps&&w.mipmaps.length>0){$.__webglFramebuffer[we]=[];for(let Ue=0;Ue<w.mipmaps.length;Ue++)$.__webglFramebuffer[we][Ue]=i.createFramebuffer()}else $.__webglFramebuffer[we]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){$.__webglFramebuffer=[];for(let we=0;we<w.mipmaps.length;we++)$.__webglFramebuffer[we]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Oe)for(let we=0,Ue=ue.length;we<Ue;we++){const Fe=n.get(ue[we]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&fe(C)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let we=0;we<ue.length;we++){const Ue=ue[we];$.__webglColorRenderbuffer[we]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[we]);const Fe=r.convert(Ue.format,Ue.colorSpace),xe=r.convert(Ue.type),Le=b(Ue.internalFormat,Fe,xe,Ue.colorSpace,C.isXRRenderTarget===!0),He=ve(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,Le,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,$.__webglColorRenderbuffer[we])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),me($.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Q(i.TEXTURE_CUBE_MAP,w);for(let we=0;we<6;we++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ue=0;Ue<w.mipmaps.length;Ue++)le($.__webglFramebuffer[we][Ue],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ue);else le($.__webglFramebuffer[we],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);m(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let we=0,Ue=ue.length;we<Ue;we++){const Fe=ue[we],xe=n.get(Fe);let Le=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Le=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Le,xe.__webglTexture),Q(Le,Fe),le($.__webglFramebuffer,C,Fe,i.COLOR_ATTACHMENT0+we,Le,0),m(Fe)&&p(Le)}t.unbindTexture()}else{let we=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(we=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,te.__webglTexture),Q(we,w),w.mipmaps&&w.mipmaps.length>0)for(let Ue=0;Ue<w.mipmaps.length;Ue++)le($.__webglFramebuffer[Ue],C,w,i.COLOR_ATTACHMENT0,we,Ue);else le($.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,we,0);m(w)&&p(we),t.unbindTexture()}C.depthBuffer&&Ce(C)}function re(C){const w=C.textures;for(let $=0,te=w.length;$<te;$++){const ue=w[$];if(m(ue)){const se=x(C),Oe=n.get(ue).__webglTexture;t.bindTexture(se,Oe),p(se),t.unbindTexture()}}}const ae=[],W=[];function ee(C){if(C.samples>0){if(fe(C)===!1){const w=C.textures,$=C.width,te=C.height;let ue=i.COLOR_BUFFER_BIT;const se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=n.get(C),we=w.length>1;if(we)for(let Fe=0;Fe<w.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);const Ue=C.texture.mipmaps;Ue&&Ue.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Fe=0;Fe<w.length;Fe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),we){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Fe]);const xe=n.get(w[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xe,0)}i.blitFramebuffer(0,0,$,te,0,0,$,te,ue,i.NEAREST),c===!0&&(ae.length=0,W.length=0,ae.push(i.COLOR_ATTACHMENT0+Fe),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ae.push(se),W.push(se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,W)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),we)for(let Fe=0;Fe<w.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Fe]);const xe=n.get(w[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ve(C){return Math.min(s.maxSamples,C.samples)}function fe(C){const w=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function pe(C){const w=a.render.frame;f.get(C)!==w&&(f.set(C,w),C.update())}function ye(C,w){const $=C.colorSpace,te=C.format,ue=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||$!==en&&$!==di&&(rt.getTransfer($)===lt?(te!==pn||ue!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),w}function Ae(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=I,this.setTexture2D=D,this.setTexture2DArray=N,this.setTexture3D=z,this.setTextureCube=L,this.rebindTextures=Ke,this.setupRenderTarget=U,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=le,this.useMultisampledRTT=fe}function Z1(i,e){function t(n,s=di){let r;const a=rt.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===uf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ld)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cd)return i.BYTE;if(n===Pd)return i.SHORT;if(n===Vr)return i.UNSIGNED_SHORT;if(n===ff)return i.INT;if(n===Fi)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Un)return i.HALF_FLOAT;if(n===Id)return i.ALPHA;if(n===Nd)return i.RGB;if(n===pn)return i.RGBA;if(n===jr)return i.DEPTH_COMPONENT;if(n===Xr)return i.DEPTH_STENCIL;if(n===Lo)return i.RED;if(n===df)return i.RED_INTEGER;if(n===Ud)return i.RG;if(n===pf)return i.RG_INTEGER;if(n===mf)return i.RGBA_INTEGER;if(n===ao||n===oo||n===co||n===lo)if(a===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ll||n===fl||n===ul||n===hl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dl||n===pl||n===ml)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dl||n===pl)return a===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ml)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gl||n===vl||n===bl||n===xl||n===_l||n===yl||n===Ml||n===wl||n===Sl||n===El||n===Tl||n===Al||n===Rl||n===Cl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_l)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===El)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Al)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pl||n===Ll||n===Dl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Pl)return a===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Il||n===Nl||n===Ul||n===kl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Il)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Q1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ey=`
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

}`;class ty{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Qd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new gt({vertexShader:Q1,fragmentShader:ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ny extends rr{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,u=null,h=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new ty,p={},x=t.getContextAttributes();let b=null,_=null;const E=[],T=[],A=new de;let S=null;const M=new Jt;M.viewport=new at;const y=new Jt;y.viewport=new at;const P=[M,y],I=new dv;let O=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let Z=E[B];return Z===void 0&&(Z=new fc,E[B]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(B){let Z=E[B];return Z===void 0&&(Z=new fc,E[B]=Z),Z.getGripSpace()},this.getHand=function(B){let Z=E[B];return Z===void 0&&(Z=new fc,E[B]=Z),Z.getHandSpace()};function D(B){const Z=T.indexOf(B.inputSource);if(Z===-1)return;const le=E[Z];le!==void 0&&(le.update(B.inputSource,B.frame,l||a),le.dispatchEvent({type:B.type,data:B.inputSource}))}function N(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",z);for(let B=0;B<E.length;B++){const Z=T[B];Z!==null&&(T[B]=null,E[B].disconnect(Z))}O=null,k=null,m.reset();for(const B in p)delete p[B];e.setRenderTarget(b),d=null,h=null,u=null,s=null,_=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",N),s.addEventListener("inputsourceschange",z),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,me=null,be=null;x.depth&&(be=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=x.stencil?Xr:jr,me=x.stencil?Wr:Fi);const Ce={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Ce),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new gn(h.textureWidth,h.textureHeight,{format:pn,type:kn,depthTexture:new Ef(h.textureWidth,h.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const le={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new gn(d.framebufferWidth,d.framebufferHeight,{format:pn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(B){for(let Z=0;Z<B.removed.length;Z++){const le=B.removed[Z],me=T.indexOf(le);me>=0&&(T[me]=null,E[me].disconnect(le))}for(let Z=0;Z<B.added.length;Z++){const le=B.added[Z];let me=T.indexOf(le);if(me===-1){for(let Ce=0;Ce<E.length;Ce++)if(Ce>=T.length){T.push(le),me=Ce;break}else if(T[Ce]===null){T[Ce]=le,me=Ce;break}if(me===-1)break}const be=E[me];be&&be.connect(le)}}const L=new F,H=new F;function j(B,Z,le){L.setFromMatrixPosition(Z.matrixWorld),H.setFromMatrixPosition(le.matrixWorld);const me=L.distanceTo(H),be=Z.projectionMatrix.elements,Ce=le.projectionMatrix.elements,Ke=be[14]/(be[10]-1),U=be[14]/(be[10]+1),re=(be[9]+1)/be[5],ae=(be[9]-1)/be[5],W=(be[8]-1)/be[0],ee=(Ce[8]+1)/Ce[0],ve=Ke*W,fe=Ke*ee,pe=me/(-W+ee),ye=pe*-W;if(Z.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(ye),B.translateZ(pe),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),be[10]===-1)B.projectionMatrix.copy(Z.projectionMatrix),B.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const Ae=Ke+pe,C=U+pe,w=ve-ye,$=fe+(me-ye),te=re*U/C*Ae,ue=ae*U/C*Ae;B.projectionMatrix.makePerspective(w,$,te,ue,Ae,C),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function X(B,Z){Z===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(Z.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let Z=B.near,le=B.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(le=m.depthFar)),I.near=y.near=M.near=Z,I.far=y.far=M.far=le,(O!==I.near||k!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,k=I.far),I.layers.mask=B.layers.mask|6,M.layers.mask=I.layers.mask&3,y.layers.mask=I.layers.mask&5;const me=B.parent,be=I.cameras;X(I,me);for(let Ce=0;Ce<be.length;Ce++)X(be[Ce],me);be.length===2?j(I,M,y):I.projectionMatrix.copy(M.projectionMatrix),Q(B,I,me)};function Q(B,Z,le){le===null?B.matrix.copy(Z.matrixWorld):(B.matrix.copy(le.matrixWorld),B.matrix.invert(),B.matrix.multiply(Z.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(Z.projectionMatrix),B.projectionMatrixInverse.copy(Z.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Ys*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(B){c=B,h!==null&&(h.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(B){return p[B]};let q=null;function V(B,Z){if(f=Z.getViewerPose(l||a),g=Z,f!==null){const le=f.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let me=!1;le.length!==I.cameras.length&&(I.cameras.length=0,me=!0);for(let U=0;U<le.length;U++){const re=le[U];let ae=null;if(d!==null)ae=d.getViewport(re);else{const ee=u.getViewSubImage(h,re);ae=ee.viewport,U===0&&(e.setRenderTargetTextures(_,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(_))}let W=P[U];W===void 0&&(W=new Jt,W.layers.enable(U),W.viewport=new at,P[U]=W),W.matrix.fromArray(re.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(re.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(ae.x,ae.y,ae.width,ae.height),U===0&&(I.matrix.copy(W.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),me===!0&&I.cameras.push(W)}const be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const U=u.getDepthInformation(le[0]);U&&U.isValid&&U.texture&&m.init(U,s.renderState)}if(be&&be.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let U=0;U<le.length;U++){const re=le[U].camera;if(re){let ae=p[re];ae||(ae=new Qd,p[re]=ae);const W=u.getCameraImage(re);ae.sourceTexture=W}}}}for(let le=0;le<E.length;le++){const me=T[le],be=E[le];me!==null&&be!==void 0&&be.update(me,Z,l||a)}q&&q(B,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}const ce=new dp;ce.setAnimationLoop(V),this.setAnimationLoop=function(B){q=B},this.dispose=function(){}}}const Xi=new $n,iy=new Je;function sy(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Wd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,b,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),f(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,x,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=e.get(p),b=x.envMap,_=x.envMapRotation;b&&(m.envMap.value=b,Xi.copy(_),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),m.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(Xi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ry(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,b){const _=b.program;n.uniformBlockBinding(x,_)}function l(x,b){let _=s[x.id];_===void 0&&(g(x),_=f(x),s[x.id]=_,x.addEventListener("dispose",m));const E=b.program;n.updateUBOMapping(x,E);const T=e.render.frame;r[x.id]!==T&&(h(x),r[x.id]=T)}function f(x){const b=u();x.__bindingPointIndex=b;const _=i.createBuffer(),E=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){const b=s[x.id],_=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,A=_.length;T<A;T++){const S=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,y=S.length;M<y;M++){const P=S[M];if(d(P,T,M,E)===!0){const I=P.__offset,O=Array.isArray(P.value)?P.value:[P.value];let k=0;for(let D=0;D<O.length;D++){const N=O[D],z=v(N);typeof N=="number"||typeof N=="boolean"?(P.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,I+k,P.__data)):N.isMatrix3?(P.__data[0]=N.elements[0],P.__data[1]=N.elements[1],P.__data[2]=N.elements[2],P.__data[3]=0,P.__data[4]=N.elements[3],P.__data[5]=N.elements[4],P.__data[6]=N.elements[5],P.__data[7]=0,P.__data[8]=N.elements[6],P.__data[9]=N.elements[7],P.__data[10]=N.elements[8],P.__data[11]=0):(N.toArray(P.__data,k),k+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,b,_,E){const T=x.value,A=b+"_"+_;if(E[A]===void 0)return typeof T=="number"||typeof T=="boolean"?E[A]=T:E[A]=T.clone(),!0;{const S=E[A];if(typeof T=="number"||typeof T=="boolean"){if(S!==T)return E[A]=T,!0}else if(S.equals(T)===!1)return S.copy(T),!0}return!1}function g(x){const b=x.uniforms;let _=0;const E=16;for(let A=0,S=b.length;A<S;A++){const M=Array.isArray(b[A])?b[A]:[b[A]];for(let y=0,P=M.length;y<P;y++){const I=M[y],O=Array.isArray(I.value)?I.value:[I.value];for(let k=0,D=O.length;k<D;k++){const N=O[k],z=v(N),L=_%E,H=L%z.boundary,j=L+H;_+=H,j!==0&&E-j<z.storage&&(_+=E-j),I.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=z.storage}}}const T=_%E;return T>0&&(_+=E-T),x.__size=_,x.__cache={},this}function v(x){const b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function m(x){const b=x.target;b.removeEventListener("dispose",m);const _=a.indexOf(b.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class ay{constructor(e={}){const{canvas:t=I0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const x=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let E=!1;this._outputColorSpace=Pt;let T=0,A=0,S=null,M=-1,y=null;const P=new at,I=new at;let O=null;const k=new Ee(0);let D=0,N=t.width,z=t.height,L=1,H=null,j=null;const X=new at(0,0,N,z),Q=new at(0,0,N,z);let q=!1;const V=new wf;let ce=!1,B=!1;const Z=new Je,le=new F,me=new at,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ce=!1;function Ke(){return S===null?L:1}let U=n;function re(R,K){return t.getContext(R,K)}try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${cf}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",ge,!1),U===null){const K="webgl2";if(U=re(K,R),U===null)throw re(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ae,W,ee,ve,fe,pe,ye,Ae,C,w,$,te,ue,se,Oe,we,Ue,Fe,xe,Le,He,ze,Re,Ve;function G(){ae=new g_(U),ae.init(),ze=new Z1(U,ae),W=new l_(U,ae,e,ze),ee=new Y1(U,ae),W.reversedDepthBuffer&&h&&ee.buffers.depth.setReversed(!0),ve=new x_(U),fe=new F1,pe=new J1(U,ae,ee,fe,W,ze,ve),ye=new u_(_),Ae=new m_(_),C=new Ev(U),Re=new o_(U,C),w=new v_(U,C,ve,Re),$=new y_(U,w,C,ve),xe=new __(U,W,pe),we=new f_(fe),te=new k1(_,ye,Ae,ae,W,Re,we),ue=new sy(_,fe),se=new z1,Oe=new j1(ae),Fe=new a_(_,ye,Ae,ee,$,d,c),Ue=new $1(_,$,W),Ve=new ry(U,ve,W,ee),Le=new c_(U,ae,ve),He=new b_(U,ae,ve),ve.programs=te.programs,_.capabilities=W,_.extensions=ae,_.properties=fe,_.renderLists=se,_.shadowMap=Ue,_.state=ee,_.info=ve}G();const _e=new ny(_,U);this.xr=_e,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const R=ae.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ae.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(R){R!==void 0&&(L=R,this.setSize(N,z,!1))},this.getSize=function(R){return R.set(N,z)},this.setSize=function(R,K,ne=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,z=K,t.width=Math.floor(R*L),t.height=Math.floor(K*L),ne===!0&&(t.style.width=R+"px",t.style.height=K+"px"),this.setViewport(0,0,R,K)},this.getDrawingBufferSize=function(R){return R.set(N*L,z*L).floor()},this.setDrawingBufferSize=function(R,K,ne){N=R,z=K,L=ne,t.width=Math.floor(R*ne),t.height=Math.floor(K*ne),this.setViewport(0,0,R,K)},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(X)},this.setViewport=function(R,K,ne,ie){R.isVector4?X.set(R.x,R.y,R.z,R.w):X.set(R,K,ne,ie),ee.viewport(P.copy(X).multiplyScalar(L).round())},this.getScissor=function(R){return R.copy(Q)},this.setScissor=function(R,K,ne,ie){R.isVector4?Q.set(R.x,R.y,R.z,R.w):Q.set(R,K,ne,ie),ee.scissor(I.copy(Q).multiplyScalar(L).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(R){ee.setScissorTest(q=R)},this.setOpaqueSort=function(R){H=R},this.setTransparentSort=function(R){j=R},this.getClearColor=function(R){return R.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(R=!0,K=!0,ne=!0){let ie=0;if(R){let Y=!1;if(S!==null){const Me=S.texture.format;Y=Me===mf||Me===pf||Me===df}if(Y){const Me=S.texture.type,De=Me===kn||Me===Fi||Me===Vr||Me===Wr||Me===uf||Me===hf,Be=Fe.getClearColor(),ke=Fe.getClearAlpha(),qe=Be.r,$e=Be.g,Ge=Be.b;De?(g[0]=qe,g[1]=$e,g[2]=Ge,g[3]=ke,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=qe,v[1]=$e,v[2]=Ge,v[3]=ke,U.clearBufferiv(U.COLOR,0,v))}else ie|=U.COLOR_BUFFER_BIT}K&&(ie|=U.DEPTH_BUFFER_BIT),ne&&(ie|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Fe.dispose(),se.dispose(),Oe.dispose(),fe.dispose(),ye.dispose(),Ae.dispose(),$.dispose(),Re.dispose(),Ve.dispose(),te.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",vn),_e.removeEventListener("sessionend",_i),Zn.stop()};function Se(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const R=ve.autoReset,K=Ue.enabled,ne=Ue.autoUpdate,ie=Ue.needsUpdate,Y=Ue.type;G(),ve.autoReset=R,Ue.enabled=K,Ue.autoUpdate=ne,Ue.needsUpdate=ie,Ue.type=Y}function ge(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function he(R){const K=R.target;K.removeEventListener("dispose",he),Ne(K)}function Ne(R){Xe(R),fe.remove(R)}function Xe(R){const K=fe.get(R).programs;K!==void 0&&(K.forEach(function(ne){te.releaseProgram(ne)}),R.isShaderMaterial&&te.releaseShaderCache(R))}this.renderBufferDirect=function(R,K,ne,ie,Y,Me){K===null&&(K=be);const De=Y.isMesh&&Y.matrixWorld.determinant()<0,Be=Te(R,K,ne,ie,Y);ee.setMaterial(ie,De);let ke=ne.index,qe=1;if(ie.wireframe===!0){if(ke=w.getWireframeAttribute(ne),ke===void 0)return;qe=2}const $e=ne.drawRange,Ge=ne.attributes.position;let st=$e.start*qe,pt=($e.start+$e.count)*qe;Me!==null&&(st=Math.max(st,Me.start*qe),pt=Math.min(pt,(Me.start+Me.count)*qe)),ke!==null?(st=Math.max(st,0),pt=Math.min(pt,ke.count)):Ge!=null&&(st=Math.max(st,0),pt=Math.min(pt,Ge.count));const Et=pt-st;if(Et<0||Et===1/0)return;Re.setup(Y,ie,Be,ne,ke);let bt,vt=Le;if(ke!==null&&(bt=C.get(ke),vt=He,vt.setIndex(bt)),Y.isMesh)ie.wireframe===!0?(ee.setLineWidth(ie.wireframeLinewidth*Ke()),vt.setMode(U.LINES)):vt.setMode(U.TRIANGLES);else if(Y.isLine){let We=ie.linewidth;We===void 0&&(We=1),ee.setLineWidth(We*Ke()),Y.isLineSegments?vt.setMode(U.LINES):Y.isLineLoop?vt.setMode(U.LINE_LOOP):vt.setMode(U.LINE_STRIP)}else Y.isPoints?vt.setMode(U.POINTS):Y.isSprite&&vt.setMode(U.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Jr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))vt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const We=Y._multiDrawStarts,yt=Y._multiDrawCounts,ct=Y._multiDrawCount,cn=ke?C.get(ke).bytesPerElement:1,hs=fe.get(ie).currentProgram.getUniforms();for(let ln=0;ln<ct;ln++)hs.setValue(U,"_gl_DrawID",ln),vt.render(We[ln]/cn,yt[ln])}else if(Y.isInstancedMesh)vt.renderInstances(st,Et,Y.count);else if(ne.isInstancedBufferGeometry){const We=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,yt=Math.min(ne.instanceCount,We);vt.renderInstances(st,Et,yt)}else vt.render(st,Et)};function dt(R,K,ne){R.transparent===!0&&R.side===_t&&R.forceSinglePass===!1?(R.side=jt,R.needsUpdate=!0,zi(R,K,ne),R.side=qn,R.needsUpdate=!0,zi(R,K,ne),R.side=_t):zi(R,K,ne)}this.compile=function(R,K,ne=null){ne===null&&(ne=R),p=Oe.get(ne),p.init(K),b.push(p),ne.traverseVisible(function(Y){Y.isLight&&Y.layers.test(K.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),R!==ne&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(K.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();const ie=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Me=Y.material;if(Me)if(Array.isArray(Me))for(let De=0;De<Me.length;De++){const Be=Me[De];dt(Be,ne,Y),ie.add(Be)}else dt(Me,ne,Y),ie.add(Me)}),p=b.pop(),ie},this.compileAsync=function(R,K,ne=null){const ie=this.compile(R,K,ne);return new Promise(Y=>{function Me(){if(ie.forEach(function(De){fe.get(De).currentProgram.isReady()&&ie.delete(De)}),ie.size===0){Y(R);return}setTimeout(Me,10)}ae.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let ot=null;function Tn(R){ot&&ot(R)}function vn(){Zn.stop()}function _i(){Zn.start()}const Zn=new dp;Zn.setAnimationLoop(Tn),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(R){ot=R,_e.setAnimationLoop(R),R===null?Zn.stop():Zn.start()},_e.addEventListener("sessionstart",vn),_e.addEventListener("sessionend",_i),this.render=function(R,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(K),K=_e.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,K,S),p=Oe.get(R,b.length),p.init(K),b.push(p),Z.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),V.setFromProjectionMatrix(Z,Vn,K.reversedDepth),B=this.localClippingEnabled,ce=we.init(this.clippingPlanes,B),m=se.get(R,x.length),m.init(),x.push(m),_e.enabled===!0&&_e.isPresenting===!0){const Me=_.xr.getDepthSensingMesh();Me!==null&&fr(Me,K,-1/0,_.sortObjects)}fr(R,K,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(H,j),Ce=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Ce&&Fe.addToRenderList(m,R),this.info.render.frame++,ce===!0&&we.beginShadows();const ne=p.state.shadowsArray;Ue.render(ne,R,K),ce===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();const ie=m.opaque,Y=m.transmissive;if(p.setupLights(),K.isArrayCamera){const Me=K.cameras;if(Y.length>0)for(let De=0,Be=Me.length;De<Be;De++){const ke=Me[De];fs(ie,Y,R,ke)}Ce&&Fe.render(R);for(let De=0,Be=Me.length;De<Be;De++){const ke=Me[De];ca(m,R,ke,ke.viewport)}}else Y.length>0&&fs(ie,Y,R,K),Ce&&Fe.render(R),ca(m,R,K);S!==null&&A===0&&(pe.updateMultisampleRenderTarget(S),pe.updateRenderTargetMipmap(S)),R.isScene===!0&&R.onAfterRender(_,R,K),Re.resetDefaultState(),M=-1,y=null,b.pop(),b.length>0?(p=b[b.length-1],ce===!0&&we.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function fr(R,K,ne,ie){if(R.visible===!1)return;if(R.layers.test(K.layers)){if(R.isGroup)ne=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(K);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||V.intersectsSprite(R)){ie&&me.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Z);const De=$.update(R),Be=R.material;Be.visible&&m.push(R,De,Be,ne,me.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||V.intersectsObject(R))){const De=$.update(R),Be=R.material;if(ie&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),me.copy(R.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),me.copy(De.boundingSphere.center)),me.applyMatrix4(R.matrixWorld).applyMatrix4(Z)),Array.isArray(Be)){const ke=De.groups;for(let qe=0,$e=ke.length;qe<$e;qe++){const Ge=ke[qe],st=Be[Ge.materialIndex];st&&st.visible&&m.push(R,De,st,ne,me.z,Ge)}}else Be.visible&&m.push(R,De,Be,ne,me.z,null)}}const Me=R.children;for(let De=0,Be=Me.length;De<Be;De++)fr(Me[De],K,ne,ie)}function ca(R,K,ne,ie){const Y=R.opaque,Me=R.transmissive,De=R.transparent;p.setupLightsView(ne),ce===!0&&we.setGlobalState(_.clippingPlanes,ne),ie&&ee.viewport(P.copy(ie)),Y.length>0&&us(Y,K,ne),Me.length>0&&us(Me,K,ne),De.length>0&&us(De,K,ne),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function fs(R,K,ne,ie){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ie.id]===void 0&&(p.state.transmissionRenderTarget[ie.id]=new gn(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?Un:kn,minFilter:Gn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));const Me=p.state.transmissionRenderTarget[ie.id],De=ie.viewport||P;Me.setSize(De.z*_.transmissionResolutionScale,De.w*_.transmissionResolutionScale);const Be=_.getRenderTarget(),ke=_.getActiveCubeFace(),qe=_.getActiveMipmapLevel();_.setRenderTarget(Me),_.getClearColor(k),D=_.getClearAlpha(),D<1&&_.setClearColor(16777215,.5),_.clear(),Ce&&Fe.render(ne);const $e=_.toneMapping;_.toneMapping=Ni;const Ge=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),p.setupLightsView(ie),ce===!0&&we.setGlobalState(_.clippingPlanes,ie),us(R,ne,ie),pe.updateMultisampleRenderTarget(Me),pe.updateRenderTargetMipmap(Me),ae.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let pt=0,Et=K.length;pt<Et;pt++){const bt=K[pt],vt=bt.object,We=bt.geometry,yt=bt.material,ct=bt.group;if(yt.side===_t&&vt.layers.test(ie.layers)){const cn=yt.side;yt.side=jt,yt.needsUpdate=!0,yi(vt,ne,ie,We,yt,ct),yt.side=cn,yt.needsUpdate=!0,st=!0}}st===!0&&(pe.updateMultisampleRenderTarget(Me),pe.updateRenderTargetMipmap(Me))}_.setRenderTarget(Be,ke,qe),_.setClearColor(k,D),Ge!==void 0&&(ie.viewport=Ge),_.toneMapping=$e}function us(R,K,ne){const ie=K.isScene===!0?K.overrideMaterial:null;for(let Y=0,Me=R.length;Y<Me;Y++){const De=R[Y],Be=De.object,ke=De.geometry,qe=De.group;let $e=De.material;$e.allowOverride===!0&&ie!==null&&($e=ie),Be.layers.test(ne.layers)&&yi(Be,K,ne,ke,$e,qe)}}function yi(R,K,ne,ie,Y,Me){R.onBeforeRender(_,K,ne,ie,Y,Me),R.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(_,K,ne,ie,R,Me),Y.transparent===!0&&Y.side===_t&&Y.forceSinglePass===!1?(Y.side=jt,Y.needsUpdate=!0,_.renderBufferDirect(ne,K,ie,Y,R,Me),Y.side=qn,Y.needsUpdate=!0,_.renderBufferDirect(ne,K,ie,Y,R,Me),Y.side=_t):_.renderBufferDirect(ne,K,ie,Y,R,Me),R.onAfterRender(_,K,ne,ie,Y,Me)}function zi(R,K,ne){K.isScene!==!0&&(K=be);const ie=fe.get(R),Y=p.state.lights,Me=p.state.shadowsArray,De=Y.state.version,Be=te.getParameters(R,Y.state,Me,K,ne),ke=te.getProgramCacheKey(Be);let qe=ie.programs;ie.environment=R.isMeshStandardMaterial?K.environment:null,ie.fog=K.fog,ie.envMap=(R.isMeshStandardMaterial?Ae:ye).get(R.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&R.envMap===null?K.environmentRotation:R.envMapRotation,qe===void 0&&(R.addEventListener("dispose",he),qe=new Map,ie.programs=qe);let $e=qe.get(ke);if($e!==void 0){if(ie.currentProgram===$e&&ie.lightsStateVersion===De)return oe(R,Be),$e}else Be.uniforms=te.getUniforms(R),R.onBeforeCompile(Be,_),$e=te.acquireProgram(Be,ke),qe.set(ke,$e),ie.uniforms=Be.uniforms;const Ge=ie.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ge.clippingPlanes=we.uniform),oe(R,Be),ie.needsLights=Ze(R),ie.lightsStateVersion=De,ie.needsLights&&(Ge.ambientLightColor.value=Y.state.ambient,Ge.lightProbe.value=Y.state.probe,Ge.directionalLights.value=Y.state.directional,Ge.directionalLightShadows.value=Y.state.directionalShadow,Ge.spotLights.value=Y.state.spot,Ge.spotLightShadows.value=Y.state.spotShadow,Ge.rectAreaLights.value=Y.state.rectArea,Ge.ltc_1.value=Y.state.rectAreaLTC1,Ge.ltc_2.value=Y.state.rectAreaLTC2,Ge.pointLights.value=Y.state.point,Ge.pointLightShadows.value=Y.state.pointShadow,Ge.hemisphereLights.value=Y.state.hemi,Ge.directionalShadowMap.value=Y.state.directionalShadowMap,Ge.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ge.spotShadowMap.value=Y.state.spotShadowMap,Ge.spotLightMatrix.value=Y.state.spotLightMatrix,Ge.spotLightMap.value=Y.state.spotLightMap,Ge.pointShadowMap.value=Y.state.pointShadowMap,Ge.pointShadowMatrix.value=Y.state.pointShadowMatrix),ie.currentProgram=$e,ie.uniformsList=null,$e}function J(R){if(R.uniformsList===null){const K=R.currentProgram.getUniforms();R.uniformsList=fo.seqWithValue(K.seq,R.uniforms)}return R.uniformsList}function oe(R,K){const ne=fe.get(R);ne.outputColorSpace=K.outputColorSpace,ne.batching=K.batching,ne.batchingColor=K.batchingColor,ne.instancing=K.instancing,ne.instancingColor=K.instancingColor,ne.instancingMorph=K.instancingMorph,ne.skinning=K.skinning,ne.morphTargets=K.morphTargets,ne.morphNormals=K.morphNormals,ne.morphColors=K.morphColors,ne.morphTargetsCount=K.morphTargetsCount,ne.numClippingPlanes=K.numClippingPlanes,ne.numIntersection=K.numClipIntersection,ne.vertexAlphas=K.vertexAlphas,ne.vertexTangents=K.vertexTangents,ne.toneMapping=K.toneMapping}function Te(R,K,ne,ie,Y){K.isScene!==!0&&(K=be),pe.resetTextureUnits();const Me=K.fog,De=ie.isMeshStandardMaterial?K.environment:null,Be=S===null?_.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:en,ke=(ie.isMeshStandardMaterial?Ae:ye).get(ie.envMap||De),qe=ie.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,$e=!!ne.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Ge=!!ne.morphAttributes.position,st=!!ne.morphAttributes.normal,pt=!!ne.morphAttributes.color;let Et=Ni;ie.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Et=_.toneMapping);const bt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,vt=bt!==void 0?bt.length:0,We=fe.get(ie),yt=p.state.lights;if(ce===!0&&(B===!0||R!==y)){const Xt=R===y&&ie.id===M;we.setState(ie,R,Xt)}let ct=!1;ie.version===We.__version?(We.needsLights&&We.lightsStateVersion!==yt.state.version||We.outputColorSpace!==Be||Y.isBatchedMesh&&We.batching===!1||!Y.isBatchedMesh&&We.batching===!0||Y.isBatchedMesh&&We.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&We.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&We.instancing===!1||!Y.isInstancedMesh&&We.instancing===!0||Y.isSkinnedMesh&&We.skinning===!1||!Y.isSkinnedMesh&&We.skinning===!0||Y.isInstancedMesh&&We.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&We.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&We.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&We.instancingMorph===!1&&Y.morphTexture!==null||We.envMap!==ke||ie.fog===!0&&We.fog!==Me||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==we.numPlanes||We.numIntersection!==we.numIntersection)||We.vertexAlphas!==qe||We.vertexTangents!==$e||We.morphTargets!==Ge||We.morphNormals!==st||We.morphColors!==pt||We.toneMapping!==Et||We.morphTargetsCount!==vt)&&(ct=!0):(ct=!0,We.__version=ie.version);let cn=We.currentProgram;ct===!0&&(cn=zi(ie,K,Y));let hs=!1,ln=!1,ur=!1;const Mt=cn.getUniforms(),bn=We.uniforms;if(ee.useProgram(cn.program)&&(hs=!0,ln=!0,ur=!0),ie.id!==M&&(M=ie.id,ln=!0),hs||y!==R){ee.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Mt.setValue(U,"projectionMatrix",R.projectionMatrix),Mt.setValue(U,"viewMatrix",R.matrixWorldInverse);const nn=Mt.map.cameraPosition;nn!==void 0&&nn.setValue(U,le.setFromMatrixPosition(R.matrixWorld)),W.logarithmicDepthBuffer&&Mt.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Mt.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,ln=!0,ur=!0)}if(Y.isSkinnedMesh){Mt.setOptional(U,Y,"bindMatrix"),Mt.setOptional(U,Y,"bindMatrixInverse");const Xt=Y.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),Mt.setValue(U,"boneTexture",Xt.boneTexture,pe))}Y.isBatchedMesh&&(Mt.setOptional(U,Y,"batchingTexture"),Mt.setValue(U,"batchingTexture",Y._matricesTexture,pe),Mt.setOptional(U,Y,"batchingIdTexture"),Mt.setValue(U,"batchingIdTexture",Y._indirectTexture,pe),Mt.setOptional(U,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Mt.setValue(U,"batchingColorTexture",Y._colorsTexture,pe));const xn=ne.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&xe.update(Y,ne,cn),(ln||We.receiveShadow!==Y.receiveShadow)&&(We.receiveShadow=Y.receiveShadow,Mt.setValue(U,"receiveShadow",Y.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(bn.envMap.value=ke,bn.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&K.environment!==null&&(bn.envMapIntensity.value=K.environmentIntensity),ln&&(Mt.setValue(U,"toneMappingExposure",_.toneMappingExposure),We.needsLights&&nt(bn,ur),Me&&ie.fog===!0&&ue.refreshFogUniforms(bn,Me),ue.refreshMaterialUniforms(bn,ie,L,z,p.state.transmissionRenderTarget[R.id]),fo.upload(U,J(We),bn,pe)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(fo.upload(U,J(We),bn,pe),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Mt.setValue(U,"center",Y.center),Mt.setValue(U,"modelViewMatrix",Y.modelViewMatrix),Mt.setValue(U,"normalMatrix",Y.normalMatrix),Mt.setValue(U,"modelMatrix",Y.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){const Xt=ie.uniformsGroups;for(let nn=0,Oo=Xt.length;nn<Oo;nn++){const Bi=Xt[nn];Ve.update(Bi,cn),Ve.bind(Bi,cn)}}return cn}function nt(R,K){R.ambientLightColor.needsUpdate=K,R.lightProbe.needsUpdate=K,R.directionalLights.needsUpdate=K,R.directionalLightShadows.needsUpdate=K,R.pointLights.needsUpdate=K,R.pointLightShadows.needsUpdate=K,R.spotLights.needsUpdate=K,R.spotLightShadows.needsUpdate=K,R.rectAreaLights.needsUpdate=K,R.hemisphereLights.needsUpdate=K}function Ze(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(R,K,ne){const ie=fe.get(R);ie.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),fe.get(R.texture).__webglTexture=K,fe.get(R.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ne,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,K){const ne=fe.get(R);ne.__webglFramebuffer=K,ne.__useDefaultFramebuffer=K===void 0};const Rt=U.createFramebuffer();this.setRenderTarget=function(R,K=0,ne=0){S=R,T=K,A=ne;let ie=!0,Y=null,Me=!1,De=!1;if(R){const ke=fe.get(R);if(ke.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(U.FRAMEBUFFER,null),ie=!1;else if(ke.__webglFramebuffer===void 0)pe.setupRenderTarget(R);else if(ke.__hasExternalTextures)pe.rebindTextures(R,fe.get(R.texture).__webglTexture,fe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ge=R.depthTexture;if(ke.__boundDepthTexture!==Ge){if(Ge!==null&&fe.has(Ge)&&(R.width!==Ge.image.width||R.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(R)}}const qe=R.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(De=!0);const $e=fe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray($e[K])?Y=$e[K][ne]:Y=$e[K],Me=!0):R.samples>0&&pe.useMultisampledRTT(R)===!1?Y=fe.get(R).__webglMultisampledFramebuffer:Array.isArray($e)?Y=$e[ne]:Y=$e,P.copy(R.viewport),I.copy(R.scissor),O=R.scissorTest}else P.copy(X).multiplyScalar(L).floor(),I.copy(Q).multiplyScalar(L).floor(),O=q;if(ne!==0&&(Y=Rt),ee.bindFramebuffer(U.FRAMEBUFFER,Y)&&ie&&ee.drawBuffers(R,Y),ee.viewport(P),ee.scissor(I),ee.setScissorTest(O),Me){const ke=fe.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+K,ke.__webglTexture,ne)}else if(De){const ke=K;for(let qe=0;qe<R.textures.length;qe++){const $e=fe.get(R.textures[qe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+qe,$e.__webglTexture,ne,ke)}}else if(R!==null&&ne!==0){const ke=fe.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ke.__webglTexture,ne)}M=-1},this.readRenderTargetPixels=function(R,K,ne,ie,Y,Me,De,Be=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=fe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&De!==void 0&&(ke=ke[De]),ke){ee.bindFramebuffer(U.FRAMEBUFFER,ke);try{const qe=R.textures[Be],$e=qe.format,Ge=qe.type;if(!W.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!W.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=R.width-ie&&ne>=0&&ne<=R.height-Y&&(R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Be),U.readPixels(K,ne,ie,Y,ze.convert($e),ze.convert(Ge),Me))}finally{const qe=S!==null?fe.get(S).__webglFramebuffer:null;ee.bindFramebuffer(U.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(R,K,ne,ie,Y,Me,De,Be=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=fe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&De!==void 0&&(ke=ke[De]),ke)if(K>=0&&K<=R.width-ie&&ne>=0&&ne<=R.height-Y){ee.bindFramebuffer(U.FRAMEBUFFER,ke);const qe=R.textures[Be],$e=qe.format,Ge=qe.type;if(!W.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!W.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const st=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,st),U.bufferData(U.PIXEL_PACK_BUFFER,Me.byteLength,U.STREAM_READ),R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Be),U.readPixels(K,ne,ie,Y,ze.convert($e),ze.convert(Ge),0);const pt=S!==null?fe.get(S).__webglFramebuffer:null;ee.bindFramebuffer(U.FRAMEBUFFER,pt);const Et=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await N0(U,Et,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,st),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Me),U.deleteBuffer(st),U.deleteSync(Et),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,K=null,ne=0){const ie=Math.pow(2,-ne),Y=Math.floor(R.image.width*ie),Me=Math.floor(R.image.height*ie),De=K!==null?K.x:0,Be=K!==null?K.y:0;pe.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,ne,0,0,De,Be,Y,Me),ee.unbindTexture()};const Qn=U.createFramebuffer(),ei=U.createFramebuffer();this.copyTextureToTexture=function(R,K,ne=null,ie=null,Y=0,Me=null){Me===null&&(Y!==0?(Jr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Me=Y,Y=0):Me=0);let De,Be,ke,qe,$e,Ge,st,pt,Et;const bt=R.isCompressedTexture?R.mipmaps[Me]:R.image;if(ne!==null)De=ne.max.x-ne.min.x,Be=ne.max.y-ne.min.y,ke=ne.isBox3?ne.max.z-ne.min.z:1,qe=ne.min.x,$e=ne.min.y,Ge=ne.isBox3?ne.min.z:0;else{const xn=Math.pow(2,-Y);De=Math.floor(bt.width*xn),Be=Math.floor(bt.height*xn),R.isDataArrayTexture?ke=bt.depth:R.isData3DTexture?ke=Math.floor(bt.depth*xn):ke=1,qe=0,$e=0,Ge=0}ie!==null?(st=ie.x,pt=ie.y,Et=ie.z):(st=0,pt=0,Et=0);const vt=ze.convert(K.format),We=ze.convert(K.type);let yt;K.isData3DTexture?(pe.setTexture3D(K,0),yt=U.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(pe.setTexture2DArray(K,0),yt=U.TEXTURE_2D_ARRAY):(pe.setTexture2D(K,0),yt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,K.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,K.unpackAlignment);const ct=U.getParameter(U.UNPACK_ROW_LENGTH),cn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),hs=U.getParameter(U.UNPACK_SKIP_PIXELS),ln=U.getParameter(U.UNPACK_SKIP_ROWS),ur=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,bt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,bt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,qe),U.pixelStorei(U.UNPACK_SKIP_ROWS,$e),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ge);const Mt=R.isDataArrayTexture||R.isData3DTexture,bn=K.isDataArrayTexture||K.isData3DTexture;if(R.isDepthTexture){const xn=fe.get(R),Xt=fe.get(K),nn=fe.get(xn.__renderTarget),Oo=fe.get(Xt.__renderTarget);ee.bindFramebuffer(U.READ_FRAMEBUFFER,nn.__webglFramebuffer),ee.bindFramebuffer(U.DRAW_FRAMEBUFFER,Oo.__webglFramebuffer);for(let Bi=0;Bi<ke;Bi++)Mt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,fe.get(R).__webglTexture,Y,Ge+Bi),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,fe.get(K).__webglTexture,Me,Et+Bi)),U.blitFramebuffer(qe,$e,De,Be,st,pt,De,Be,U.DEPTH_BUFFER_BIT,U.NEAREST);ee.bindFramebuffer(U.READ_FRAMEBUFFER,null),ee.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Y!==0||R.isRenderTargetTexture||fe.has(R)){const xn=fe.get(R),Xt=fe.get(K);ee.bindFramebuffer(U.READ_FRAMEBUFFER,Qn),ee.bindFramebuffer(U.DRAW_FRAMEBUFFER,ei);for(let nn=0;nn<ke;nn++)Mt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,xn.__webglTexture,Y,Ge+nn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xn.__webglTexture,Y),bn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xt.__webglTexture,Me,Et+nn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Xt.__webglTexture,Me),Y!==0?U.blitFramebuffer(qe,$e,De,Be,st,pt,De,Be,U.COLOR_BUFFER_BIT,U.NEAREST):bn?U.copyTexSubImage3D(yt,Me,st,pt,Et+nn,qe,$e,De,Be):U.copyTexSubImage2D(yt,Me,st,pt,qe,$e,De,Be);ee.bindFramebuffer(U.READ_FRAMEBUFFER,null),ee.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else bn?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(yt,Me,st,pt,Et,De,Be,ke,vt,We,bt.data):K.isCompressedArrayTexture?U.compressedTexSubImage3D(yt,Me,st,pt,Et,De,Be,ke,vt,bt.data):U.texSubImage3D(yt,Me,st,pt,Et,De,Be,ke,vt,We,bt):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Me,st,pt,De,Be,vt,We,bt.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Me,st,pt,bt.width,bt.height,vt,bt.data):U.texSubImage2D(U.TEXTURE_2D,Me,st,pt,De,Be,vt,We,bt);U.pixelStorei(U.UNPACK_ROW_LENGTH,ct),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,cn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,hs),U.pixelStorei(U.UNPACK_SKIP_ROWS,ln),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ur),Me===0&&K.generateMipmaps&&U.generateMipmap(yt),ee.unbindTexture()},this.initRenderTarget=function(R){fe.get(R).__webglFramebuffer===void 0&&pe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?pe.setTextureCube(R,0):R.isData3DTexture?pe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?pe.setTexture2DArray(R,0):pe.setTexture2D(R,0),ee.unbindTexture()},this.resetState=function(){T=0,A=0,S=null,ee.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}}const uo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ls{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const oy=new Uo(-1,1,1,-1,0,1);class cy extends ht{constructor(){super(),this.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new je([0,2,0,0,2,0],2))}}const ly=new cy;class Fo{constructor(e){this._mesh=new tt(ly,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,oy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class fy extends ls{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof gt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Zr.clone(e.uniforms),this.material=new gt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Fo(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class xh extends ls{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class uy extends ls{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class hy{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new de);this._width=n.width,this._height=n.height,t=new gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Un}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fy(uo),this.copyPass.material.blending=gi,this.clock=new pv}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}xh!==void 0&&(a instanceof xh?n=!0:a instanceof uy&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new de);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class dy extends ls{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ee}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const py={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ee(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ir extends ls{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new de(e.x,e.y):new de(256,256),this.clearColor=new Ee(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new gn(r,a,{type:Un}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const u=new gn(r,a,{type:Un});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const h=new gn(r,a,{type:Un});h.texture.name="UnrealBloomPass.v"+f,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}const o=py;this.highPassUniforms=Zr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new de(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Zr.clone(uo.uniforms),this.blendMaterial=new gt({uniforms:this.copyUniforms,vertexShader:uo.vertexShader,fragmentShader:uo.fragmentShader,blending:_o,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ee,this._oldClearAlpha=1,this._basic=new zt,this._fsQuad=new Fo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new de(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=ir.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=ir.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new gt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new de(.5,.5)},direction:{value:new de(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}}ir.BlurDirectionX=new de(1,0);ir.BlurDirectionY=new de(0,1);const Va={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class my extends ls{constructor(){super(),this.uniforms=Zr.clone(Va.uniforms),this.material=new jg({name:Va.name,uniforms:this.uniforms,vertexShader:Va.vertexShader,fragmentShader:Va.fragmentShader}),this._fsQuad=new Fo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},rt.getTransfer(this._outputColorSpace)===lt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===yd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Md?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===wd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Sd?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Td?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===lf?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ed&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const _h="varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0., 1.); }",yh=`
  varying vec2 at; uniform highp sampler2D depth; uniform vec2 range, lens;
  float away(vec2 p) { float z = textureLod(depth, p, 0.).r; return range.x * range.y / (range.y - z * (range.y - range.x)); }
  vec3 spot(vec2 p, float z) { return vec3((p * 2. - 1.) * lens * z, z); }
`;class gy extends ls{constructor(){super(),this.needsSwap=!0,this.camera=null;const e={depth:{value:null},range:{value:new de(.1,1e3)},lens:{value:new de(1,1)},pixel:{value:new de}};this.target=new gn(1,1,{depthBuffer:!1,type:Un}),this.find=new gt({uniforms:e,vertexShader:_h,fragmentShader:`${yh} uniform vec2 pixel;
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
        }`}),this.apply=new gt({uniforms:{...e,picture:{value:null},shade:{value:this.target.texture}},vertexShader:_h,fragmentShader:`${yh} uniform sampler2D picture, shade; uniform vec2 pixel;
        void main() {
          vec4 c = texture2D(picture, at); float z = away(at), sum = 0., all = 0.;
          for (int y = -2; y <= 1; y++) for (int x = -2; x <= 1; x++) {
            vec2 s = texture2D(shade, at + (vec2(x, y) + .5) * pixel).rg; float w = exp(-abs(s.g - z) / (.04 * z + .05));
            sum += s.r * w; all += w; }
          float k = all > .01 ? sum / all : 1.;
          // Creases keep a little of their own colour instead of going grey.
          c.rgb *= mix(vec3(.16, .13, .2) + .25 * c.rgb / max(.2, max(c.r, max(c.g, c.b))), vec3(1.), k);
          gl_FragColor = c;
        }`}),this.quad=new Fo}setSize(e,t){const n=Math.max(1,Math.round(e/2)),s=Math.max(1,Math.round(t/2));this.target.setSize(n,s),this.find.uniforms.pixel.value.set(1/n,1/s)}render(e,t,n){const{find:s,apply:r,camera:a,quad:o}=this;s.uniforms.depth.value=n.depthTexture,s.uniforms.range.value.set(a.near,a.far);const c=Math.tan(a.fov*Math.PI/360);s.uniforms.lens.value.set(c*a.aspect,c),r.uniforms.picture.value=n.texture,o.material=s,e.setRenderTarget(this.target),o.render(e),o.material=r,e.setRenderTarget(this.renderToScreen?null:t),o.render(e)}dispose(){this.target.dispose(),this.find.dispose(),this.apply.dispose(),this.quad.dispose()}}function vy(i,e,t){const n=t.quality==="low",s=new ay({canvas:i,context:e});s.toneMapping=lf,s.toneMappingExposure=1.02,s.info.autoReset=!1;const r=new qd;r.background=new Ee(8445695),r.fog=new xf(12380671,110,430);const a=new hp(16773324,2.5);a.castShadow=s.shadowMap.enabled=!n,s.shadowMap.type=xd,a.shadow.mapSize.setScalar(2048),Object.assign(a.shadow.camera,{left:-26,right:26,top:30,bottom:-26,near:.4,far:118}),a.shadow.camera.updateProjectionMatrix(),a.shadow.normalBias=.03,a.shadow.bias=-2e-4,a.shadow.intensity=.72,r.add(a,a.target);let o,c,l,f;n||(o=new hy(s,new gn(1,1,{type:Un,samples:4,depthTexture:new Ef(1,1,Fi)})),c=new dy(r,null),l=new ir(new de(1,1),.34,.45,1.08),f=new gy,o.addPass(c),o.addPass(f),o.addPass(l),o.addPass(new my));const u=[];function h(g){const v=performance.now()+4;for(;u.length&&performance.now()<v;){const m=u[0];if(m.maps.length)s.initTexture(m.maps.pop());else if(m.crew)if(m.ready)u.shift(),m.done();else return;else{m.crew=new Bt().add(...m.meshes);const p=s.getRenderTarget();s.setRenderTarget(o?.readBuffer??null),s.compileAsync(m.crew,g,r).then(()=>m.ready=!0),s.setRenderTarget(p);return}}}let d;return{admit(g,v){const m=new Set;for(const{material:p}of g)for(const x of[p.map,p.normalMap,p.aoMap,p.roughnessMap,p.metalnessMap])x&&m.add(x);u.push({meshes:g,maps:[...m],done:v})},gpu:s,scene:r,light(g,v,m,p){const x=Math.round((g+9)/2)*2;a.target.position.set(0,0,-x),a.position.copy(a.target.position).addScaledVector(v,62),a.color.copy(m),a.intensity=p},resize(g,v,m){const p=[g,v,m].join();d!==p&&(d=p,s.setPixelRatio(m),s.setSize(g,v,!1),o?.setPixelRatio(m),o?.setSize(g,v))},warm(g){const v=[];r.traverse(m=>{v.push([m,m.visible,m.count,m.frustumCulled]),m.visible=!0,m.isInstancedMesh&&!m.count&&(m.count=1),m.isMesh&&(m.frustumCulled=!1)}),this.render(g);for(const[m,p,x,b]of v)m.visible=p,m.isInstancedMesh&&(m.count=x),m.frustumCulled=b},render(g){if(s.info.reset(),h(g),!o)return s.render(r,g);c.camera=f.camera=g,o.render()},dispose(){u.length=0,a.shadow.dispose(),l?.dispose(),f?.dispose(),o?.dispose(),s.dispose()}}}const wn=[{id:"course",ring:["ring_wood","mossy"],ground:["grass",5.5,"grass",9],path:["grass",4.2],sky:[3112934,7780599,14216956],sun:16774872,light:16773592,power:3,fill:.85,fog:[150,520],floor:[5216821,7321668,3964716],road:[8177227,6927679,16777215],rail:16777215,hoops:[16762911,15220783],wild:.5,clouds:1},{id:"forest",ring:["ring_wood","mossy"],ground:["moss",6.5,"moss",8],path:["deck",7],kerb:["bark",2.6,.34,1.15],sky:[5216902,11852188,14282672],sun:16774064,light:16772792,power:2.5,fill:.6,fog:[45,250],floor:[3100450,5009456,5981479],road:[9067832,7095593,13081187],rail:8015661,hoops:[16751918,4182410],wild:1.15,clouds:.25},{id:"canyon",ring:["ring_rock","red"],ground:["sand",8,"cliff",15],path:["slab",11],kerb:["cliff",5,.95,1.9],sky:[2066136,8177898,16768942],sun:16773312,light:16767392,power:3.3,fill:.7,fog:[110,420],floor:[13129772,15305285,10238754],road:[14852706,13205574,16507056],rail:11029032,hoops:[1685705,16765499],wild:1.5,clouds:.45},{id:"glacier",ring:["ring_ice","ice"],ground:["snow",11,"ice",17],path:["ice",13],kerb:["snow",6,.8,2],sky:[863334,4165577,12577525],sun:16777215,light:15004927,power:2.6,fill:.95,fog:[80,360],floor:[14676987,10475246,4166598],road:[9428212,13169403,16777215],rail:6079722,hoops:[16734858,4021247],wild:1.5,aurora:1,stars:.35},{id:"volcano",ring:["ring_lava","basalt"],ground:["basalt",12,"basalt",15],path:["tiles",8],kerb:["basalt",5,.95,1.9],sky:[1708070,7021622,16747077],sun:16747068,light:16768458,power:2.9,fill:.8,fog:[90,380],floor:[2826788,4864569,16742940],road:[3813168,5522239,16747052],rail:16742940,railGlow:1.1,hoops:[16765499,16777215],wild:1.8,clouds:.8},{id:"storm",ring:["ring_wood","wet"],ground:["pier",8,"pier",8],path:["pier",7],kerb:["bark",3,.16,1],sky:[857893,2900568,8231077],sun:13624044,light:12375786,power:2.1,fill:1.1,fog:[70,340],floor:[801356,1730680,14152434],road:[5785660,4536367,15262418],rail:3878953,hoops:[16769354,4973567],wild:2.1,clouds:1.4,bolts:1},{id:"clouds",ring:["ring_cloud","cloud"],ground:["snow",8,"snow",8],path:["snow",15],kerb:["snow",9,1.5,2.6],sky:[1327006,5217520,16769988],sun:16774876,light:16773330,power:2.2,fill:.72,fog:[140,520],floor:[16777215,14478335,16767424],road:[16777215,14150911,16758861],rail:16758861,railGlow:.6,hoops:[16736158,3112447],wild:2.2,clouds:.5,bare:1},{id:"orbit",ring:["ring_cable","cable"],ground:["plate",8,"plate",8],path:["plate",9],kerb:["plate",5,0,1],sky:[66313,199196,731740],sun:16777215,light:16777215,power:3.4,fill:.6,fog:[260,900],floor:[0,0,0],road:[2304568,3423826,6280959],rail:6280959,railGlow:2,hoops:[6280959,16777215],wild:1.5,stars:1,bare:1},{id:"belt",ring:["ring_rock","moon"],ground:["plate",8,"plate",8],path:["plate",9],kerb:["plate",5,0,1],sky:[328458,1182232,2823200],sun:16769712,light:16768174,power:3.1,fill:.42,fog:[220,800],floor:[0,0,0],road:[2827568,3813952,16751165],rail:16751165,railGlow:2,hoops:[16751165,16771496],wild:2.3,stars:1,nebula:.25,bare:1},{id:"nebula",ring:["ring_ice","geode"],ground:["plate",8,"plate",8],path:["plate",9],kerb:["plate",5,0,1],sky:[1312046,4985200,876422],sun:16766719,light:15320831,power:2.1,fill:.85,fog:[200,720],floor:[0,0,0],road:[1903933,3216732,16740336],rail:16740336,railGlow:2.2,hoops:[5832672,16740336],wild:2.4,stars:1,nebula:1,bare:1},{id:"fourth",ring:["ring_cloud","chrome"],ground:["ice",8,"ice",8],path:["ice",12],kerb:["ice",5,.5,1.2],sky:[655384,16723891,2156799],sun:16777215,light:16777215,power:2.2,fill:1,fog:[240,800],floor:[0,0,0],road:[723730,16053503,2156799],rail:16777215,railGlow:2.2,hoops:[16777215,16772659],wild:2.2,twist:1,fold:1,bare:1},{id:"singularity",ring:["ring_lava","lost"],ground:["basalt",8,"basalt",8],path:["basalt",12],kerb:["basalt",5,0,1],sky:[0,0,65795],sun:0,light:12176639,power:1.1,fill:.12,fog:[30,260],floor:[0,0,0],road:[0,0,1844275],rail:2568778,railGlow:.5,hoops:[12570864,12570864],wild:.6,hole:1,bare:1}],Di={curve:{value:new F},from:{value:0}},bp=`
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
  ${bp}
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
`;const Mh=new WeakSet;function ho(i){if(Mh.has(i)||i.isShaderMaterial)return i;Mh.add(i);const e=i.onBeforeCompile,t=i.customProgramCacheKey.call(i)+"bends";return i.defines={...i.defines,BENDS:""},i.onBeforeCompile=(n,s)=>{n.uniforms.bendCurve=Di.curve,n.uniforms.bendFrom=Di.from,e.call(i,n,s)},i.customProgramCacheKey=()=>t,i}function by(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new ht;let l=0;for(let f=0;f<i.length;++f){const u=i[f];let h=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,f),l+=d}}if(t){let f=0;const u=[];for(let h=0;h<i.length;++h){const d=i[h].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+f);f+=i[h].attributes.position.count}c.setIndex(u)}for(const f in r){const u=wh(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,u)}for(const f in a){const u=a[f][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let h=0;h<u;++h){const d=[];for(let v=0;v<a[f].length;++v)d.push(a[f][v][h]);const g=wh(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(g)}}return c}function wh(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const f=i[l];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}const a=new e(r),o=new Dt(a,t,n);let c=0;for(let l=0;l<i.length;++l){const f=i[l];if(f.isInterleavedBufferAttribute){const u=c/t;for(let h=0,d=f.count;h<d;h++)for(let g=0;g<t;g++){const v=f.getComponent(h,g);o.setComponent(h+u,g,v)}}else a.set(f.array,c);c+=f.count*t}return s!==void 0&&(o.gpuType=s),o}function Sh(i,e){if(e===a0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Fl||e===kd){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Fl)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}const{sin:_r,cos:Wa,PI:Wl,abs:xy,floor:Ac}=Math,Eh=Wl*2,po=F,Th=(i,e,t)=>{let n=Math.imul(i,374761393)^Math.imul(e,668265263)^Math.imul(t,873357470);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295};function qi(i,e,t){const n=Ac(i),s=Ac(e),r=Ac(t),a=h=>h*h*(3-2*h),o=a(i-n),c=a(e-s),l=a(t-r),f=(h,d,g)=>h+(d-h)*g,u=(h,d)=>f(Th(n,s+h,r+d),Th(n+1,s+h,r+d),o);return f(f(u(0,0),u(1,0),c),f(u(0,1),u(1,1),c),l)*2-1}const Ah=(i,e,t=8,n=40,s=!1)=>new Nf(new Pf(i.map(r=>new po(...r)),s),n,e,t,s),Rh=i=>by(i.map(e=>e.index?e.toNonIndexed():e)),xp={value:0},_y={basket(){const i=[new Zs(.16,.18,7.2,16).translate(0,3.6,0)],e=[],t=(n,s,r)=>new sa(n,r,8,40).rotateX(Wl/2).translate(0,s,0);for(let n=0;n<24;n++){const s=n/24*Eh,r=n%2===0,a=[];for(let o=0;o<=8;o++){const c=o/8,l=(r?1.55:1.05)*(1-c)**.62+.24;a.push([Wa(s)*l,6.55-c*3.1-.2*_r(c*Wl),_r(s)*l])}i.push(Ah(a,.045,5,14))}e.push(new Zs(1.95,1.95,.85,40,1,!0).translate(0,6.75,0)),e.push(t(1.95,7.17,.08),t(1.95,6.33,.08),t(2.1,3.3,.09),t(2.05,2.75,.06),t(1.9,2.2,.07),t(1,2.15,.05));for(let n=0;n<20;n++){const s=n/20*Eh;e.push(Ah([[Wa(s)*2.1,3.3,_r(s)*2.1],[Wa(s)*1.9,2.2,_r(s)*1.9],[Wa(s)*.2,2.1,_r(s)*.2]],.045,5,10))}return[{geometry:Rh(i),material:new Qt({color:13621471,metalness:.9,roughness:.28})},{geometry:Rh(e),material:new Qt({color:16760331,roughness:.42,side:_t})}]},breaker(){const i=new Pf([[30,-12],[35,4],[32,20],[21,33],[4,39],[-12,36],[-21,27],[-22,21]].map(([o,c])=>new po(o,c,0))),e=new jn(1,1,150,110),t=e.attributes.position,n=e.attributes.uv,s=new po,r=new po;for(let o=0;o<t.count;o++){const c=t.getX(o)*2,l=t.getY(o)+.5,f=1-xy(c)**5,u=.86+.14*qi(c*9,3,7)+.07*qi(c*31,5,2),h=Math.min(1,l*(.35+.65*f)*(l>.7?1+(u-1)*(l-.7)*3.3:1));i.getPoint(h,s),i.getTangent(h,r);const d=1.5*qi(c*5,l*4,1)+.7*qi(c*13,l*11,4),g=.34*qi(c*30+l*3,l*3,9)+.16*qi(c*62,l*9,5),v=d+g*(.4+l);t.setXYZ(o,s.x-r.y*v,s.y+r.x*v,c*46+9*l*l+1.4*qi(c*8,l*6,13)),n.setXY(o,c*46,l)}e.computeVertexNormals();const a=new Qt({side:_t});return a.onBeforeCompile=o=>{o.uniforms.waveTime=xp,o.vertexShader=`varying vec2 waveUv;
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
            diffuseColor.rgb = mix(water, vec3(.86, .97, 1.) * (.72 + .4 * h), foam);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(.12, .85, foam);").replace("#include <normal_fragment_maps>","normal = normalize(normal + vec3(hx, hy, 0.) * (2.2 + 2. * foam));").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += (1. - foam) * vec3(.0, .42, .42) * pow(smoothstep(.15, 1., up), 2.) * (.35 + .9 * h);")},a.customProgramCacheKey=()=>"breaker",[{geometry:e,material:a}]},star(){const i=new zt({color:new Ee(16770815).multiplyScalar(3.2)});return[{geometry:new No(1,4),material:i}]}},yy=i=>_y[i]();class _p extends cr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ty(t)}),this.register(function(t){return new Ay(t)}),this.register(function(t){return new ky(t)}),this.register(function(t){return new Fy(t)}),this.register(function(t){return new Oy(t)}),this.register(function(t){return new Cy(t)}),this.register(function(t){return new Py(t)}),this.register(function(t){return new Ly(t)}),this.register(function(t){return new Dy(t)}),this.register(function(t){return new Ey(t)}),this.register(function(t){return new Iy(t)}),this.register(function(t){return new Ry(t)}),this.register(function(t){return new Uy(t)}),this.register(function(t){return new Ny(t)}),this.register(function(t){return new wy(t)}),this.register(function(t){return new zy(t)}),this.register(function(t){return new By(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=Fr.extractUrlBase(e);a=Fr.resolveURL(l,this.path)}else a=Fr.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new up(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(f){t(f),r.manager.itemEnd(e)},o)}catch(f){o(f)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===yp){try{a[it.KHR_BINARY_GLTF]=new Hy(e)}catch(u){s&&s(u);return}r=JSON.parse(a[it.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new eM(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){const u=this.pluginCallbacks[f](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let f=0;f<r.extensionsUsed.length;++f){const u=r.extensionsUsed[f],h=r.extensionsRequired||[];switch(u){case it.KHR_MATERIALS_UNLIT:a[u]=new Sy;break;case it.KHR_DRACO_MESH_COMPRESSION:a[u]=new Gy(r,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:a[u]=new Vy;break;case it.KHR_MESH_QUANTIZATION:a[u]=new Wy;break;default:h.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function My(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class wy{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const f=new Ee(16777215);c.color!==void 0&&f.setRGB(c.color[0],c.color[1],c.color[2],en);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new hp(f),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new fv(f),l.distance=u;break;case"spot":l=new cv(f),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Bn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class Sy{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return zt}extendParams(e,t,n){const s=[];e.color=new Ee(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],en),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Pt))}return Promise.all(s)}}class Ey{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Ty{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new de(o,o)}return Promise.all(r)}}class Ay{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Ry{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class Cy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Ee(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],en)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Pt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class Py{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class Ly{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ee().setRGB(o[0],o[1],o[2],en),Promise.all(r)}}class Dy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Iy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ee().setRGB(o[0],o[1],o[2],en),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Pt)),Promise.all(r)}}class Ny{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class Uy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class ky{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class Fy{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class Oy{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class zy{constructor(e){this.name=it.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=s.byteOffset||0,l=s.byteLength||0,f=s.count,u=s.byteStride,h=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(f,u,h,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(f*u);return a.decodeGltfBuffer(new Uint8Array(d),f,u,h,s.mode,s.filter),d})})}else return null}}class By{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==yn.TRIANGLES&&l.mode!==yn.TRIANGLE_STRIP&&l.mode!==yn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(f=>(c[l]=f,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const f=l.pop(),u=f.isGroup?f.children:[f],h=l[0].count,d=[];for(const g of u){const v=new Je,m=new F,p=new Kn,x=new F(1,1,1),b=new Io(g.geometry,g.material,h);for(let _=0;_<h;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&x.fromBufferAttribute(c.SCALE,_),b.setMatrixAt(_,v.compose(m,p,x));for(const _ in c)if(_==="_COLOR_0"){const E=c[_];b.instanceColor=new Oi(E.array,E.itemSize,E.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);xt.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),d.push(b)}return f.isGroup?(f.clear(),f.add(...d),f):d[0]}))}}const yp="glTF",yr=12,Ch={JSON:1313821514,BIN:5130562};class Hy{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,yr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==yp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-yr,r=new DataView(e,yr);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===Ch.JSON){const l=new Uint8Array(e,yr+a,o);this.content=n.decode(l)}else if(c===Ch.BIN){const l=yr+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Gy{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const f in a){const u=jl[f]||f.toLowerCase();o[u]=a[f]}for(const f in e.attributes){const u=jl[f]||f.toLowerCase();if(a[f]!==void 0){const h=n.accessors[e.attributes[f]],d=Gs[h.componentType];l[u]=d.name,c[u]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(f){return new Promise(function(u,h){s.decodeDracoFile(f,function(d){for(const g in d.attributes){const v=d.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}u(d)},o,l,en,h)})})}}class Vy{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Wy{constructor(){this.name=it.KHR_MESH_QUANTIZATION}}class Mp extends ra{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,f=s-t,u=(n-t)/f,h=u*u,d=h*u,g=e*l,v=g-l,m=-2*d+3*h,p=d-h,x=1-m,b=p-h+u;for(let _=0;_!==o;_++){const E=a[v+_+o],T=a[v+_+c]*f,A=a[g+_+o],S=a[g+_]*f;r[_]=x*E+b*T+m*A+p*S}return r}}const jy=new Kn;class Xy extends Mp{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return jy.fromArray(r).normalize().toArray(r),r}}const yn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Gs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ph={9728:Zt,9729:Wt,9984:Rd,9985:ro,9986:Tr,9987:Gn},Lh={33071:Li,33648:yo,10497:ki},Rc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},jl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ri={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},qy={CUBICSPLINE:void 0,LINEAR:$r,STEP:qr},Cc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $y(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Qt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:qn})),i.DefaultMaterial}function $i(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Bn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ky(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,f=e.length;l<f;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],c=[];for(let l=0,f=e.length;l<f;l++){const u=e[l];if(n){const h=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(h)}if(s){const h=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(h)}if(r){const h=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const f=l[0],u=l[1],h=l[2];return n&&(i.morphAttributes.position=f),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function Yy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Jy(i){let e;const t=i.extensions&&i.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Pc(t.attributes):e=i.indices+":"+Pc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Pc(i.targets[n]);return e}function Pc(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Xl(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Zy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Qy=new Je;class eM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new My,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Uf(this.options.manager):this.textureLoader=new hv(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new up(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return $i(r,o,s),Bn(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,f]of a.children.entries())r(f,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(Fr.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Rc[s.type],o=Gs[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Dt(l,a,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=Rc[s.type],l=Gs[s.componentType],f=l.BYTES_PER_ELEMENT,u=f*c,h=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let v,m;if(d&&d!==u){const p=Math.floor(h/d),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let b=t.cache.get(x);b||(v=new l(o,p*d,s.count*d/f),b=new sg(v,d/f),t.cache.add(x,b)),m=new _f(b,c,h%d/f,g)}else o===null?v=new l(s.count*c):v=new l(o,h,s.count*c),m=new Dt(v,c,g);if(s.sparse!==void 0){const p=Rc.SCALAR,x=Gs[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,E=new x(a[1],b,s.sparse.count*p),T=new l(a[2],_,s.sparse.count*c);o!==null&&(m=new Dt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,S=E.length;A<S;A++){const M=E[A];if(m.setX(M,T[A*c]),c>=2&&m.setY(M,T[A*c+1]),c>=3&&m.setZ(M,T[A*c+2]),c>=4&&m.setW(M,T[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(f){f.flipY=!1,f.name=a.name||o.name||"",f.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(f.name=o.uri);const h=(r.samplers||{})[a.sampler]||{};return f.magFilter=Ph[h.magFilter]||Wt,f.minFilter=Ph[h.minFilter]||Gn,f.wrapS=Lh[h.wrapS]||ki,f.wrapT=Lh[h.wrapT]||ki,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==Zt&&f.minFilter!==Wt,s.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=s.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;const h=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(h),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const f=Promise.resolve(c).then(function(u){return new Promise(function(h,d){let g=h;t.isImageBitmapLoader===!0&&(g=function(v){const m=new Lt(v);m.needsUpdate=!0,h(m)}),t.load(Fr.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),Bn(u,a),u.userData.mimeType=a.mimeType||Zy(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[it.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Jd,Wn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Kd,Wn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Qt}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[it.KHR_MATERIALS_UNLIT]){const u=s[it.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new Ee(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const h=u.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],en),o.opacity=h[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Pt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=_t);const f=r.alphaMode||Cc.OPAQUE;if(f===Cc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,f===Cc.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==zt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new de(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==zt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==zt){const u=r.emissiveFactor;o.emissive=new Ee().setRGB(u[0],u[1],u[2],en)}return r.emissiveTexture!==void 0&&a!==zt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Pt)),Promise.all(l).then(function(){const u=new a(o);return r.name&&(u.name=r.name),Bn(u,r),t.associations.set(u,{materials:e}),r.extensions&&$i(s,u,r),u})}createUniqueName(e){const t=ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Dh(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],f=Jy(l),u=s[f];if(u)a.push(u.promise);else{let h;l.extensions&&l.extensions[it.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=Dh(new ht,l,t),s[f]={primitive:l,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const f=a[c].material===void 0?$y(this.cache):this.getDependency("material",a[c].material);o.push(f)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),f=c[c.length-1],u=[];for(let d=0,g=f.length;d<g;d++){const v=f[d],m=a[d];let p;const x=l[d];if(m.mode===yn.TRIANGLES||m.mode===yn.TRIANGLE_STRIP||m.mode===yn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ag(v,x):new tt(v,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===yn.TRIANGLE_STRIP?p.geometry=Sh(p.geometry,kd):m.mode===yn.TRIANGLE_FAN&&(p.geometry=Sh(p.geometry,Fl));else if(m.mode===yn.LINES)p=new Yd(v,x);else if(m.mode===yn.LINE_STRIP)p=new Sf(v,x);else if(m.mode===yn.LINE_LOOP)p=new hg(v,x);else if(m.mode===yn.POINTS)p=new dg(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Yy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Bn(p,r),m.extensions&&$i(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&$i(s,u[0],r),u[0];const h=new Bt;r.extensions&&$i(s,h,r),t.associations.set(h,{meshes:e});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Jt(bi.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Uo(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Bn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],c=[];for(let l=0,f=a.length;l<f;l++){const u=a[l];if(u){o.push(u);const h=new Je;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Mf(o,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],f=[];for(let u=0,h=s.channels.length;u<h;u++){const d=s.channels[u],g=s.samplers[d.sampler],v=d.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,x=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(g),f.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(f)]).then(function(u){const h=u[0],d=u[1],g=u[2],v=u[3],m=u[4],p=[];for(let b=0,_=h.length;b<_;b++){const E=h[b],T=d[b],A=g[b],S=v[b],M=m[b];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();const y=n._createAnimationTracks(E,T,A,S,M);if(y)for(let P=0;P<y.length;P++)p.push(y[P])}const x=new ev(r,void 0,p);return Bn(x,s),x})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,f=o.length;l<f;l++)a.push(n.getDependency("node",o[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const f=l[0],u=l[1],h=l[2];h!==null&&f.traverse(function(d){d.isSkinnedMesh&&d.bind(h,Qy)});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let f;if(r.isBone===!0?f=new $d:l.length>1?f=new Bt:l.length===1?f=l[0]:f=new xt,f!==l[0])for(let u=0,h=l.length;u<h;u++)f.add(l[u]);if(r.name&&(f.userData.name=r.name,f.name=a),Bn(f,r),r.extensions&&$i(n,f,r),r.matrix!==void 0){const u=new Je;u.fromArray(r.matrix),f.applyMatrix4(u)}else r.translation!==void 0&&f.position.fromArray(r.translation),r.rotation!==void 0&&f.quaternion.fromArray(r.rotation),r.scale!==void 0&&f.scale.fromArray(r.scale);if(!s.associations.has(f))s.associations.set(f,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const u=s.associations.get(f);s.associations.set(f,{...u})}return s.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Bt;n.name&&(r.name=s.createUniqueName(n.name)),Bn(r,n),n.extensions&&$i(t,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let f=0,u=c.length;f<u;f++)r.add(c[f]);const l=f=>{const u=new Map;for(const[h,d]of s.associations)(h instanceof Wn||h instanceof Lt)&&u.set(h,d);return f.traverse(h=>{const d=s.associations.get(h);d!=null&&u.set(h,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,c=[];Ri[r.path]===Ri.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(o);let l;switch(Ri[r.path]){case Ri.weights:l=er;break;case Ri.rotation:l=tr;break;case Ri.translation:case Ri.scale:l=nr;break;default:n.itemSize===1?l=er:l=nr;break}const f=s.interpolation!==void 0?qy[s.interpolation]:$r,u=this._getArrayFromAccessor(n);for(let h=0,d=c.length;h<d;h++){const g=new l(c[h]+"."+Ri[r.path],t.array,u,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Xl(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof tr?Xy:Mp;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function tM(i,e,t){const n=e.attributes,s=new xi;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),o.normalized){const f=Xl(Gs[o.componentType]);s.min.multiplyScalar(f),s.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new F,c=new F;for(let l=0,f=r.length;l<f;l++){const u=r[l];if(u.POSITION!==void 0){const h=t.json.accessors[u.POSITION],d=h.min,g=h.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),h.normalized){const v=Xl(Gs[h.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new Yn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Dh(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(const a in n){const o=jl[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return rt.workingColorSpace!==en&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),Bn(i,e),tM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Ky(i,e.targets,t):i})}const Hf=["grass","moss","sand","cliff","slab","snow","ice","basalt","tiles","deck","pier","plate","bark"],es=i=>Hf.indexOf(i),ql={coat:{value:null},form:{value:null}};function Ih(i,e,t){const n=new bf(null,i,i,Hf.length);return n.format=pn,n.type=kn,n.colorSpace=t?Pt:di,n.wrapS=n.wrapT=ki,n.magFilter=Wt,n.minFilter=Gn,n.generateMipmaps=!0,n.anisotropy=Math.min(i>512?8:2,e.capabilities.getMaxAnisotropy()),n.source.dataReady=!1,n.needsUpdate=!0,n}function nM(i,{low:e}){const t=e?512:1024,n=Ih(t,i,!0),s=Ih(t,i,!1);ql.coat.value=n,ql.form.value=s;const r=new AbortController,a=new F;async function o(l,f,u){const h=new URL(`./world/ground/${f}.webp`,document.baseURI),d=await fetch(h,{signal:r.signal});if(!d.ok)throw new Error(`${f} ${d.status}`);const g=await createImageBitmap(await d.blob(),{resizeWidth:t,resizeHeight:t,resizeQuality:"high",premultiplyAlpha:"none",colorSpaceConversion:"none"});if(r.signal.aborted)return;const v=new Lt(g);v.colorSpace=l.colorSpace,v.flipY=!1,v.generateMipmaps=!1,v.minFilter=Wt,v.needsUpdate=!0,i.copyTextureToTexture(v,l,null,a.set(0,0,u)),v.dispose(),g.close()}const c=Promise.all(Hf.flatMap((l,f)=>[o(n,l,f),o(s,`${l}-form`,f)])).catch(l=>{r.signal.aborted||console.warn("Ground texture unavailable",l.message)});return{coat:{value:n},form:{value:s},ready:c,dispose(){r.abort(),n.dispose(),s.dispose()}}}var iM=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),b=0;b<p.length;++b){var _=p.charCodeAt(b);x[b]=_>96?_-97:_>64?_-39:_+4}for(var E=0,b=0;b<p.length;++b)x[E++]=x[b]<60?n[x[b]]:(x[b]-60)*64+x[++b];return x.buffer.slice(0,E)}function c(p,x,b,_,E,T,A){var S=p.exports.sbrk,M=_+3&-4,y=S(M*E),P=S(T.length),I=new Uint8Array(p.exports.memory.buffer);I.set(T,P);var O=x(y,_,E,P,T.length);if(O==0&&A&&A(y,M,E),b.set(I.subarray(y,y+_*E)),S(y-S(0)),O!=0)throw new Error("Malformed buffer data: "+O)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},f={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],h=0;function d(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(b){var _=b.data;x.pending-=_.count,x.requests[_.id][_.action](_.value),delete x.requests[_.id]},x}function g(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),b=new Blob([x],{type:"text/javascript"}),_=URL.createObjectURL(b),E=u.length;E<p;++E)u[E]=d(_);for(var E=p;E<u.length;++E)u[E].object.postMessage({});u.length=p,URL.revokeObjectURL(_)}function v(p,x,b,_,E){for(var T=u[0],A=1;A<u.length;++A)u[A].pending<T.pending&&(T=u[A]);return new Promise(function(S,M){var y=new Uint8Array(b),P=++h;T.pending+=p,T.requests[P]={resolve:S,reject:M},T.object.postMessage({id:P,count:p,size:x,source:y,mode:_,filter:E},[y.buffer])})}function m(p){var x=p.data;if(!x.id)return self.close();self.ready.then(function(b){try{var _=new Uint8Array(x.count*x.size);c(b,b.exports[x.mode],_,x.count,x.size,x.source,b.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:_},[_.buffer])}catch(E){self.postMessage({id:x.id,count:x.count,action:"reject",value:E})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,x,b,_,E){c(r,r.exports.meshopt_decodeVertexBuffer,p,x,b,_,r.exports[l[E]])},decodeIndexBuffer:function(p,x,b,_){c(r,r.exports.meshopt_decodeIndexBuffer,p,x,b,_)},decodeIndexSequence:function(p,x,b,_){c(r,r.exports.meshopt_decodeIndexSequence,p,x,b,_)},decodeGltfBuffer:function(p,x,b,_,E,T){c(r,r.exports[f[E]],p,x,b,_,r.exports[l[T]])},decodeGltfBufferAsync:function(p,x,b,_,E){return u.length>0?v(p,x,b,f[_],l[E]):a.then(function(){var T=new Uint8Array(p*x);return c(r,r.exports[f[_]],T,p,x,b,r.exports[l[E]]),T})}}})();const wp={time:{value:0}},sM=wp.time,Lc={plain:{keep:1,lift:1.15},mossy:{grit:["moss",2.4],keep:.9,lift:1.25,cap:7311148,from:[.5,.95]},leaf:{low:1458702,mid:6136620,high:14873212,keep:.12,lift:1.55,glow:.3,sway:1},deepleaf:{low:799506,mid:4033072,high:12838506,keep:.12,lift:1.5,glow:.28,sway:1},needle:{low:668448,mid:3113032,high:11066494,keep:.1,lift:1.5,glow:.24,sway:.5},blossom:{low:8135760,mid:15761328,high:16773366,keep:.05,lift:1.7,glow:.3,sway:1},flower:{keep:1,lift:1.7,glow:.3,sway:1.4},blade:{low:2054674,mid:5609770,high:10933586,keep:.05,lift:1.5,glow:.3,sway:2},red:{grit:["cliff",5],low:5183244,mid:12867371,high:16761220,keep:.35,lift:1.1},ice:{grit:["ice",4.5],low:739974,mid:5220824,high:15399679,keep:.02,lift:1.25,gloss:.2,cap:15857919,from:[.42,.72],rim:3120096,deep:405583},basalt:{grit:["basalt",5],low:854285,mid:4207162,high:10190194,keep:.2,lift:1,hot:1},ember:{low:1182220,mid:4863030,high:11042668,keep:.1,lift:1,hot:2.4,grit:["basalt",1.6]},wet:{grit:["basalt",5],low:529176,mid:3953242,high:10730939,keep:.25,lift:1,gloss:.42,cap:5271599,from:[.72,1.02]},cloud:{low:12728946,mid:16746152,high:16771548,keep:0,lift:1.3,gloss:1,rim:16763296},cable:{keep:.5,low:1514280,mid:7832476,high:15002879,lift:1.1},moon:{grit:["slab",5],low:2364959,mid:9069136,high:15781282,keep:.1,lift:1.15},slate:{grit:["basalt",5],low:1053215,mid:5068403,high:12175078,keep:.1,lift:1.1},geode:{grit:["ice",4],low:1772093,mid:6960560,high:16757742,keep:.05,lift:1.1,gloss:.35,rim:16736224},sea:{low:467002,mid:2846623,high:15333631,keep:.12,lift:1.5,gloss:.45,rim:6273279},chrome:{keep:0,low:7829367,mid:16777215,high:16777215,lift:1,oil:1},lost:{keep:.6,low:658968,mid:5596556,high:14082815,lift:1.25,rim:9416959,edge:1}};function mo(i,e,t=0){const n=Lc[e]??Lc.plain,s=!!n.oil,r=new Qt({map:s?null:i.map,normalMap:i.normalMap,aoMap:i.aoMap,roughnessMap:n.gloss||s?null:i.roughnessMap,metalnessMap:n.gloss||s?null:i.metalnessMap,roughness:s?.07:n.gloss??i.roughness,metalness:s?1:n.gloss?0:i.metalness,color:i.color,side:i.side,alphaTest:n.sway?.34:i.alphaTest||(i.transparent?.5:0)});r.normalScale.copy(i.normalScale),n.sway&&(r.side=_t,r.aoMap=r.roughnessMap=r.metalnessMap=r.normalMap=null,r.roughness=.85,r.metalness=0),i.map||r.color.setHex(s?16777215:9278630);const a=l=>({value:new Ee(l??0)}),o={low3:a(n.low),mid3:a(n.mid),high3:a(n.high),cap3:a(n.cap),rim3:a(n.rim),deep3:a(n.deep),capFrom:{value:new de(...n.from??[2,3])},keep:{value:n.keep},lift:{value:n.lift},time:wp.time,...ql},c=n.keep===1||!Lc[e];return r.onBeforeCompile=l=>{Object.assign(l.uniforms,o),l.vertexShader=`varying float tall; varying vec3 own, face; uniform float time;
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
          ${n.grit?`vec3 blend = pow(abs(normalize(face)), vec3(4.)); blend /= blend.x + blend.y + blend.z; vec3 g3 = own / ${n.grit[1].toFixed(2)}; const float gk = ${es(n.grit[0])}.;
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
          ${n.hot?`float heat = smoothstep(${n.hot>1?".62, .2":".34, .1"}, crease + (grain - .4) * .3)${n.hot>1?"":" * smoothstep(30., 1., tall)"};
          totalEmissiveRadiance += mix(vec3(1., .16, .01), vec3(1., .62, .12), heat) * heat * (2.2 + .6 * sin(time * 1.5 + tall * .4));`:""}
          ${n.oil?`float film = facing * 1.35 + grain * .1 + tall * .012 + time * .05;
          diffuseColor.rgb = mix(vec3(1.), .55 + .55 * cos(6.28318 * (film + vec3(0., .33, .67))), .82);
          totalEmissiveRadiance += diffuseColor.rgb * pow(1. - facing, 3.) * .6;`:""}`),n.edge&&(l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight = outgoingLight * 1.6 + totalEmissiveRadiance * .9;
#include <opaque_fragment>`))},r.customProgramCacheKey=()=>["scan",c,n.cap,n.gloss,n.rim,n.edge,n.deep,n.hot,n.oil].map(Boolean).join()+n.grit+t+[n.sway,n.glow],r}function rM(i){const e=new ht;for(const t of["position","normal","uv"]){const n=i.geometry.attributes[t];if(!n)continue;const s=n.itemSize,r=new Float32Array(n.count*s);for(let a=0;a<n.count;a++)for(let o=0;o<s;o++)r[a*s+o]=n.getComponent(a,o);e.setAttribute(t,new Dt(r,s))}return e.setIndex(i.geometry.index),e.applyMatrix4(i.matrixWorld)}async function Sp(i,e){const t=await fetch(new URL(`./world/scans/${i}.glb`,document.baseURI),{signal:e});if(!t.ok)throw new Error(`${i} ${t.status}`);const n=new _p().setMeshoptDecoder(iM),{scene:s}=await n.parseAsync(await t.arrayBuffer(),"");s.updateMatrixWorld(!0);const r={near:[],far:[]};return s.traverse(a=>{if(!a.isMesh)return;for(const c of[a.material.map,a.material.normalMap,a.material.aoMap])c&&(c.anisotropy=4);const o=a.name.startsWith("far")||a.parent?.name.startsWith("far");r[o?"far":"near"].push({geometry:rM(a),source:a.material})}),r.far.length||(r.far=r.near),r}const{sin:oi,PI:$l,floor:Nh}=Math,hn=$l*2,Cs=24,aM=(i,e,t)=>{let n=Math.imul(i+7,374761393)^Math.imul(e+13,668265263)^Math.imul(t+29,1103515245);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},ja=[[{model:"oak",dress:"mossy",leaf:"leaf",n:1.2,x:[24,105],s:[13,23],tint:[12177286,16774848]},{model:"ash",dress:"mossy",leaf:"leaf",n:1.3,x:[22,110],s:[12,20],tint:[10275210,15925168]},{model:"spread",dress:"mossy",leaf:"blossom",n:.5,x:[22,60],s:[10,15],tint:[16765148,16777215]},{model:"fir",dress:"mossy",leaf:"needle",n:.9,x:[44,130],s:[17,30],tint:[11128750,15794134]},{model:"grass",dress:"plain",leaf:"blade",near:20,far:100,n:46,x:[14.4,34],s:[1.5,3]},{model:"gazania",dress:"plain",leaf:"flower",near:34,far:140,n:6,x:[15,28],s:[1.3,2.4]},{model:"periwinkle",dress:"plain",leaf:"flower",near:34,far:140,n:6,x:[15,28],s:[1.4,2.6]},{model:"fern",dress:"plain",leaf:"leaf",near:34,far:130,n:1.6,x:[17,34],s:[2,3.4]},{model:"basket",n:.24,x:[18.5,23],s:[1.05,1.2]},{model:"mossrock_1",dress:"mossy",n:.45,x:[18.5,46],s:[2,5],sink:.12},{model:"mossrock_4",dress:"mossy",n:.35,x:[18,60],s:[2,4.5],sink:.12},{model:"tree_stump_01",dress:"mossy",n:.15,x:[20,32],s:[4,6],sink:.08}],[{model:"giant",dress:"mossy",n:1.5,x:[25,78],s:[.8,1.35],tall:[1.6,2.2]},{model:"oak",dress:"mossy",leaf:"deepleaf",n:.9,x:[21,60],s:[14,24],tint:[11127178,16056256]},{model:"spread",dress:"mossy",leaf:"deepleaf",n:.8,x:[20,50],s:[11,18],tint:[10470538,15400888]},{model:"fir",dress:"mossy",leaf:"needle",n:1.4,x:[30,90],s:[22,38],tint:[10273954,15138768]},{model:"fern",dress:"plain",leaf:"deepleaf",near:36,far:120,n:7,x:[15.2,30],s:[2,4]},{model:"grass",dress:"plain",leaf:"blade",near:18,far:70,n:10,x:[15,26],s:[.7,1.4],tint:[9416832,14217392]},{model:"root_cluster_01",dress:"mossy",n:.35,x:[22,32],s:[9,15],face:!0,sink:.1},{model:"mossrock_2",dress:"mossy",n:.9,x:[18,40],s:[2.5,7],sink:.12},{model:"mossrock_4",dress:"mossy",n:.5,x:[18,40],s:[2.5,6],sink:.12},{model:"tree_stump_01",dress:"mossy",n:.4,x:[19,30],s:[5,9],sink:.08},{model:"dead_tree_trunk_02",dress:"mossy",n:.4,x:[20,32],s:[9,16],sink:.03},{model:"log",dress:"mossy",over:5,s:[1,1.1],lift:17}],[{model:"namaqualand_cliff_02",dress:"red",n:.5,x:[38,62],s:[36,54],face:!0,sink:.1},{model:"mountainside",dress:"red",n:.3,x:[60,84],s:[44,62],face:!0,sink:.1},{model:"namaqualand_cliff_01",dress:"red",n:.45,x:[25,40],s:[14,24],face:!0,sink:.08},{model:"hoodoo",dress:"red",n:.55,x:[24,62],s:[.5,1.15]},{model:"namaqualand_boulder_02",dress:"red",n:.4,x:[18.5,30],s:[5,10],sink:.06},{model:"namaqualand_boulder_04",dress:"red",n:.6,x:[17.5,44],s:[2,7],sink:.15},{model:"namaqualand_boulder_06",dress:"red",n:.6,x:[17.5,44],s:[2,7],sink:.15},{model:"quiver_tree_02",dress:"plain",n:.5,x:[18.5,36],s:[5,9]},{model:"quiver_tree_01",dress:"plain",n:.35,x:[20,44],s:[8,13]},{model:"redArch",dress:"red",over:5,s:[1,1.15]}],[{model:"namaqualand_cliff_02",dress:"ice",n:.45,x:[40,66],s:[36,54],face:!0,sink:.1,tall:[1,1.6]},{model:"mountainside",dress:"ice",n:.35,x:[58,88],s:[44,66],face:!0,sink:.1,tall:[1,1.4]},{model:"namaqualand_boulder_03",dress:"ice",n:.8,x:[20,52],s:[4,13],sink:.15,tall:[1,2.6]},{model:"namaqualand_boulder_04",dress:"ice",n:.8,x:[18,48],s:[3,9],sink:.15,tall:[1,2]},{model:"boulder_01",dress:"ice",n:.5,x:[18,40],s:[3,9],sink:.1,tall:[1,1.8]},{model:"iceArch",dress:"ice",over:5,s:[1,1.1]}],[{model:"namaqualand_cliff_02",dress:"basalt",n:.45,x:[40,66],s:[36,56],face:!0,sink:.1,tall:[1,1.5]},{model:"mountainside",dress:"basalt",n:.4,x:[56,84],s:[44,66],face:!0,sink:.1,tall:[1,1.5]},{model:"seaStack",dress:"basalt",n:.35,x:[34,72],s:[.5,1.1]},{model:"boulder_01",dress:"basalt",n:.8,x:[18,44],s:[3,10],sink:.12},{model:"namaqualand_boulder_02",dress:"basalt",n:.4,x:[19,32],s:[6,11],sink:.06},{model:"lavaArch",dress:"basalt",over:6,s:[1,1.12]}],[{model:"seaStack",dress:"wet",n:.5,x:[36,95],s:[.5,1.25],y:-4},{model:"coast_rocks_05",dress:"wet",n:.5,x:[26,50],s:[14,26],y:-2.5},{model:"coastal_cliff_02",dress:"wet",n:.16,x:[80,120],s:[90,130],face:!0,y:-6},{model:"ship",dress:"plain",n:.1,x:[46,74],s:[40,52],y:-2.5,toss:!0},{model:"ocean_buoy",dress:"plain",n:.25,x:[21,34],s:[6,9],y:-1.5,toss:!0},{model:"breaker",over:4,s:[1,1.15],flip:!0,sway:!0}],[{model:"whale",dress:"sea",n:.14,x:[30,62],s:[26,40],y:[-4,20],swim:1},{model:"ray",dress:"sea",n:.3,x:[20,46],s:[8,15],y:[2,26],swim:1.6}],[{model:"voyager",dress:"plain",glow:.5,n:.12,x:[24,48],s:[16,24],y:[2,30],spin:.12,free:!0},{model:"cassini",dress:"plain",glow:.5,n:.12,x:[24,48],s:[16,24],y:[2,30],spin:.14,free:!0},{model:"lander",dress:"plain",glow:.5,n:.1,x:[22,40],s:[10,14],y:[0,24],spin:.16,free:!0},{model:"shuttle",dress:"plain",glow:.4,n:.08,x:[30,50],s:[26,34],y:[0,26],spin:.06,free:!0}],[{model:"moon_rock_01",dress:"moon",n:1.2,x:[22,90],s:[5,30],y:[-30,50],spin:.4,free:!0},{model:"moon_rock_03",dress:"moon",n:1.2,x:[20,90],s:[4,26],y:[-30,50],spin:.5,free:!0},{model:"moon_rock_04",dress:"moon",n:1.6,x:[18,70],s:[2,12],y:[-16,40],spin:.8,free:!0},{model:"moon_rock_06",dress:"moon",n:1.6,x:[18,70],s:[2,12],y:[-16,40],spin:.8,free:!0}],[{model:"moon_rock_01",dress:"geode",n:.5,x:[24,80],s:[5,22],y:[-24,44],spin:.3,free:!0},{model:"moon_rock_06",dress:"geode",n:.7,x:[20,70],s:[2,11],y:[-16,36],spin:.5,free:!0},{model:"star",n:3,x:[20,110],s:[.25,1.2],y:[-40,70],free:!0,pulse:!0}],[...[["marble_bust_01",.3,[10,24]],["horse_head",.25,[10,22]],["lion_head",.25,[10,24]],["chess_knight",.25,[9,20]],["chess_king",.2,[10,20]],["horse_statue_01",.25,[12,24]]].map(([i,e,t])=>({model:i,dress:"chrome",n:e,x:[20,60],s:t,y:[-10,38],spin:.35,free:!0}))],oM().map(i=>({model:`lost_${i}`,dress:"lost",n:.24,x:[4,30],s:[1.2,3],y:[-4,24],spin:.3,free:!0,drift:!0}))];function oM(){return"rubber_duck_toy alarm_clock schoolchair garden_gnome lightbulb korean_public_payphone pocket_watch carved_wooden_elephant concrete_cat_statue lantern television ladder_sectioned round_spectacles ukulele gamepad".split(" ")}function cM(i,e,t){const n=e.quality==="low",s=n?250:400,r=new Map,a=new AbortController,o=new xt,c=new Ee,l=new Ee;let f=!0,u=!1;const h={};for(const S of ja)for(const M of S){const y=Math.ceil((s+60)/Cs)+1;M.key=[M.model,M.dress,M.leaf,M.only&&"crown"].filter(Boolean).join(":"),h[M.key]=(h[M.key]??0)+(M.over?Math.ceil(y/M.over)+2:Math.ceil(M.n)*2*y)}function d(S,M,y=M){if(u)return;const P=[M,y].flatMap((I,O)=>I.map(({geometry:k,material:D,leaf:N})=>{const z=new Io(k,ho(D),h[S]),L=!D.isMeshBasicMaterial;return z.count=0,z.frustumCulled=!1,z.castShadow=!O&&L&&!n,z.receiveShadow=L,N&&z.setColorAt(0,c.set(16777215)),Object.assign(z.userData,{leaf:N,near:!O}),z}));t.admit(P,()=>{u||(i.add(...P),r.set(S,P),f=!0)})}const g=new Map,v=new Set,m=[],p=new Set;let x=0;function b(S){for(const{model:M,dress:y,key:P,glow:I,leaf:O,only:k}of ja[S]??[]){if(v.has(P))continue;v.add(P);const D=N=>{p.add(P),u||console.warn("Scenery unavailable",N.message)};y?(g.has(M)||(x++,g.set(M,Sp(M,a.signal).finally(()=>x--))),g.get(M).then(({near:N,far:z})=>{const L=new Map,H=({geometry:X,source:Q})=>{const q=O&&Q.name.startsWith("leaves");return L.has(Q)||L.set(Q,mo(Q,q?O:y,I)),{geometry:X,material:L.get(Q),leaf:!O||q?"all":"bark"}},j=X=>X.map(H).filter(Q=>!k||Q.leaf==="all");d(P,j(N),j(z))}).catch(D)):m.push(M)}}let _="",E=0;function T({run:S,clock:M,phase:y},{rate:P,warp:I,land:O}){if(b(O),x<4&&b(O+1),x<2&&b(O+2),m.length){const j=m.shift();d(j,yy(j))}xp.value=e.reduced?0:M,sM.value=e.reduced?0:M;const k=Nh(S.z/Cs)-2;E=-(k+2)*Cs;const D=[k,P,I.toFixed(4),S.seed].join(),N=f||D!==_;_=D,f=!1;const z=e.reduced?0:M;for(const j of r.values())for(const X of j)(N||X.userData.moving)&&(X.count=0);const L=new Set,H=k+Math.ceil((s+60)/Cs);for(let j=k;j<=H;j++){if(j<0)continue;const X=(j+.5)*Cs,Q=It(X*P+I);ja[Q].forEach((q,V)=>{const ce=r.get(q.key);if(!ce)return;if(!!(q.spin||q.roll||q.drift||q.pulse||q.sway||q.toss||q.swim))L.add(q.key);else if(!N&&!ce[0].userData.moving)return;const Z=le=>aM(j,V*37+le,Q+S.seed);if(q.over){if(j%q.over!==2%q.over||j<3)return;const le=q.s[0]+(q.s[1]-q.s[0])*Z(1);o.position.set(0,q.lift??0,-X),o.rotation.set(0,q.flip&&Z(2)>.5?$l:0,q.roll?z*q.roll*(j%2?1:-1)+j*.3:0),q.sway&&(o.position.y=1.5*oi(z*.9+j)),o.scale.setScalar(le),A(ce,q,Z(3));return}for(const le of[-1,1]){const me=Nh(q.n)+(Z(le*3+11)<q.n%1?1:0);for(let be=0;be<me;be++){const Ce=W=>Z(50+(le>0?400:0)+be*11+W),Ke=le*(q.x[0]+(q.x[1]-q.x[0])*Ce(1)**1.35),U=(j+Ce(2))*Cs;if(q.far&&U>S.z+q.far)continue;const re=q.s[0]+(q.s[1]-q.s[0])*Ce(3);let ae=Array.isArray(q.y)?q.y[0]+(q.y[1]-q.y[0])*Ce(4):pM(Q,Ke,-U)+(q.y??0);q.drift&&(ae+=1.6*oi(z*.4+Ce(5)*hn)),q.sink&&(ae-=q.sink*re),q.toss&&(ae+=1.3*oi(z*.9+Ce(5)*hn)),q.swim&&(ae+=re*.12*oi(z*.5*q.swim+Ce(5)*hn)),o.position.set(Ke,ae,-U),q.free?o.rotation.set(Ce(6)*hn+z*(q.spin??0)*(Ce(7)-.3),Ce(8)*hn+z*(q.spin??0)*.7,Ce(9)*hn):q.face?o.rotation.set(0,-le*($l/2-.45)+(Ce(6)-.5)*.7,0):q.toss?o.rotation.set(.09*oi(z*.8+Ce(5)*hn),Ce(6)*hn,.13*oi(z*.63+Ce(7)*hn)):q.swim?o.rotation.set(.16*oi(z*.5*q.swim+Ce(5)*hn+1.4),(le>0?.35:-.35)+Ce(6)*.5,.14*oi(z*.9*q.swim+Ce(7)*hn)):o.rotation.set(0,Ce(6)*hn,0),o.scale.setScalar(re*(q.pulse?1+.25*oi(z*2.2+Ce(5)*hn):1)),q.tall&&(o.scale.y*=q.tall[0]+(q.tall[1]-q.tall[0])*Ce(8)),A(ce,q,Ce(10))}}})}for(const[j,X]of r)for(const Q of X)Q.userData.moving=L.has(j),Q.visible=Q.count>0,Q.instanceMatrix.needsUpdate=!0,Q.instanceColor&&(Q.instanceColor.needsUpdate=!0)}function A(S,M,y){o.updateMatrix();const P=o.position.z>E-(n?M.over?75:18:M.near??62);for(const I of S)I.userData.near!==P||I.count>=I.instanceMatrix.count||(I.userData.leaf&&I.setColorAt(I.count,M.tint&&I.userData.leaf!=="bark"?c.set(M.tint[0]).lerp(l.set(M.tint[1]),y):c.setScalar(M.dress?.82+.34*y:1)),I.setMatrixAt(I.count++,o.matrix))}return{update:T,settled:S=>(ja[S]??[]).every(({key:M})=>r.has(M)||p.has(M)),dispose(){u=!0,a.abort()}}}const{sin:Kl,floor:Cr,PI:Uh}=Math,Xa=30,lM=[],fM={1:[{n:.7,x:[0,70],y:[1,7],s:[34,60],lit:15990738,shade:9420938,thick:.2,flat:.45}],4:[{n:.9,x:[46,120],y:[16,62],s:[40,90],lit:13199434,shade:1904662,thick:.9},{n:.4,x:[20,60],y:[34,60],s:[40,70],lit:9389112,shade:1313810,thick:.7}],5:[{n:1.3,x:[0,130],y:[44,78],s:[60,110],lit:9414838,shade:1318699,thick:.95,flat:.6},{n:1.1,x:[24,60],y:[-9,0],s:[16,34],lit:15925247,shade:7315628,thick:.55,flat:.5}],6:[{n:3.2,x:[0,170],y:[-58,-26],s:[50,110],lit:16775920,shade:8825322,thick:1},{n:1.5,x:[30,120],y:[-14,24],s:[26,64],lit:16777215,shade:9417456,thick:1},{n:.5,x:[60,170],y:[20,74],s:[50,110],lit:16774111,shade:12166364,thick:.95}],8:[{n:.5,x:[30,130],y:[-40,50],s:[60,120],lit:12153407,shade:1838356,thick:.35}],9:[{n:1,x:[26,130],y:[-50,50],s:[50,120],lit:16744416,shade:2887534,thick:.75,glow:1.25},{n:.8,x:[30,140],y:[-40,60],s:[50,130],lit:7336959,shade:1057902,thick:.7,glow:1.2},{n:.3,x:[30,90],y:[-30,40],s:[30,70],lit:16767370,shade:9052010,thick:.75,glow:1.3}]},kh=(i,e,t)=>{const n=Kl(i*127.1+e*311.7+t*74.7)*43758.5453;return n-Cr(n)};function uM(i,e){const t=e.quality==="low",n=t?60:190,s=t?300:470,r=new aa;r.setAttribute("position",new je([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);const a=m=>{const p=new Oi(new Float32Array(n*m),m);return p.setUsage(Kr),p},o=a(4),c=a(4),l=a(3),f=a(3);for(const[m,p]of Object.entries({at:o,form:c,lit:l,shade:f}))r.setAttribute(m,p);const u=new Uf().load("./world/sky/clouds.webp");u.colorSpace=Pt,u.anisotropy=2;const h=new gt({transparent:!0,depthWrite:!1,uniforms:{map:{value:u},time:{value:0},mist:{value:new Ee},haze:{value:new de},flash:{value:0},bendCurve:Di.curve,bendFrom:Di.from},vertexShader:`attribute vec4 at, form; attribute vec3 lit, shade; varying vec2 uv2, own; varying vec3 bright, dark; varying vec4 body; varying float away;
      ${bp}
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
      }`}),d=new tt(r,h);d.frustumCulled=!1,d.renderOrder=1,i.add(d);const g=new Ee,v=[];return{update({run:m,clock:p},{rate:x,warp:b},_,E){const T=e.reduced?0:p,A=Cr(m.z/Xa);v.length=0;for(let y=A+Math.ceil(s/Xa);y>=A-1;y--){const P=It((y+.5)*Xa*x+b);for(const[I,O]of(fM[P]??lM).entries()){const k=Cr(O.n*(t?.5:1)+kh(y,I,1+P));for(let D=0;D<k;D++){const N=z=>kh(y*3+m.seed*.01,I*17+D,z+P*5);v.push({r:O,q:N,z:(y+N(1))*Xa,side:N(2)>.5?1:-1})}}}v.sort((y,P)=>P.z-y.z);const S=Math.min(n,v.length);for(let y=0;y<S;y++){const{r:P,q:I,z:O,side:k}=v[v.length-S+y],D=(H,j)=>H[0]+(H[1]-H[0])*I(j),N=D(P.s,3),z=P.flat?2+Cr(I(4)*2):Cr(I(4)*6),L=N*(P.flat??(z>3?1.15:z>1?.42:.62));o.setXYZW(y,k*D(P.x,5)+2*Kl(T*.1+I(6)*Uh*2),D(P.y,7)+.8*Kl(T*.23+I(8)*Uh*2),-O,(z+1)*(I(9)>.5?1:-1)),c.setXYZW(y,N*(z>3?.75:1),L,P.thick,P.glow??1),g.setHex(P.lit).toArray(l.array,y*3),g.setHex(P.shade).toArray(f.array,y*3)}r.instanceCount=S,d.visible=S>0;for(const y of[o,c,l,f])y.needsUpdate=!0;const M=h.uniforms;M.time.value=T,M.mist.value.copy(_.color),M.haze.value.set(_.near,_.far),M.flash.value=E},dispose:()=>u.dispose()}}const Fh=[{color:16774856,size:.05,vel:[.6,.15,0],long:0,amount:.3},{color:15324266,size:.11,vel:[.9,-.9,.3],long:0,amount:.5,flutter:1},{color:16767392,size:.06,vel:[5,.3,1],long:.05,amount:.5},{color:16777215,size:.09,vel:[2.2,-4,1],long:0,amount:1,flutter:.6},{color:16747052,size:.1,vel:[1.2,4.2,0],long:.06,amount:.9,flutter:1,glow:3},{color:12574962,size:.035,vel:[9,-46,4],long:.045,amount:1},{color:16777215,size:.16,vel:[3,.4,0],long:.25,amount:.35},{color:13626111,size:.05,vel:[0,0,0],long:.02,amount:.4,glow:1.5},{color:16763024,size:.07,vel:[.8,.4,0],long:.02,amount:.8,glow:1.2},{color:16751861,size:.08,vel:[.3,.6,0],long:.03,amount:.8,flutter:.5,glow:2.4},{color:16777215,size:.1,vel:[0,3,0],long:.03,amount:.7,flutter:2,glow:2},{color:9348304,size:.035,vel:[0,.1,0],long:0,amount:.25}];function hM(i,e){const t=Math.round((e.quality==="low"?220:700)*(e.particles??1)),n=new aa;n.setAttribute("position",new je([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);const s=new Float32Array(t*4);for(let l=0;l<s.length;l++)s[l]=Math.random();n.setAttribute("seed",new Oi(s,4));const r={time:{value:0},drift:{value:new F},wind:{value:new F},tint:{value:new Ee},shape:{value:new at},rush:{value:0}},a=new tt(n,new gt({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 seed; uniform float time, rush; uniform vec3 drift, wind; uniform vec4 shape; varying vec2 p; varying float fade;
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
        }`}));a.frustumCulled=!1,a.renderOrder=4,i.add(a);const o=new Ee,c=new F;return{update({run:l,clock:f,dt:u},h,d,g){const v=Fh[h],m=Fh[d],p=(b=0,_=0)=>b+(_-b)*g,x=e.reduced;c.set(p(v.vel[0],m.vel[0]),p(v.vel[1],m.vel[1]),p(v.vel[2],m.vel[2])),x||r.drift.value.addScaledVector(c,u),r.time.value=x?0:f,r.wind.value.copy(c),r.rush.value=l.done||x?0:l.vz*(l.time>0?1:0),r.tint.value.set(v.color).multiplyScalar(v.glow??1).lerp(o.set(m.color).multiplyScalar(m.glow??1),g),r.shape.value.set(p(v.size,m.size),p(v.long,m.long),p(v.flutter,m.flutter),p(v.amount,m.amount)*(x?.3:1))}}}const{lerp:Ki,smoothstep:Yi}=bi,{sin:dn,cos:Oh,floor:Ep,max:dM,min:Yl,abs:Vs}=Math,sn=wn.length,zh=14,Bh=(i,e)=>.5*dn(i*.031+e*.021)+.3*dn(e*.047-i*.02+1.7)+.2*dn(i*.083+e*.061),Ps=(i,e,t)=>{const n=Yl(1,dM(0,(t-i)/(e-i)));return n*n*(3-2*n)};function pM(i,e,t){const n=Vs(e),s=Bh(e,t);if(i===0)return Ps(20,95,n)*(7+9*s)-.35;if(i===1)return Ps(17,60,n)*(7+9*s)-.35;if(i===2){const r=Ps(20+9*s,62+16*s,n)*(40+22*s),a=Ep(r/9);return(a+Ps(.62,1,r/9-a))*9-.5}return i===3?Ps(18,80,n)*(13+26*Vs(s))-.5:i===4?Ps(18,90,n)*(16+30*Vs(Bh(t,e)))-.9:-12}const mM=`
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
`,Mr=`
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float value(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
  float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * value(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= .5; } return s; }
  float cracks(vec2 p) { vec2 i = floor(p), f = fract(p); float a = 8., b = 8.;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y);
      vec2 o = vec2(hash(i + g), hash(i + g + 19.7)); float d = length(g + o - f);
      if (d < a) { b = a; a = d; } else b = min(b, d); } return b - a; }
`,Dc=i=>`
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
`,Ji=(i,e)=>wn.map(t=>new Ee(e===void 0?t[i]:t[i][e])),Hh=i=>wn.map(e=>e[i]??0);function gM(i,e={}){const{scene:t,gpu:n}=i,s=e.quality==="low",r=new Bt;r.name="World",t.add(r);const a={time:{value:0},along:{value:0},rate:{value:1/Br},warp:{value:0},depth:{value:0},top:{value:new Ee},middle:{value:new Ee},horizon:{value:new Ee},sunColor:{value:new Ee},sunAt:{value:new F(-.72,.42,-.62).normalize()},clouds:{value:0},stars:{value:0},aurora:{value:0},nebula:{value:0},fold:{value:0},hole:{value:0},flash:{value:0},bendCurve:Di.curve,bendFrom:Di.from},o={floorA:{value:Ji("floor",0)},floorB:{value:Ji("floor",1)},floorC:{value:Ji("floor",2)},roadA:{value:Ji("road",0)},roadB:{value:Ji("road",1)},roadC:{value:Ji("road",2)},railA:{value:Ji("rail")},railGlow:{value:Hh("railGlow")},bare:{value:Hh("bare")},flatSkin:{value:wn.map(({ground:L})=>new de(es(L[0]),L[1]))},steepSkin:{value:wn.map(({ground:L})=>new de(es(L[2]),L[3]))},pathSkin:{value:wn.map(({path:L})=>new de(es(L[0]),L[1]))},kerbSkin:{value:wn.map(({kerb:L=["bark",3,0,1]})=>new at(es(L[0]),...L.slice(1)))}},c=nM(n,{low:s});o.coat=c.coat,o.form=c.form;const l=`
    uniform float along, rate, warp, time;
    float depthAt(float z) { return -z * rate + warp; }
  `,f=new tt(new as(1,48,32),new gt({side:jt,depthTest:!1,depthWrite:!1,uniforms:a,vertexShader:"varying vec3 ray; void main() { ray = position; gl_Position = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position * 10., 1.); }",fragmentShader:`varying vec3 ray;
        uniform vec3 top, middle, horizon, sunColor, sunAt;
        uniform float time, clouds, stars, aurora, nebula, fold, hole, flash, depth;
        ${Mr}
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
        }`}));f.frustumCulled=!1,f.renderOrder=-10,r.add(f);const u=new jn(1,1,s?70:170,s?70:170);{const L=u.attributes.position;for(let H=0;H<L.count;H++){const j=L.getX(H)*2,X=L.getY(H)+.5;L.setXYZ(H,Math.sign(j)*(9*Vs(j)+211*Vs(j)**2.1),0,40-500*X**1.35)}u.computeVertexNormals()}const h=new Qt({roughness:.92,side:_t});h.onBeforeCompile=L=>{Object.assign(L.uniforms,a,o),L.vertexShader=`varying vec3 spot, hill;
      ${l} ${mM}
      float shape(float x, float z) { float d = clamp(depthAt(z), 0., ${Mn}.);
        float i = floor(d), t = smoothstep(.0, 1., (d - i - 1.) * max(1., 1. / (rate * 46.)) + 1.);
        return mix(groundAt(int(i), x, z, time), groundAt(int(min(${Mn}., i + 1.)), x, z, time), t); }
      `+L.vertexShader.replace("#include <beginnormal_vertex>",`vec3 base = (modelMatrix * vec4(position, 1.)).xyz; float e = 1.6;
          float h0 = shape(base.x, base.z);
          vec3 objectNormal = normalize(vec3(h0 - shape(base.x + e, base.z), e, h0 - shape(base.x, base.z + e)));
          hill = objectNormal;`).replace("#include <begin_vertex>","vec3 transformed = position; transformed.y += h0; spot = vec3(base.x, h0, base.z);"),L.fragmentShader=`varying vec3 spot, hill;
      ${l} ${Mr} ${Dc(!s)}
      uniform vec3 floorA[${sn}], floorB[${sn}], floorC[${sn}]; uniform float bare[${sn}];
      uniform vec2 flatSkin[${sn}], steepSkin[${sn}];
      const vec3 X = vec3(1., 0., 0.), Y = vec3(0., 1., 0.), Z = vec3(0., 0., 1.);
      `+L.fragmentShader.replace("#include <color_fragment>",`float deep = clamp(depthAt(spot.z + (fbm(spot.xz * .09) - .5) * 26.), 0., ${Mn}.999);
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
          diffuseColor.rgb = tone * mix(1., pit, .85);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gloss;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(up + bump * 1.15, 0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += shine;")};const d=new tt(u,ho(h));d.frustumCulled=!1,d.receiveShadow=!0,r.add(d);const g=560,v=new jn(zh*2,g,6,s?90:180).rotateX(-Math.PI/2),m=new Qt({roughness:.7,side:_t});m.onBeforeCompile=L=>{Object.assign(L.uniforms,a,o),L.vertexShader=`varying vec3 spot;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 spot = (modelMatrix * vec4(position, 1.)).xyz;`),L.fragmentShader=`varying vec3 spot;
      ${l} ${Mr} ${Dc(!s)}
      uniform vec3 roadA[${sn}], roadB[${sn}], roadC[${sn}]; uniform vec2 pathSkin[${sn}];
      const vec3 X = vec3(1., 0., 0.), Y = vec3(0., 1., 0.), Z = vec3(0., 0., 1.);
      float line(float d, float w) { float e = fwidth(d); return 1. - smoothstep(w - e, w + e, abs(d)); }
      vec3 wheel(float h) { return .5 + .5 * cos(6.28318 * (h + vec3(0., .33, .67))); }
      `+L.fragmentShader.replace("#include <color_fragment>",`float deep = clamp(depthAt(spot.z), 0., ${Mn}.999); int id = int(floor(deep));
          vec2 p = vec2(spot.x, -spot.z); vec3 tone, shine = vec3(0.); float gloss = .8, metal = 0., alpha = 1., paint = 0.;
          vec3 a = roadA[id], b = roadB[id], c3 = roadC[id], eye = cameraPosition - spot; float side = abs(p.x), n = fbm(p * .11), f = fbm(p * .9);
          vec2 k = pathSkin[id]; int K = int(k.x);
          if (id == 1 || id == 5) { vec2 uv = vec2(p.y, p.x) / k.y; tone = lay(relief(uv, vec3(-eye.z, eye.y, eye.x), K, .3 / k.y), K, 1., -Z, -X); tone *= .82 + .4 * n; gloss = id == 5 ? mix(.16, .6, smoothstep(.35, .6, n)) : .74; if (id == 5) tone *= mix(.55, 1., gloss); }
          else if (id < 10) { vec2 uv = vec2(p.x, -p.y) / k.y; tone = lay(relief(uv, eye, K, (id > 5 ? .12 : .5) / k.y), K, 1., X, -Z); if (id < 7) tone = mix(tone, texture(coat, vec3(mat2(.8, .6, -.6, .8) * uv * .29, K)).rgb, .3); }
          if (id == 0) { float mow = step(.5, fract(p.y / 12.)); tone *= mix(vec3(.92, 1., .78), vec3(1.34, 1.3, 1.), mow) * (.9 + .22 * n); paint = max(line(side - 12.6, .17), line(p.y - 2.2, .24) * step(side, 12.6)); tone = mix(tone, vec3(.95) * (.7 + .4 * pit), paint * smoothstep(.25, .5, pit)); gloss = .95; }
          else if (id == 2) tone *= .82 + .4 * n;
          else if (id == 3) { float drift = smoothstep(.5, .66, n + .22 * smoothstep(6., 13., side)); vec3 snow2 = texture(coat, vec3(p / 9., ${es("snow")}.)).rgb; gloss = mix(.1, .8, drift); shine = vec3(.02, .13, .2) * (1. - drift) * (.5 + pit * .5); tone = mix(tone, snow2, drift); bump *= mix(.55, 1., drift); }
          else if (id == 4) { float hot = smoothstep(.62, .42, pit) * smoothstep(.38, .62, n + .12); shine = mix(c3, vec3(1., .7, .2), hot) * hot * (1.5 + .7 * sin(time * 1.8 + n * 16.)); }
          else if (id == 6) { float puff = fbm(p * .22 + vec2(0., time * .05)); tone = mix(vec3(.45, .6, .95), vec3(.86, .9, 1.), smoothstep(.3, .62, puff)) * (.8 + .2 * pit); shine = vec3(.05, .06, .09) + vec3(.22, .09, .03) * smoothstep(8., 14., side); bump *= .8; gloss = 1.; }
          else if (id >= 7 && id < 10) { tone *= mix(vec3(.5), a * 9., .5) * (.8 + .4 * n); metal = .55; gloss = .38 + .3 * f;
            float pulse = smoothstep(.0, .12, fract(p.y / 54. - time * .9)) * smoothstep(.3, .12, fract(p.y / 54. - time * .9));
            shine = c3 * (line(side - 11.6, .12) * 1.3 + line(side - 4.6, .05) * .8 * step(.5, fract(p.y / 9.)) + pulse * line(side - 11.6, .5)); }
          else if (id == 10) { // Ink dropped in water, forever folding into itself.
            vec2 q = p * .055; vec2 w = vec2(fbm(q + time * .05), fbm(q + 5.2 - time * .04)); vec2 w2 = vec2(fbm(q + 3. * w + 1.7), fbm(q + 3. * w + 9.2 + time * .06)); float v = fbm(q + 3.4 * w2);
            tone = wheel(v * 1.7 + w.x * .8 - time * .04); tone *= smoothstep(.0, .25, abs(v - .5) * 2.) * .8 + .12; shine = tone * tone * .5; bump = vec3(w2.x - .5, 0., w2.y - .5) * 1.4; gloss = .12; metal = .35; }
          else if (id == 11) { float dots = smoothstep(.09, .0, length(fract(p / vec2(7., 18.)) - .5) - .012); tone = vec3(0.); shine = c3 * dots * 1.6; alpha = dots > .02 ? 1. : 0.; }
          // Landing rings under every hoop, worn into the surface.
          if (id < 11) { float row = p.y - 17. - 36. * floor((p.y - 17.) / 36. + .5); float r = length(vec2(p.x, row));
            float mark = max(line(r - 3.2, .2), line(r - 6.6, .12)) * step(2., p.y) * smoothstep(.2, .55, pit + .2 * f);
            tone = mix(tone, id == 0 ? vec3(.95) : c3, mark * .6); shine += c3 * mark * (id > 5 ? .5 : .05); }
          if (alpha < .5) discard;
          diffuseColor.rgb = tone * mix(1., pit, id == 10 ? 0. : .8);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gloss;").replace("#include <metalnessmap_fragment>","float metalnessFactor = metal;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(Y + bump, 0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += shine;")},m.customProgramCacheKey=()=>"road";const p=new tt(v,ho(m));p.receiveShadow=!0,p.frustumCulled=!1,r.add(p);const x=new ht;{const L=s?8:16,H=[0];for(;H.at(-1)<g;)H.push(H.at(-1)+(H.at(-1)<(s?90:170)?s?1.8:.75:4.5));const j=[],X=[],Q=[];for(const V of H)for(let ce=0;ce<=L;ce++){const B=-.9+ce/L*(Math.PI+1.8),Z=B<0||B>Math.PI,le=Z?Math.sign(Math.PI/2-B):Oh(B);j.push(le*.6,Z?dn(B)*2:dn(B)*.8,50-V),X.push(Z?le:Oh(B),Z?0:dn(B),ce/L)}const q=L+1;for(let V=0;V<H.length-1;V++)for(let ce=0;ce<L;ce++){const B=V*q+ce;Q.push(B,B+q,B+1,B+1,B+q,B+q+1)}x.setAttribute("position",new je(j,3)),x.setAttribute("normal",new je(j,3)),x.setAttribute("rim",new je(X,3)),x.setIndex(Q)}const b=new Qt({roughness:.5,side:_t});b.onBeforeCompile=L=>{Object.assign(L.uniforms,a,o),L.vertexShader=`attribute vec3 rim; varying vec3 spot, hill, wrap; varying float arc; uniform vec4 kerbSkin[${sn}];
      ${l}
      float hash3(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
      float soft3(vec3 p) { vec3 i = floor(p), f = fract(p); f *= f * (3. - 2. * f);
        return mix(mix(mix(hash3(i), hash3(i + vec3(1, 0, 0)), f.x), mix(hash3(i + vec3(0, 1, 0)), hash3(i + vec3(1, 1, 0)), f.x), f.y),
          mix(mix(hash3(i + vec3(0, 0, 1)), hash3(i + vec3(1, 0, 1)), f.x), mix(hash3(i + vec3(0, 1, 1)), hash3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
      vec3 swell(vec2 at, vec2 out2, float z, vec4 k) { vec3 q = vec3(at * k.w, z); vec3 s = q + vec3(modelMatrix[3].x * 3.1, 0., 0.);
        float d = (soft3(s * vec3(.5, .5, .3) / max(.5, k.w * .55)) - .42) * 1.5 + (soft3(s * 1.1 / max(.5, k.w * .5)) - .5) * .55;
        return q + vec3(out2, 0.) * d * k.z; }
      `+L.vertexShader.replace("#include <beginnormal_vertex>",`float wz = position.z + modelMatrix[3].z; vec4 k = kerbSkin[int(clamp(depthAt(wz), 0., ${Mn}.))];
          vec2 turn = vec2(-rim.y, rim.x);
          vec3 here = swell(position.xy, rim.xy, wz, k), next = swell(position.xy + turn * .2, rim.xy, wz, k), on = swell(position.xy, rim.xy, wz + .5, k);
          vec3 objectNormal = normalize(cross(next - here, on - here)); objectNormal *= dot(objectNormal.xy, rim.xy) < 0. ? -1. : 1.;
          float flip = sign(modelMatrix[0].x); hill = objectNormal * vec3(flip, 1., 1.); wrap = vec3(turn * vec2(flip, 1.), 0.); arc = rim.z * 4.4 * k.w;`).replace("#include <begin_vertex>","vec3 transformed = vec3(here.xy, position.z); spot = (modelMatrix * vec4(transformed, 1.)).xyz;"),L.fragmentShader=`varying vec3 spot, hill, wrap; varying float arc;
      ${l} ${Mr} ${Dc(!1)}
      uniform vec3 railA[${sn}]; uniform float railGlow[${sn}]; uniform vec4 kerbSkin[${sn}];
      vec3 wheel(float h) { return .5 + .5 * cos(6.28318 * (h + vec3(0., .33, .67))); }
      `+L.fragmentShader.replace("#include <color_fragment>",`float deep = clamp(depthAt(spot.z), 0., ${Mn}.999); int id = int(floor(deep)); if (id == 0 || id == 11) discard;
          vec4 k = kerbSkin[id]; vec3 out3 = normalize(hill), shine = vec3(0.); float gloss = .85, metal = 0., n = fbm(vec2(spot.z * .2, arc * .5)); float high = smoothstep(-.3, .6, spot.y);
          // Bark runs along a log, everything else lies as it fell.
          bool wood = id == 1 || id == 5; vec2 uv = (wood ? vec2(arc, spot.z) : vec2(spot.z, -arc)) / k.y;
          vec3 tone = wood ? lay(uv, int(k.x), 1., wrap, vec3(0., 0., -1.)) : lay(uv, int(k.x), 1., vec3(0., 0., 1.), wrap);
          tone *= .8 + .45 * n;
          if (id == 1) tone = mix(tone, texture(coat, vec3(spot.xz / 4., ${es("moss")}.)).rgb, smoothstep(.55, .8, out3.y * .6 + n * .7));
          if (id == 2) tone *= 1.25; if (id == 3) gloss = .7; if (id == 5) { gloss = .35; tone *= .7; }
          if (id == 4) { float hot = smoothstep(.62, .36, pit) * smoothstep(1.5, -.2, spot.y); shine = railA[4] * hot * 2.4 * (.8 + .3 * sin(time * 1.6 + n * 12.)); }
          if (id == 6) { tone = mix(vec3(.5, .64, .96), vec3(.95, .93, .96), high); shine = vec3(.05, .06, .1) + vec3(.16, .07, .02) * max(0., out3.y); gloss = 1.; bump *= .45; }
          if (id >= 7 && id < 10) { float strip = smoothstep(.5, .62, out3.y) * smoothstep(.2, .3, .5 - abs(fract(spot.z / 9.) - .5) + .18); metal = .6; gloss = .35; tone *= .8; shine = railA[id] * railGlow[id] * strip; }
          if (id == 10) { tone = wheel(spot.z * .012 + n * .8 - time * .2); shine = tone * tone * .9; gloss = .1; metal = .4; }
          
          diffuseColor.rgb = tone * mix(1., pit, .85);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gloss;").replace("#include <metalnessmap_fragment>","float metalnessFactor = metal;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(out3 + bump * .9, 0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += shine;")},b.customProgramCacheKey=()=>"rail",ho(b);const _=[1,-1].map(L=>{const H=new tt(x,b);return H.scale.x=L,H.position.x=L*(zh+.45),H.frustumCulled=!1,H.receiveShadow=!0,r.add(H),H}),E=(L,H)=>new tt(new as(1,s?48:96,s?32:64),new gt({uniforms:{...a,shown:{value:0}},transparent:!0,vertexShader:"varying vec3 n, v, at; varying mat3 turn; void main() { at = position; turn = mat3(modelMatrix) / length(modelMatrix[0].xyz); n = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); v = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 n, v, at; varying mat3 turn; uniform vec3 sunAt; uniform float time, shown;
          ${Mr}
          float ball(vec3 p) { vec3 w = pow(abs(normalize(p)), vec3(4.)); w /= w.x + w.y + w.z; return fbm(p.yz + 3.) * w.x + fbm(p.zx + 11.) * w.y + fbm(p.xy + 23.) * w.z; }
          void main() { vec3 s = normalize(at);  float day = smoothstep(-.12, .45, dot(normalize(n), sunAt)); vec3 c; float rim = pow(1. - max(0., dot(normalize(n), normalize(v))), 3.);
            ${L}
            c += ${H} * rim * (.25 + day);
            gl_FragColor = vec4(c, shown);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`})),T=E(`float land = smoothstep(.5, .55, ball(s * 1.9)); float high = ball(s * 7.); vec3 sea = mix(vec3(.01, .07, .25), vec3(.02, .24, .5), ball(s * 5.));
     vec3 soil = mix(vec3(.08, .24, .05), vec3(.45, .34, .16), smoothstep(.4, .62, high)); soil = mix(soil, vec3(.92), smoothstep(.8, .92, abs(s.y)));
     c = mix(sea, soil, land); float cloud = smoothstep(.5, .7, ball(s * 3.4 + vec3(time * .004, 0., 0.) + ball(s * 8.) * .5)); c = mix(c, vec3(.96), cloud * .9);
     vec3 lights = vec3(1., .7, .3) * land * smoothstep(.6, .72, ball(s * 46.)) * 1.3; c = c * (day * 1.5 + .015) + lights * (1. - day) * (1. - cloud);`,"vec3(.25, .6, 1.5)"),A=E(`float bowl = 0., bright = 0.; vec3 tip = vec3(0.);
     for (int o = 0; o < 4; o++) {
       float size = 2.2 * pow(2.1, float(o)); vec3 q = s * size + float(o) * 7.3, i = floor(q);
       for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
         vec3 g = i + vec3(x, y, z); vec3 h = vec3(hash(g.xy + g.z * 3.1), hash(g.yz + g.x * 5.7), hash(g.zx + g.y * 2.3)); if (h.x > .62) continue;
         vec3 to = q - g - h.yzx * .7 - .15; float r = .22 + .3 * h.z, d = length(to) / r; if (d > 1.5) continue;
         float wall = smoothstep(.55, .95, d) * smoothstep(1.45, 1., d); tip += to / (r * d + .01) * (smoothstep(.45, .85, d) * smoothstep(1., .85, d) - .7 * smoothstep(.95, 1.1, d) * smoothstep(1.45, 1.1, d)) * (-.75 + .1 * float(o));
         bowl += (1. - smoothstep(.6, 1., d)) * .16; bright += wall * .1; } }
     vec3 m = normalize(normalize(n) + turn * tip); day = smoothstep(-.05, .8, dot(m, sunAt)) * smoothstep(-.2, .2, dot(normalize(n), sunAt));
     float sea = smoothstep(.42, .6, ball(s * 1.3 + 4.)); c = vec3(.62, .6, .58) * (.62 + .55 * ball(s * 6.)) * mix(1., .62, sea) * (1. + bright - bowl) * (day * 1.9 + .015);`,"vec3(.02)");for(const L of[T,A])L.frustumCulled=!1,L.visible=!1,r.add(L);const S=cM(r,e,i),M=hM(r,e),y=uM(r,e),P=new Gl(n),I=wn.map(({sky:[L,H,j],light:X,power:Q})=>{const q=new qd,V=new tt(new as(40,24,16),new gt({side:jt,uniforms:{a:{value:new Ee(L)},b:{value:new Ee(H)},c:{value:new Ee(j)}},vertexShader:"varying float h; void main() { h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying float h; uniform vec3 a, b, c; void main() { gl_FragColor = vec4(mix(c * .8, mix(b, a, smoothstep(.2, 1., h)), smoothstep(-.08, .3, h)), 1.); }"})),ce=new tt(new jn(18,12),new zt({color:new Ee(X).multiplyScalar(Q*2.4),side:_t}));ce.position.set(-16,22,-14),ce.lookAt(0,0,0),q.add(V,ce);const B=P.fromScene(q,.03,.1,100);for(const Z of[V,ce])Z.geometry.dispose(),Z.material.dispose();return B});P.dispose();const O=new Ee,k=new Ee,D=new Ee,N=new F;function z(L){const{run:H,clock:j,camera:X}=L,Q=a.time.value=e.reduced?0:j,q=H.depth,V=It(q),ce=Yl(Mn,V+1),B=H.rate/Br,Z=Yl(.45,90*B),le=Yi(q-V,1-Z,1),me=wn[V],be=wn[ce],Ce=(Ae,C,w)=>w.copy(O.setHex(Ae)).lerp(k.setHex(C),le),Ke=Ae=>Ki(me[Ae]??0,be[Ae]??0,le);a.along.value=H.z,a.rate.value=B,a.warp.value=q-H.z*B,a.depth.value=q,Ce(me.sky[0],be.sky[0],a.top.value),Ce(me.sky[1],be.sky[1],a.middle.value),Ce(me.sky[2],be.sky[2],a.horizon.value),Ce(me.sun,be.sun,a.sunColor.value);for(const Ae of["clouds","stars","aurora","nebula","fold","hole"])a[Ae].value=Ke(Ae);const U=Q*.37%1,re=Ke("bolts")*(U<.1?Vs(dn(U*90))*(1-U*10):0);a.flash.value=e.reduced?0:re,t.fog.color.copy(a.horizon.value),t.fog.near=Ki(me.fog[0],be.fog[0],le),t.fog.far=Ki(me.fog[1],be.fog[1],le),t.background=t.fog.color,t.environment=I[le>.5?ce:V].texture,t.environmentIntensity=Ke("fill")+re*.8,Ce(me.light,be.light,D),N.set(-.72,.85,.5).normalize(),i.light(H.z,N,D,Ke("power")+re*3);const ae=e.reduced?.25:1,W=Ke("wild")*ae*Yi(H.z,10,190),ee=H.z;Di.curve.value.set(72e-5*W*(dn(ee/97)+.6*dn(ee/41+1)),52e-5*W*(dn(ee/73+2)+.55*dn(ee/33))-12e-5,ae*(Ke("twist")*(.011+.006*dn(ee/60))+6e-4*W*dn(ee/83))),Di.from.value=-H.z,d.visible=!(me.bare&&be.bare),d.position.z=-H.z;const ve=Ep(H.z/9)*9;p.position.z=-ve-g/2+50;for(const Ae of _)Ae.position.z=-ve;const fe=(Ae,C)=>{Ae.visible=C>.01,Ae.material.uniforms.shown.value=C},pe=q-6.55;if(fe(T,Yi(pe,0,.5)*(1-Yi(q,8.6,9))),T.visible){const Ae=Yi(pe,0,2.4);T.scale.setScalar(Ki(2250,760,Ae)),T.position.set(X.position.x-Ki(500,1500,Ae),X.position.y-Ki(1900,900,Ae),X.position.z-Ki(2300,2700,Ae)),T.rotation.set(.5,Q*.008+1.2,.2)}const ye=q-7.15;fe(A,Yi(ye,0,.25)*(1-Yi(ye,1,1.25))),A.visible&&(A.scale.setScalar(150),A.position.set(X.position.x+330+ye*130,X.position.y+120,X.position.z-900+ye*760),A.rotation.y=Q*.01),S.update(L,{rate:B,warp:a.warp.value,land:V}),M.update(L,V,ce,le),y.update(L,{rate:B,warp:a.warp.value},t.fog,a.flash.value)}return{update:z,settled:S.settled,dispose(){r.removeFromParent(),S.dispose(),c.dispose(),y.dispose();for(const L of I)L.dispose();r.traverse(L=>{L.geometry?.dispose(),L.material?.dispose?.()})}}}let Tp;function vM(){const i=new URL("./grip/glove.glb",document.baseURI);return Tp??=new _p().loadAsync(i.href).then(({scene:e})=>{const t=e.getObjectByName("Glove").geometry,{position:n,normal:s}=t.attributes;return t.morphAttributes.normal=t.morphAttributes.position.map(r=>{const a=n.clone();for(let l=0;l<a.array.length;l++)a.array[l]+=r.array[l];const o=new ht().setIndex(t.index).setAttribute("position",a);o.computeVertexNormals();const c=o.attributes.normal;for(let l=0;l<c.array.length;l++)c.array[l]-=s.array[l];return c}),t})}const oa=F,Ap=new oa(1.365,-.148,.651),bM=new oa(.654,-.492,.599).normalize(),xM=new oa(.34,-.25,.91).normalize(),{PI:go,cos:_M,sin:Jl}=Math,{smoothstep:Ic}=bi;function yM(){const i=new Qt({roughness:.68});return i.onBeforeCompile=e=>{e.vertexShader=`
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
    `)},i}function MM(){const i=[[-.217,.104,.143,0],[-.175,.215,.26,0],[-.117,.253,.329,1],[-.08,.278,.353,2],[-.04,.281,.358,3],[.027,.289,.347,3],[.038,.318,.361,0],[.052,.329,.367,1],[.068,.329,.367,2],[.075,.329,.367,3],[.09,.325,.36,3],[.245,.331,.362,3],[.267,.334,.367,2],[.284,.333,.367,1],[.298,.314,.353,0],[.32,.306,.345,0],[.339,.323,.364,1],[.4,.328,.366,2],[.408,.325,.36,2],[.42,.321,.355,0],[.442,.323,.356,1],[.48,.343,.369,2],[.54,.351,.378,3],[.62,.36,.388,3],[.675,.372,.401,2],[.736,.375,.404,2],[.83,.393,.417,3],[1.1,.435,.453,3],[1.48,.467,.492,3],[1.9,.485,.496,3],[2.29,.478,.484,3],[2.48,.454,.466,3],[2.68,.44,.467,3],[3.22,.5,.53,3],[4.2,.527,.57,3]],e=[],t=[],n=[],s=[],r=Ap.clone(),a=64;for(let c=0;c<i.length;c++){const[l,f,u,h]=i[c],d=xM.clone().lerp(bM,Ic(l,-.2,.57)).normalize();r.addScaledVector(d,l-(c?i[c-1][0]:0));const g=d.clone().cross(new oa(-.66,.52,.61)).normalize(),v=g.clone().cross(d).normalize();for(let m=0;m<=a;m++){const p=2*go*(m/a-.5),x=Jl(p),b=_M(p),_=Ic(l,.43,.62)*(1-Ic(l,.64,1.15)),E=r.clone().addScaledVector(g,f*x*.964).addScaledVector(v,u*b*.937);E.addScaledVector(d,_*(.018*Jl(p*4+l*16)+.036*x)),e.push(...E.toArray()),t.push(m/a,l);const T=[.24,.52,.82,1][h];n.push(T,T,T);const A=c*(a+1)+m,S=A+a+1;m<a&&c<i.length-1&&s.push(A,A+1,S,A+1,S+1,S)}}const o=new ht;return o.setAttribute("position",new je(e,3)),o.setAttribute("uv",new je(t,2)),o.setAttribute("color",new je(n,3)),o.setIndex(s),o.computeVertexNormals(),o}function wM(){const i=document.createElement("canvas");i.width=1024,i.height=2048;const e=i.getContext("2d");e.scale(1,-1),e.translate(0,-2048),e.scale(1024,2048/4.6),e.translate(0,.3);const t="#132745",n="#09172b",s="#ffbe20",r="#00aeda",a="#ecf5ed";function o(u,h,d){e.fillStyle=d,e.fillRect(-.01,u,1.02,h-u)}o(-.3,4.3,t),o(-.11,-.064,r),o(.045,.29,n),o(.065,.08,s),o(.263,.287,s),o(.31,.45,n),o(.342,.391,a),o(.432,.63,"#1855a3"),o(.655,.713,r),o(.738,.762,a);for(let u=0;u<400;u++)e.fillStyle="#09172b49",e.fillRect(u/400,-.3,.001,.36),e.fillRect(u/400,.31,.001,.12);for(const u of[.093,.25]){e.fillStyle="#9dabca";for(let h=0;h<66;h++)e.fillRect(h/66,u,.01,.0035)}e.save(),e.translate(.5,.172),e.scale(1/1024,4.6/2048),e.fillStyle="#325480",e.beginPath(),e.roundRect(-97,-42,249,84,16),e.fill(),e.fillStyle=t,e.beginPath(),e.roundRect(-94,-39,243,78,13),e.fill(),e.fillStyle=s,e.beginPath(),e.ellipse(0,0,52,15,.23,0,2*go),e.fill(),e.fillStyle="#fbfcf4",e.beginPath(),e.ellipse(0,-6,50,11,.23,0,2*go),e.fill(),e.fillStyle=t,e.beginPath(),e.ellipse(3,-5,37,7,.23,0,2*go),e.fill();for(let u=0;u<3;u++)e.fillStyle=u===0?s:r,e.setTransform(1,0,0,-1,590+u*20,1838),e.transform(1,0,.38,1,0,0),e.fillRect(-5,-21,10,42);e.restore();for(let u=0;u<8;u++)e.strokeStyle=u===3?r:"#214878",e.lineWidth=u===3?.02:.01,e.beginPath(),e.moveTo(u*.125,.77),e.lineTo(u*.125+.25,2.6),e.lineTo(u*.125+.18,4.4),e.stroke();const c=document.createElement("canvas");c.width=c.height=8;const l=c.getContext("2d");for(const u of[0,4])l.fillStyle="rgba(255,255,255,.38)",l.fillRect(u,u,2,3),l.fillStyle="rgba(0,0,0,.32)",l.fillRect(u+2,u,2,4);e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="overlay",e.fillStyle=e.createPattern(c,"repeat"),e.fillRect(0,0,1024,2048);const f=new Zd(i);return f.colorSpace=Pt,f.anisotropy=4,f.repeat.set(1,1/4.6),f.offset.set(0,.3/4.6),f}function SM(){const i=new Bt,e=new Bt;e.visible=!1,i.add(e);const t=new de,n=new oa,s=new Kn;let r,a={},o=!1;vM().then(f=>{if(o)return;r=new tt(f.clone(),yM()),e.add(r);const u=new Qt({map:wM(),vertexColors:!0,roughness:.79});u.onBeforeCompile=d=>{d.uniforms.wristTurn={value:t},d.uniforms.pivot={value:Ap},d.vertexShader=`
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
        `)};const h=new tt(MM(),u);e.add(h),e.visible=!0,c(a)}).catch(f=>{Tp=null,o||console.warn("Could not initialize the throwing glove.",f)});function c(f={}){if(a=f,!r)return;const{type:u,open:h=0,draw:d=0,snap:g=0,time:v=0,reduced:m=!1}=f;n.set(0,1,0).applyQuaternion(s.copy(i.quaternion).invert());const p=Math.atan2(n.x,n.y),x=m?0:d*(1-g);t.set(-p*.55+(m?0:.012*Jl(v*2.8)-h*.13),x*(u==="forehand"?.16:-.21));const{morphTargetInfluences:b}=r;b[0]=u==="forehand"?1-h:0,b[1]=u==="putt"||u==="approach"?1-h:0,b[2]=h}function l(){o=!0,i.traverse(f=>{f.geometry?.dispose(),f.material?.map?.dispose(),f.material?.dispose()}),i.removeFromParent()}return{group:i,update:c,dispose:l}}const{lerp:EM,smoothstep:Gh,degToRad:Vh}=bi,{sin:Wh,PI:TM}=Math,AM=.76,jh=new F(0,3.6,0);function RM(i,e){const t=SM(),n=t.group;i.add(n),n.scale.setScalar(AM);const s=jh.clone(),r=new F;let a=0,o;return{held:s,hold(c,l){const{aim:f,angle:u,clock:h,dt:d,draw:g=0,snap:v=0}=c,m=e.reduced,p=g*(1-v);a=m?p*.3:EM(a,p,1-Math.exp(-16*d));const x=m?0:.018*Wh(h*2.1);return s.set(-.62*a,jh.y+x-.12*a,.72*a-(m?0:.5*v*g)),l.position.copy(s),l.rotation.set(Vh(6+u*.32)-.1*a,-Vh(f)+.42*a,-.05-.2*a,"YXZ"),n.visible=!0,n.position.copy(s),n.quaternion.copy(l.quaternion),t.update({type:"backhand",draw:g,snap:v,open:0,time:h,reduced:m}),o=null,s},follow({run:c,clock:l}){o!==c&&(o=c,r.copy(s));const f=c.time/.34;if(n.visible=f<1&&!e.reduced,!n.visible)return;const u=Gh(f,0,1);n.position.copy(r),n.position.x+=1.5*u,n.position.y-=.9*u*u,n.position.z-=1.15*Wh(TM*.62*u),n.rotation.set(.1-.3*u,-.95*u,-.1-.35*u,"YXZ"),t.update({type:"backhand",draw:1,snap:1,open:Gh(c.time,0,.07),time:l,reduced:!1})},update(){},dispose(){t.dispose()}}}const{sin:Pn,cos:Ls,PI:zn,random:wt,floor:qa,max:CM,min:Ds}=Math,Nc=zn*2,Uc=0,Xh=1,PM=2,LM=3,qh=4,kc=5,rn=(i=1)=>(wt()-.5)*2*i,ci=(i,e=.95,t=.6)=>new Ee().setHSL((i%1+1)%1,e,t);function DM(i,e){const t=e.quality==="low",n=t?220:620,s=new aa;s.setAttribute("position",new je([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]);const r=(D,N)=>{const z=new Oi(new Float32Array(n*N),N).setUsage(Kr);return s.setAttribute(D,z),z},a=r("spot",3),o=r("form",4),c=r("tone",3),l=new tt(s,new gt({transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 spot, tone; attribute vec4 form; varying vec2 p; varying vec3 c; varying vec2 k;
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
          #include <colorspace_fragment> }`}));l.frustumCulled=!1,l.renderOrder=5,i.add(l);const f=Array.from({length:n},()=>({life:0}));let u=0;function h(D,N,z){const L=f[u++%n];Object.assign(L,{x:D.x,y:D.y,z:D.z,vx:N[0],vy:N[1],vz:N[2],age:0,life:.6,size:.2,grow:0,turn:rn(zn),spin:0,shape:Uc,drag:1.5,fall:0,alpha:1,pull:null},z),L.color=z.color}const d=new Bt;i.add(d);const g=(D,N=1.8)=>new zt({color:new Ee(D).multiplyScalar(N)}),v={none:()=>()=>{},halo(){const D=[1.05,1.22,1.4].map((N,z)=>{const L=new tt(new sa(N,.022,8,80),g([16769658,16777215,16754236][z]));return d.add(L),L});return N=>D.forEach((z,L)=>z.rotation.set(zn/2+.5*Pn(N*(1.1+L*.3)+L),.5*Ls(N*(.9+L*.4)+L*2),N))},moons(){const D=[14278376,16757626,9425151].map((N,z)=>{const L=new tt(new No(.15-z*.028,3),new Qt({color:N,roughness:.7,emissive:N,emissiveIntensity:.25}));return d.add(L),L});return N=>D.forEach((z,L)=>{const H=N*(2.2-L*.45)+L*2.1;z.position.set(Ls(H)*(1.1+L*.2),Pn(H+L)*.32,Pn(H)*(1.1+L*.2))})},static(){const N=new ht,z=new Float32Array(270);N.setAttribute("position",new Dt(z,3));const L=new Yd(N,g(9425151,2.6));L.frustumCulled=!1,d.add(L);let H=-1;return j=>{if(qa(j*18)===H)return;H=qa(j*18);let X=0;for(let Q=0;Q<5;Q++){const q=wt()*Nc,V=.7+wt()*1.1;let ce;for(let B=0;B<10;B++){const Z=B/9,le=.84+.42*Pn(Z*zn)*wt(),me=[Ls(q+Z*V)*le,rn(.2)*Pn(Z*zn),Pn(q+Z*V)*le];ce&&(z.set([...ce,...me],X),X+=6),ce=me}}N.attributes.position.needsUpdate=!0}},petals(){const D=new sp;D.moveTo(0,0),D.bezierCurveTo(.24,.2,.2,.65,0,.95),D.bezierCurveTo(-.08,.6,-.1,.25,0,0);const N=new Df(D,{depth:.02,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:10}).rotateX(-zn/2),z=new tn({color:16732038,roughness:.2,clearcoat:1,emissive:16719710,emissiveIntensity:.55,side:_t}),L=Array.from({length:9},()=>{const j=new tt(N,z);return d.add(j),j});let H=0;return(j,X)=>{H+=((X.done?0:Ds(1,X.vz/55))-H)*.06,L.forEach((Q,q)=>{const V=q/L.length*Nc+j*(.8+H*3);Q.position.set(Ls(V)*.74,-.03,Pn(V)*.74),Q.rotation.set(0,-V-zn/2-.9+H*.75,.15+H*.2),Q.scale.setScalar(.45+.65*H)})}},gravity(){const D=new tt(new If(.8,1.95,96,1),new gt({transparent:!0,side:_t,depthWrite:!1,uniforms:{time:{value:0}},vertexShader:"varying vec2 p; void main() { p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 p; uniform float time;
            void main() { float r = length(p), a = atan(p.y, p.x); float s = .5 + .5 * sin(a * 3. + 9. / r - time * 7.); float f = .5 + .5 * sin(a * 11. - 24. / r + time * 11.);
              vec3 c = mix(vec3(.35, .05, 1.), vec3(1., .55, .25), smoothstep(1.5, .85, r)) * (.5 + 1.6 * s * s + .8 * f * f * f); gl_FragColor = vec4(c, smoothstep(1.95, 1.05, r) * (.35 + .65 * s));
              #include <tonemapping_fragment>
              #include <colorspace_fragment> }`}));return D.rotation.x=zn/2,d.add(D),N=>{D.material.uniforms.time.value=N,D.rotation.z=.2*Pn(N)}}};let m,p=v.none();function x(D){m!==D&&(m=D,d.traverse(N=>{N.geometry?.dispose(),N.material?.dispose()}),d.clear(),p=(v[D]??v.none)())}const b=[];let _=0;const E=new F,T=new F;function A(D,N,z,L,H,j){const X={pixel:46,bubble:20,fire:90,bolt:26,ink:44,prism:110,echo:0}[D];if(X!==void 0){for(_=Ds(20,_+z*X*(t?.5:1)*Ds(1,H.vz/20));_>=1;){_--;const Q=wt();E.lerpVectors(T,N,Q);const q=rn(.55);if(E.x+=q,D==="pixel")h(E,[rn(1.2),rn(1),0],{shape:Xh,size:.1+wt()*.13,color:ci(.38+wt()*.22),life:.9,turn:0,grow:-.1,drag:.5});else if(D==="bubble")h(E,[rn(.9),.6+wt()*1.3,0],{shape:PM,size:.1+wt()*.24,color:ci(.5+wt()*.3,.8,.8),life:1.5,grow:.12,drag:.8});else if(D==="fire")h(E,[rn(.7),.8+wt()*1.8,1],{shape:LM,size:.34,color:new Ee(1.9,.5+wt()*.35,.06),life:.5,grow:-.4,spin:rn(5)});else if(D==="bolt")h(E,[rn(6),rn(6),0],{shape:kc,size:.5+wt()*.6,color:new Ee(.9,1.5,2.6),life:.16,drag:0});else if(D==="ink")h(E,[rn(1.3),rn(.8),0],{shape:qh,size:.16,color:ci(.62+.18*Pn(L*1.5)+wt()*.08,.9,.5),life:1.2,grow:.55,spin:rn(1),alpha:.75});else if(D==="prism"){const V=(q+.55)/1.1;h(E,[q*1.6,0,0],{shape:Uc,size:.17,color:ci(V*.85,1,.58).multiplyScalar(1.5),life:.75,grow:.05,drag:0})}}if(D==="echo"){if(_=0,!b.length)for(let Q=0;Q<6;Q++){const q=new tt(j.geometry,new zt({transparent:!0,depthWrite:!1}));q.userData.trail=[],i.add(q),b.push(q)}S.unshift([N.x,N.y,N.z,H.time]),S.length>60&&S.pop(),b.forEach((Q,q)=>{const V=S.find(([,,,ce])=>H.time-ce>=(q+1)*.045);Q.visible=!!V,V&&(Q.position.set(V[0],V[1],V[2]),Q.material.color.copy(ci(.55+q*.07,.9,.65)).multiplyScalar(1.3),Q.material.opacity=.42*(1-q/6),Q.scale.setScalar(1-q*.07))})}}}const S=[],M=()=>b.forEach(D=>D.visible=!1),y=new F;function P(D,N,z){if(D==="spark")return;y.set(N.x,N.y,-N.z);const L=qa((z?56:30)*(t?.4:1)*(e.particles??1)),H=wt();for(let j=0;j<L;j++){const X=j/L*Nc,Q=4+wt()*9,q=[Ls(X)*Q,Pn(X)*Q,-26-wt()*12];if(D==="paint")h(y,q,{shape:qh,size:.25+wt()*.65,color:ci(H+j%3*.3,1,.56),life:.9,drag:3,fall:9,grow:.3});else if(D==="blocks")h(y,q,{shape:Xh,size:.14+wt()*.3,color:ci(H+wt()*.12,.9,.6),life:1,drag:1.2,fall:20,spin:rn(9)});else if(D==="works")h(y,[q[0]*1.5,q[1]*1.5,q[2]],{shape:j%4?Uc:kc,size:j%4?.2:.7,turn:X-zn/2,color:ci(H+qa(j/(L/3))*.33,1,.62).multiplyScalar(1.9),life:.75+wt()*.4,drag:2.2,fall:5,grow:-.1});else if(D==="implode"){const V=5+wt()*3;E.set(N.x+Ls(X)*V,N.y+Pn(X)*V,-N.z-6),h(E,[0,0,-34],{shape:kc,size:.9,turn:X-zn/2,color:ci(.72+wt()*.14,1,.65).multiplyScalar(1.8),life:.55,drag:0,pull:N})}}}let I=0,O;function k({run:D,phase:N,clock:z,dt:L,flair:H={}},j,X){const Q=e.reduced;for(x(Q&&H.aura!=="none"?"halo":H.aura??"none"),d.position.copy(j.position),d.rotation.copy(j.rotation),d.scale.setScalar(N==="flight"||N==="over"?Ds(1,.55+D.time*1.5):.9),p(Q?1:z,D),O!==D&&(O=D,I=0,S.length=0,T.copy(j.position),M()),N==="flight"&&!D.done&&!D.warp&&!Q?A(H.trail,j.position,L,z,D,X):M(),T.copy(j.position);I<D.events.length;I++){const V=D.events[I];!Q&&["hoop","bomb","trampoline","rocket","charge","gem"].includes(V.type)&&P(H.impact,V,V.type!=="hoop")}let q=0;for(const V of f){if(V.life<=0)continue;V.age+=L;const ce=V.age/V.life;if(ce>=1){V.life=0;continue}const B=Math.exp(-V.drag*L);V.vx*=B,V.vy=V.vy*B-V.fall*L,V.x+=V.vx*L,V.y+=V.vy*L,V.z+=V.vz*L,V.pull&&(V.x+=(V.pull.x-V.x)*Ds(1,L*7),V.y+=(V.pull.y-V.y)*Ds(1,L*7)),a.setXYZ(q,V.x,V.y,V.z),o.setXYZW(q,CM(.01,V.size+V.grow*V.age),V.turn+V.spin*V.age,V.shape,V.alpha*(1-ce*ce)),c.setXYZ(q,V.color.r,V.color.g,V.color.b),q++}s.instanceCount=q,l.visible=q>0,a.needsUpdate=o.needsUpdate=c.needsUpdate=!0}return{update:k,dispose(){x("none");for(const D of b)D.material.dispose(),D.removeFromParent();d.removeFromParent(),l.removeFromParent(),s.dispose(),l.material.dispose()}}}const Or=.78,{PI:$a}=Math;function Rp(i){const e=[[0,.104],[.34,.1],[.6,.087],[.74,.068],[.765,.078],[.8,.079],[.83,.058],[.9,.034],[.965,-.004],[.998,-.05],[.994,-.088],[.955,-.132],[.89,-.158],[.83,-.16],[.795,-.14],[.783,-.08],[.77,-.01],[.7,.022],[.45,.046],[0,.052]].map(([s,r])=>new de(s,r)),t=new Lf(e).getPoints(i?40:110);t[0].x=t.at(-1).x=0;const n=new ia(t.reverse(),i?64:160);return n.scale(Or,Or,Or),n}const IM=`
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
`,$h={basic:{code:`paint = vec3(.9, .91, .9); rough = .42;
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
      float trim = ring(r, .79, .012); paint = mix(paint, vec3(.9, .16, .02), trim);`},ice:{physical:{clearcoat:1,clearcoatRoughness:.02,transparent:!0,opacity:.66,side:qn},code:`float deep = fbm(p * 2.2 + .5 * look);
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
      light += vec3(4.2, 2.7, 1.5) * ring(r, .735, .007 + .007 * fire);`}};function NM(i,{low:e=!1}={}){const{code:t,physical:n}=$h[i]??$h.basic,s={value:0},r=n&&!e?tn:Qt,{clearcoat:a,clearcoatRoughness:o,...c}=n??{},l=new r(e?c:n??{});l.onBeforeCompile=u=>{u.uniforms.time=s,u.vertexShader=`varying vec3 mold, across;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        mold = position / ${Or.toFixed(3)};
        across = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz - position;`),u.fragmentShader=`varying vec3 mold, across;
      uniform float time;
      ${IM}
      `+u.fragmentShader.replace("#include <map_fragment>",`vec2 p = mold.xz; float r = length(p), a = atan(p.y, p.x + 1e-5);
          vec2 look = normalize(across).xz;
          vec3 paint = vec3(.8), light = vec3(0.); float rough = .5, metal = 0.;
          ${t}
          // Hollow underside and a fine parting line around the nose.
          float under = smoothstep(.0, -.06, mold.y) * (1. - smoothstep(.76, .83, r));
          paint *= 1. - .55 * under; light *= 1. - .7 * under;
          paint *= 1. - .25 * (1. - smoothstep(.0, .006, abs(mold.y + .05))) * step(.9, r);
          diffuseColor.rgb = paint;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = rough;").replace("#include <metalnessmap_fragment>","float metalnessFactor = metal;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += light;")},l.customProgramCacheKey=()=>i+e;const f=new tt(Rp(e),l);return f.castShadow=f.receiveShadow=!0,{mesh:f,time:s}}const UM=Object.fromEntries(sr.map(i=>[i.id,new Ee(i.color)]));function kM(i,e){const t=DM(i,e),n=e.quality==="low",s=new Bt;i.add(s);const r=new Bt;s.add(r);const a=Array.from({length:3},(g,v)=>{const m=new tt(new sa(Or*.985,.0135,n?5:8,n?16:40,2*$a/3-.34),new zt);return m.rotation.set($a/2,0,v*2*$a/3+.17-$a/2),m.position.y=-.118,s.add(m),m}),o=[-1,1].map(g=>{const v=new Bt;return v.userData.side=g,i.add(v),v});let c,l,f=0;const u=[new F,new F];function h(g){if(c!==g){if(c=g,l){r.clear();for(const v of o)v.clear();l.mesh.geometry.dispose(),l.mesh.material.dispose()}l=NM(g,{low:n}),r.add(l.mesh);for(const v of o){const m=new tt(l.mesh.geometry,l.mesh.material);m.scale.setScalar(.4),m.castShadow=!0,v.add(m)}}}function d(g){const{run:v,skin:m,phase:p,clock:x,dt:b}=g;h(m);const _=e.reduced;l.time.value=_?4:x,p==="flight"&&!v.done&&!_&&(f-=b*(9+v.vz*.16)),r.rotation.y=f;const T=Object.keys(v.powers??{});a.forEach((S,M)=>{const y=T[M];if(S.visible=!!y,!y)return;const P=v.uses[y],I=y==="rockets"&&v.rocket>0||y==="warp"&&(v.gate||v.warp);S.material.color.copy(UM[y]).multiplyScalar(P===0&&!I?.16:I?4:1.7)});const A=v.powers?.wingmen??0;o.forEach((S,M)=>{if(S.visible=A>0&&p==="flight",!S.visible)return;const{side:y}=S.userData,P=1.25+.28*A,I=u[M],O=s.position.x+y*P,k=s.position.y+.1+(_?0:.08*Math.sin(x*3+M*2));(I.lengthSq()===0||Math.abs(I.z-s.position.z)>8)&&I.set(O,k,s.position.z);const D=1-Math.exp(-11*b);I.x+=(O-I.x)*D,I.y+=(k-I.y)*D,I.z=s.position.z+.5,S.position.copy(I),S.rotation.set(s.rotation.x,-f*y,s.rotation.z*1.3)})}return{model:s,update:d,follow:g=>t.update(g,s,l.mesh),dispose(){t.dispose(),l?.mesh.geometry.dispose(),l?.mesh.material.dispose();for(const g of a)g.geometry.dispose(),g.material.dispose();for(const g of o)g.removeFromParent();s.removeFromParent()}}}function Fc(i,e,t=96){const n=e.map(([r,a])=>new de(i+r,a));n.push(n[0].clone());const s=new ia(n,t);return s.rotateX(Math.PI/2),s}function Oc(i,e,t,n=5){const s=[],r=[[t,-e/2+t,Math.PI],[i-t,-e/2+t,Math.PI*1.5],[i-t,e/2-t,0],[t,e/2-t,Math.PI/2]];for(const[a,o,c]of r)for(let l=0;l<=n;l++){const f=c+l/n*(Math.PI/2);s.push([a+t*Math.cos(f),o+t*Math.sin(f)])}return s}const FM=(i={})=>new tn({roughness:.42,clearcoat:.55,clearcoatRoughness:.28,...i}),{sin:Sn,cos:Ws,PI:Ao,max:OM,min:Cp}=Math,Ka=Ao*2,{smoothstep:Is,lerp:zM}=bi,Kh=125;function BM(i,e){const n=[],s=[],r=[],a=new Ee(16727390),o=new Ee(16774367),c=new Ee(2059760),l=(v,m,p,x,b)=>{n.push(v,m,p),s.push(x.r*b,x.g*b,x.b*b)};for(let v=0;v<=i;v++){const m=v/i*Ka,p=m/Ka*12,x=Math.abs(p-Math.round(p))*2,b=.84+.16*x**.35,_=Math.floor(p)%2?o:a;for(let E=0;E<=e;E++){const T=E/e*Ka,A=.022*Sn(T*11+Math.floor(p)*2)*Math.exp(-x*5),S=.235*b+A,M=.78+S*1.06*Ws(T);l(Ws(m)*M,.235+S*.95*Sn(T),Sn(m)*M,_,.5+.5*Cp(1,x*3+.12))}}const f=e+1;for(let v=0;v<i;v++)for(let m=0;m<e;m++){const p=v*f+m;r.push(p,p+1,p+f,p+1,p+f+1,p+f)}const u=n.length/3,h=Math.round(e*.8);for(let v=0;v<=h;v++)for(let m=0;m<=i;m++){const p=v/h*.66,x=m/i*Ka,b=Ws(x)*p,_=Sn(x)*p,E=Math.abs(Sn((b+_)*9.5)*Sn((b-_)*9.5))**.5;l(b,.27+.035*E+.05*(1-(p/.66)**2),_,c,.55+.5*E)}for(let v=0;v<h;v++)for(let m=0;m<i;m++){const p=u+v*(i+1)+m,x=p+i+1;r.push(p,p+1,x,p+1,x+1,x)}const d=new ht;d.setAttribute("position",new je(n,3)),d.setAttribute("color",new je(s,3)),d.setIndex(r),d.computeVertexNormals();const g=d.attributes.normal;for(let v=0;v<=e;v++)g.setXYZ(i*f+v,g.getX(v),g.getY(v),g.getZ(v));return d}const HM=()=>new tn({vertexColors:!0,roughness:.34,clearcoat:.6,clearcoatRoughness:.25,side:_t});function GM(i){const e=new Zs(1,1,2.5,i,14,!0).rotateX(Ao/2),t=e.attributes.position;for(let n=0;n<t.count;n++){const s=.72+.3*(t.getZ(n)/1.25)**2;t.setXY(n,t.getX(n)*s,t.getY(n)*s)}return e}function VM(i,e,t){const n=e.quality==="low",s=new Bt;s.name="Hoops and pickups",i.add(s);const r=[],a=new AbortController,o=new xt,c=new Ee,l=new Ee;function f(V,ce,B,{colored:Z=!1,shadow:le=!0}={}){const me=new Io(V,ce,B);return me.count=0,me.frustumCulled=!1,me.castShadow=le,me.receiveShadow=le,Z&&me.setColorAt(0,c.set(16777215)),r.push(me),s.add(me),me}function u(V,ce){if(a.signal.aborted)return;const B=V.map(le=>{const me=f(...le);return me.removeFromParent(),me}),Z=()=>{a.signal.aborted||(s.add(...B),ce(B))};t?.admit?t.admit(B,Z):Z()}function h(V,ce,B=1){V.count>=V.instanceMatrix.count||(o.updateMatrix(),ce&&V.setColorAt(V.count,c.copy(ce).multiplyScalar(B)),V.setMatrixAt(V.count++,o.matrix))}const d=FM(),g=new zt,v=n?40:112,m=new Map,p=new Map,x=V=>(m.has(V)||m.set(V,Sp(V,a.signal)),m.get(V));function b(V){const ce=wn[V]?.ring;if(!ce)return;const B=ce.join();return p.has(B)||(p.set(B,null),x(ce[0]).then(({near:Z,far:le})=>{const me=mo(Z[0].source,ce[1],.5);u([[n?le[0].geometry:Z[0].geometry,me,4],[le[0].geometry,me,12,{shadow:!1}]],be=>p.set(B,be))}).catch(Z=>{p.set(B,!1),a.signal.aborted||console.warn("Hoop unavailable",Z.message)})),p.get(B)}const _=f(Fc(1.035,Oc(.17,.24,.075,n?3:6),v),d,14,{colored:!0}),E=f(Fc(.985,Oc(.035,.12,.016,n?2:4),v),g,14,{colored:!0,shadow:!1}),T=new Qt({color:16757274,metalness:.85,roughness:.24}),A=f(Rp(!0),T,30),S=new ia([[0,-.46],[.62,-.2],[1,.02],[1,.1],[.66,.32],[0,.32]].map(V=>new de(...V)),10).toNonIndexed();S.computeVertexNormals();const M=new tn({color:12602367,emissive:7999704,emissiveIntensity:.55,roughness:.06,metalness:.15,clearcoat:1,iridescence:.7,iridescenceIOR:1.7}),y=f(S,M,3),P=f(new Zs(.09,.09,1,10,1,!0),new zt({color:13794303,transparent:!0,opacity:.4,depthWrite:!1}),3,{shadow:!1}),I=f(BM(n?64:144,n?12:26),HM(),12,{colored:!0}),O=n?5:8;let k,D;x("ember").then(({near:V,far:ce})=>{const B=mo(V[0].source,"ember",.35);u([[n?ce[0].geometry:V[0].geometry,B,9],[ce[0].geometry,B,9*O,{shadow:!1}]],Z=>[k,D]=Z)}).catch(V=>a.signal.aborted||console.warn("Ember unavailable",V.message));const N=f(new as(1,n?16:32,n?10:20),g,9,{colored:!0,shadow:!1}),z=new gt({transparent:!0,depthWrite:!1,side:_t,blending:_o,uniforms:{time:{value:0}},vertexShader:"varying vec2 at; void main() { at = vec2(uv.x, position.z); gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 at; uniform float time;
      float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float value(vec2 p, float wrap) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); vec2 a = vec2(mod(i.x, wrap), i.y), b = vec2(mod(i.x + 1., wrap), i.y);
        return mix(mix(hash(a), hash(b), f.x), mix(hash(a + vec2(0, 1)), hash(b + vec2(0, 1)), f.x), f.y); }
      void main() {
        float turn = at.x + at.y * .42 - time * .55;
        float thin = value(vec2(turn * 34., at.y * 1.6 + time * 2.), 34.), wide = value(vec2(turn * 9., at.y * .9 + time), 9.);
        float streak = pow(thin, 2.2) * 1.3 + pow(wide, 3.) * .9; float ends = smoothstep(1.25, .35, abs(at.y));
        vec3 c = mix(vec3(.02, .5, .95), vec3(.75, 1., 1.), streak); gl_FragColor = vec4(c * streak * ends * 1.25, 1.);
      }`}),L=f(GM(n?32:72),z,12,{shadow:!1}),H=new Bt;H.visible=!1,s.add(H);const j=new zt({color:new Ee(10767871).multiplyScalar(2.2)}),X=[[4.62,.12,.34],[5.75,.16,.3]].map(([V,ce,B])=>{const Z=new tt(Fc(V,Oc(ce,B,Cp(ce,B)*.42),v),j);return H.add(Z),Z});x("ring_ice").then(({near:V,far:ce})=>{const B=new tt(n?ce[0].geometry:V[0].geometry,mo(V[0].source,"geode",.6));B.castShadow=!0,B.userData.wide=4.95,H.add(B),X.push(B)}).catch(V=>a.signal.aborted||console.warn("Gate unavailable",V.message));const Q=new tt(new Tf(4.75,72),new gt({transparent:!0,side:_t,uniforms:{time:{value:0},open:{value:0}},vertexShader:"varying vec2 p; void main() { p = position.xy / 4.75; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 p; uniform float time, open;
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
        }`}));H.add(Q);function q({run:V,objects:ce=V.objects,clock:B}){const Z=e.reduced,le=Z?0:B,[me,be]=wn[It(V.depth)].hoops,Ce=[me,be,1791477];for(const W of r)W.count=0;b(It(V.depth)+1);const Ke=new Map;for(let W=V.events.length-1;W>=0;W--){const ee=V.events[W];if(V.time-ee.time>.5)break;ee.objectId!=null&&Ke.set(ee.objectId,V.time-ee.time)}let U=!0;for(const W of ce){const ee=W.z-V.z,ve=Ke.get(W.id);if(ee>Kh||ee<-14||W.hit&&(ve===void 0||Z)||!W.hit&&ee<-1.5)continue;const fe=W.r*Is(Kh-ee,0,16),pe=ve??0;if(o.rotation.set(0,0,0),o.position.set(W.x,W.y,-W.z),o.scale.setScalar(fe),W.type==="hoop"){const ye=W.hit?1+Is(pe,0,.15)*.45:1;if(W.hit&&(pe>.15||ee<-4.5))continue;o.scale.set(fe*ye,fe*ye,fe*(W.hit?1-pe/.15:1));const Ae=!W.hit&&U;W.hit||(U=!1);const C=b(It(V.depth+ee*V.rate/Br));o.rotation.z=W.id*1.7;const w=C?1.06:1;o.scale.multiplyScalar(w),C?h(C[ee<45&&C[0].count<4?0:1]):C===!1&&h(_,l.setHex(Ce[(W.row??0)%2?1:0])),o.rotation.z=0,o.scale.multiplyScalar(1/w),h(E,l.setHex(16776168),Ae?1.9+.35*Sn(le*7):1)}else if(W.type==="coin"){if(W.hit)continue;o.scale.setScalar(fe*.98),o.rotation.set(Ao/2,0,le*2.4+W.id,"YXZ"),o.rotation.y=0,o.rotation.set(Ao/2-.25,le*2.4+W.id*.6,0,"YXZ"),h(A)}else if(W.type==="gem"){if(W.hit)continue;o.position.y+=.18*Sn(le*2),o.rotation.set(.42,le*1.1,0,"YXZ"),o.scale.setScalar(fe*.72),h(y),o.rotation.set(0,0,0),o.position.y=30,o.scale.set(1,60,1),h(P)}else if(W.type==="trampoline"){const ye=W.hit?Math.exp(-pe*9)*Ws(pe*34):0,Ae=Z?0:.03*Sn(le*2.6+W.id);o.position.y=.05,o.rotation.y=W.id,o.scale.set(fe*(1+.16*ye),fe*(1+Ae-.55*ye),fe*(1+.16*ye)),h(I,l.setHex(16777215))}else if(W.type==="bomb"){if(W.hit&&pe>.42)continue;const ye=W.hit?Is(pe,0,.42):0,Ae=1+(Z?0:.045*Sn(le*5+W.id)),C=fe*1.05*Ae;if(!W.hit){o.scale.setScalar(C*1.95),o.rotation.set(W.id,le*.5+W.id,0),k&&h(k);continue}o.scale.setScalar(C*(.72+ye*.5)*(1-ye)),h(N,l.setHex(16742938),2.4);for(let w=0;D&&w<O;w++){const $=w*2.4+W.id,te=Ws(w*1.7+W.id),ue=C*(.4+ye*4.2);o.position.set(W.x+Ws($)*ue,W.y+te*ue*.8,-W.z+Sn($)*ue),o.rotation.set($+ye*5,$*2+ye*7,0),o.scale.setScalar(C*(.55+.25*Sn(w*3.1))*(1-ye*ye)),h(D)}}else if(W.type==="rocket"){if(W.hit)continue;o.scale.set(fe,fe,fe*1.25),h(L),o.scale.set(fe*.74,fe*.74,-fe*1.5),h(L)}}z.uniforms.time.value=le;for(const W of r)W.visible=W.count>0,W.visible&&(W.instanceMatrix.needsUpdate=!0,W.instanceColor&&(W.instanceColor.needsUpdate=!0));const re=V.gate;if(H.visible=!!re,!re)return;const ae=bi.clamp((V.z-re.from)/(re.z-re.from),0,1);H.position.set(re.x,re.y,-re.z),X.forEach((W,ee)=>{const ve=Is(ae,ee*.07,.34+ee*.07),fe=1-Is(ae,.1,.62);W.scale.setScalar(OM(.001,(W.userData.wide??1)*ve*(1+.5*fe*(ee%2?1:-.5)))),W.rotation.set(fe*(ee%2?2.6:-2.1),fe*(ee%2?-1.7:2.9),le*(ee%2?.8:-.6))}),Q.material.uniforms.time.value=le,Q.material.uniforms.open.value=zM(0,1.06,Is(ae,.16,.56))}return{update:q,dispose(){a.abort(),s.removeFromParent();const V=new Set;s.traverse(ce=>{ce.geometry?.dispose(),ce.material&&V.add(ce.material),ce.isInstancedMesh&&ce.dispose()});for(const ce of V)ce.dispose()}}}const{sin:Ln,cos:wr,PI:ts,exp:WM}=Math,{clamp:Zl,smoothstep:Ya}=bi,Ja=F,Yh=ts*2,Ci=i=>Zl(i,0,1),Ft=16776424,Ot=16766748,Ii=16725871,Ro=10765055,zr=5177261,Pi=1953791,zc=0,jM=1,XM=2,Bc=4,Za=5,Hc=6,Gc=7,Qa=8,qM=9,$M=[Ot,Ii,zr,Pi,Ft,Ro],Jh=Object.fromEntries([...Xn,...js.disc].map(({id:i,color:e})=>{const t=new Ee(e);return[i,[t.getHex(),16776168,t.clone().offsetHSL(.06,0,-.14).getHex()]]})),KM={launch:[Ft,Ot,Ii],coin:[Ot,Ft],hoop:[zr,Ot,Ft,Pi],boost:[Ot,Pi,Ft],bounce:[Ot,Ft],slam:[16738345,Ot,Ft],dive:[Ii,Ft,16744756],finish:$M,bomb:[16729363,16751115,Ot],trampoline:[zr,Pi,Ft],rocket:[16733994,Ot,Ft],gate:[Ro,Ii,Pi],gem:[Ro,Ft,Ii],rockets:[16733994,Ot,Ft],charge:[16729363,16751115,Ot],spring:[zr,Ft,Ot],save:[Pi,Ft]};function Pp(i,e,t,n){const s=new gt({transparent:!0,depthWrite:!1,side:_t,forceSinglePass:!0,...t}),r=new tt(e,s);return r.name="Frenzy • "+i,r.frustumCulled=r.visible=!1,r.renderOrder=n,r}function YM(){const e=new aa;e.setAttribute("position",new je([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);function t(u){const h=new Oi(new Float32Array(1536),4).setUsage(Kr);return e.setAttribute(u,h),h}const n=t("anchor"),s=t("scaleSpin"),r=t("tint"),a=typeof document>"u"?null:new Uf().load("./arcade/effects/stamps.webp"),o=new at,c=Pp("Fireworks",e,{uniforms:{stamps:{value:a},riderView:{value:o}},vertexShader:`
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
      }`},8),l=new Ee;function f(u,h,d,g,v,m,p,x,b,_=0){if(e.instanceCount>=384||b<=.012||v<=0||m<=0)return;const E=e.instanceCount++;n.setXYZW(E,h,d,g,u),s.setXYZW(E,v,m,p,_),l.set(x),r.setXYZW(E,l.r,l.g,l.b,Ci(b))}return{mesh:c,add:f,focus(u,h){o.set(h.x,h.y,h.z,1).applyMatrix4(u.matrixWorldInverse).applyMatrix4(u.projectionMatrix);const d=Math.max(.1,o.w),g=u.projectionMatrix.elements;o.set(o.x/d,o.y/d,d/g[0],d/g[5])},begin(){e.instanceCount=0},end(){c.visible=e.instanceCount>0,c.visible&&(n.needsUpdate=s.needsUpdate=r.needsUpdate=!0)},dispose(){a?.dispose()}}}function JM(){const i=new ht,e=(f,u)=>{const h=new Dt(new Float32Array(768*u),u).setUsage(Kr);return i.setAttribute(f,h),h},t=e("position",3),n=e("tint",4),s=e("edge",1),r=new Dt(new Uint16Array(768*3),1).setUsage(Kr);i.setIndex(r);const a=Pp("Contrails",i,{vertexShader:`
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
      }`},7);let o,c;function l(f,u,h,d,g){if(!(o+2>t.count)){f||(r.setXYZ(c,o-2,o-1,o),r.setXYZ(c+3,o-1,o+1,o),c+=6);for(let v=-1;v<=1;v+=2)s.setX(o,v),t.setXYZ(o,u.x+v*h.x,u.y+v*h.y,u.z+v*h.z),n.setXYZW(o++,d.r,d.g,d.b,g)}}return{mesh:a,point:l,begin(){o=c=0},end(){a.visible=c>0,a.visible&&(i.setDrawRange(0,c),t.needsUpdate=n.needsUpdate=s.needsUpdate=r.needsUpdate=!0)}}}function ZM(i,e){const t=YM(),n=JM();i.add(t.mesh,n.mesh);const s=t.add;let r,a=0,o=!1,c=0,l=1,f=0,u;function h(){return u=Math.imul(u,1664525)+1013904223>>>0,u/4294967296}const d=P=>P[Math.floor(h()*P.length)],g=new Ja,v=new Ja,m=new Ee,p=new Ja,x=Array.from({length:64},()=>new Ja);let b=0;function _(P,I,O){if(!(O>=.22||!P.levels?.magnet))for(const k of P.objects){if(k.id!==I.objectId)continue;const D=Ci(O/.22);let N,z,L;for(let j=0;j<=10;j++){const X=D*(D*.2+.8*j/10),Q=Ln(X*ts);N=k.x+(p.x-k.x)*X,z=k.y+(p.y-k.y)*X+Q*1.7,L=-k.z+(p.z+k.z)*X,g.set(N,z,L),v.set(.026+.064*X,.08*X,0),m.setHex(j<7?zr:Ot),n.point(!j,g,v,m,(1-D)*.89)}const H=.26+.11*Ln(D*ts);s(Za,N,z,L,H,H,O*8,Ot,1-D*D),s(zc,N,z,L,1,1,0,Ot,.67*(1-D));return}}function E(P,I,O){const k=c-I.time;if(k<0||k>.92)return;const D=I.extra==="slam"||I.extra==="skip"?"slam":I.type,N=KM[D];if(!N)return;const z=I.x,L=I.y,H=-I.z;u=P.seed^Math.imul(41596+O,2654435761);const j=D==="coin",X=D==="bomb"||D==="charge",Q=D==="bounce"||D==="slam"||D==="trampoline",q=D==="boost"||D==="dive"||D==="launch",V=X||D==="slam",B=Ci(k/(j?.37:V?.71:.57)),Z=1-(1-B)**3,le=1-Ya(B,.19,1),me=j?.89:V?4.6:Q?3.3:2.85,be=.22+me*Z,Ce=N[0];if(e.reduced){s(zc,z,L,H,.9,.9,0,Ce,le*.46);return}if(j&&_(P,I,k),D==="finish")return;if(j||(s(Bc,z,Q?.1:L,H,be,be,k,Ce,le*.82,Q?1:0),(V||D==="gate")&&s(Bc,z,L,H,be*.72,be*.72,k,Ft,le*.67)),s(zc,z,L,H,be*1.4,be*1.4,0,Ce,le*(j?.52:.7)),V){if(k<.28){const U=Math.min(1,k*17+.19)*(D==="bomb"?2.14:1.55);s(qM,z,L,H,U,U,k*1.5,16725014,.9*(1-Ya(k,.09,.28)))}for(let U=0;U<Math.ceil(8*l);U++){const re=Yh*U/8+h()*.5,ae=.38+Z*(.4+h()*.97),W=Z*(1.64+h()*1.61);s(XM,z+wr(re)*W,L+Ln(re)*W+k,H+.8,ae,ae,re,X?16764601:Ft,.8*le)}}const Ke=Math.round((j?5:q?8:V?30:D==="hoop"?14:16)*l);for(let U=0;U<Ke;U++){const re=Yh*(U+h())/Ke,ae=wr(re),W=Ln(re),ee=Ci(B*(.81+h()*.64)),ve=me*(1-(1-ee)**2)*(.49+.94*h()),pe=(j?.04:V?.12:.09)*(.65+1.3*h()),ye=j?.69:.36+h()*.54,Ae=z+ae*ve+(P.x-z)*ye,C=L+(Q?Math.abs(W):W)*ve+.4*k+(P.y-L)*ye-5.5*k*k,w=H-(P.z+H)*ye,$=U+k*(h()-.5)*14,te=1-Ya(ee,.28,1),ue=j?U%2?Za:Hc:U%5===0?Za:U%3===0?Hc:V||q?Qa:Gc,se=d(N);ue===Qa?s(Qa,Ae,C,w,pe*.53,pe*3.8,re-ts/2,se,te):ue===Gc?s(Gc,Ae,C,w,pe*(.21+.53*Math.abs(wr($))),pe,$,se,te):s(ue,Ae,C,w,pe,pe,ue===Za?$*.6:.21,se,te)}}function T(P){if(e.reduced||P.done)return;const I=Ci((P.vz-25)*.022+f*.68);if(I<.04)return;const O=Math.round(40*l);for(let k=0;k<O;k++){const D=k*2.3999632,N=(c*(1.53+I+.4*Ln(k))+k*.3561)%1,z=wr(D),L=Ln(D),H=(.57+.16*Ln(k*7)+N*.88)/Math.max(Math.abs(z),Math.abs(L)),j=(.0026+.0069*I)*(.75+.38*wr(k));s(Qa,H*z,H*L,0,j,(.075+.19*I)*N,D-ts/2,P.gate?k%2?Pi:Ii:k%4?Ft:Ot,I*Ln(N*ts)*.86,2)}}function A(P){const{run:I,skin:O}=P,k=Jh[O]??Jh.basic,D=I.combo>=3,N=!!I.gate,z=I.rocket>0||I.boosting,L=Ci(I.vz/12)*(1-Ya(a,0,.24));if(!b||x[0].distanceToSquared(p)>.018){const X=x[0],Q=b?Zl(Math.ceil(X.distanceTo(p)/.19),1,36):1;for(let q=1;q<=Q;q++){const V=x.pop();V.lerpVectors(X,p,q/Q),x.unshift(V),b=Math.min(b+1,x.length)}}if(b<2||!L)return;const H=e.reduced||(P.flair?.trail??"ribbon")==="ribbon",j=e.reduced?2.7:4.65+1.65*f+.9*Number(D);for(let X=-1;H&&X<=1;X++){if(e.reduced&&X)continue;const Q=!X;let q=0;for(let V=0;V<b;V++){V&&(q+=x[V-1].distanceTo(x[V]));const ce=Ci(q/j),B=e.reduced?0:.23*Ln(q*1.37-c*10.8),le=(Q?.3:.085)*(1-ce*.8)*(1+f*.25),me=X*(.49+.48*ce+B*ce)+B*ce*.51;if(g.copy(x[V]),g.x+=me,g.y+=.085*X-.085+ce*B,v.set(le,le*(.3*X+B*ce),0),(D||N)&&!e.reduced?m.setHSL((c*.6+ce*.5+X*.22+1)%1,.97,.62):I.diving?m.setHex(Q?Ii:Ot):z?m.setHex(Q?Ot:X===1?Ii:16739082):m.setHex(k[X+1]),n.point(!V,g,v,m,L*(1-ce*ce)*(Q?.42:.7)*(e.reduced?.51:1)),V%9===2&&!Q&&!e.reduced&&l>.5){const be=.066+.074*f;s(Hc,g.x+X*.11,g.y+.17*Ln(V+c*11),g.z,be,be,ce,Ft,(1-ce)*L)}if(ce>=1)break}}if(!e.reduced){if(z)for(let X=-1;X<=1;X+=2){const Q=.57+.12*Ln(c*58+X);s(jM,I.x+X*.39,I.y-.39,-I.z+.77,Q,Q*1.12,ts+X*.31,16754208,.86)}if(N)for(let X=0;X<4;X++){const Q=(c*3.1+X*.25)%1,q=.98+Q*3.8;s(Bc,I.x,I.y,-I.z+Q*4,q,q,0,X%2?Ro:Pi,(1-Q)*.49)}}}const S={type:"launch",x:0,y:3.6,z:0,time:0};function M(P){const{run:I,phase:O,dt:k}=P,D=O==="flight"||O==="over";if(l=Ci(e.particles??1)*(e.quality==="low"?.54:1),(I!==r||!D)&&(r=I,o=!1,b=a=f=0),t.begin(),n.begin(),D&&l>0){I.done&&(a+=Zl(k,0,.125)),c=I.time+a,o||(x[0].set(0,3.6,0),b=1,o=!0),P.disc?.position?p.copy(P.disc.position):p.set(I.x,I.y,-I.z),t.focus(P.camera,p);let N=I.boosting||I.diving||I.rocket>0||I.gate?1:0;c<.92&&E(I,S,-1);for(let z=I.events.length-1;z>=0;z--){const L=I.events[z];if(c-L.time>.92)break;L.type!=="coin"&&L.type!=="miss"&&(N=Math.max(N,1-2.5*(c-L.time))),E(I,L,z)}f+=(N-f)*(1-WM(-k*17)),A(P),T(I)}t.end(),n.end()}function y(){t.dispose();for(const P of[t.mesh,n.mesh])i.remove(P),P.material.dispose(),P.geometry.dispose()}return{update:M,dispose:y}}const{smoothstep:eo,clamp:to}=bi,QM=Math.PI*2,Lp=`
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
`,Dp=`
  uniform float opacity, mode, travel, speed, motion, boost;
  uniform vec3 rider, plasma, arc, shade;
  float clearance(vec2 p){ return length((p-rider.xy)*vec2(1.,1.33))/rider.z; }
`;function ew(){const e=new Uint8Array(16384);let t=9281;for(let s=0;s<e.length;s++)t=Math.imul(1664525,t)+1013904223>>>0,e[s]=t>>>24;const n=new yf(e,128,128,Lo);return n.wrapS=n.wrapT=ki,n.magFilter=Wt,n.minFilter=s0,n.generateMipmaps=n.needsUpdate=!0,n}const tw=Lp+`
  varying vec2 position2;
  varying vec2 polar;
  void main() {
    float r=.065*(exp(uv.y*log(1.+(length(screen)+.9)/.065))-1.);
    float a=tau*uv.x;
    polar=vec2(a,r);
    position2=axis(r)+r*radial(a);
    gl_Position=vec4(position2/screen,0.,1.);
  }
`,nw=Dp+`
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
`;function iw(i){const e=new aa;e.setAttribute("position",new je([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);let t=8941;const n=new Float32Array(i*4);for(let s=0;s<n.length;s++)t=Math.imul(1664525,t)+1013904223>>>0,n[s]=t/4294967296;return e.setAttribute("orbit",new Oi(n,4)),e.instanceCount=i,e}const sw=Lp+`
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
`,rw=Dp+`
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
`;function aw(i,e){const t=e.quality==="low",n=ew(),s={},r=new de,a=new F,o=new F;for(const[g,v]of Object.entries({randomMap:n,screen:r,rider:a,riderDepth:.992,travel:0,mode:0,jump:0,speed:1,motion:1,opacity:0,boost:0,plasma:new F,arc:new F,shade:new F}))s[g]={value:v};const c=new Bt;c.name="Frenzy • Hyperspace",c.visible=!1,i.add(c);function l(g,v,m,p,x=!0,b=!1){const _=new gt({uniforms:s,vertexShader:v,fragmentShader:m,transparent:!0,depthTest:x,depthWrite:b,side:_t,forceSinglePass:!0}),E=new tt(g,_);return E.frustumCulled=!1,E.renderOrder=p,c.add(E),E}l(new jn(1,1,t?80:144,t?34:66),tw,nw,30);const f=t?270:680,u=l(iw(f),sw,rw,31,!1);function h({run:g,camera:v,disc:m}){const p=g.warp;if(c.visible=!!(p&&p.progress>0&&p.progress<1),!c.visible)return;const x=to(p.progress,0,1),b=e.reduced,_=to((p.tier??1)/8,0,1),E=p.boostAt==null?0:to((x-p.boostAt)/(1-p.boostAt),0,1),T=eo(E,0,1),A=eo(x,0,1),S=p.type==="supernova"?2:1,M=v.aspect,y=Math.min(1,M*1.34);r.set(M/y,1/y),m?o.copy(m.position):o.set(g.x,g.y,-g.z),o.applyMatrix4(v.matrixWorldInverse);const P=Math.max(.1,-o.z);o.applyMatrix4(v.projectionMatrix),a.set(o.x*r.x,o.y*r.y,r.y*v.projectionMatrix.elements[5]*1.21/P),o.set(0,0,-P-1.31).applyMatrix4(v.projectionMatrix),s.riderDepth.value=.5+.5*o.z,s.opacity.value=eo(x,0,b?.28:.035)*(1-eo(x,b?.72:.838,1)),s.motion.value=b?0:1,s.travel.value=b?.2:A*(.98+.24*_)+T*.45,s.jump.value=(Math.imul((g.seed??0)^(g.jumps??0),2654435761)>>>0)/4294967296*QM,s.mode.value=S,s.speed.value=b?0:Math.min(1.55,4*x*(1-x)+2.4*E*(1-E)),s.boost.value=b?0:T;const{plasma:I,arc:O,shade:k}=s;S===1?(I.value.set(.95,.18,.96),O.value.set(.13,1,.95),k.value.set(.323,.032,.58)):(I.value.set(1,.54,.04),O.value.set(.21,.7,1),k.value.set(.57,.036,.22)),u.geometry.instanceCount=Math.round(f*to(e.particles??1,0,1)*(b?.32:1)),u.visible=u.geometry.instanceCount>0}function d(){c.removeFromParent(),n.dispose();for(const g of c.children)g.geometry.dispose(),g.material.dispose()}return{update:h,dispose:d}}const{clamp:rs,lerp:Ns,smoothstep:vo,degToRad:ow,damp:ss}=bi,{sin:Vc,cos:cw,atan2:Zh}=Math,Pr=F,lw={bomb:1,box:.55,trampoline:.6,bounce:.28,hoop:.15,rocket:.65,rockets:.6,charge:1,spring:.6,gate:.5,gem:.4,dive:.22};function fw(i){const e=new Jt(60,1,.1,6e3),t=new Pr,n=new Pr,s=new Kn,r=new Pr,a=new Pr;let o,c=0,l=0,f=0,u=0,h=0,d=0,g=0,v=0;function m(p){const{run:x,dt:b,angle:_,aim:E,phase:T,clock:A}=p,S=e.aspect,M=vo(1/S,1,2.1),y=i.reduced,P=Ns(1,1.22,M),I=Ns(50,64,M);o!==x&&(o=x,c=0,f=u=h=d=g=v=0,l=T==="flight"?.3:0);const O=T==="ready"||T==="charging",k=y?0:(p.draw||0)*(1-(p.snap||0)),D=!y&&O?.07*Vc(A*.63):0;if(t.set(.45+D,4.62+.06*k,3.75+M*.75+k*.42),n.set(.12+E*.1,2.55-.15*M+(_-21)*.045,-8),e.position.copy(t),e.lookAt(n),e.fov=I-k*2.5,!O){s.copy(e.quaternion);const N=vo(x.time,0,y?.33:.61),z=x.done?0:x.warp?1.25:x.gate?1:x.boosting||x.rocket?.8:0,L=rs((x.vz-20)/38,0,1),H=rs(i.camera||1,.7,1.35);x.done&&(v+=b);const j=vo(v,0,1.15),X=y?0:1;g=ss(g,z,6,b),f=ss(f,x.vx*(.036+.018*M),7,b),d=ss(d,x.vx*.026,4.5,b),u=ss(u,rs(-x.vy*.048+x.y*.085,-.43,2.45),8,b),h=ss(h,rs(-x.vx*.004,-.085,.085),6,b);const Q=H*(7.85+P*.7+L*.83+g*.72-j*1.7),q=H*(2.87+u+M*.57);for(e.position.set(x.x-d,x.y+q,-x.z+Q),e.position.x=Ns(t.x,e.position.x,N),e.position.y=Ns(t.y,e.position.y,N),e.position.z=Ns(t.z-x.z,e.position.z,N),a.set(x.x+f*.62,x.y+Q*(.14-.052*j),-x.z),e.lookAt(a),e.quaternion.slerp(s,1-N),e.rotateZ(h*N*X),e.fov=Ns(I,58+M*12+(L*7+g*7)*X-j*6,N);c<x.events.length;)l=Math.max(l,lw[x.events[c++].type]||0);!y&&l>.015&&(r.set(.092*Vc(A*98),.088*Vc(A*131),.06*cw(A*105)),e.position.addScaledVector(r,l),l*=Math.exp(-10*b))}if(p.shot){const{from:N,at:z,fov:L}=p.shot;e.position.set(x.x+N[0],x.y+N[1],-x.z+N[2]),e.fov=L,e.lookAt(x.x+z[0],x.y+z[1],-x.z+z[2])}e.updateProjectionMatrix(),e.updateMatrixWorld()}return{camera:e,update:m}}function uw(i){const e=new Io(new as(1,10,6),new zt({color:16776144}),32);e.frustumCulled=!1;const t=document.createElement("canvas");t.width=t.height=128;const n=t.getContext("2d"),s=n.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"#131735c4"),s.addColorStop(.68,"#1511378c"),s.addColorStop(1,"#25104400"),n.fillStyle=s,n.fillRect(0,0,128,128);const r=new tt(new jn(2,2),new zt({map:new Zd(t),transparent:!0,depthWrite:!1}));r.rotation.x=-Math.PI/2;const a=new Je;i.add(r,e);let o,c;return{update({run:l,angle:f,aim:u,power:h,phase:d,clock:g}){if(r.visible=d==="flight"||d==="over",r.visible&&(r.position.set(l.x,.065,-l.z),r.scale.setScalar(.95+Math.min(1.15,l.y*.075)),r.material.opacity=rs(.95-l.y*.026,.25,.95)),e.visible=!r.visible,!e.visible)return;const v=[f,u,h,l.levels.launch,l.ride].join(",");o!==v&&(o=v,c=Jp(l,{angle:f,aim:u,power:h}).filter(x=>x.z>1.2&&x.z<19.5));let m=0,p=0;for(const x of c){if(x.z-p<1.04||m>=32)continue;p=x.z;const b=.081+x.z*.0028;a.makeScale(b,b,b).setPosition(x.x,x.y,-x.z),e.setMatrixAt(m++,a)}e.count=m,e.instanceMatrix.needsUpdate=!0},dispose(){r.geometry.dispose(),r.material.map.dispose(),r.material.dispose(),e.geometry.dispose(),e.material.dispose(),e.dispose()}}}function hw(i,e){const t=e.quality==="low",n=i.getContext("webgl2",{antialias:t,alpha:!1,powerPreference:"high-performance"});if(!n)throw new Error("WebGL 2 is unavailable");const s=vy(i,n,e),{scene:r}=s,a=fw(e),o=a.camera,c=gM(s,e),l=RM(r,e),f=kM(r,e),u=[c,l,f,uw(r),VM(r,e,s),ZM(r,e),aw(r,e)],h=f.model,d=new Pr;let g,v,m=0,p=0,x,b=0,_=0;function E(){if(_++%20)return;let k=0;r.traverse(()=>k++),k!==b&&(b=k,s.warm(o))}const T=Math.min(window.devicePixelRatio||1,t?1:1.65),A=performance.now();let S=!1,M=0,y=T,P=0,I=0;function O(k){const{run:D,dt:N,phase:z,angle:L,aim:H}=k,j=z==="ready"||z==="charging",X=Math.max(1,i.clientWidth),Q=Math.max(1,i.clientHeight);N>.035?(P++,I=0,P>=6&&(y=Math.max(Math.min(.64,T),y*(N>.078?.68:.87)),P=0)):N<.021&&(P=Math.max(0,P-1),++I>=120&&(y=Math.min(T,y*1.12),I=0));const q=z==="flight"?y:T;if((M!==q||X!==g||Q!==v)&&(g=X,v=Q,M=q,s.resize(X,Q,q),o.aspect=X/Q),a.update(k),k.camera=o,k.disc=h,x!==D&&(x=D,m=0,p=ow(L)),j)d.copy(l.hold(k,h));else{l.follow(k);const V=vo(D.time,0,.16);h.position.set(D.x,D.y,-D.z).lerp(d,1-V),m=ss(m,rs(-D.vx*.032,-.62,.62),10,N),p=ss(p,rs(Zh(D.vy,Math.max(7,D.vz))*.56,-.76,.63),12,N),h.rotation.set(p,-Zh(D.vx,Math.max(14,D.vz))*.42,m,"YXZ")}for(const V of u)V.update(k);f.follow(k),j&&E(),s.render(o),!S&&(c.settled(It(D.depth))||performance.now()-A>6e3)&&(S=!0,i.dataset.shown="")}return{draw:O,info(){const{calls:k,triangles:D}=s.gpu.info.render;return{calls:k,triangles:D,settled:N=>c.settled(N)}},dispose(){for(const k of u.reverse())k.dispose();s.dispose()}}}const li=(i,e,t)=>Math.min(t,Math.max(e,i)),ui=i=>Math.round(i).toLocaleString("en-US"),dw=()=>Math.floor(Math.random()*4294967296),Qh=(i,e)=>ui(i)+" "+e+(i===1?"":"s"),Wc='<svg viewBox="0 0 46 42" class="fr-ring" aria-hidden="true"><g fill="none" transform="rotate(25 22 21)" stroke-width="9"><ellipse cx="22" cy="21" rx="12" ry="16" stroke="#361655"/><ellipse cx="22" cy="21" rx="12" ry="16" stroke="#ff6739" stroke-width="6"/><ellipse cx="21" cy="20" rx="12" ry="16" stroke="#ffef67" stroke-width="3"/></g><path fill="white" d="M36 0l2 7 7 2-7 2-2 6-2-6-7-2 7-2z"/></svg>',$t=(i,e,t="",n="")=>`<button type="button" data-fr="${i}" class="fr-btn ${t}" ${n}>${e}</button>`,no=(i,e,t)=>$t(i,mt(e,22),"fr-round",`aria-label="${t}" title="${t}"`),ed={bomb:"POP!",trampoline:"BOING!",rocket:"SLIPSTREAM!",rockets:"AFTERBURN!",charge:"SHOCKWAVE!",spring:"SECOND WIND!",save:"CHAIN SAVED!",dive:"SLAM!"},io=i=>`<kbd>${i}</kbd>`,so=(i,e,t)=>`<div class="fr-stat"><small>${i}</small><strong data-stat="${t}">${e}</strong></div>`;function mw(i){const{root:e,save:t,commit:n}=i,s=t.settings,r=s.units==="m",a=J=>J<1e7?ui(J):hi(J),o=J=>r?a(J)+" m":a(J/.3048)+" ft",c=J=>r?a(J*3.6)+" km/h":a(J/.44704)+" mph",l=on(t),f=document.querySelector("#dialog"),u=new AbortController,h=(J,oe,Te)=>J.addEventListener(oe,Te,{signal:u.signal});e.innerHTML=`<section class="fr" aria-label="Disc Golf Frenzy">
 <canvas class="fr-field" aria-label="Pull the disc back, then flick forward to throw. Or hold Throw and release."></canvas>
 <canvas class="fr-trace" aria-hidden="true"></canvas>
 <div class="fr-interface"></div><div class="fr-shouts" aria-live="polite"></div></section>`;const d=e.firstElementChild,g=J=>d.querySelector(J),v=g(".fr-field"),m=g(".fr-trace"),p=g(".fr-interface"),x=g(".fr-shouts"),b=hw(v,s),_=Nm(s),E=new Set,T=new Map;let A,S,M,y,P,I,O,k,D=0,N=0,z=0,L=!1,H=!1,j=0,X=21,Q=.8,q=!1,V=null,ce=0,B=null,Z=null,le=0,me=0,be=!1,Ce=0,Ke=-1,U,re,ae,W=0,ee=0,ve=0,fe=!1,pe=performance.now(),ye={};const Ae={};function C(J,oe){const Te=ye[J];Te&&Ae[J]!==oe&&(Ae[J]=oe,Te.textContent=oe)}function w(){return`<div class="fr-tools">${no("audio",s.muted?"VolumeX":"Volume2",s.muted?"Unmute":"Mute")}${A==="flight"?no("pause","Pause","Pause"):no("help","CircleHelp","How to play")}${A==="flight"?"":no("settings","Settings","Settings")}</div>`}function $(){const J=(Te,nt)=>Te!==null&&nt>=Te,oe=os.some(({id:Te})=>J(bo(Te,l.levels[Te]),l.bank))||Xn.some(({id:Te,price:nt})=>!l.owned.includes(Te)&&J(nt,l.bank))||sr.some(({id:Te})=>J(sf(Te,l.powers[Te]),l.gems))||l.slots<nf&&J(rf(l.slots),l.gems);return $t("garage",mt("Wrench",22)+" Garage"+(oe?"<i>!</i>":""),"fr-aqua fr-shop")}const te=()=>`<div class="fr-bank" title="Coins">${Er}<strong>${hi(l.bank)}</strong></div>
     <div class="fr-bank" title="Gems">${ks}<strong>${hi(l.gems)}</strong></div>`;function ue(){const[J]=[...os.map(({id:Te,name:nt})=>({name:nt,cost:bo(Te,l.levels[Te])})),...Xn.filter(({id:Te})=>!l.owned.includes(Te)).map(({name:Te,price:nt})=>({name:Te,cost:nt}))].filter(({cost:Te})=>Te!==null).sort((Te,nt)=>Te.cost-nt.cost);if(!J)return"";const oe=Math.min(1,l.bank/J.cost);return`<div class="fr-goal"><span>${oe<1?`${hi(J.cost-l.bank)} coins to ${J.name}`:`You can afford ${J.name}!`}</span><div><i style="width:${oe*100}%"></i></div></div>`}function se(){return'<h1 class="fr-title"><img src="./logo.webp" alt="Disc Golf Frenzy" draggable="false"></h1>'}function Oe(){return`<div class="fr-top">
     ${se()}
     <div class="fr-side">${te()}${w()}</div>
   </div>
   <div class="fr-prepare">
    ${$()}
    <div class="fr-launch-box">
     <div class="fr-guide" data-stat="message">Pull back and flick</div>
     ${$t("launch",'<span data-stat="fire">THROW!</span>'+io("Space"),"fr-gold fr-launch",'aria-label="Hold and release to throw"')}
     <div class="fr-charge"><span></span><i></i></div>
    </div>
    <div class="fr-best">${so("Best",o(l.best.distance),"best")}
      <div class="fr-loft">${$t("lower",mt("Minus",18),"fr-round",'aria-label="Throw lower"')}<small data-stat="sight"></small>${$t("higher",mt("Plus",18),"fr-round",'aria-label="Throw higher"')}</div>
    </div>
   </div>`}const we=["KeyE","KeyQ","KeyR"],Ue=()=>Object.keys(S.powers).map(Ui).filter(J=>J.active);function Fe(){return`<div class="fr-top fr-air">
     <div class="fr-count">${Wc}<strong data-stat="rings">0</strong><div class="fr-chain" hidden><b data-stat="combo"></b><i></i></div></div>
     <div class="fr-run-range"><strong data-stat="distance"></strong><small data-stat="speed"></small></div>
     <div class="fr-side"><div class="fr-bank">${Er}<strong data-stat="coins"></strong></div>${S.powers.warp?`<div class="fr-bank" title="Gems">${ks}<strong data-stat="gems"></strong></div>`:""}${w()}</div>
   </div>
   <div class="fr-warp" hidden><strong data-stat="jump"></strong><b data-stat="range"></b><span data-stat="trick"></span></div>
   <div class="fr-drive">
     <div class="fr-steer">
       ${$t("left",mt("ChevronLeft",36),"",'aria-label="Steer left"')}
       ${$t("right",mt("ChevronRight",36),"",'aria-label="Steer right"')}
     </div>
     <div class="fr-thrust">
       ${Ue().map(({id:J,name:oe},Te)=>$t("use-"+J,`${mt(Ui(J).icon,24)}<span data-stat="use-${J}"></span>${io(we[Te].slice(3))}`,"fr-purple fr-use",`aria-label="Use ${oe}"`)).join("")}
       ${$t("slam",mt("ArrowDown",28)+'<span data-stat="slam">Slam</span>'+io("S"),"fr-pink fr-slam")}
       ${$t("boost",mt("Zap",25)+"<span>Boost</span>"+io("Space")+'<div class="fr-fuel"><i></i></div>',"fr-aqua fr-boost")}
     </div>
   </div>`}function xe(J){const oe=Math.max(It(J),It(Lr(l.best.distance))),Te=an[It(J)+1];return`<div class="fr-journey"><p>You reached <b>${an[It(J)].name}</b>${Te?` · Next: <b>${oe>It(J)?Te.name:"???"}</b> at ${o(Te.feet*.3048)}`:""}</p>
      <div style="--at:${Math.min(1,J/Mn)}">${an.map((nt,Ze)=>`<i class="${Ze<=J?"on":Ze<=oe?"seen":""}"></i>`).join("")}</div></div>`}function Le(){const oe=It(S.depth)>It(Lr(U)),Te=nt=>M.records.includes(nt)?"<i>NEW BEST</i>":"";return`<div class="fr-top">${se()}<div class="fr-side">${te()}${w()}</div></div>
     <div class="fr-results"><section class="fr-bill">
       <div class="fr-finish">${oe?"NEW LAND!":M.records.length?"NEW RECORD!":"NICE THROW!"}</div>
       <h2 data-stat="reach">${o(S.distance)} ${Te("distance")}</h2>
       ${xe(S.depth)}
       <div class="fr-totals">
          <div>${mt("Trophy",23)}${so("Score",ui(S.score),"score")}${Te("score")}</div>
          <div>${Wc}${so("Hoops",ui(S.hoops),"hoops")}${Te("hoops")}</div>
          <div>${mt("Zap",25)}${so("Best chain","×"+S.maxCombo,"chain")}${Te("combo")}</div>
       </div>
       <div class="fr-details">${S.time.toFixed(1)} s · ${S.jumps?Qh(S.jumps,"wormhole")+" · "+c(S.peakSpeed)+" top speed":Qh(S.bounces,"bounce")+" · "+o(S.peak)+" peak"}</div>
       <div class="fr-earned"><span>${Er} +${hi(M.earned)}</span>${M.gems?`<span class="gem">${ks} +${ui(M.gems)}</span>`:""}</div>
       ${ue()}
       <div class="fr-again">${$t("again",mt("RotateCcw")+" Same track","fr-light",'title="Same track"')}${$t("new",mt("Disc3",24)+" Throw again","fr-gold")}</div>
       ${$()}
     </section></div>`}function He(){d.dataset.phase=A,ae=um(t),p.innerHTML=A==="over"?Le():A==="flight"?Fe():Oe(),ye=Object.fromEntries([...p.querySelectorAll("[data-stat]")].map(J=>[J.dataset.stat,J]));for(const J of Object.keys(Ae))delete Ae[J];if(A==="flight"){ye.chain=g(".fr-chain"),ye.chainTime=g(".fr-chain i"),ye.fuel=g(".fr-fuel i"),ye.warp=g(".fr-warp"),ye.slamBtn=g(".fr-slam"),ye.boostBtn=g(".fr-boost");for(const{id:J}of Ue())ye["btn-"+J]=g(`[data-fr=use-${J}]`)}else A!=="over"&&(ye.chargeFill=g(".fr-charge span"),ze(j,X));Re()}function ze(J,oe){j=li(J,-16,16),X=li(oe,8,46),C("sight",`Loft ${Math.round(X)}° · Aim ${Math.round(j)}°`)}function Re(){if(A==="charging"||A==="ready"){const oe=Math.round(Q*100);ye.chargeFill.style.width=oe+"%",C("fire",A==="charging"?oe>=98?"PERFECT!":oe+"%":"THROW!");return}if(A!=="flight")return;C("rings",ui(S.hoops)),C("coins",ui(S.coins)),C("distance",o(S.distance));const J=S.warp;ye.distance.classList.toggle("long",S.distance>30479.9),C("speed",c(S.speed)),ye.warp.hidden=!J,J&&(C("jump",J.type==="supernova"?"Supernova! ×1.5":"Wormhole!"),C("range",an[It(S.depth)].name),C("trick",J.extra?"Slingshot! +50%":J.progress>.73?"Back to the track!":Ql(J.progress)?"Boost now! +50%":"Hold boost for +50%"),ye.warp.classList.toggle("hit",!!J.extra)),ye.chain.hidden=S.combo<2,C("combo","×"+S.combo),ye.chainTime.style.transform="scaleX("+li(S.comboTime/4,0,1)+")",C("gems",ui(S.gems));for(const{id:oe}of Ue()){const Te=ye["btn-"+oe],nt=oe==="warp"&&(S.gate||J),Ze=jc(S.jumps),Rt=oe==="warp"?Xc(S)&&S.gems>=Ze:S.uses[oe]>0&&!S.gate&&!J;C("use-"+oe,oe!=="warp"?"×"+S.uses[oe]:nt?"···":Ze+(ef(S.wormholes+S.jumps)===1?" ×1.5":"")),Te.classList.toggle("empty",!Rt),Te.classList.toggle("on",!!nt||oe==="rockets"&&S.rocket>0)}ye.slamBtn.classList.toggle("empty",!!J||!S.diveReady),ye.boostBtn.classList.toggle("empty",!J&&S.fuel<=0),ye.boostBtn.classList.toggle("on",S.boosting||!!J?.extra),ye.slamBtn.classList.toggle("on",S.diving),C("slam",S.diveReady||S.diving?"Slam":S.diveCooldown?S.diveCooldown.toFixed(1)+"s":"Slam"),ye.fuel.style.transform="scaleX("+S.fuel/100+")"}function Ve(J,oe="",Te="hoop"){const nt=document.createElement("div");nt.className="fr-pop "+Te,nt.style.setProperty("--at",ve++%2===0?"28%":"72%");const Ze=document.createElement("b");if(Ze.textContent=J,nt.append(Ze),oe){const Rt=document.createElement("span");Rt.textContent=oe,nt.append(Rt)}for(nt.dataset.until=D+.87,x.append(nt);x.children.length>1;)x.firstChild.remove()}function G(){for(;z<S.events.length;){const oe=S.events[z++],Te=oe.type==="box"?oe.extra:oe.type,nt=oe.points?"+"+ui(oe.points):"";Te==="hoop"?oe.combo>=3&&oe.combo%3===0&&Ve(oe.combo+" IN A ROW!",nt,Te):Te==="gem"?Ve("GEM!","+1",Te):Te==="bounce"&&oe.extra?Ve(oe.extra==="skip"?"SKIP SHOT!":"REBOUND!",nt,"slam"):ed[Te]&&Te!=="dive"&&Ve(ed[Te],nt,Te),["hoop","bomb","rocket","gate","gem","box","trampoline","rockets","charge","spring"].includes(oe.type)&&(ee=D+.17)}const J=It(S.depth);if(J!==re){re=J;const oe=J>It(Lr(U));S.warp||Ve(an[J].name,oe?"NEW LAND DISCOVERED!":"","zone"),oe&&(ee=D+.5)}else!S.warp&&!fe&&U>0&&S.distance>U&&(fe=!0,Ve("NEW BEST!",o(S.distance),"zone"));d.classList.toggle("fr-warping",!!S.warp),d.classList.toggle("fr-hot",D<ee||S.boosting||!!S.gate)}function _e(J){if(!(!S.powers[J]||S.gate||S.warp)){if(J==="warp"){const oe=jc(S.jumps);if(S.gems<oe)return Ve("NOT ENOUGH GEMS",`${S.gems} of ${oe}`,"gem");if(!Xc(S))return Ve("NOT YET","Fly a little farther","gem")}else if(!S.uses[J])return Ve("ALL USED UP","","gem");V=J}}function Se(){T.clear(),E.clear(),be=q=!1,V=B=null,m.hidden=!0,W=0,le=me=0,O=null,Z=null}function Ie(J=!0){Se(),A="ready",J&&(y=dw(),j=0,X=21),Q=.8,U=l.best.distance,S=Bo({seed:y,...Ho(t),angle:X,aim:j,power:Q,flick:ce}),M=null,re=z=N=ve=ee=0,fe=!1,d.classList.remove("fr-hot","fr-warping"),x.replaceChildren(),He()}function ge(J){A!=="ready"||L||f.open||(A="charging",d.dataset.phase=A,k=performance.now(),O=J,Re())}function he(){const J=(performance.now()-k)/1e3;return J<.56?.8+.2*J/.56:J<.8?1:.74+.26*Math.cos((J-.8)*Math.PI*1.28)}function Ne(){A==="charging"&&(A="ready",d.dataset.phase=A,Q=.8,O=B=null,m.hidden=!0,Re())}function Xe(J){if(!(A!=="charging"||J!==O||L||f.open)){if(ce=0,J!=="swing")Q=he();else{const oe=Dm(B);if(!oe)return Ne();Q=Math.max(.35,oe.power),ce=oe.releaseKind==="Flick"?li((oe.spinFactor-.8)/.4,0,1):0,j=li(j+oe.timing*9,-16,16)}S=Bo({seed:y,...Ho(t),angle:X,aim:j,power:Q,flick:ce}),Se(),A="flight",ce>.85&&Ve("CLEAN FLICK!","","zone"),N=0,pe=performance.now(),He()}}function dt(){A="over",M=xm(t,S),n(),Se(),d.classList.remove("fr-hot","fr-warping"),x.replaceChildren(),He()}function ot(){n(),A==="ready"&&(S=Bo({seed:y,...Ho(t),angle:X,aim:j,power:Q,flick:ce})),He()}function Tn(){const J=A==="flight",oe=i.modal(J?"Run paused":"How to play",`
     <div class="fr-info">
       <p><b>One throw. Go as far as you can.</b> Grab the disc, pull back for power and flick forward. A straight, fast flick adds speed. You can also hold Throw or Space and let go at full charge. Arrow keys set loft and aim.</p>
       <p>${Wc}<span><b>Chain the hoops.</b> Steer with the arrows, A/D or a drag. Each hoop refills fuel. Miss one and the chain resets.</span></p>
       <p>${mt("Zap",36)}<span><b>Hold Boost</b> or Space to climb. Press <b>Slam</b> or S to dive for a rebound. Land on bounce stacks and poppers, and fly through slipstreams.</span></p>
       <p>${Er}<span><b>Coins</b> buy discs and upgrades. Rarer discs multiply every coin you earn.</span></p>
       <p>${ks}<span><b>Gems</b> are very rare. They unlock styles and powers like wormholes. Some powers get a button in flight (E, Q or R).</span></p>
       <small>Gamepad · Left stick aims and steers. A throws and boosts. B slams. Y, X and RB use powers. Start pauses.</small>
     </div>
     <div class="dialog-footer">${J?$t("exit","Give up","fr-light"):""}${$t("resume",J?"Resume":"Got it","fr-gold")}</div>`);oe.querySelector("[data-fr=resume]").onclick=i.close;const Te=oe.querySelector("[data-fr=exit]");Te&&(Te.onclick=()=>{i.close(),Ie(!1)})}function vn(){const J=(Ze,Rt)=>`<label>${Rt}<input type="range" min="0" max="100" step="5" data-set="${Ze}" value="${s[Ze]*100}"></label>`,oe=(Ze,Rt,Qn)=>`<label>${Rt}<select data-set="${Ze}">${Qn.map(([ei,R])=>`<option value="${ei}" ${s[Ze]===ei?"selected":""}>${R}</option>`).join("")}</select></label>`,Te=(Ze,Rt)=>`<label>${Rt}<input type="checkbox" data-set="${Ze}" ${s[Ze]?"checked":""}></label>`,nt=i.modal("Settings",`<div class="fr-settings">
        ${J("music","Music")}${J("sfx","Sound effects")}
        ${oe("units","Distance",[["ft","Feet"],["m","Meters"]])}
        ${oe("quality","Graphics",[["high","High"],["low","Low"]])}
        ${Te("reduced","Reduce motion")}
        <small>Distance and graphics change the next time you open the game.</small>
      </div>
      <div class="dialog-footer">${$t("resume","Done","fr-gold")}</div>`);nt.querySelector("[data-fr=resume]").onclick=i.close;for(const Ze of nt.querySelectorAll("[data-set]"))Ze.onchange=()=>{const{set:Rt}=Ze.dataset;s[Rt]=Ze.type==="checkbox"?Ze.checked:Ze.type==="range"?Ze.value/100:Ze.value,i.applySettings(),n()}}function _i(J="help"){L||f.open||(Ne(),Se(),L=!0,_.pause(),Gf("pause"),J==="garage"?Pm(i,ot):J==="settings"?vn():Tn())}h(f,"close",()=>{!L||f.open||H||(L=!1,Se(),pe=performance.now(),Gf("arcade"))});function Zn(){s.muted=!s.muted,Np(s),n();const J=g("[data-fr=audio]");J.innerHTML=mt(s.muted?"VolumeX":"Volume2",22),J.title=s.muted?"Unmute":"Mute",J.setAttribute("aria-label",J.title)}function fr(J){switch(J){case"help":case"pause":case"garage":case"settings":_i(J);break;case"audio":Zn();break;case"again":Ie(!1);break;case"new":Ie();break}}h(d,"click",J=>{const oe=J.target.closest("[data-fr]")?.dataset.fr;!oe||L||f.open||(oe==="launch"&&J.detail===0?(ge("assist"),Xe("assist")):oe==="slam"&&J.detail===0?q=!0:oe.startsWith("use-")?_e(oe.slice(4)):oe==="lower"||oe==="higher"?ze(j,X+(oe==="higher"?3:-3)):oe==="boost"&&J.detail===0?W=S.time+.1:fr(oe))}),h(d,"pointerdown",J=>{if(J.button!==0||L||f.open)return;const oe=J.target.closest("[data-fr]")?.dataset.fr,Te=J.pointerId;J.target===v&&A==="ready"&&!B?(B=Lm(J.clientX,J.clientY,J.timeStamp,v.clientHeight,.8),B.id=Te,v.setPointerCapture(Te),ge("swing"),m.hidden=!1,Jf(m,B)):J.target===v&&!Z&&A==="flight"?(Z={id:Te,x:J.clientX,steer:0},v.setPointerCapture(Te)):["launch","left","right","boost","slam"].includes(oe)&&(J.target.closest("button").setPointerCapture(Te),T.set(Te,oe),oe==="launch"&&ge(Te),oe==="slam"&&(q=!0),oe==="boost"&&(W=S.time+.1))}),h(d,"pointermove",J=>{if(B?.id===J.pointerId){for(const oe of J.getCoalescedEvents?.()??[J])Yf(B,oe.clientX,oe.clientY,oe.timeStamp);Q=Math.max(.35,B.power),Jf(m,B)}Z?.id===J.pointerId&&(Z.steer=li((J.clientX-Z.x)/Math.min(92,v.clientWidth*.16),-1,1))});for(const J of["pointerup","pointercancel","lostpointercapture"])h(d,J,oe=>{const Te=oe.pointerId;Te===Z?.id&&(Z=null),Te===B?.id&&(J==="pointerup"?(Yf(B,oe.clientX,oe.clientY,oe.timeStamp),Xe("swing")):Ne(),m.hidden=!0,B=null),T.delete(Te),O===Te&&(J==="pointerup"?Xe(Te):Ne())});const ca=new Set(["Space","Enter","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","KeyA","KeyD","KeyS","KeyW","KeyR","KeyG","KeyE","KeyQ","Escape","ShiftLeft","ShiftRight"]);h(window,"keydown",J=>{if(J.altKey||J.ctrlKey||J.metaKey||f.open||L||!ca.has(J.code)||J.target.matches("button:focus-visible")&&J.code==="Enter"||J.target.matches("input")&&J.code.startsWith("Arrow")||(J.preventDefault(),J.repeat))return;const oe=J.code;if(E.add(oe),A==="flight"&&["Space","KeyW","ArrowUp"].includes(oe)&&(W=S.time+.1),oe==="Escape")A==="charging"?Ne():A==="flight"&&_i();else if(A==="over"&&["Space","Enter","KeyR"].includes(oe))Ie(oe!=="KeyR");else if(A!=="flight"&&oe==="KeyG")_i("garage");else if(oe==="Enter"||oe==="Space")ge(oe);else if(A==="flight"&&["KeyS","ShiftLeft","ShiftRight","ArrowDown"].includes(oe))q=!0;else if(A==="flight"&&we.includes(oe)){const Te=Ue()[we.indexOf(oe)];Te&&_e(Te.id)}}),h(window,"keyup",J=>{E.delete(J.code),Xe(J.code)});function fs(){Ne(),Se(),A==="flight"&&!L&&_i()}h(window,"blur",fs),h(document,"visibilitychange",()=>{document.hidden&&fs()}),h(v,"webglcontextlost",J=>{J.preventDefault(),fs(),i.toast("Graphics interrupted. Reload to restart Frenzy.")});function us(){try{I=Array.from(navigator.getGamepads?.()||[]).find(Ze=>Ze?.mapping==="standard")}catch{I=null}if(!I){O==="pad"&&Ne(),Ke=-1,le=me=0,be=!1;return}let J=0;for(let Ze=0;Ze<16;Ze++)I.buttons[Ze]?.pressed&&(J|=1<<Ze);const oe=I.index===Ke?J&~Ce:0,Te=Ce&~J;if(Ce=J,Ke=I.index,f.open||L){oe&514?i.close():oe&1&&f.querySelector("[data-fr=resume]")?.click();return}const nt=Ze=>Math.abs(Ze)>.19?Ze:0;if(le=nt(I.axes[0])||+!!(J&32768)-+!!(J&16384),me=-nt(I.axes[1]),oe&512)return _i();if(A==="over"&&oe&3){Ie(!!(oe&1));return}oe&1&&ge("pad"),Te&1&&Xe("pad"),be=!!(J&1),A==="flight"&&oe&2&&(q=!0),A==="flight"&&[8,4,32].forEach((Ze,Rt)=>{const Qn=oe&Ze&&Ue()[Rt];Qn&&_e(Qn.id)})}const yi=(...J)=>J.some(oe=>E.has(oe));function zi(J){if(H)return;const oe=li((J-pe)/1e3,0,.12);if(pe=J,us(),!L&&!f.open){D+=oe;const Te=Array.from(T.values()),nt=yi("KeyA","ArrowLeft")||Te.includes("left"),Ze=yi("KeyD","ArrowRight")||Te.includes("right"),Rt=li(Number(Ze)-Number(nt)+le+(Z?.steer||0),-1,1);if(A==="flight"){const ei=yi("Space","KeyW","ArrowUp")||Te.includes("boost")||be;for(N+=oe;N>=Tt&&!S.done;)fd(S,{steer:Rt,boost:ei||S.time<W,dive:q,use:V}),q=!1,V=null,N-=Tt;G(),S.done&&dt()}else if(A!=="over"){const ei=Number(yi("KeyW","ArrowUp"))-Number(yi("KeyS","ArrowDown"))+me;(Rt||ei)&&ze(j+Rt*oe*22,X+ei*oe*28),A==="charging"&&!B&&(Q=he())}for(;x.firstChild&&+x.firstChild.dataset.until<=D;)x.firstChild.remove();Re();const Qn={run:S,dt:oe,clock:D,phase:A,angle:X,aim:j,power:Q,...ae,draw:B?B.draw:A==="charging"?li((Q-.35)/.65,0,1):0,snap:B?.snap??0,objects:S.objects};_.update(Qn),b.draw(Qn)}P=requestAnimationFrame(zi)}return Ie(),P=requestAnimationFrame(zi),()=>{H=!0,u.abort(),cancelAnimationFrame(P),_.dispose(),b.dispose()}}export{mw as playArcade};
