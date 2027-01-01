import{i as mt,f as Wp,s as tu,u as jp}from"./index-EHSE5dj5.js";const sn=[{id:"course",name:"Home Course",feet:0},{id:"forest",name:"Deep Forest",feet:2e3},{id:"canyon",name:"Red Canyon",feet:1e4},{id:"glacier",name:"The Glacier",feet:5e4},{id:"volcano",name:"Fire Mountain",feet:25e4},{id:"storm",name:"Storm Coast",feet:1e6},{id:"clouds",name:"Above the Clouds",feet:5e6},{id:"orbit",name:"Leaving Earth",feet:25e6},{id:"belt",name:"Asteroid Run",feet:15e7},{id:"nebula",name:"The Nebula",feet:1e9},{id:"fourth",name:"The 4th Dimension",feet:1e10},{id:"singularity",name:"The Singularity",feet:2e11}],wn=sn.length-1,Wr=850,gd=.3048,Bt=i=>Math.min(wn,Math.max(0,Math.floor(i)));function Xp(i){const e=Bt(i),t=sn[e].feet,n=i-e;if(!e)return sn[1].feet*n;const s=e===wn?8:sn[e+1].feet/t;return t*s**n}const qp=i=>Xp(i)*gd;function Ur(i){const e=Math.max(0,i/gd);let t=wn;for(;t&&sn[t].feet>e;)t--;if(!t)return e/sn[1].feet;const n=t===wn?8:sn[t+1].feet/sn[t].feet;return t+Math.log(e/sn[t].feet)/Math.log(n)}const vd=[0,.3,.4,.5,.6,.7,.8,.9,1],$p=i=>Math.min(vd.length-1,Math.max(0,Math.trunc(i)||0)),bd=(i,e=0)=>vd[$p(i)]*.6**e,uf=i=>i>=.32&&i<=.73,el=i=>2**i,Kp=180,Yp=34,nu=8,hf=i=>nu-i%nu;function tl(i){return!!i.powers.warp&&!i.gate&&!i.warp&&!i.grounded&&!i.done&&i.time>.7&&i.vz>9&&i.z>=i.nextGate}function Jp(i){const e=el(i.jumps);if(!tl(i)||i.gems<e)return!1;i.gems-=e,i.gemsSpent+=e,i.gate={x:Math.max(-7,Math.min(7,i.x+i.vx*.3)),y:Math.max(6,Math.min(13,i.y+1)),z:i.z+Yp,from:i.z,time:i.time},i.diving=i.boosting=!1;for(const t of i.objects)Math.abs(t.z-i.gate.z)<11&&(t.hit=!0);return e}function Zp(i){const e=i.gate;i.vz=Math.max(i.vz,34);const t=Math.max(1/120,(e.z-i.z)/i.vz),n=Math.min(1,.05+((i.z-e.from)/(e.z-e.from))**2);i.vx+=((e.x-i.x)/t-i.vx)*n,i.vy+=((e.y-i.y)/t-i.vy)*n}function Qp(i){const e=i.powers.warp,t=hf(i.wormholes+i.jumps)===1?"supernova":"wormhole";return i.warp={progress:0,elapsed:0,duration:i.jumps===0?1.65:1.4,type:t,tier:e,skip:bd(e,i.jumps)*(t==="supernova"?1.5:1),extra:0,boostAt:null},i.gate=null,i.jumps++,i.nextGate=i.z+Kp,i.boosting=!1,t}const iu=i=>i*i*(3-2*i);function em(i,e,t){const n=i.warp;n.elapsed+=e;const s=Math.min(1,n.elapsed/n.duration);n.progress=s,t&&n.boostAt===null&&uf(s)&&(n.boostAt=s,n.extra=n.skip*.5,i.slingshots++);const r=n.boostAt===null?0:(s-n.boostAt)/(1-n.boostAt),a=i.z*i.rate/Wr+i.warpDepth+n.skip*iu(s)+n.extra*iu(r);return s<1||(i.warpDepth+=n.skip+n.extra,i.warp=null,i.vz=Math.min(i.speedLimit,i.vz+2+n.tier*.32+(n.extra?3:0)),i.vx*=.3,i.vy=Math.min(4,6-i.y*.36),i.fuel=Math.min(100,i.fuel+(n.extra?10:4))),a}function nl(i){const e=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296;for(let t=0;t<4;t++)e();return e}const tm=[[[0,8],[4,11,-7,9],[7,12,-6,7],[3,8]],[[0,7],[4,6,-6,11],[3,5.5,-7,13],[-2,6]],[[0,7],[4,8,-5,15],[1,10,-6,17],[-3,9]],[[0,8],[2,12,-6,6],[3,16,-5,7],[1,12]],[[0,8],[-4,9,6,13],[0,8,8,15],[4,6]],[[0,8],[2,7,4,18],[5,7,6,21],[4,8]]],il=i=>i()<.5?-1:1;function su(i,e){const t=Math.floor(e/4),n=e%4,s=nl(i^Math.imul(t,2654435761)),r=il(s);if(!t)return[{x:0,y:8,r:4.3},{x:r*(1+s()),y:9,r:4.2},{x:r*(2.2+s()),y:10,r:4.2},{x:r*1.6,y:10,r:4.3}][n];const a=Math.floor(e*Vs/300)%3,o=Math.floor(nl(i^Math.imul(Math.floor(t/3)+1,668265261))()*3),c=(t+o)%3+(s()<.5?0:3),[l,f,u,h]=tm[c][n],d=a===2?1.4:0,m=(s()+n/2)%1<.42;return{x:r*l||0,y:f+d,r:f<=6?3.6:3.9+s()*.5,wing:u===void 0||!m?null:[r*u,h+d]}}const Vs=36,Ko=17,nm=.002;function im(i,e,t){const n=nl(e^Math.imul(t+1,2246822507)),s=t*Vs,r=su(e,t),a=t?su(e,t-1):{x:0,y:3.6},o=[],c=(l,f,u,h,d)=>o.push({type:l,x:f,y:u,z:s+h,r:d,row:t,hit:!1});if(c("hoop",r.x,r.y,Ko,r.r),r.wing&&c("hoop",...r.wing,Ko,3.7),t===2||t===3)for(const l of t===2?[-1,13.5]:[-8,6.5])c("trampoline",il(n)*.6,1.2,l,3.2);else if(t){const l=il(n),f=-2+n()*4;if(t>5&&n()<nm){const u=-Math.sign(r.x+a.x||l);c("gem",u*(4.5+n()*3.5),6.5+n()*4.5,f,2)}else if(t===1||n()<.56){const u=t===1||n()<.5,h=l*(t===1?1.5:1.8+n()*6.5);c(u?"trampoline":"bomb",h,u?1.2:2.1,f,u?2.9:2.5)}else{const u=n()<.6,h=u?(r.x+a.x)*.5:l*(5+n()*4),d=u?Math.max(8,(r.y+a.y)*.5+1):8+n()*7;c("rocket",h,d,f,2.3)}}if(t&&n()<.5){const[l,f]=r.wing&&n()<.5?r.wing:[r.x,r.y];for(const u of[4.5,7.5,10.5]){const h=(u+Vs-Ko)/Vs,d=a.x+(l-a.x)*h,m=a.y+(f-a.y)*h+Math.sin(Math.PI*h);o.some(v=>Math.hypot(d-v.x,m-v.y,u+s-v.z)<v.r+1.05)||c("coin",d,m,u,1)}}o.sort((l,f)=>l.z-f.z),o.forEach((l,f)=>{l.id=t*16+f+1,i.push(l)})}function xd(i){const e=i.objects??=[],t=i.z-24;let n=Math.max(i.nextRow??0,Math.floor(t/Vs));for(;n*Vs<=i.z+195;)im(e,i.seed,n++);i.nextRow=n;let s=0;for(;s<e.length&&e[s].z<t;)s++;return s&&e.splice(0,s),e}const Kn=[{id:"basic",name:"Basic",rarity:"Common",price:0,coins:1,stats:{speed:5,glide:5,bounce:5,steer:5},description:"Plain white plastic. Everyone starts here.",color:"#dfe8f5"},{id:"swirl",name:"Swirl",rarity:"Common",price:500,coins:1.1,stats:{speed:5,glide:5,bounce:8,steer:5},description:"Two plastics poured together. Lively off the deck.",color:"#ff6a2e"},{id:"dye",name:"Tie-Dye",rarity:"Uncommon",price:1500,coins:1.2,stats:{speed:5,glide:8,bounce:5,steer:6},description:"Hand-dyed and light, so it floats.",color:"#ff5fb0"},{id:"glow",name:"Glow",rarity:"Uncommon",price:5e3,coins:1.35,stats:{speed:6,glide:6,bounce:6,steer:8},description:"Soft glow plastic that answers quickly.",color:"#4dffa0"},{id:"carbon",name:"Carbon",rarity:"Rare",price:12e3,coins:1.5,stats:{speed:7,glide:4,bounce:10,steer:6},description:"Woven carbon. Stiff, quick and bouncy.",color:"#ff7a33"},{id:"ice",name:"Ice",rarity:"Rare",price:3e4,coins:1.75,stats:{speed:9,glide:5,bounce:6,steer:6},description:"Clear, cold and very fast.",color:"#8fe4ff"},{id:"chrome",name:"Chrome",rarity:"Epic",price:75e3,coins:2,stats:{speed:7,glide:9,bounce:5,steer:8},description:"A flying mirror with a long glide.",color:"#d5e6ff"},{id:"holo",name:"Hologram",rarity:"Epic",price:2e5,coins:2.5,stats:{speed:7,glide:7,bounce:8,steer:7},description:"Shifts colour as it turns.",color:"#b58cff"},{id:"gold",name:"Gold",rarity:"Legendary",price:5e5,coins:3,stats:{speed:8,glide:7,bounce:7,steer:10},description:"Solid gold, perfectly balanced.",color:"#ffc83d"},{id:"magma",name:"Magma",rarity:"Legendary",price:125e4,coins:3.5,stats:{speed:10,glide:5,bounce:10,steer:7},description:"A crust of rock over something molten.",color:"#ff5a1f"},{id:"galaxy",name:"Galaxy",rarity:"Mythic",price:3e6,coins:4.25,stats:{speed:9,glide:10,bounce:7,steer:8},description:"Stars turning deep inside the plate.",color:"#8a6bff"},{id:"eclipse",name:"Eclipse",rarity:"Secret",price:1e7,coins:5,stats:{speed:10,glide:10,bounce:10,steer:10},description:"A black sun with its edge on fire.",color:"#ff9a3d"}],sm={stock:"basic",donut:"swirl",vinyl:"dye",pizza:"glow",tire:"carbon",saw:"ice",ufo:"chrome",gold:"holo",shark:"gold",meteor:"magma",halo:"galaxy",void:"eclipse"},jr={Common:"#c3cad9",Uncommon:"#56dd6b",Rare:"#3ea6ff",Epic:"#b25cff",Legendary:"#ffb51f",Mythic:"#ff4d6d",Limited:"#27e0d0",Secret:"#ff7af6",Signature:"#7df9ff"},_d=i=>Kn.find(e=>e.id===i)??Kn[0],cr=[{id:"warp",icon:"Orbit",name:"Warp Drive",rarity:"Signature",active:!0,prices:[5,15,30,60,100,160,240,350],description:"Spend a gem in flight to open a wormhole.",color:"#a04dff"},{id:"rockets",icon:"Flame",name:"Afterburn",rarity:"Rare",active:!0,prices:[25,50,100],description:"Burn hard for two seconds.",levels:["1 burn a run","2 burns a run","3 burns a run"],color:"#ff5a3c"},{id:"charge",icon:"Waves",name:"Shockwave",rarity:"Uncommon",active:!0,prices:[15,35,70],description:"A blast that kicks you back into the sky.",levels:["1 blast a run","2 blasts a run","3 blasts a run"],color:"#ffb02e"},{id:"wings",icon:"Feather",name:"Featherweight",rarity:"Common",prices:[10,25,50],description:"Fall slower and carry farther.",levels:["12% slower fall","24% slower fall","36% slower fall"],color:"#4de3ff"},{id:"spring",icon:"ChevronsUp",name:"Second Wind",rarity:"Epic",prices:[40,80,140],description:"Springs you back up when you would have stopped.",levels:["1 rescue a run","1 big rescue","2 big rescues"],color:"#5dffa6"},{id:"wingmen",icon:"CircleDot",name:"Wingmen",rarity:"Rare",prices:[25,50,100],description:"Two small discs fly beside you and widen your reach.",levels:["Small reach","Medium reach","Huge reach"],color:"#ff86d3"},{id:"gyro",icon:"RefreshCw",name:"Steady Spin",rarity:"Uncommon",prices:[15,35,70],description:"Keeps your chain alive when you miss a hoop.",levels:["1 save a run","2 saves a run","3 saves a run"],color:"#7f9bff"},{id:"lucky",icon:"Coins",name:"Payday",rarity:"Legendary",prices:[60,120,200],description:"Every run pays extra coins.",levels:["+20% coins","+35% coins","+50% coins"],color:"#ffe14a"}],yd=[30,90],Oi=i=>cr.find(e=>e.id===i),rm=[{gems:50,robux:49},{gems:160,robux:129},{gems:450,robux:299},{gems:1200,robux:699}],At=1/120,_a=Math.PI/180,Md=.65,ru=13,Ht=(i,e,t)=>Math.max(e,Math.min(i,t)),Yt=i=>i*i,Rr={launch:40,bounce:10,boost:10,magnet:10},am=i=>1+.11*i,om=(i,e)=>Ht(Math.trunc(i||0),0,e),ya=i=>i<=At+1e-9?0:i-At,wd=i=>i.levels.bounce+(i.stats.bounce-5)*.8;function Sd({levels:i,stats:e,flick:t},n,s,r){r=Ht(r,0,1),n=Ht(n,8,46),s=Ht(s,-16,16);const a=(32.7+i.launch*.32+(e.speed-5)*1.1)*(.65+.35*r)*(1+.06*Ht(t,0,1)),o=a*Math.cos(n*_a);return{power:r,angle:n,aim:s,x:0,y:3.6,z:0,vx:o*Math.sin(s*_a),vy:a*Math.sin(n*_a),vz:o*Math.cos(s*_a)}}function Yo({seed:i=1,levels:e={},powers:t={},ride:n="basic",angle:s=21,aim:r=0,power:a=1,flick:o=0,gems:c=0,wormholes:l=0}={}){e=Object.fromEntries(Object.entries(Rr).map(([d,m])=>[d,om(e[d],m)]));const{id:f,stats:u}=_d(n);t=Object.fromEntries(cr.filter(d=>t[d.id]>0).map(d=>[d.id,Ht(Math.trunc(t[d.id]),1,d.prices.length)]));const h={seed:i>>>0,ride:f,stats:u,levels:e,powers:t,uses:{rockets:t.rockets??0,charge:t.charge??0,spring:t.spring?Math.max(1,t.spring-1):0,gyro:t.gyro??0},useHeld:null,flick:o,...Sd({levels:e,stats:u,flick:o},s,r,a),rate:am(e.launch),depth:0,warpDepth:0,speed:0,speedLimit:60+e.launch*.4+(u.speed-5),warp:null,jumps:0,slingshots:0,distance:0,peakSpeed:0,warpSpeed:0,gems:c,wormholes:l,gemsFound:0,gemsSpent:0,gate:null,nextGate:0,tick:0,time:0,done:!1,grounded:!1,score:0,bonus:0,hoops:0,combo:0,maxCombo:0,comboTime:0,coins:0,peak:3.6,bounces:0,hot:!0,fuel:100,boosting:!1,diving:!1,diveReady:!0,diveHeld:!1,diveCooldown:0,rocket:0,boostSound:0,objects:[],events:[]};return xd(h),h}function cm(i,{angle:e=i.angle,aim:t=i.aim,power:n=i.power}={}){const s={...i,...Sd(i,e,t,n),time:0,tick:0,events:[],objects:[],nextRow:1/0,warp:null,gate:null,done:!1,grounded:!1,diving:!1,rocket:0},r=[];for(;s.z<26&&s.time<2&&(s.tick%5===0&&r.push({x:s.x,y:s.y,z:s.z}),Ed(s),!(s.bounces>i.bounces)););return r}function pn(i,e,t=0,n,s){i.bonus+=t,i.events.push({type:e,x:i.x,y:i.y,z:i.z,time:i.time,combo:i.combo,points:t,objectId:n?.id,extra:s})}function lm(i,e){const{type:t}=e;pn(i,t,125,e);const n=(s,r)=>{i.hot=!1,i.diving=!1,i.grounded=!1,i.vy=Math.max(i.vy+2,s),i.vz=Math.max(i.vz,14)+r};switch(t){case"bomb":n(17.5,9);break;case"trampoline":n(21+.225*wd(i),6);break;case"rocket":i.rocket=1.1,i.fuel=Math.min(100,i.fuel+8),n(6,7);break;case"gem":i.gems++,i.gemsFound++,i.fuel=Math.min(100,i.fuel+20);break}}function fm(i,e){i.hoops++,i.combo++,i.maxCombo=Math.max(i.combo,i.maxCombo),i.comboTime=4,i.diveCooldown=0,i.fuel=Math.min(100,i.fuel+11),i.vz+=2.6,i.diving||(i.vy+=Math.min(4,Math.max(0,3-i.vy*.16))),i.grounded&&(i.grounded=!1,i.vy=9),pn(i,"hoop",200+100*Math.min(9,i.combo-1),e)}function um(i,e,t,n){const s=i.x-e,r=i.y-t,a=i.z-n,o=Yt(s)+Yt(r)+Yt(a);for(const c of i.objects){if(c.hit||c.z<n-12||c.z>i.z+12)continue;if(c.type==="hoop"){if(c.z<=n||c.z>i.z)continue;const m=(c.z-n)/a,v=e+m*s,g=t+m*r,p=b=>Yt(b.x-v)+Yt(b.y-g)<=Yt(b.r+.12+.5*(i.powers.wingmen??0));let x=p(c)?c:null;if(c.hit=!0,c.row!=null)for(const b of i.objects)b.hit||b.type!=="hoop"||b.row!==c.row||(b.hit=!0,!x&&p(b)&&(x=b));if(x)fm(i,x);else{if(i.gate)continue;i.combo>1&&i.uses.gyro>0?(i.uses.gyro--,i.comboTime=4,pn(i,"save",0,c)):(i.combo=i.comboTime=0,pn(i,"miss",0,c))}continue}const l=Ht(((c.x-e)*s+(c.y-t)*r+(c.z-n)*a)/(o||1),0,1),f=c.type==="coin",u=f||c.type==="gem",d=.8+(i.levels.magnet*(f?.325:u?.2:0)+(i.powers.wingmen??0)*.45);Yt(e+l*s-c.x)+Yt(t+l*r-c.y)+Yt(n+l*a-c.z)>Yt(c.r+d)||(c.hit=!0,f?(i.coins++,pn(i,"coin",20,c)):lm(i,c))}}function hm(i,e,t,n){const s=i.time<.8&&Math.abs(e)<.01,r=(16+(i.stats.steer-5)*.7+Ht((i.vz-30)*.2,0,6))*Ht(i.vz/13,0,1);i.vx+=(e*r-i.vx)*(s?.008:.058),n&&!i.diveHeld&&i.diveReady&&(i.diving=!0,i.diveReady=!1,i.diveCooldown=3.2,i.vy=-28,pn(i,"dive")),i.diveHeld=!!n,i.boosting=!!t&&i.fuel>(i.grounded?6:0)&&!i.diving,i.boosting&&(i.boostSound||pn(i,"boost"),i.boostSound=.32,i.fuel=Math.max(0,i.fuel-At*42/(1+i.levels.boost*.04)),i.vz+=At*(9+i.levels.boost*.2),i.grounded&&(i.grounded=!1,i.fuel-=5,i.vz=Math.max(8,i.vz),i.vy=4),i.vy+=At*(25+.55*i.levels.boost)*Ht((16-i.vy)/9,0,1))}function dm(i,e){if(i.grounded||i.diving||Math.abs(e)>.12||!i.levels.magnet)return;const t=.04*i.levels.magnet;let n,s=1/0;for(const r of i.objects){const a=r.z-i.z;if(r.hit||r.type!=="hoop"||a<=0||a>16)continue;const o=Yt(r.x-i.x)+Yt(r.y-i.y);o>Yt(r.r+1.5+t*4)||o+a*4>=s||(n=r,s=o+a*4)}n&&(i.vx+=Ht(n.x-i.x,-5,5)*t*At*24,i.boosting||(i.vy+=Ht(n.y-i.y,-4,4)*t*At*4.5))}function pm(i,e){if(e==="warp"){const t=Jp(i);t&&pn(i,"gate",0,void 0,t);return}!i.uses[e]||i.gate||e!=="rockets"&&e!=="charge"||(i.uses[e]--,i.diving=i.grounded=!1,e==="rockets"?(i.rocket=2,i.vy=Math.max(i.vy,5)):(i.vy=Math.max(i.vy+2,19),i.vz=Math.max(i.vz,16)+8),pn(i,e,100))}function mm(i){i.uses.spring--,i.grounded=!1,i.vy=12+2*i.powers.spring,i.vz=Math.max(i.vz,17+3*i.powers.spring),i.fuel=Math.min(100,i.fuel+25),pn(i,"spring",100)}function gm(i){const e=wd(i);if(i.y=Md,i.grounded||i.vy>0)return;const t=i.diving,n=-i.vy,s=i.hot&&i.vz>15;i.hot=i.diving=!1,t?(i.vy=14.5+e*.14,i.vz*=Math.min(1,.82+.016*e)):s?(i.vy=Math.max(n*.8,20+e*.25),i.vz+=3):(i.vy=n*(.53+.0125*e),i.vz*=Math.min(.96,.76+.0125*e)),i.vy<2.7||i.vz<7?(i.grounded=!0,i.vy=0):(i.bounces++,pn(i,"bounce",t?75:s?50:0,void 0,t?"slam":s?"skip":void 0))}function au(i,e){const t=qp(e);i.speed=Math.max(0,(t-i.distance)/At),i.peakSpeed=Math.max(i.peakSpeed,i.speed),i.depth=e,i.distance=t}function Ed(i,{steer:e=0,boost:t=!1,dive:n=!1,use:s=null}={}){if(i.done)return i;const{x:r,y:a,z:o}=i;if(i.time=++i.tick*At,i.warp)return au(i,em(i,At,t)),i;if(i.diveCooldown=ya(i.diveCooldown),i.boostSound=ya(i.boostSound),i.rocket=ya(i.rocket),i.comboTime=ya(i.comboTime),i.comboTime||(i.combo=0),e=Ht(e,-1,1),s&&s!==i.useHeld&&pm(i,s),i.useHeld=s,i.gate?Zp(i):(hm(i,e,t,n),dm(i,e)),!i.gate)if(i.grounded)i.vz=Math.max(0,i.vz-At*16);else{const l=Ht(Yt(i.vz/32),0,1.5)*(1.35+(i.stats.glide-5)*.3),f=i.vy<0&&!i.diving?1-.12*(i.powers.wings??0):1;i.vy-=(14-l)*f*At,i.rocket&&(i.vz+=At*16,i.diving||(i.vy+=At*17)),i.y>23&&(i.vy-=At*((i.y-23)*4.5+Math.max(i.vy,0)*1.9));const u=Math.max(0,i.z-80)/(140+2.4*i.levels.launch),h=.026*i.vz+.0011*Yt(i.vz)+u;i.vz-=At*h*Ht((i.vz-5)/8,0,1)}return i.vz=Ht(i.vz,0,i.speedLimit),i.vy=Ht(i.vy,-35,24),i.x+=i.vx*At,Math.abs(i.x)>ru&&(i.x=Math.sign(i.x)*ru,i.vx*=-.25),i.y+=i.vy*At,i.z+=i.vz*At,um(i,r,a,o),i.vz=Math.min(i.speedLimit,i.vz),i.vy=Math.min(24,i.vy),i.y<=Md&&gm(i),au(i,i.z*i.rate/Wr+i.warpDepth),i.gate&&i.z>=i.gate.z&&pn(i,"warp",500*i.powers.warp,void 0,Qp(i)),i.peak=Math.max(i.peak,i.y),i.score=Math.floor(i.z)+i.bonus,i.diveReady=!i.diveCooldown&&!i.diving&&!i.grounded&&i.y>1.1&&i.vz>11,i.grounded&&i.vz<3&&i.uses.spring>0&&mm(i),i.grounded&&i.vz<=0?(i.done=!0,i.vx=i.vy=i.vz=0,i.boosting=i.diveReady=!1,pn(i,"finish")):xd(i),i}const $s={disc:[{id:"neon",name:"Neon Grid",rarity:"Rare",gems:40,color:"#2ff3ff",text:"Live wires under clear plastic."},{id:"lava",name:"Lava Lamp",rarity:"Rare",gems:60,color:"#ff7a3c",text:"Slow blobs that never stop rising."},{id:"clock",name:"Clockwork",rarity:"Epic",gems:110,color:"#f2c14e",text:"Brass gears turning under glass."},{id:"glass",name:"Cathedral",rarity:"Epic",gems:140,color:"#ff5fae",text:"Lit stained glass."},{id:"glitch",name:"Glitch",rarity:"Legendary",gems:220,color:"#7dff5a",text:"Not fully loaded. Never will be."},{id:"eye",name:"The Watcher",rarity:"Mythic",gems:400,color:"#c04bff",text:"It looks where you look."}],trail:[{id:"ribbon",name:"Ribbons",rarity:"Common",gems:0,color:"#dfe8ff",text:"Two clean lines."},{id:"pixel",name:"Pixel Dust",rarity:"Uncommon",gems:20,color:"#5dffa6",text:"Chunky blocks that pop."},{id:"bubble",name:"Bubbles",rarity:"Uncommon",gems:25,color:"#8fe4ff",text:"They wobble, then burst."},{id:"fire",name:"Burnout",rarity:"Rare",gems:50,color:"#ff7a1c",text:"Real heat behind you."},{id:"bolt",name:"Live Wire",rarity:"Epic",gems:90,color:"#7fb8ff",text:"Lightning that keeps missing."},{id:"ink",name:"Ink",rarity:"Epic",gems:120,color:"#5a3cff",text:"Colour bleeding through water."},{id:"prism",name:"Prism",rarity:"Legendary",gems:200,color:"#ff6ff0",text:"Splits light into every colour."},{id:"echo",name:"Time Echo",rarity:"Mythic",gems:350,color:"#ffffff",text:"The disc you were a moment ago."}],aura:[{id:"none",name:"No aura",rarity:"Common",gems:0,color:"#8a93ad",text:"Just the disc."},{id:"halo",name:"Halo Rings",rarity:"Uncommon",gems:25,color:"#ffe27a",text:"Three rings that never agree."},{id:"moons",name:"Pocket Moons",rarity:"Rare",gems:55,color:"#cfd8ea",text:"Your own tiny orbit."},{id:"static",name:"Static",rarity:"Epic",gems:100,color:"#6fc3ff",text:"Arcs that jump around the rim."},{id:"petals",name:"Blade Bloom",rarity:"Legendary",gems:190,color:"#ff5f8f",text:"Opens wider the faster you go."},{id:"gravity",name:"Event Horizon",rarity:"Mythic",gems:380,color:"#a44dff",text:"Light falls in and forgets to leave."}],impact:[{id:"spark",name:"Sparks",rarity:"Common",gems:0,color:"#ffe27a",text:"The classic."},{id:"paint",name:"Paint Bomb",rarity:"Uncommon",gems:25,color:"#ff4fa3",text:"Every hoop gets splattered."},{id:"blocks",name:"Brick Break",rarity:"Rare",gems:50,color:"#4dd3ff",text:"Shatters into cubes."},{id:"works",name:"Fireworks",rarity:"Epic",gems:100,color:"#ffb02e",text:"A finale at every hoop."},{id:"implode",name:"Collapse",rarity:"Legendary",gems:210,color:"#8a5cff",text:"Everything rushes in first."}]},Td=Object.keys($s),Ad={disc:null,trail:"ribbon",aura:"none",impact:"spark"},df=(i,e)=>$s[i]?.find(t=>t.id===e),Ma=(i,e,t)=>Array.from({length:t},(n,s)=>{const r=i*e**s,a=10**Math.max(1,Math.floor(Math.log10(r))-1);return Math.round(r/a)*a}),Rd={launch:Ma(150,1.45,Rr.launch),bounce:Ma(200,2.9,Rr.bounce),boost:Ma(200,2.9,Rr.boost),magnet:Ma(150,2.9,Rr.magnet)},us=[{id:"launch",icon:"Gauge",name:"Throw Power",description:"Leave your hand faster and cover more ground."},{id:"bounce",icon:"MoveVertical",name:"Bounce",description:"Rebound higher and keep more speed."},{id:"boost",icon:"Zap",name:"Boost",description:"More thrust for less fuel."},{id:"magnet",icon:"Magnet",name:"Magnet",description:"Pull in loot and drift toward hoops."}].map(i=>({...i,maxLevel:Rd[i.id].length})),pf=yd.length+1,Rt=i=>Number.isSafeInteger(i)&&i>=0,zs=i=>!!i&&typeof i=="object"&&!Array.isArray(i),sl=i=>Number.isFinite(i)&&i>=0&&i<=Number.MAX_SAFE_INTEGER;function vm(i){if(zs(i.levels)){for(const{id:e}of us)Rt(i.levels[e])&&i.levels[e]<=5&&(i.levels[e]*=2);Rt(i.levels.drive)&&i.levels.drive>0&&(i.powers={warp:i.levels.drive},i.attached=["warp"]),delete i.levels.drive}Rt(i.bank)&&Rt(i.bank*5)&&(i.bank*=5),Rt(i.spent)&&Rt(i.spent*5)&&(i.spent*=5),i.rev=2}function bm(i){const e=t=>sm[t]??t;Array.isArray(i.owned)&&(i.owned=i.owned.map(e)),i.skin=e(i.skin),Rt(i.cores)&&(i.gems=i.cores),delete i.cores,i.club=Ld(i.best?.distance),zs(i.levels)&&Rt(i.levels.launch)&&(i.levels.launch*=2),i.rev=3}function an(i){zs(i.arcade)||(i.arcade={});const e=i.arcade;e.rev||vm(e),e.rev===2&&bm(e);for(const o of["runs","bank","gems","spent","wormholes","club"])Rt(e[o])||(e[o]=0);Rt(e.bank+e.spent)||(e.spent=0),zs(e.best)||(e.best={});for(const o of["score","hoops","combo"])Rt(e.best[o])||(e.best[o]=0);sl(e.best.distance)||(e.best.distance=0),zs(e.levels)||(e.levels={});for(const{id:o,maxLevel:c}of us)(!Rt(e.levels[o])||e.levels[o]>c)&&(e.levels[o]=0);zs(e.powers)||(e.powers={});for(const{id:o,prices:c}of cr)(!Rt(e.powers[o])||e.powers[o]>c.length)&&(e.powers[o]=0);(!Rt(e.slots)||e.slots<1||e.slots>pf)&&(e.slots=1);const t=(o,c)=>[...new Set(Array.isArray(o)?o.filter(c):[])],n=t(e.attached,o=>e.powers[o]>0&&!!Oi(o)).slice(0,e.slots);(!Array.isArray(e.attached)||n.join()!==e.attached.join())&&(e.attached=n);const s=t(["basic",...Array.isArray(e.owned)?e.owned:[]],o=>Kn.some(c=>c.id===o));(!Array.isArray(e.owned)||s.join()!==e.owned.join())&&(e.owned=s),e.owned.includes(e.skin)||(e.skin="basic");const{styles:r,worn:a}=e;e.styles={},e.worn={};for(const o of Td){const c=Array.isArray(r?.[o])?r[o]:[],l=$s[o].filter(f=>!f.gems).map(f=>f.id);e.styles[o]=t([...l,...c],f=>!!df(o,f)),e.worn[o]=e.styles[o].includes(a?.[o])?a[o]:Ad[o]}return e}function Jo(i){const e=an(i);return{ride:e.skin,levels:{...e.levels},powers:Object.fromEntries(e.attached.map(t=>[t,e.powers[t]])),gems:e.gems,wormholes:e.wormholes}}const Cd=(i,e)=>Rt(e)?i[e]??null:null,Ro=(i,e)=>us.some(t=>t.id===i)?Cd(Rd[i],e):null,mf=(i,e)=>{const t=Oi(i);return t?Cd(t.prices,e):null},gf=i=>yd[i-1]??null;function Pd(i,e){return e===null||i.bank<e?!1:(i.bank-=e,i.spent+=e,!0)}function vf(i,e){return e===null||i.gems<e?!1:(i.gems-=e,!0)}function xm(i,e){const t=an(i);return Pd(t,Ro(e,t.levels[e]))?(t.levels[e]++,!0):!1}function _m(i,e){const t=Kn.find(s=>s.id===e);if(!t)return!1;const n=an(i);if(!n.owned.includes(e)){if(!Pd(n,t.price))return!1;n.owned.push(e)}return n.skin=e,!0}function ym(i,e,t){if(!Td.includes(e))return!1;const n=an(i);if(t!==Ad[e]&&!n.styles[e].includes(t)){const s=df(e,t);if(!s||!vf(n,s.gems))return!1;n.styles[e].push(t)}return n.worn[e]=t,!0}function Mm(i){const{skin:e,worn:t}=an(i),{disc:n,...s}=t;return{skin:n??e,flair:s}}function wm(i,e){const t=an(i);return!Oi(e)||!vf(t,mf(e,t.powers[e]))?!1:(t.powers[e]++,t.powers[e]===1&&t.attached.length<t.slots&&t.attached.push(e),!0)}function Sm(i,e){const t=an(i);if(!Oi(e)||!t.powers[e])return!1;const n=t.attached.indexOf(e);return n>=0?t.attached.splice(n,1):(t.attached.length>=t.slots&&t.attached.shift(),t.attached.push(e)),!0}function Em(i){const e=an(i);return vf(e,gf(e.slots))?(e.slots++,!0):!1}function Tm(i){const e=an(i);for(const t of Object.keys(e))delete e[t];return e.rev=3,an(i)}const Am=[0,1,3,4,5,6,8,10,12,15,20,50],Ld=i=>Bt(Ur(i||0));function Rm(i,e){const t=an(i);return!Rt(e)||!Rt(t.gems+e)?!1:(t.gems+=e,!0)}const Cm=i=>1.7**Ur(i),ou=new WeakSet;function Pm(i,e){const t={earned:0,gems:0,records:[]};if(e?.done!==!0||ou.has(e)||!sl(e.z)||e.z===0)return t;const{score:n,hoops:s,maxCombo:r,coins:a,jumps:o=0,gemsFound:c=0,gemsSpent:l=0}=e,f=e.distance??e.z,u=e.powers?.lucky??0;if(!sl(f)||![n,s,r,a,o,c,l,u].every(Rt)||u>3)return t;const h=20+2*a+Math.floor(e.z/10)+6*s+2*r,d=(u?1.05+.15*u:1)*_d(e.ride).coins,m=Math.round(h*Cm(f)*d),v=an(i),g=Math.max(v.club,Ld(f)),p=Am.slice(v.club+1,g+1).reduce((_,E)=>_+E,0),x=v.gems+c-l+p;if(!Rt(v.bank+v.spent+m)||!Rt(x)||!Rt(v.runs+1))return t;ou.add(e),v.runs++,v.bank+=m,v.gems=x,v.club=g,v.wormholes+=o;const b=[];for(const[_,E]of Object.entries({score:n,distance:f,hoops:s,combo:r}))E>v.best[_]&&(v.best[_]=E,b.push(_));return{earned:m,gems:c+p,records:b}}const vi=i=>Math.round(i).toLocaleString("en-US");function mi(i){if(i<1e4)return vi(i);const e=Math.min(4,Math.floor(Math.log10(i)/3)),t=i/1e3**e,n=t<10?100:t<100?10:1;return Math.floor(t*n+1e-9)/n+"KMBT"[e-1]}const Cr='<svg class="fr-bolt" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="21" r="17" fill="#ef7d06" stroke="#2b144a" stroke-width="3"/><circle cx="20" cy="19" r="16" fill="#ffcb21" stroke="#fff285" stroke-width="2"/><path fill="#ff9305" d="M8 25A13 13 0 0 0 32 14Z"/><path d="M18 6h11l-7 10h7L13 33l4-11H10Z" stroke-width="2" stroke-linejoin="round" stroke="#8d4307" fill="#fff599"/></svg>',Bs='<svg class="fr-gem" viewBox="0 0 40 40" aria-hidden="true" stroke="#2b144a" stroke-width="2.600" stroke-linejoin="round"><path d="M10 7h20l8 11-18 17L2 18z" fill="#b83bff"/><path d="M10 7h20l-5 11H15z" fill="#f0b3ff" stroke="none"/><path d="M10 7L2 18h13z" fill="#d97bff" stroke="none"/><path d="M15 18h10l-5 17z" fill="#9320ea" stroke="none"/><path d="M10 7h20l8 11-18 17L2 18zM2 18h36" fill="none"/></svg>',Co=i=>`${Cr}${mi(i)}<span class="sr-only"> coins</span>`,Xr=i=>`${Bs}${mi(i)}<span class="sr-only"> Gems</span>`,Lm="./",rl=i=>`<img src="${Lm}arcade/${i}.webp" alt="" draggable="false" loading="lazy">`,Dd=(i,e)=>`<div class="fg-pips" aria-hidden="true">${Array.from({length:e},(t,n)=>`<i class="${n<i?"on":""}"></i>`).join("")}</div>`,bf=i=>`<span class="fg-rarity" data-rarity="${i}" style="--tier:${jr[i]}">${i}</span>`,Bo=(i,e,t,n="")=>`<button class="fg-buy ${t?"":"short"}" ${i} ${t?"":'aria-disabled="true"'} ${n}>${e}</button>`,Dm=[["speed","Speed"],["glide","Glide"],["bounce","Bounce"],["steer","Steering"]];function Im(i,e){const t=r=>rl("discs/"+r),n=i.owned.includes(e.id),s=i.skin===e.id?`<button class="fg-buy owned" disabled>${mt("Check",18)} In your hand</button>`:n?'<button class="fg-buy" data-throw>Throw this</button>':Bo("data-throw",Co(e.price),i.bank>=e.price);return`<div class="fg-stage" style="--tier:${jr[e.rarity]}">
    <div class="fg-stage-art">${t(e.id)}</div>
    <div class="fg-stage-info">
      ${bf(e.rarity)}
      <h3>${e.name}</h3>
      <p>${e.description}</p>
      <strong class="fg-multiplier">×${e.coins} coins</strong>
      <dl>${Dm.map(([r,a])=>`<div><dt>${a}</dt><dd aria-label="${e.stats[r]} out of 10"><i style="width:${e.stats[r]*10}%"></i></dd></div>`).join("")}</dl>
      ${s}
    </div>
  </div>
  <div class="fg-discs" role="group" aria-label="Discs">${Kn.map(r=>{const a=i.owned.includes(r.id);return`<button data-disc="${r.id}" aria-pressed="${r.id===e.id}" class="${a?"mine":""}" style="--tier:${jr[r.rarity]}" aria-label="${r.name}, ${r.rarity}, ${i.skin===r.id?"in your hand":a?"owned":vi(r.price)+" coins"}">
      ${t(r.id)}<span>${i.skin===r.id?mt("Check",15):a?"Owned":Co(r.price)}</span>
    </button>`}).join("")}</div>`}function Nm(i){return`<div class="fg-list">${us.map(({id:e,name:t,description:n,maxLevel:s,icon:r})=>{const a=i.levels[e],o=Ro(e,a);return`<article class="fg-row">
      <div class="fg-icon">${mt(r,34)}</div>
      <div class="fg-text"><h3>${t}</h3><p>${n}</p>${Dd(a,s)}</div>
      ${o===null?`<button class="fg-buy owned" disabled>${mt("Check",16)} Max</button>`:Bo(`data-upgrade="${e}"`,Co(o),i.bank>=o,`aria-label="Upgrade ${t}, ${vi(o)} coins"`)}
    </article>`}).join("")}</div>`}function Um(i){const e=gf(i.slots),t=Array.from({length:pf},(s,r)=>{const a=Oi(i.attached[r]);return a?`<button class="fg-slot full" data-attach="${a.id}" aria-label="Remove ${a.name}">${mt(a.icon,26)}<span>${a.name}</span></button>`:r<i.slots?`<div class="fg-slot">${mt("Plus",22)}<span>Empty slot</span></div>`:r===i.slots?`<button class="fg-slot locked ${i.gems>=e?"":"short"}" data-slot ${i.gems>=e?"":'aria-disabled="true"'}>${mt("Lock",20)}<span>${Xr(e)}</span></button>`:`<div class="fg-slot locked">${mt("Lock",20)}<span>Locked</span></div>`}),n=(s,r)=>s.id==="warp"?`Skips ${Math.round(bd(r)*100)}% of a land`:s.levels[r-1];return`<div class="fg-slots" role="group" aria-label="Equipped powers">${t.join("")}</div>
  <div class="fg-list two">${cr.map(s=>{const{id:r,name:a,rarity:o,description:c,prices:l,icon:f}=s,u=i.powers[r],h=mf(r,u),d=i.attached.includes(r);return`<article class="fg-row ${u?"":"new"}" style="--tier:${jr[o]}">
      <div class="fg-icon">${mt(f,34)}</div>
      <div class="fg-text">
        <h3>${a}</h3>${bf(o)}
        <p>${c}${r==="warp"&&u?` Supernova in ${hf(i.wormholes)}.`:""}</p>
        <p class="fg-effect">${u?n(s,u):""}${u&&h!==null?" → ":""}${h===null?"":n(s,u+1)}</p>
        ${Dd(u,l.length)}
      </div>
      <div class="fg-actions">
        ${u?`<button class="fg-clip" data-attach="${r}" aria-pressed="${d}">${d?"Remove":"Equip"}</button>`:""}
        ${h===null?`<button class="fg-buy owned" disabled>${mt("Check",16)} Max</button>`:Bo(`data-power="${r}"`,Xr(h),i.gems>=h,`aria-label="${u?"Upgrade":"Unlock"} ${a}, ${h} Gems"`)}
      </div>
    </article>`}).join("")}</div>`}const cu=[["disc","Discs"],["trail","Trails"],["aura","Auras"],["impact","Impacts"]],km={id:null,name:"Your own disc",gems:0,color:"#c3cad9",text:"No look on top."},al={...$s,disc:[km,...$s.disc]},Zo=(i,e)=>al[i].find(t=>t.id===e);function Fm(i,e,t){const n=({id:o})=>e==="disc"?rl("discs/"+(o??i.skin)):rl(`styles/${e}-${o}`).replace("<img",'<img class="scene"'),s=({id:o})=>o===null||i.styles[e].includes(o),r=({rarity:o,color:c})=>`style="--tier:${jr[o]??c}"`,a=i.worn[e]===t.id?`<button class="fg-buy owned" disabled>${mt("Check",18)} Equipped</button>`:s(t)?`<button class="fg-buy" data-wear aria-label="Equip ${t.name}">Equip</button>`:Bo("data-wear",Xr(t.gems),i.gems>=t.gems,`aria-label="Buy ${t.name}, ${t.gems} gems"`);return`<div class="fg-kinds" role="group" aria-label="Kinds of style">${cu.map(([o,c])=>`<button data-kind="${o}" aria-pressed="${o===e}">${c}</button>`).join("")}</div>
  <div class="fg-stage" ${r(t)}>
    <div class="fg-stage-art">${n(t)}</div>
    <div class="fg-stage-info">
      ${t.rarity?bf(t.rarity):""}
      <h3>${t.name}</h3>
      <p>${t.text}</p>
      ${a}
    </div>
  </div>
  <div class="fg-discs fg-styles" style="--count:${al[e].length}" role="group" aria-label="${cu.find(([o])=>o===e)[1]}">${al[e].map(o=>{const c=i.worn[e]===o.id,l=c?"equipped":s(o)?"owned":vi(o.gems)+" gems";return`<button data-style="${o.id??""}" aria-pressed="${o===t}" ${r(o)} aria-label="${[o.name,o.rarity,l].filter(Boolean).join(", ")}">
      ${n(o)}<span>${c?mt("Check",15):s(o)?"Owned":Xr(o.gems)}</span>
    </button>`}).join("")}</div>`}function Om(){return`<p class="fg-test"><b>Test shop.</b> No real money. In the Roblox game these cost Robux. Here they're free, so you can try powers and styles.</p>
  <div class="fg-packs">${rm.map(({gems:i,robux:e})=>`<button data-pack="${i}" aria-label="Add ${i} gems for testing">
      <span class="fg-pile">${Bs}</span><strong>${vi(i)}</strong><span class="fg-price">R$ ${e}</span>
    </button>`).join("")}</div>`}const zm=[["discs","Disc3","Discs"],["upgrades","Gauge","Upgrades"],["powers","Orbit","Powers"],["styles","Sparkles","Style"],["gems","Gem","Gems"]],Bm={discs:"Rarer discs multiply every coin a run earns.",upgrades:"Upgrades work with every disc.",powers:"Gems are very rare on the track. Each new land you reach pays some too.",styles:"Styles only change how things look, never how far you throw.",gems:""};function Hm(i,e,t="discs"){const n=an(i.save),s=i.modal("Garage",'<section class="fg-garage"></section>'),r=s.querySelector(".fg-garage"),a=s.ownerDocument.createElement("span");a.className="fg-balance",s.querySelector(".dialog-header h2").after(a);const o=d=>i.save.settings.units==="m"?mi(Math.round(d))+" m":mi(Math.round(d/.3048))+" ft";let c=Kn.find(d=>d.id===n.skin),l="disc",f=Zo(l,n.worn[l]);function u(d,m=""){a.innerHTML=`<span>${Co(n.bank)}</span><span>${Xr(n.gems)}</span>`;const v={discs:()=>Im(n,c),upgrades:()=>Nm(n),powers:()=>Um(n),styles:()=>Fm(n,l,f),gems:Om},{best:g}=n;if(r.innerHTML=`
      <div class="fg-tabs" role="group" aria-label="Garage sections">${zm.map(([x,b,_])=>`<button data-garage-tab="${x}" aria-pressed="${t===x}">${mt(b,20)} ${_}</button>`).join("")}</div>
      ${v[t]()}
      <p role="status" class="fg-caption ${m?"fg-success":""}">${m||Bm[t]}</p>
      <p class="fg-totals">Best ${o(g.distance)} · ${vi(g.hoops)} hoops · ×${vi(g.combo)} chain · ${vi(n.runs)} ${n.runs===1?"run":"runs"}
        ${n.runs?"<button data-garage-reset>Start over</button>":""}</p>`,!d)return;const p=r.querySelector(d)??r.querySelector("[aria-pressed=true]");p.focus({preventScroll:!0}),p.scrollIntoView({block:"nearest"})}function h(d,m,v){d&&(i.sound("xp"),e(),u(m,v))}return r.onclick=d=>{const m=d.target.closest("button");if(!m||m.disabled)return;const{garageTab:v,disc:g,upgrade:p,power:x,attach:b,pack:_}=m.dataset,E=df("disc",n.worn.disc);if(v)t=v,u(`[data-garage-tab="${t}"]`);else if(g)c=Kn.find(T=>T.id===g),u(`[data-disc="${g}"]`);else if(m.dataset.kind)l=m.dataset.kind,f=Zo(l,n.worn[l]),u(`[data-kind="${l}"]`);else if("style"in m.dataset)f=Zo(l,m.dataset.style||null),u(`[data-style="${f.id??""}"]`);else if(m.getAttribute("aria-disabled"))u(null,t==="discs"||t==="upgrades"?"Not enough coins yet. Keep throwing!":"Not enough gems yet.");else if("wear"in m.dataset)h(ym(i.save,l,f.id),`[data-style="${f.id??""}"]`,`${f.name} equipped!`);else if("throw"in m.dataset)h(_m(i.save,c.id),`[data-disc="${c.id}"]`,`${c.name} is in your hand${E?`, with the ${E.name} look`:""}!`);else if(p){const{name:T}=us.find(R=>R.id===p);h(xm(i.save,p),`[data-upgrade="${p}"]`,`${T} is now level ${n.levels[p]}!`)}else if(x){const{name:T}=Oi(x),R=wm(i.save,x),S=n.attached.includes(x);h(R,`[data-power="${x}"]`,n.powers[x]>1?`${T} is now level ${n.powers[x]}!`:`${T} unlocked${S?" and equipped!":". Equip it to use it."}`)}else _?h(Rm(i.save,+_),`[data-pack="${_}"]`,`Added ${vi(+_)} gems.`):b?h(Sm(i.save,b),`[data-attach="${b}"]`):"slot"in m.dataset?h(Em(i.save),".fg-slot","New slot open!"):"garageReset"in m.dataset&&i.confirm("Start over?","<p>This clears your coins, gems, discs, upgrades, power-ups, styles and records.</p>",()=>{Tm(i.save),e(),i.toast("Fresh start. Good luck!")},"Start over")},u(),s}const Ks=(i,e,t)=>Math.max(e,Math.min(t,i)),kr=i=>Ks(i,0,1);function Gm(i,e,t,n,s){const r=Ks(Math.min(n*.235,n-e-19),48,225);return{x:i,y:e,time:t,target:s,length:r,draw:0,snap:0,power:s,peak:{x:i,y:e,time:t},drift:0,samples:[{x:i,y:e,time:t}]}}function lu(i,e,t,n){if(n<i.samples.at(-1).time)return;const s={x:e,y:t,time:n},r=i.samples.at(-1);(r.x!==e||r.y!==t)&&i.samples.push(s),t>i.peak.y&&(i.peak=s);const a=i.peak.y-i.y,o=i.peak.y-t,c=a>Math.max(9,i.length*.085);i.draw=kr(a/i.length),i.snap=kr(o/(i.length*.82)),i.pulling=c,i.power=c?Ks(i.draw,.05,1):i.target,i.drift=(e-i.peak.x)/Math.max(35,o),i.forward=o,i.current=s}function Vm(i){const{samples:e,length:t,peak:n,forward:s=0,pulling:r,power:a}=i,o=s>Math.max(16,t*.18);if(!o&&!r)return null;let c=0,l=0,f=0,u=n,h=Math.max(e.indexOf(n),0);for(let x=h+1;x<e.length;x++){const b=e[x];for(;h<x-1&&e[h+1].time<=b.time-55;)h++;const _=e[h],E=(_.y-b.y)/Math.max(34,b.time-_.time);c=Math.max(c,E);const T=Math.hypot(b.x-u.x,b.y-u.y);l+=T,T>0&&(f+=Math.abs(b.x-u.x-i.drift*(u.y-b.y))),u=b}const d=kr(c*135/t),m=kr(f/Math.max(25,l)*1.6),v=o?i.drift:(i.x-n.x)/Math.max(30,n.y-i.y),g=Ks(Math.sign(v)*Math.max(0,Math.abs(v)-.022)*2.45,-1,1),p=1-m*.41-Math.abs(g)*.16;return{power:a,timing:g,spinFactor:Ks((.81+.4*d)*p,.68,1.24),launchWobble:kr(.06+m*.72+Math.abs(g)*.4),releaseKind:o?"Flick":"Pull"}}function fu(i,e){const t=i.clientWidth,n=i.clientHeight,s=Math.min(devicePixelRatio||1,2);(i.width!==Math.round(t*s)||i.height!==Math.round(n*s))&&(i.width=Math.round(t*s),i.height=Math.round(n*s));const r=i.getContext("2d");r.setTransform(s,0,0,s,0,0),r.clearRect(0,0,t,n);const{x:a,y:o,length:c,peak:l}=e,f=a>t*.55?-1:1,u=Ks(a+f*Math.min(t*.26,165),46,t-46),h="#ffd546",d="#76ffdc";r.lineCap="round",r.lineJoin="round";function m(b,_,E){r.beginPath();for(const[T,R]of b)r.lineTo(T,R);r.strokeStyle=_,r.lineWidth=E,r.stroke()}const v="#fffff4";r.shadowColor="#061a35aa",r.shadowBlur=5,m([[u,o],[u,o+c]],"#061c35dd",19);for(let b=0;b<=10;b++){const _=o+b*c/10;m([[u+8,_],[u+(b%5?12:17),_]],v,1.5)}e.draw>0&&m([[u,o],[u,o+c*e.draw]],h,10);const g=o+e.target*c;m([[u-14,g],[u+14,g]],d,3),r.fillStyle="#0a1e39ed",r.beginPath(),r.roundRect(u-39,o-49,78,37,13),r.fill(),r.font='23px "Lilita One", sans-serif',r.textAlign="center",r.fillStyle=h,r.fillText(Math.round(e.power*100)+"%",u,o-22);const p=l.y,x=Math.max(44,p-c*.85);r.setLineDash([4,9]),m([[l.x,p],[l.x,x]],v,2.4),r.setLineDash([]),m([[l.x-12,x+12],[l.x,x],[l.x+12,x+12]],v,4),m(e.samples.slice(-80).map(b=>[b.x,b.y]),e.snap>.15?d:h,4),r.beginPath(),r.arc(e.current?.x??a,e.current?.y??o,10,0,Math.PI*2),r.strokeStyle=v,r.lineWidth=3,r.stroke()}const uu={charge:[.025,.14],launch:[.22,.88],hoop:[1.16,.63],coin:[1.85,.245],bomb:[2.16,1.09],rocket:[3.3,.73],trampoline:[4.09,.52],portal:[4.67,.87],magnet:[5.6,.59],box:[6.25,.51],balloon:[6.82,.45],bounce:[7.33,.28],dive:[7.67,.51],finish:[8.23,.98],miss:[9.27,.29],air:[9.63,1.98],engine:[11.69,1.23]},wa=new WeakMap,zn=i=>Math.max(0,Math.min(1,i||0));function Wm(i){if(!wa.has(i)){const e={};wa.set(i,e),fetch(new URL("arcade/sound/blast.mp3",document.baseURI)).then(t=>t.ok?t.arrayBuffer():Promise.reject()).then(t=>i.decodeAudioData(t)).then(t=>{e.buffer=t}).catch(()=>wa.delete(i))}return wa.get(i)}function jm(i){let e,t,n,s,r,a,o,c,l,f=0,u=0,h=-1,d=0,m=-1,v=!1;const g=new Set,p=(O,F,D=.035)=>O.setTargetAtTime(F,t.currentTime,D);function x(){e||typeof document>"u"||(e=Wp(),e&&(t=e.context,n=Wm(t)))}x();function b(O,F,D=1,U=0,z=0,A=!1){const[B,V]=uu[O],W=t.createBufferSource();W.buffer=n.buffer,W.playbackRate.value=D;const J=t.createStereoPanner();J.pan.value=U;const X=t.createGain();X.gain.value=F*(i.reduced?.58:1);const Z={node:W,gain:X.gain,pan:J.pan};g.add(Z),W.onended=()=>{X.disconnect(),g.delete(Z)},J.connect(X).connect(e);const he=B+(n.buffer.duration>13.02?1105/48e3:0);if(A){const j=t.createBiquadFilter();j.frequency.value=900,j.Q.value=.55,Z.cutoff=j.frequency,W.connect(j).connect(J),W.loop=!0,W.loopStart=he,W.loopEnd=he+V,W.start(0,he)}else W.connect(J),W.start(t.currentTime+z,he,V);return Z}function _(O){!O||!g.delete(O)||(p(O.gain,0,.005),O.node.stop(t.currentTime+.035))}function E(){for(const O of g)_(O);a=o=c=null}function T(O){const F=i.reduced?0:.46,D=b("portal",.44,O==="wormhole"?.48:.67,F);p(D.node.playbackRate,1.88,.37),p(D.pan,-F,.23),O==="supernova"?b("bomb",.57,.81):O==="wormhole"?b("dive",.32,.7,-F,.1):b("launch",.38,1.32,0,.06)}function R(O,F){const D=zn(O.progress),U=zn((O.tier-1)/7),z=O.type==="wormhole",A=O.boostAt==null?0:.52,B=zn(D*4)*zn((1-D)*6),V=Math.sin(D*Math.PI*(z?4:2)),W=i.reduced?0:V*.54;o??=b("engine",0,.52,0,0,!0),p(a.gain,F*(.03+.39*B)),p(a.cutoff,420+9e3*D*D),p(a.node.playbackRate,.58+2.46*D),p(a.pan,W),p(o.gain,F*(.31+.09*U)*B),p(o.cutoff,550+4900*B),p(o.node.playbackRate,.43+A+(2.6+U)*D*D+(z?.19*V:0)),p(o.pan,-W)}function S(O){if(O==="supernova")b("launch",.66,.82),b("finish",.5,1.27,0,.11);else if(O==="wormhole"){const F=b("portal",.54,2.26);p(F.node.playbackRate,.58,.25),b("magnet",.37,1.35,0,.09)}else b("rocket",.57,1.08),b("hoop",.39,1.36,0,.08)}function M(O){const F=Math.tanh(O.x*.083)*.49,D=1+Math.sin(O.time*32)*.05;if(O.type==="warp")T(O.extra);else if(O.type==="hoop"){const U=Math.max(1,O.combo);b("hoop",.57,.86+.064*Math.min(U,10),F),U%5===0&&b("finish",.32,1.44,-F,.075)}else if(O.type==="coin"){if(O.time-h<.052)return;d=O.time-h<.32?Math.min(d+1,6):0,h=O.time,b("coin",.44-.025*d,.96+.063*d,F)}else if(O.type==="miss")u>=2&&b("miss",.22,.81,F);else if(O.type==="boost")b("rocket",.34,1.58,F);else if(O.type==="dive")b("dive",.45,1.18,F);else if(O.type==="bounce")if(O.extra)b("bomb",.39,1.53,F),b("trampoline",.56,1.29,F,.035);else{const U=zn(s.vy/13);b("bounce",.25+.43*U,1.32-.43*U,F)}else O.type==="finish"?b("finish",.65,1,0,.06):O.type==="rockets"?(b("rocket",.8,.82,F),b("launch",.34,1.3,-F,.04)):O.type==="charge"?b("bomb",.85,.9,F):O.type==="spring"?(b("trampoline",.8,.84,F),b("finish",.3,1.5,0,.1)):O.type==="save"?b("magnet",.5,1.3,F):O.type==="gate"?(b("portal",.52,.72,F),b("charge",.4,.7,-F,.1)):O.type==="gem"?(b("coin",.5,.72,F),b("magnet",.42,1.5,-F,.06),b("finish",.3,1.7,0,.12)):Object.hasOwn(uu,O.type)&&b(O.type,.68,D,F)}function y(){const O=zn(Math.hypot(s.vz,s.vy,s.vx)/58),F=Math.tanh(s.vx*.055),D=zn(-s.vy/28),U=i.reduced?.58:1;if(a??=b("air",0,.84,0,0,!0),s.warp)return c=s.warp.type,R(s.warp,U);if(c&&(S(c),c=null),p(a.gain,U*O*(.115+.08*O+.09*D)),p(a.node.playbackRate,.67+1.34*O+.48*D),p(a.pan,-F*.42,.09),p(a.cutoff,620+3100*O+1750*D),s.boosting||s.rocket>0||s.gate){o??=b("engine",0,1,0,0,!0);const z=!!s.gate,A=s.rocket>0;p(o.gain,U*(A?.34:z?.18:.26),.016),p(o.node.playbackRate,.8+O*.61+(z?.87:A?.28:0)),p(o.cutoff,z?1300:A?7500:4500),p(o.pan,F*.32)}else o&&(_(o),o=null)}function P({run:O,phase:F,power:D}){if(v)return;x();const U=n?.buffer&&!document.hidden&&!i.muted&&i.sfx!==0;s!==O&&((r==="over"||r==="flight")&&E(),s=O,u=f=d=0,h=-1,l=null);const z=F==="flight"&&r!=="flight";r=F;const A=s.warp,B=A?.boostAt!=null?"hit":A&&uf(A.progress)?"open":null;if(U&&l!==B&&(B==="hit"?(b("trampoline",.43,1.42),b("coin",.38,1.18,0,.07)):B==="open"&&b("charge",.42,1.24)),l=B,!U){f=s.events.length,u=s.combo,E();return}if(F==="charging"){const V=Math.floor(zn(D)*10);V!==m&&(b("charge",.2+.14*zn(D),.71+.81*zn(D)),V===10&&b("coin",.27,1.33),m=V)}else m=-1;for(z&&(b("dive",.5+.2*s.power,1.35-.2*s.power),b("bounce",.24,1.9)),F==="flight"&&!s.done?y():(a||o)&&(_(a),_(o),a=o=null);f<s.events.length;f++){const V=s.events[f];M(V),u=V.combo}}function I(){v=!0,E()}return{update:P,pause:E,dispose:I}}const xf="180",Xm=0,hu=1,qm=2,Id=1,Nd=2,di=3,Yn=0,Gt=1,wt=2,xi=0,Ws=1,ol=2,du=3,pu=4,$m=5,as=100,Km=101,Ym=102,Jm=103,Zm=104,Qm=200,e0=201,t0=202,n0=203,cl=204,ll=205,i0=206,s0=207,r0=208,a0=209,o0=210,c0=211,l0=212,f0=213,u0=214,fl=0,ul=1,hl=2,Ys=3,dl=4,pl=5,ml=6,gl=7,Ud=0,h0=1,d0=2,Fi=0,kd=1,Fd=2,Od=3,zd=4,Bd=5,Hd=6,_f=7,mu="attached",p0="detached",Gd=300,Js=301,Zs=302,vl=303,bl=304,Ho=306,zi=1e3,Ui=1001,Po=1002,Zt=1003,Vd=1004,Pr=1005,jt=1006,bo=1007,Wn=1008,m0=1008,kn=1009,Wd=1010,jd=1011,qr=1012,yf=1013,Bi=1014,Nn=1015,Un=1016,Mf=1017,wf=1018,$r=1020,Xd=35902,qd=35899,$d=1021,Kd=1022,dn=1023,Kr=1026,Yr=1027,Go=1028,Sf=1029,Yd=1030,Ef=1031,Tf=1033,xo=33776,_o=33777,yo=33778,Mo=33779,xl=35840,_l=35841,yl=35842,Ml=35843,wl=36196,Sl=37492,El=37496,Tl=37808,Al=37809,Rl=37810,Cl=37811,Pl=37812,Ll=37813,Dl=37814,Il=37815,Nl=37816,Ul=37817,kl=37818,Fl=37819,Ol=37820,zl=37821,Bl=36492,Hl=36494,Gl=36495,Vl=36283,Wl=36284,jl=36285,Xl=36286,Jr=2300,Zr=2301,Qo=2302,gu=2400,vu=2401,bu=2402,g0=2500,v0=0,Jd=1,ql=2,b0=3200,x0=3201,Zd=0,_0=1,gi="",Lt="srgb",Qt="srgb-linear",Lo="linear",lt="srgb",bs=7680,xu=519,y0=512,M0=513,w0=514,Qd=515,S0=516,E0=517,T0=518,A0=519,$l=35044,Qr=35048,_u="300 es",jn=2e3,Do=2001;class lr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let yu=1234567;const Fr=Math.PI/180,Qs=180/Math.PI;function Sn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function Af(i,e){return(i%e+e)%e}function R0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function C0(i,e,t){return i!==e?(t-i)/(e-i):0}function Or(i,e,t){return(1-t)*i+t*e}function P0(i,e,t,n){return Or(i,e,1-Math.exp(-t*n))}function L0(i,e=1){return e-Math.abs(Af(i,e*2)-e)}function D0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function I0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function N0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function U0(i,e){return i+Math.random()*(e-i)}function k0(i){return i*(.5-Math.random())}function F0(i){i!==void 0&&(yu=i);let e=yu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function O0(i){return i*Fr}function z0(i){return i*Qs}function B0(i){return(i&i-1)===0&&i!==0}function H0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function G0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function V0(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),f=a((e+n)/2),u=r((e-n)/2),h=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*f,c*u,c*h,o*l);break;case"YZY":i.set(c*h,o*f,c*u,o*l);break;case"ZXZ":i.set(c*u,c*h,o*f,o*l);break;case"XZX":i.set(o*f,c*m,c*d,o*l);break;case"YXY":i.set(c*d,o*f,c*m,o*l);break;case"ZYZ":i.set(c*m,c*d,o*f,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Dn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Zn={DEG2RAD:Fr,RAD2DEG:Qs,generateUUID:Sn,clamp:tt,euclideanModulo:Af,mapLinear:R0,inverseLerp:C0,lerp:Or,damp:P0,pingpong:L0,smoothstep:D0,smootherstep:I0,randInt:N0,randFloat:U0,randFloatSpread:k0,seededRandom:F0,degToRad:O0,radToDeg:z0,isPowerOfTwo:B0,ceilPowerOfTwo:H0,floorPowerOfTwo:G0,setQuaternionFromProperEuler:V0,normalize:ft,denormalize:Dn};class le{constructor(e=0,t=0){le.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Fn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],f=n[s+2],u=n[s+3];const h=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u;return}if(o===1){e[t+0]=h,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(u!==v||c!==h||l!==d||f!==m){let g=1-o;const p=c*h+l*d+f*m+u*v,x=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const E=Math.sqrt(b),T=Math.atan2(E,p*x);g=Math.sin(g*T)/E,o=Math.sin(o*T)/E}const _=o*x;if(c=c*g+h*_,l=l*g+d*_,f=f*g+m*_,u=u*g+v*_,g===1-o){const E=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=E,l*=E,f*=E,u*=E}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],f=n[s+3],u=r[a],h=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+f*u+c*d-l*h,e[t+1]=c*m+f*h+l*u-o*d,e[t+2]=l*m+f*d+o*h-c*u,e[t+3]=f*m-o*u-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),f=o(s/2),u=o(r/2),h=c(n/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=h*f*u+l*d*m,this._y=l*d*u-h*f*m,this._z=l*f*m+h*d*u,this._w=l*f*u-h*d*m;break;case"YXZ":this._x=h*f*u+l*d*m,this._y=l*d*u-h*f*m,this._z=l*f*m-h*d*u,this._w=l*f*u+h*d*m;break;case"ZXY":this._x=h*f*u-l*d*m,this._y=l*d*u+h*f*m,this._z=l*f*m+h*d*u,this._w=l*f*u-h*d*m;break;case"ZYX":this._x=h*f*u-l*d*m,this._y=l*d*u+h*f*m,this._z=l*f*m-h*d*u,this._w=l*f*u+h*d*m;break;case"YZX":this._x=h*f*u+l*d*m,this._y=l*d*u+h*f*m,this._z=l*f*m-h*d*u,this._w=l*f*u-h*d*m;break;case"XZY":this._x=h*f*u-l*d*m,this._y=l*d*u-h*f*m,this._z=l*f*m+h*d*u,this._w=l*f*u+h*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],f=t[6],u=t[10],h=n+o+u;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(f-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+f)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-n*l,this._z=r*f+a*l+n*c-s*o,this._w=a*f-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,o),u=Math.sin((1-t)*f)/l,h=Math.sin(t*f)/l;return this._w=a*u+this._w*h,this._x=n*u+this._x*h,this._y=s*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,t=0,n=0){k.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),f=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*f,this.y=n+c*f+o*l-r*u,this.z=s+c*u+r*f-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ec.copy(this).projectOnVector(e),this.sub(ec)}reflect(e){return this.sub(ec.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ec=new k,Mu=new Fn;class et{constructor(e,t,n,s,r,a,o,c,l){et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],f=n[4],u=n[7],h=n[2],d=n[5],m=n[8],v=s[0],g=s[3],p=s[6],x=s[1],b=s[4],_=s[7],E=s[2],T=s[5],R=s[8];return r[0]=a*v+o*x+c*E,r[3]=a*g+o*b+c*T,r[6]=a*p+o*_+c*R,r[1]=l*v+f*x+u*E,r[4]=l*g+f*b+u*T,r[7]=l*p+f*_+u*R,r[2]=h*v+d*x+m*E,r[5]=h*g+d*b+m*T,r[8]=h*p+d*_+m*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8];return t*a*f-t*o*l-n*r*f+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],u=f*a-o*l,h=o*c-f*r,d=l*r-a*c,m=t*u+n*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=u*v,e[1]=(s*l-f*n)*v,e[2]=(o*n-s*a)*v,e[3]=h*v,e[4]=(f*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(tc.makeScale(e,t)),this}rotate(e){return this.premultiply(tc.makeRotation(-e)),this}translate(e,t){return this.premultiply(tc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const tc=new et;function ep(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function W0(){const i=ea("canvas");return i.style.display="block",i}const wu={};function ta(i){i in wu||(wu[i]=!0,console.warn(i))}function j0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Su=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eu=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function X0(){const i={enabled:!0,workingColorSpace:Qt,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===lt&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===lt&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?Lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ta("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ta("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qt]:{primaries:e,whitePoint:n,transfer:Lo,toXYZ:Su,fromXYZ:Eu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:Su,fromXYZ:Eu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),i}const rt=X0();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let xs;class q0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xs===void 0&&(xs=ea("canvas")),xs.width=e.width,xs.height=e.height;const s=xs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ea("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_i(t[n]/255)*255):t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $0=0;class Rf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Sn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(nc(s[a].image)):r.push(nc(s[a]))}else r=nc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function nc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?q0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let K0=0;const ic=new k;class Dt extends lr{constructor(e=Dt.DEFAULT_IMAGE,t=Dt.DEFAULT_MAPPING,n=Ui,s=Ui,r=jt,a=Wn,o=dn,c=kn,l=Dt.DEFAULT_ANISOTROPY,f=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Sn(),this.name="",this.source=new Rf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ic).x}get height(){return this.source.getSize(ic).y}get depth(){return this.source.getSize(ic).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zi:e.x=e.x-Math.floor(e.x);break;case Ui:e.x=e.x<0?0:1;break;case Po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zi:e.y=e.y-Math.floor(e.y);break;case Ui:e.y=e.y<0?0:1;break;case Po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=Gd;Dt.DEFAULT_ANISOTROPY=1;class at{constructor(e=0,t=0,n=0,s=1){at.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],f=c[4],u=c[8],h=c[1],d=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(f-h)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,_=(d+1)/2,E=(p+1)/2,T=(f+h)/4,R=(u+v)/4,S=(m+g)/4;return b>_&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=R/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=R/r,s=S/r),this.set(n,s,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(h-f)*(h-f));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-v)/x,this.z=(h-f)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Y0 extends lr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Dt(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Rf(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mn extends Y0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Cf extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class J0 extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wi{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Tn):Tn.fromBufferAttribute(r,a),Tn.applyMatrix4(e.matrixWorld),this.expandByPoint(Tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sa.copy(n.boundingBox)),Sa.applyMatrix4(e.matrixWorld),this.union(Sa)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Tn),Tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gr),Ea.subVectors(this.max,gr),_s.subVectors(e.a,gr),ys.subVectors(e.b,gr),Ms.subVectors(e.c,gr),Ti.subVectors(ys,_s),Ai.subVectors(Ms,ys),Wi.subVectors(_s,Ms);let t=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Wi.z,Wi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Wi.z,0,-Wi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Wi.y,Wi.x,0];return!sc(t,_s,ys,Ms,Ea)||(t=[1,0,0,0,1,0,0,0,1],!sc(t,_s,ys,Ms,Ea))?!1:(Ta.crossVectors(Ti,Ai),t=[Ta.x,Ta.y,Ta.z],sc(t,_s,ys,Ms,Ea))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const si=[new k,new k,new k,new k,new k,new k,new k,new k],Tn=new k,Sa=new wi,_s=new k,ys=new k,Ms=new k,Ti=new k,Ai=new k,Wi=new k,gr=new k,Ea=new k,Ta=new k,ji=new k;function sc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ji.fromArray(i,r);const o=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),c=e.dot(ji),l=t.dot(ji),f=n.dot(ji);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}const Z0=new wi,vr=new k,rc=new k;class Qn{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Z0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vr.subVectors(e,this.center);const t=vr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(vr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vr.copy(e.center).add(rc)),this.expandByPoint(vr.copy(e.center).sub(rc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ri=new k,ac=new k,Aa=new k,Ri=new k,oc=new k,Ra=new k,cc=new k;class Vo{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ac.copy(e).add(t).multiplyScalar(.5),Aa.copy(t).sub(e).normalize(),Ri.copy(this.origin).sub(ac);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Aa),o=Ri.dot(this.direction),c=-Ri.dot(Aa),l=Ri.lengthSq(),f=Math.abs(1-a*a);let u,h,d,m;if(f>0)if(u=a*c-o,h=a*o-c,m=r*f,u>=0)if(h>=-m)if(h<=m){const v=1/f;u*=v,h*=v,d=u*(u+a*h+2*o)+h*(a*u+h+2*c)+l}else h=r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;else h=-r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;else h<=-m?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+h*(h+2*c)+l):h<=m?(u=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+h*(h+2*c)+l);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ac).addScaledVector(Aa,h),d}intersectSphere(e,t){ri.subVectors(e.center,this.origin);const n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),f>=0?(r=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(r=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-h.z)*u,c=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,c=(e.min.z-h.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,s,r){oc.subVectors(t,e),Ra.subVectors(n,e),cc.crossVectors(oc,Ra);let a=this.direction.dot(cc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ri.subVectors(this.origin,e);const c=o*this.direction.dot(Ra.crossVectors(Ri,Ra));if(c<0)return null;const l=o*this.direction.dot(oc.cross(Ri));if(l<0||c+l>a)return null;const f=-o*Ri.dot(cc);return f<0?null:this.at(f/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ze{constructor(e,t,n,s,r,a,o,c,l,f,u,h,d,m,v,g){Ze.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,f,u,h,d,m,v,g)}set(e,t,n,s,r,a,o,c,l,f,u,h,d,m,v,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=f,p[10]=u,p[14]=h,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ze().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/ws.setFromMatrixColumn(e,0).length(),r=1/ws.setFromMatrixColumn(e,1).length(),a=1/ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const h=a*f,d=a*u,m=o*f,v=o*u;t[0]=c*f,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=h-v*l,t[9]=-o*c,t[2]=v-h*l,t[6]=m+d*l,t[10]=a*c}else if(e.order==="YXZ"){const h=c*f,d=c*u,m=l*f,v=l*u;t[0]=h+v*o,t[4]=m*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*f,t[9]=-o,t[2]=d*o-m,t[6]=v+h*o,t[10]=a*c}else if(e.order==="ZXY"){const h=c*f,d=c*u,m=l*f,v=l*u;t[0]=h-v*o,t[4]=-a*u,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*f,t[9]=v-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const h=a*f,d=a*u,m=o*f,v=o*u;t[0]=c*f,t[4]=m*l-d,t[8]=h*l+v,t[1]=c*u,t[5]=v*l+h,t[9]=d*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const h=a*c,d=a*l,m=o*c,v=o*l;t[0]=c*f,t[4]=v-h*u,t[8]=m*u+d,t[1]=u,t[5]=a*f,t[9]=-o*f,t[2]=-l*f,t[6]=d*u+m,t[10]=h-v*u}else if(e.order==="XZY"){const h=a*c,d=a*l,m=o*c,v=o*l;t[0]=c*f,t[4]=-u,t[8]=l*f,t[1]=h*u+v,t[5]=a*f,t[9]=d*u-m,t[2]=m*u-d,t[6]=o*f,t[10]=v*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Q0,e,eg)}lookAt(e,t,n){const s=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),Ci.crossVectors(n,ln),Ci.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),Ci.crossVectors(n,ln)),Ci.normalize(),Ca.crossVectors(ln,Ci),s[0]=Ci.x,s[4]=Ca.x,s[8]=ln.x,s[1]=Ci.y,s[5]=Ca.y,s[9]=ln.y,s[2]=Ci.z,s[6]=Ca.z,s[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],f=n[1],u=n[5],h=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],x=n[3],b=n[7],_=n[11],E=n[15],T=s[0],R=s[4],S=s[8],M=s[12],y=s[1],P=s[5],I=s[9],O=s[13],F=s[2],D=s[6],U=s[10],z=s[14],A=s[3],B=s[7],V=s[11],W=s[15];return r[0]=a*T+o*y+c*F+l*A,r[4]=a*R+o*P+c*D+l*B,r[8]=a*S+o*I+c*U+l*V,r[12]=a*M+o*O+c*z+l*W,r[1]=f*T+u*y+h*F+d*A,r[5]=f*R+u*P+h*D+d*B,r[9]=f*S+u*I+h*U+d*V,r[13]=f*M+u*O+h*z+d*W,r[2]=m*T+v*y+g*F+p*A,r[6]=m*R+v*P+g*D+p*B,r[10]=m*S+v*I+g*U+p*V,r[14]=m*M+v*O+g*z+p*W,r[3]=x*T+b*y+_*F+E*A,r[7]=x*R+b*P+_*D+E*B,r[11]=x*S+b*I+_*U+E*V,r[15]=x*M+b*O+_*z+E*W,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],f=e[2],u=e[6],h=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+r*c*u-s*l*u-r*o*h+n*l*h+s*o*d-n*c*d)+v*(+t*c*d-t*l*h+r*a*h-s*a*d+s*l*f-r*c*f)+g*(+t*l*u-t*o*d-r*a*u+n*a*d+r*o*f-n*l*f)+p*(-s*o*f-t*c*u+t*o*h+s*a*u-n*a*h+n*c*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],u=e[9],h=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],x=u*g*l-v*h*l+v*c*d-o*g*d-u*c*p+o*h*p,b=m*h*l-f*g*l-m*c*d+a*g*d+f*c*p-a*h*p,_=f*v*l-m*u*l+m*o*d-a*v*d-f*o*p+a*u*p,E=m*u*c-f*v*c-m*o*h+a*v*h+f*o*g-a*u*g,T=t*x+n*b+s*_+r*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/T;return e[0]=x*R,e[1]=(v*h*r-u*g*r-v*s*d+n*g*d+u*s*p-n*h*p)*R,e[2]=(o*g*r-v*c*r+v*s*l-n*g*l-o*s*p+n*c*p)*R,e[3]=(u*c*r-o*h*r-u*s*l+n*h*l+o*s*d-n*c*d)*R,e[4]=b*R,e[5]=(f*g*r-m*h*r+m*s*d-t*g*d-f*s*p+t*h*p)*R,e[6]=(m*c*r-a*g*r-m*s*l+t*g*l+a*s*p-t*c*p)*R,e[7]=(a*h*r-f*c*r+f*s*l-t*h*l-a*s*d+t*c*d)*R,e[8]=_*R,e[9]=(m*u*r-f*v*r-m*n*d+t*v*d+f*n*p-t*u*p)*R,e[10]=(a*v*r-m*o*r+m*n*l-t*v*l-a*n*p+t*o*p)*R,e[11]=(f*o*r-a*u*r-f*n*l+t*u*l+a*n*d-t*o*d)*R,e[12]=E*R,e[13]=(f*v*s-m*u*s+m*n*h-t*v*h-f*n*g+t*u*g)*R,e[14]=(m*o*s-a*v*s-m*n*c+t*v*c+a*n*g-t*o*g)*R,e[15]=(a*u*s-f*o*s+f*n*c-t*u*c-a*n*h+t*o*h)*R,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,f=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+n,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,f=a+a,u=o+o,h=r*l,d=r*f,m=r*u,v=a*f,g=a*u,p=o*u,x=c*l,b=c*f,_=c*u,E=n.x,T=n.y,R=n.z;return s[0]=(1-(v+p))*E,s[1]=(d+_)*E,s[2]=(m-b)*E,s[3]=0,s[4]=(d-_)*T,s[5]=(1-(h+p))*T,s[6]=(g+x)*T,s[7]=0,s[8]=(m+b)*R,s[9]=(g-x)*R,s[10]=(1-(h+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=ws.set(s[0],s[1],s[2]).length();const a=ws.set(s[4],s[5],s[6]).length(),o=ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],An.copy(this);const l=1/r,f=1/a,u=1/o;return An.elements[0]*=l,An.elements[1]*=l,An.elements[2]*=l,An.elements[4]*=f,An.elements[5]*=f,An.elements[6]*=f,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,t.setFromRotationMatrix(An),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=jn,c=!1){const l=this.elements,f=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s);let m,v;if(c)m=r/(a-r),v=a*r/(a-r);else if(o===jn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Do)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=jn,c=!1){const l=this.elements,f=2/(t-e),u=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s);let m,v;if(c)m=1/(a-r),v=a/(a-r);else if(o===jn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Do)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ws=new k,An=new Ze,Q0=new k(0,0,0),eg=new k(1,1,1),Ci=new k,Ca=new k,ln=new k,Tu=new Ze,Au=new Fn;class Jn{constructor(e=0,t=0,n=0,s=Jn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Au.setFromEuler(this),this.setFromQuaternion(Au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Jn.DEFAULT_ORDER="XYZ";class tp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let tg=0;const Ru=new k,Ss=new Fn,ai=new Ze,Pa=new k,br=new k,ng=new k,ig=new Fn,Cu=new k(1,0,0),Pu=new k(0,1,0),Lu=new k(0,0,1),Du={type:"added"},sg={type:"removed"},Es={type:"childadded",child:null},lc={type:"childremoved",child:null};class xt extends lr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=Sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xt.DEFAULT_UP.clone();const e=new k,t=new Jn,n=new Fn,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new et}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.premultiply(Ss),this}rotateX(e){return this.rotateOnAxis(Cu,e)}rotateY(e){return this.rotateOnAxis(Pu,e)}rotateZ(e){return this.rotateOnAxis(Lu,e)}translateOnAxis(e,t){return Ru.copy(e).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cu,e)}translateY(e){return this.translateOnAxis(Pu,e)}translateZ(e){return this.translateOnAxis(Lu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pa.copy(e):Pa.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(br,Pa,this.up):ai.lookAt(Pa,br,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(ai),this.quaternion.premultiply(Ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Du),Es.child=e,this.dispatchEvent(Es),Es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sg),lc.child=e,this.dispatchEvent(lc),lc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Du),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,e,ng),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,ig,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),f=a(e.images),u=a(e.shapes),h=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const c=[];for(const l in o){const f=o[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}xt.DEFAULT_UP=new k(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Rn=new k,oi=new k,fc=new k,ci=new k,Ts=new k,As=new k,Iu=new k,uc=new k,hc=new k,dc=new k,pc=new at,mc=new at,gc=new at;class In{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Rn.subVectors(e,t),s.cross(Rn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Rn.subVectors(s,t),oi.subVectors(n,t),fc.subVectors(e,t);const a=Rn.dot(Rn),o=Rn.dot(oi),c=Rn.dot(fc),l=oi.dot(oi),f=oi.dot(fc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const h=1/u,d=(l*c-o*f)*h,m=(a*f-o*c)*h;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ci.x),c.addScaledVector(a,ci.y),c.addScaledVector(o,ci.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return pc.setScalar(0),mc.setScalar(0),gc.setScalar(0),pc.fromBufferAttribute(e,t),mc.fromBufferAttribute(e,n),gc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(pc,r.x),a.addScaledVector(mc,r.y),a.addScaledVector(gc,r.z),a}static isFrontFacing(e,t,n,s){return Rn.subVectors(n,t),oi.subVectors(e,t),Rn.cross(oi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Rn.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return In.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return In.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return In.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return In.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return In.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Ts.subVectors(s,n),As.subVectors(r,n),uc.subVectors(e,n);const c=Ts.dot(uc),l=As.dot(uc);if(c<=0&&l<=0)return t.copy(n);hc.subVectors(e,s);const f=Ts.dot(hc),u=As.dot(hc);if(f>=0&&u<=f)return t.copy(s);const h=c*u-f*l;if(h<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(n).addScaledVector(Ts,a);dc.subVectors(e,r);const d=Ts.dot(dc),m=As.dot(dc);if(m>=0&&d<=m)return t.copy(r);const v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(As,o);const g=f*m-d*u;if(g<=0&&u-f>=0&&d-m>=0)return Iu.subVectors(r,s),o=(u-f)/(u-f+(d-m)),t.copy(s).addScaledVector(Iu,o);const p=1/(g+v+h);return a=v*p,o=h*p,t.copy(n).addScaledVector(Ts,a).addScaledVector(As,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},La={h:0,s:0,l:0};function vc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class xe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=Af(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=vc(a,r,e+1/3),this.g=vc(a,r,e),this.b=vc(a,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){const n=np[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return rt.workingToColorSpace(Wt.copy(this),e),Math.round(tt(Wt.r*255,0,255))*65536+Math.round(tt(Wt.g*255,0,255))*256+Math.round(tt(Wt.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(Wt.copy(this),t);const n=Wt.r,s=Wt.g,r=Wt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const f=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=f<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=Lt){rt.workingToColorSpace(Wt.copy(this),e);const t=Wt.r,n=Wt.g,s=Wt.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(La);const n=Or(Pi.h,La.h,t),s=Or(Pi.s,La.s,t),r=Or(Pi.l,La.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wt=new xe;xe.NAMES=np;let rg=0;class qn extends lr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Sn(),this.name="",this.type="Material",this.blending=Ws,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cl,this.blendDst=ll,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ws&&(n.blending=this.blending),this.side!==Yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==cl&&(n.blendSrc=this.blendSrc),this.blendDst!==ll&&(n.blendDst=this.blendDst),this.blendEquation!==as&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class It extends qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Ud,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pt=new k,Da=new le;let ag=0;class Tt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ag++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$l,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Da.fromBufferAttribute(this,t),Da.applyMatrix3(e),this.setXY(t,Da.x,Da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$l&&(e.usage=this.usage),e}}class ip extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class sp extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Xe extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let og=0;const _n=new Ze,bc=new xt,Rs=new k,fn=new wi,xr=new wi,kt=new k;class ht extends lr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Sn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ep(e)?sp:ip)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return bc.lookAt(e),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xe(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];xr.setFromBufferAttribute(o),this.morphTargetsRelative?(kt.addVectors(fn.min,xr.min),fn.expandByPoint(kt),kt.addVectors(fn.max,xr.max),fn.expandByPoint(kt)):(fn.expandByPoint(xr.min),fn.expandByPoint(xr.max))}fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(kt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)kt.fromBufferAttribute(o,l),c&&(Rs.fromBufferAttribute(e,l),kt.add(Rs)),s=Math.max(s,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let S=0;S<n.count;S++)o[S]=new k,c[S]=new k;const l=new k,f=new k,u=new k,h=new le,d=new le,m=new le,v=new k,g=new k;function p(S,M,y){l.fromBufferAttribute(n,S),f.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),h.fromBufferAttribute(r,S),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,y),f.sub(l),u.sub(l),d.sub(h),m.sub(h);const P=1/(d.x*m.y-m.x*d.y);isFinite(P)&&(v.copy(f).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(P),g.copy(u).multiplyScalar(d.x).addScaledVector(f,-m.x).multiplyScalar(P),o[S].add(v),o[M].add(v),o[y].add(v),c[S].add(g),c[M].add(g),c[y].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let S=0,M=x.length;S<M;++S){const y=x[S],P=y.start,I=y.count;for(let O=P,F=P+I;O<F;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const b=new k,_=new k,E=new k,T=new k;function R(S){E.fromBufferAttribute(s,S),T.copy(E);const M=o[S];b.copy(M),b.sub(E.multiplyScalar(E.dot(M))).normalize(),_.crossVectors(T,M);const P=_.dot(c[S])<0?-1:1;a.setXYZW(S,b.x,b.y,b.z,P)}for(let S=0,M=x.length;S<M;++S){const y=x[S],P=y.start,I=y.count;for(let O=P,F=P+I;O<F;O+=3)R(e.getX(O+0)),R(e.getX(O+1)),R(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);const s=new k,r=new k,a=new k,o=new k,c=new k,l=new k,f=new k,u=new k;if(e)for(let h=0,d=e.count;h<d;h+=3){const m=e.getX(h+0),v=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),o.add(f),c.add(f),l.add(f),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(o,c){const l=o.array,f=o.itemSize,u=o.normalized,h=new l.constructor(c.length*f);let d=0,m=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*f;for(let p=0;p<f;p++)h[m++]=l[d++]}return new Tt(h,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ht,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let f=0,u=l.length;f<u;f++){const h=l[f],d=e(h,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let u=0,h=l.length;u<h;u++){const d=l[u];f.push(d.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const f=s[l];this.setAttribute(l,f.clone(t))}const r=e.morphAttributes;for(const l in r){const f=[],u=r[l];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,f=a.length;l<f;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nu=new Ze,Xi=new Vo,Ia=new Qn,Uu=new k,Na=new k,Ua=new k,ka=new k,xc=new k,Fa=new k,ku=new k,Oa=new k;class Je extends xt{constructor(e=new ht,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Fa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const f=o[c],u=r[c];f!==0&&(xc.fromBufferAttribute(u,e),a?Fa.addScaledVector(xc,f):Fa.addScaledVector(xc.sub(t),f))}t.add(Fa)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(Ia.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Ia,Uu)===null||Xi.origin.distanceToSquared(Uu)>(e.far-e.near)**2))&&(Nu.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(Nu),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=h.length;m<v;m++){const g=h[m],p=a[g.materialIndex],x=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let _=x,E=b;_<E;_+=3){const T=o.getX(_),R=o.getX(_+1),S=o.getX(_+2);s=za(this,p,e,n,l,f,u,T,R,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const x=o.getX(g),b=o.getX(g+1),_=o.getX(g+2);s=za(this,a,e,n,l,f,u,x,b,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=h.length;m<v;m++){const g=h[m],p=a[g.materialIndex],x=Math.max(g.start,d.start),b=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=x,E=b;_<E;_+=3){const T=_,R=_+1,S=_+2;s=za(this,p,e,n,l,f,u,T,R,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const x=g,b=g+1,_=g+2;s=za(this,a,e,n,l,f,u,x,b,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function cg(i,e,t,n,s,r,a,o){let c;if(e.side===Gt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Yn,o),c===null)return null;Oa.copy(o),Oa.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Oa);return l<t.near||l>t.far?null:{distance:l,point:Oa.clone(),object:i}}function za(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Na),i.getVertexPosition(c,Ua),i.getVertexPosition(l,ka);const f=cg(i,e,t,n,Na,Ua,ka,ku);if(f){const u=new k;In.getBarycoord(ku,Na,Ua,ka,u),s&&(f.uv=In.getInterpolatedAttribute(s,o,c,l,u,new le)),r&&(f.uv1=In.getInterpolatedAttribute(r,o,c,l,u,new le)),a&&(f.normal=In.getInterpolatedAttribute(a,o,c,l,u,new k),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new k,materialIndex:0};In.getNormal(Na,Ua,ka,h.normal),f.face=h,f.barycoord=u}return f}class ua extends ht{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],f=[],u=[];let h=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(u,2));function m(v,g,p,x,b,_,E,T,R,S,M){const y=_/R,P=E/S,I=_/2,O=E/2,F=T/2,D=R+1,U=S+1;let z=0,A=0;const B=new k;for(let V=0;V<U;V++){const W=V*P-O;for(let J=0;J<D;J++){const X=J*y-I;B[v]=X*x,B[g]=W*b,B[p]=F,l.push(B.x,B.y,B.z),B[v]=0,B[g]=0,B[p]=T>0?1:-1,f.push(B.x,B.y,B.z),u.push(J/R),u.push(1-V/S),z+=1}}for(let V=0;V<S;V++)for(let W=0;W<R;W++){const J=h+W+D*V,X=h+W+D*(V+1),Z=h+(W+1)+D*(V+1),he=h+(W+1)+D*V;c.push(J,X,he),c.push(X,Z,he),A+=6}o.addGroup(d,A,M),d+=A,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ua(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function er(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Kt(i){const e={};for(let t=0;t<i.length;t++){const n=er(i[t]);for(const s in n)e[s]=n[s]}return e}function lg(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function rp(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}const na={clone:er,merge:Kt};var fg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vt extends qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fg,this.fragmentShader=ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=lg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class ap extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Li=new k,Fu=new le,Ou=new le;class Jt extends ap{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qs*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,Fu,Ou),t.subVectors(Ou,Fu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Fr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Cs=-90,Ps=1;class hg extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Jt(Cs,Ps,e,t);s.layers=this.layers,this.add(s);const r=new Jt(Cs,Ps,e,t);r.layers=this.layers,this.add(r);const a=new Jt(Cs,Ps,e,t);a.layers=this.layers,this.add(a);const o=new Jt(Cs,Ps,e,t);o.layers=this.layers,this.add(o);const c=new Jt(Cs,Ps,e,t);c.layers=this.layers,this.add(c);const l=new Jt(Cs,Ps,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Do)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,f),e.setRenderTarget(u,h,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class op extends Dt{constructor(e=[],t=Js,n,s,r,a,o,c,l,f){super(e,t,n,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class dg extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new op(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ua(5,5,5),r=new vt({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:xi});r.uniforms.tEquirect.value=t;const a=new Je(s,r),o=t.minFilter;return t.minFilter===Wn&&(t.minFilter=jt),new hg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class zt extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pg={type:"move"};class _c{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&h>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Pf{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new xe(e),this.near=t,this.far=n}clone(){return new Pf(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class cp extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class mg{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=$l,this.updateRanges=[],this.version=0,this.uuid=Sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const qt=new k;class Lf{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Dn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Dn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Dn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Dn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Lf(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const zu=new k,Bu=new at,Hu=new at,gg=new k,Gu=new Ze,Ba=new k,yc=new Qn,Vu=new Ze,Mc=new Vo;class vg extends Je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=mu,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ba),this.boundingBox.expandByPoint(Ba)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ba),this.boundingSphere.expandByPoint(Ba)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yc.copy(this.boundingSphere),yc.applyMatrix4(s),e.ray.intersectsSphere(yc)!==!1&&(Vu.copy(s).invert(),Mc.copy(e.ray).applyMatrix4(Vu),!(this.boundingBox!==null&&Mc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Mc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===mu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===p0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Bu.fromBufferAttribute(s.attributes.skinIndex,e),Hu.fromBufferAttribute(s.attributes.skinWeight,e),zu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=Hu.getComponent(r);if(a!==0){const o=Bu.getComponent(r);Gu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(gg.copy(zu).applyMatrix4(Gu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class lp extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Df extends Dt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Zt,f=Zt,u,h){super(null,a,o,c,l,f,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Wu=new Ze,bg=new Ze;class If{constructor(e=[],t=[]){this.uuid=Sn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:bg;Wu.multiplyMatrices(o,t[r]),Wu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new If(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Df(t,e,e,dn,Nn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new lp),this.bones.push(a),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Hi extends Tt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ls=new Ze,ju=new Ze,Ha=[],Xu=new wi,xg=new Ze,_r=new Je,yr=new Qn;class ia extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),Xu.copy(e.boundingBox).applyMatrix4(Ls),this.boundingBox.union(Xu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),yr.copy(e.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(_r.geometry=this.geometry,_r.material=this.material,_r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(n),e.ray.intersectsSphere(yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),ju.multiplyMatrices(n,Ls),_r.matrixWorld=ju,_r.raycast(e,Ha);for(let a=0,o=Ha.length;a<o;a++){const c=Ha[a];c.instanceId=r,c.object=this,t.push(c)}Ha.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Df(new Float32Array(s*this.count),s,this.count,Go,Nn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const wc=new k,_g=new k,yg=new et;class ns{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=wc.subVectors(n,t).cross(_g.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(wc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||yg.getNormalMatrix(e),s=this.coplanarPoint(wc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qi=new Qn,Mg=new le(.5,.5),Ga=new k;class Nf{constructor(e=new ns,t=new ns,n=new ns,s=new ns,r=new ns,a=new ns){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],u=r[5],h=r[6],d=r[7],m=r[8],v=r[9],g=r[10],p=r[11],x=r[12],b=r[13],_=r[14],E=r[15];if(s[0].setComponents(l-a,d-f,p-m,E-x).normalize(),s[1].setComponents(l+a,d+f,p+m,E+x).normalize(),s[2].setComponents(l+o,d+u,p+v,E+b).normalize(),s[3].setComponents(l-o,d-u,p-v,E-b).normalize(),n)s[4].setComponents(c,h,g,_).normalize(),s[5].setComponents(l-c,d-h,p-g,E-_).normalize();else if(s[4].setComponents(l-c,d-h,p-g,E-_).normalize(),t===jn)s[5].setComponents(l+c,d+h,p+g,E+_).normalize();else if(t===Do)s[5].setComponents(c,h,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);const t=Mg.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ga.x=s.normal.x>0?e.max.x:e.min.x,Ga.y=s.normal.y>0?e.max.y:e.min.y,Ga.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class fp extends qn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Io=new k,No=new k,qu=new Ze,Mr=new Vo,Va=new Qn,Sc=new k,$u=new k;class Uf extends xt{constructor(e=new ht,t=new fp){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Io.fromBufferAttribute(t,s-1),No.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Io.distanceTo(No);e.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(s),Va.radius+=r,e.ray.intersectsSphere(Va)===!1)return;qu.copy(s).invert(),Mr.copy(e.ray).applyMatrix4(qu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){const d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=l){const p=f.getX(v),x=f.getX(v+1),b=Wa(this,e,Mr,c,p,x,v);b&&t.push(b)}if(this.isLineLoop){const v=f.getX(m-1),g=f.getX(d),p=Wa(this,e,Mr,c,v,g,m-1);p&&t.push(p)}}else{const d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=l){const p=Wa(this,e,Mr,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=Wa(this,e,Mr,c,m-1,d,m-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Wa(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(Io.fromBufferAttribute(o,s),No.fromBufferAttribute(o,r),t.distanceSqToSegment(Io,No,Sc,$u)>n)return;Sc.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Sc);if(!(l<e.near||l>e.far))return{distance:l,point:$u.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Ku=new k,Yu=new k;class up extends Uf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ku.fromBufferAttribute(t,s),Yu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ku.distanceTo(Yu);e.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class wg extends Uf{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class hp extends qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ju=new Ze,Kl=new Vo,ja=new Qn,Xa=new k;class Sg extends xt{constructor(e=new ht,t=new hp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(s),ja.radius+=r,e.ray.intersectsSphere(ja)===!1)return;Ju.copy(s).invert(),Kl.copy(e.ray).applyMatrix4(Ju);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const h=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=h,v=d;m<v;m++){const g=l.getX(m);Xa.fromBufferAttribute(u,g),Zu(Xa,g,c,s,e,t,this)}}else{const h=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=h,v=d;m<v;m++)Xa.fromBufferAttribute(u,m),Zu(Xa,m,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Zu(i,e,t,n,s,r,a){const o=Kl.distanceSqToPoint(i);if(o<t){const c=new k;Kl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class dp extends Dt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class kf extends Dt{constructor(e,t,n=Bi,s,r,a,o=Zt,c=Zt,l,f=Kr,u=1){if(f!==Kr&&f!==Yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,s,r,a,o,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class pp extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ff extends ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new k,f=new le;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){const d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),f.x=(a[h]/e+1)/2,f.y=(a[h+1]/e+1)/2,c.push(f.x,f.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(o,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ff(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class sa extends ht{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const f=[],u=[],h=[],d=[];let m=0;const v=[],g=n/2;let p=0;x(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(d,2));function x(){const _=new k,E=new k;let T=0;const R=(t-e)/n;for(let S=0;S<=r;S++){const M=[],y=S/r,P=y*(t-e)+e;for(let I=0;I<=s;I++){const O=I/s,F=O*c+o,D=Math.sin(F),U=Math.cos(F);E.x=P*D,E.y=-y*n+g,E.z=P*U,u.push(E.x,E.y,E.z),_.set(D,R,U).normalize(),h.push(_.x,_.y,_.z),d.push(O,1-y),M.push(m++)}v.push(M)}for(let S=0;S<s;S++)for(let M=0;M<r;M++){const y=v[M][S],P=v[M+1][S],I=v[M+1][S+1],O=v[M][S+1];(e>0||M!==0)&&(f.push(y,P,O),T+=3),(t>0||M!==r-1)&&(f.push(P,I,O),T+=3)}l.addGroup(p,T,0),p+=T}function b(_){const E=m,T=new le,R=new k;let S=0;const M=_===!0?e:t,y=_===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,g*y,0),h.push(0,y,0),d.push(.5,.5),m++;const P=m;for(let I=0;I<=s;I++){const F=I/s*c+o,D=Math.cos(F),U=Math.sin(F);R.x=M*U,R.y=g*y,R.z=M*D,u.push(R.x,R.y,R.z),h.push(0,y,0),T.x=D*.5+.5,T.y=U*.5*y+.5,d.push(T.x,T.y),m++}for(let I=0;I<s;I++){const O=E+I,F=P+I;_===!0?f.push(F,F+1,O):f.push(F+1,F,O),S+=3}l.addGroup(p,S,_===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sa(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Of extends ht{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),l(n),f(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const b=new k,_=new k,E=new k;for(let T=0;T<t.length;T+=3)d(t[T+0],b),d(t[T+1],_),d(t[T+2],E),c(b,_,E,x)}function c(x,b,_,E){const T=E+1,R=[];for(let S=0;S<=T;S++){R[S]=[];const M=x.clone().lerp(_,S/T),y=b.clone().lerp(_,S/T),P=T-S;for(let I=0;I<=P;I++)I===0&&S===T?R[S][I]=M:R[S][I]=M.clone().lerp(y,I/P)}for(let S=0;S<T;S++)for(let M=0;M<2*(T-S)-1;M++){const y=Math.floor(M/2);M%2===0?(h(R[S][y+1]),h(R[S+1][y]),h(R[S][y])):(h(R[S][y+1]),h(R[S+1][y+1]),h(R[S+1][y]))}}function l(x){const b=new k;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(x),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function f(){const x=new k;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];const _=g(x)/2/Math.PI+.5,E=p(x)/Math.PI+.5;a.push(_,1-E)}m(),u()}function u(){for(let x=0;x<a.length;x+=6){const b=a[x+0],_=a[x+2],E=a[x+4],T=Math.max(b,_,E),R=Math.min(b,_,E);T>.9&&R<.1&&(b<.2&&(a[x+0]+=1),_<.2&&(a[x+2]+=1),E<.2&&(a[x+4]+=1))}}function h(x){r.push(x.x,x.y,x.z)}function d(x,b){const _=x*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function m(){const x=new k,b=new k,_=new k,E=new k,T=new le,R=new le,S=new le;for(let M=0,y=0;M<r.length;M+=9,y+=6){x.set(r[M+0],r[M+1],r[M+2]),b.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),T.set(a[y+0],a[y+1]),R.set(a[y+2],a[y+3]),S.set(a[y+4],a[y+5]),E.copy(x).add(b).add(_).divideScalar(3);const P=g(E);v(T,y+0,x,P),v(R,y+2,b,P),v(S,y+4,_,P)}}function v(x,b,_,E){E<0&&x.x===1&&(a[b]=x.x-1),_.x===0&&_.z===0&&(a[b]=E/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Of(e.vertices,e.indices,e.radius,e.details)}}class ei{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const f=n[s],h=n[s+1]-f,d=(a-f)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new le:new k);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new k,s=[],r=[],a=[],o=new k,c=new Ze;for(let d=0;d<=e;d++){const m=d/e;s[d]=this.getTangentAt(m,new k)}r[0]=new k,a[0]=new k;let l=Number.MAX_VALUE;const f=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=l&&(l=f,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(tt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(tt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class zf extends ei{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new le){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*f-d*u+this.aX,l=h*u+d*f+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Eg extends zf{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Bf(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,f,u){let h=(a-r)/l-(o-r)/(l+f)+(o-a)/f,d=(o-a)/f-(c-a)/(f+u)+(c-o)/u;h*=f,d*=f,s(a,o,h,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const qa=new k,Ec=new Bf,Tc=new Bf,Ac=new Bf;class Hf extends ei{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,f;this.closed||o>0?l=s[(o-1)%r]:(qa.subVectors(s[0],s[1]).add(s[0]),l=qa);const u=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(qa.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=qa),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(f),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Ec.initNonuniformCatmullRom(l.x,u.x,h.x,f.x,m,v,g),Tc.initNonuniformCatmullRom(l.y,u.y,h.y,f.y,m,v,g),Ac.initNonuniformCatmullRom(l.z,u.z,h.z,f.z,m,v,g)}else this.curveType==="catmullrom"&&(Ec.initCatmullRom(l.x,u.x,h.x,f.x,this.tension),Tc.initCatmullRom(l.y,u.y,h.y,f.y,this.tension),Ac.initCatmullRom(l.z,u.z,h.z,f.z,this.tension));return n.set(Ec.calc(c),Tc.calc(c),Ac.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Qu(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Tg(i,e){const t=1-i;return t*t*e}function Ag(i,e){return 2*(1-i)*i*e}function Rg(i,e){return i*i*e}function zr(i,e,t,n){return Tg(i,e)+Ag(i,t)+Rg(i,n)}function Cg(i,e){const t=1-i;return t*t*t*e}function Pg(i,e){const t=1-i;return 3*t*t*i*e}function Lg(i,e){return 3*(1-i)*i*i*e}function Dg(i,e){return i*i*i*e}function Br(i,e,t,n,s){return Cg(i,e)+Pg(i,t)+Lg(i,n)+Dg(i,s)}class mp extends ei{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Br(e,s.x,r.x,a.x,o.x),Br(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ig extends ei{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Br(e,s.x,r.x,a.x,o.x),Br(e,s.y,r.y,a.y,o.y),Br(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class gp extends ei{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ng extends ei{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vp extends ei{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(zr(e,s.x,r.x,a.x),zr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bp extends ei{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(zr(e,s.x,r.x,a.x),zr(e,s.y,r.y,a.y),zr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gf extends ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],f=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Qu(o,c.x,l.x,f.x,u.x),Qu(o,c.y,l.y,f.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new le().fromArray(s))}return this}}var Uo=Object.freeze({__proto__:null,ArcCurve:Eg,CatmullRomCurve3:Hf,CubicBezierCurve:mp,CubicBezierCurve3:Ig,EllipseCurve:zf,LineCurve:gp,LineCurve3:Ng,QuadraticBezierCurve:vp,QuadraticBezierCurve3:bp,SplineCurve:Gf});class Ug extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const f=c[l];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Uo[s.type]().fromJSON(s))}return this}}class eh extends Ug{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new gp(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new vp(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new mp(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Gf(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){const l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+l,t+f,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){const l=new zf(e,t,n,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Vf extends eh{constructor(e){super(e),this.uuid=Sn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new eh().fromJSON(s))}return this}}function kg(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=xp(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Hg(i,e,r,t)),i.length>80*t){o=1/0,c=1/0;let f=-1/0,u=-1/0;for(let h=t;h<s;h+=t){const d=i[h],m=i[h+1];d<o&&(o=d),m<c&&(c=m),d>f&&(f=d),m>u&&(u=m)}l=Math.max(f-o,u-c),l=l!==0?32767/l:0}return ra(r,a,t,o,c,l,0),a}function xp(i,e,t,n,s){let r;if(s===Zg(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=th(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=th(a/n|0,i[a],i[a+1],r);return r&&tr(r,r.next)&&(oa(r),r=r.next),r}function hs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(tr(t,t.next)||St(t.prev,t,t.next)===0)){if(oa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ra(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Xg(i,n,s,r);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Og(i,n,s,r):Fg(i)){e.push(c.i,i.i,l.i),oa(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=zg(hs(i),e),ra(i,e,t,n,s,r,2)):a===2&&Bg(i,e,t,n,s,r):ra(hs(i),e,t,n,s,r,1);break}}}function Fg(i){const e=i.prev,t=i,n=i.next;if(St(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,f=Math.min(s,r,a),u=Math.min(o,c,l),h=Math.max(s,r,a),d=Math.max(o,c,l);let m=n.next;for(;m!==e;){if(m.x>=f&&m.x<=h&&m.y>=u&&m.y<=d&&Lr(s,o,r,c,a,l,m.x,m.y)&&St(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Og(i,e,t,n){const s=i.prev,r=i,a=i.next;if(St(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,f=s.y,u=r.y,h=a.y,d=Math.min(o,c,l),m=Math.min(f,u,h),v=Math.max(o,c,l),g=Math.max(f,u,h),p=Yl(d,m,e,t,n),x=Yl(v,g,e,t,n);let b=i.prevZ,_=i.nextZ;for(;b&&b.z>=p&&_&&_.z<=x;){if(b.x>=d&&b.x<=v&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&Lr(o,f,c,u,l,h,b.x,b.y)&&St(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Lr(o,f,c,u,l,h,_.x,_.y)&&St(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=v&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&Lr(o,f,c,u,l,h,b.x,b.y)&&St(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=x;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Lr(o,f,c,u,l,h,_.x,_.y)&&St(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function zg(i,e){let t=i;do{const n=t.prev,s=t.next.next;!tr(n,s)&&yp(n,t,t.next,s)&&aa(n,s)&&aa(s,n)&&(e.push(n.i,t.i,s.i),oa(t),oa(t.next),t=i=s),t=t.next}while(t!==i);return hs(t)}function Bg(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Kg(a,o)){let c=Mp(a,o);a=hs(a,a.next),c=hs(c,c.next),ra(a,e,t,n,s,r,0),ra(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Hg(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=xp(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push($g(l))}s.sort(Gg);for(let r=0;r<s.length;r++)t=Vg(s[r],t);return t}function Gg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Vg(i,e){const t=Wg(i,e);if(!t)return e;const n=Mp(t,i);return hs(n,n.next),hs(t,t.next)}function Wg(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(tr(i,t))return t;do{if(tr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let f=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&_p(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);aa(t,i)&&(u<f||u===f&&(t.x>a.x||t.x===a.x&&jg(a,t)))&&(a=t,f=u)}t=t.next}while(t!==o);return a}function jg(i,e){return St(i.prev,i,e.prev)<0&&St(e.next,i,i.next)<0}function Xg(i,e,t,n){let s=i;do s.z===0&&(s.z=Yl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,qg(s)}function qg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Yl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function $g(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function _p(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Lr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&_p(i,e,t,n,s,r,a,o)}function Kg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Yg(i,e)&&(aa(i,e)&&aa(e,i)&&Jg(i,e)&&(St(i.prev,i,e.prev)||St(i,e.prev,e))||tr(i,e)&&St(i.prev,i,i.next)>0&&St(e.prev,e,e.next)>0)}function St(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function tr(i,e){return i.x===e.x&&i.y===e.y}function yp(i,e,t,n){const s=Ka(St(i,e,t)),r=Ka(St(i,e,n)),a=Ka(St(t,n,i)),o=Ka(St(t,n,e));return!!(s!==r&&a!==o||s===0&&$a(i,t,e)||r===0&&$a(i,n,e)||a===0&&$a(t,i,n)||o===0&&$a(t,e,n))}function $a(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ka(i){return i>0?1:i<0?-1:0}function Yg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&yp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function aa(i,e){return St(i.prev,i,i.next)<0?St(i,e,i.next)>=0&&St(i,i.prev,e)>=0:St(i,e,i.prev)<0||St(i,i.next,e)<0}function Jg(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Mp(i,e){const t=Jl(i.i,i.x,i.y),n=Jl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function th(i,e,t,n){const s=Jl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function oa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zg(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Qg{static triangulate(e,t,n=2){return kg(e,t,n)}}class Hs{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Hs.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];nh(e),ih(n,e);let a=e.length;t.forEach(nh);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,ih(n,t[c]);const o=Qg.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function nh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ih(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Wo extends ht{constructor(e=new Vf([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:ev;let b,_=!1,E,T,R,S;p&&(b=p.getSpacedPoints(f),_=!0,h=!1,E=p.computeFrenetFrames(f,!1),T=new k,R=new k,S=new k),h||(g=0,d=0,m=0,v=0);const M=o.extractPoints(l);let y=M.shape;const P=M.holes;if(!Hs.isClockWise(y)){y=y.reverse();for(let ie=0,ae=P.length;ie<ae;ie++){const se=P[ie];Hs.isClockWise(se)&&(P[ie]=se.reverse())}}function O(ie){const se=10000000000000001e-36;let re=ie[0];for(let Me=1;Me<=ie.length;Me++){const pe=Me%ie.length,ge=ie[pe],Re=ge.x-re.x,Le=ge.y-re.y,L=Re*Re+Le*Le,w=Math.max(Math.abs(ge.x),Math.abs(ge.y),Math.abs(re.x),Math.abs(re.y)),$=se*w*w;if(L<=$){ie.splice(pe,1),Me--;continue}re=ge}}O(y),P.forEach(O);const F=P.length,D=y;for(let ie=0;ie<F;ie++){const ae=P[ie];y=y.concat(ae)}function U(ie,ae,se){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(ae,se)}const z=y.length;function A(ie,ae,se){let re,Me,pe;const ge=ie.x-ae.x,Re=ie.y-ae.y,Le=se.x-ie.x,L=se.y-ie.y,w=ge*ge+Re*Re,$=ge*L-Re*Le;if(Math.abs($)>Number.EPSILON){const ee=Math.sqrt(w),ue=Math.sqrt(Le*Le+L*L),ne=ae.x-Re/ee,Oe=ae.y+ge/ee,we=se.x-L/ue,Ue=se.y+Le/ue,Fe=((we-ne)*L-(Ue-Oe)*Le)/(ge*L-Re*Le);re=ne+ge*Fe-ie.x,Me=Oe+Re*Fe-ie.y;const ve=re*re+Me*Me;if(ve<=2)return new le(re,Me);pe=Math.sqrt(ve/2)}else{let ee=!1;ge>Number.EPSILON?Le>Number.EPSILON&&(ee=!0):ge<-Number.EPSILON?Le<-Number.EPSILON&&(ee=!0):Math.sign(Re)===Math.sign(L)&&(ee=!0),ee?(re=-Re,Me=ge,pe=Math.sqrt(w)):(re=ge,Me=Re,pe=Math.sqrt(w/2))}return new le(re/pe,Me/pe)}const B=[];for(let ie=0,ae=D.length,se=ae-1,re=ie+1;ie<ae;ie++,se++,re++)se===ae&&(se=0),re===ae&&(re=0),B[ie]=A(D[ie],D[se],D[re]);const V=[];let W,J=B.concat();for(let ie=0,ae=F;ie<ae;ie++){const se=P[ie];W=[];for(let re=0,Me=se.length,pe=Me-1,ge=re+1;re<Me;re++,pe++,ge++)pe===Me&&(pe=0),ge===Me&&(ge=0),W[re]=A(se[re],se[pe],se[ge]);V.push(W),J=J.concat(W)}let X;if(g===0)X=Hs.triangulateShape(D,P);else{const ie=[],ae=[];for(let se=0;se<g;se++){const re=se/g,Me=d*Math.cos(re*Math.PI/2),pe=m*Math.sin(re*Math.PI/2)+v;for(let ge=0,Re=D.length;ge<Re;ge++){const Le=U(D[ge],B[ge],pe);_e(Le.x,Le.y,-Me),re===0&&ie.push(Le)}for(let ge=0,Re=F;ge<Re;ge++){const Le=P[ge];W=V[ge];const L=[];for(let w=0,$=Le.length;w<$;w++){const ee=U(Le[w],W[w],pe);_e(ee.x,ee.y,-Me),re===0&&L.push(ee)}re===0&&ae.push(L)}}X=Hs.triangulateShape(ie,ae)}const Z=X.length,he=m+v;for(let ie=0;ie<z;ie++){const ae=h?U(y[ie],J[ie],he):y[ie];_?(R.copy(E.normals[0]).multiplyScalar(ae.x),T.copy(E.binormals[0]).multiplyScalar(ae.y),S.copy(b[0]).add(R).add(T),_e(S.x,S.y,S.z)):_e(ae.x,ae.y,0)}for(let ie=1;ie<=f;ie++)for(let ae=0;ae<z;ae++){const se=h?U(y[ae],J[ae],he):y[ae];_?(R.copy(E.normals[ie]).multiplyScalar(se.x),T.copy(E.binormals[ie]).multiplyScalar(se.y),S.copy(b[ie]).add(R).add(T),_e(S.x,S.y,S.z)):_e(se.x,se.y,u/f*ie)}for(let ie=g-1;ie>=0;ie--){const ae=ie/g,se=d*Math.cos(ae*Math.PI/2),re=m*Math.sin(ae*Math.PI/2)+v;for(let Me=0,pe=D.length;Me<pe;Me++){const ge=U(D[Me],B[Me],re);_e(ge.x,ge.y,u+se)}for(let Me=0,pe=P.length;Me<pe;Me++){const ge=P[Me];W=V[Me];for(let Re=0,Le=ge.length;Re<Le;Re++){const L=U(ge[Re],W[Re],re);_?_e(L.x,L.y+b[f-1].y,b[f-1].x+se):_e(L.x,L.y,u+se)}}}j(),G();function j(){const ie=s.length/3;if(h){let ae=0,se=z*ae;for(let re=0;re<Z;re++){const Me=X[re];de(Me[2]+se,Me[1]+se,Me[0]+se)}ae=f+g*2,se=z*ae;for(let re=0;re<Z;re++){const Me=X[re];de(Me[0]+se,Me[1]+se,Me[2]+se)}}else{for(let ae=0;ae<Z;ae++){const se=X[ae];de(se[2],se[1],se[0])}for(let ae=0;ae<Z;ae++){const se=X[ae];de(se[0]+z*f,se[1]+z*f,se[2]+z*f)}}n.addGroup(ie,s.length/3-ie,0)}function G(){const ie=s.length/3;let ae=0;ce(D,ae),ae+=D.length;for(let se=0,re=P.length;se<re;se++){const Me=P[se];ce(Me,ae),ae+=Me.length}n.addGroup(ie,s.length/3-ie,1)}function ce(ie,ae){let se=ie.length;for(;--se>=0;){const re=se;let Me=se-1;Me<0&&(Me=ie.length-1);for(let pe=0,ge=f+g*2;pe<ge;pe++){const Re=z*pe,Le=z*(pe+1),L=ae+re+Re,w=ae+Me+Re,$=ae+Me+Le,ee=ae+re+Le;Ee(L,w,$,ee)}}}function _e(ie,ae,se){c.push(ie),c.push(ae),c.push(se)}function de(ie,ae,se){Ve(ie),Ve(ae),Ve(se);const re=s.length/3,Me=x.generateTopUV(n,s,re-3,re-2,re-1);N(Me[0]),N(Me[1]),N(Me[2])}function Ee(ie,ae,se,re){Ve(ie),Ve(ae),Ve(re),Ve(ae),Ve(se),Ve(re);const Me=s.length/3,pe=x.generateSideWallUV(n,s,Me-6,Me-3,Me-2,Me-1);N(pe[0]),N(pe[1]),N(pe[3]),N(pe[1]),N(pe[2]),N(pe[3])}function Ve(ie){s.push(c[ie*3+0]),s.push(c[ie*3+1]),s.push(c[ie*3+2])}function N(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return tv(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Uo[s.type]().fromJSON(s)),new Wo(n,e.options)}}const ev={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],f=e[s*3+1];return[new le(r,a),new le(o,c),new le(l,f)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],f=e[n*3+1],u=e[n*3+2],h=e[s*3],d=e[s*3+1],m=e[s*3+2],v=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-f)<Math.abs(a-l)?[new le(a,1-c),new le(l,1-u),new le(h,1-m),new le(v,1-p)]:[new le(o,1-c),new le(f,1-u),new le(d,1-m),new le(g,1-p)]}};function tv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ha extends Of{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ha(e.radius,e.detail)}}class da extends ht{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=tt(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],f=1/t,u=new k,h=new le,d=new k,m=new k,v=new k;let g=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(m)}for(let x=0;x<=t;x++){const b=n+x*f*s,_=Math.sin(b),E=Math.cos(b);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*_,u.y=e[T].y,u.z=e[T].x*E,a.push(u.x,u.y,u.z),h.x=x/t,h.y=T/(e.length-1),o.push(h.x,h.y);const R=c[3*T+0]*_,S=c[3*T+1],M=c[3*T+0]*E;l.push(R,S,M)}}for(let x=0;x<t;x++)for(let b=0;b<e.length-1;b++){const _=b+x*e.length,E=_,T=_+e.length,R=_+e.length+1,S=_+1;r.push(E,T,S),r.push(R,S,T)}this.setIndex(r),this.setAttribute("position",new Xe(a,3)),this.setAttribute("uv",new Xe(o,2)),this.setAttribute("normal",new Xe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new da(e.points,e.segments,e.phiStart,e.phiLength)}}class $n extends ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,f=c+1,u=e/o,h=t/c,d=[],m=[],v=[],g=[];for(let p=0;p<f;p++){const x=p*h-a;for(let b=0;b<l;b++){const _=b*u-r;m.push(_,-x,0),v.push(0,0,1),g.push(b/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){const b=x+l*p,_=x+l*(p+1),E=x+1+l*(p+1),T=x+1+l*p;d.push(b,_,T),d.push(_,E,T)}this.setIndex(d),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $n(e.width,e.height,e.widthSegments,e.heightSegments)}}class Wf extends ht{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],f=[];let u=e;const h=(t-e)/s,d=new k,m=new le;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){const p=r+g/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,f.push(m.x,m.y)}u+=h}for(let v=0;v<s;v++){const g=v*(n+1);for(let p=0;p<n;p++){const x=p+g,b=x,_=x+n+1,E=x+n+2,T=x+1;o.push(b,_,T),o.push(_,E,T)}}this.setIndex(o),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wf(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class fs extends ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const f=[],u=new k,h=new k,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const x=[],b=p/n;let _=0;p===0&&a===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){const T=E/t;u.x=-e*Math.cos(s+T*r)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(s+T*r)*Math.sin(a+b*o),m.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),g.push(T+_,1-b),x.push(l++)}f.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const b=f[p][x+1],_=f[p][x],E=f[p+1][x],T=f[p+1][x+1];(p!==0||a>0)&&d.push(b,_,T),(p!==n-1||c<Math.PI)&&d.push(_,E,T)}this.setIndex(d),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class pa extends ht{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],l=[],f=new k,u=new k,h=new k;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){const v=m/s*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(v),u.y=(e+t*Math.cos(g))*Math.sin(v),u.z=t*Math.sin(g),o.push(u.x,u.y,u.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),h.subVectors(u,f).normalize(),c.push(h.x,h.y,h.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){const v=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,x=(s+1)*d+m;a.push(v,g,x),a.push(g,p,x)}this.setIndex(a),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pa(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class jf extends ht{constructor(e=new bp(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new k,c=new k,l=new le;let f=new k;const u=[],h=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(d,2));function v(){for(let b=0;b<t;b++)g(b);g(r===!1?t:0),x(),p()}function g(b){f=e.getPointAt(b/t,f);const _=a.normals[b],E=a.binormals[b];for(let T=0;T<=s;T++){const R=T/s*Math.PI*2,S=Math.sin(R),M=-Math.cos(R);c.x=M*_.x+S*E.x,c.y=M*_.y+S*E.y,c.z=M*_.z+S*E.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=f.x+n*c.x,o.y=f.y+n*c.y,o.z=f.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=t;b++)for(let _=1;_<=s;_++){const E=(s+1)*(b-1)+(_-1),T=(s+1)*b+(_-1),R=(s+1)*b+_,S=(s+1)*(b-1)+_;m.push(E,T,S),m.push(T,R,S)}}function x(){for(let b=0;b<=t;b++)for(let _=0;_<=s;_++)l.x=b/t,l.y=_/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new jf(new Uo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class nv extends vt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class rn extends qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zd,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class gn extends rn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class iv extends qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=b0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class sv extends qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ya(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function rv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function av(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function sh(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function wp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class ma{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class ov extends ma{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gu,endingEnd:gu}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vu:r=e,o=2*t-n;break;case bu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case vu:a=e,c=2*n-t;break;case bu:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}const l=(n-t)*.5,f=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),v=m*m,g=v*m,p=-h*g+2*h*v-h*m,x=(1+h)*g+(-1.5-2*h)*v+(-.5+h)*m+1,b=(-1-d)*g+(1.5+d)*v+.5*m,_=d*g-d*v;for(let E=0;E!==o;++E)r[E]=p*a[f+E]+x*a[l+E]+b*a[c+E]+_*a[u+E];return r}}class cv extends ma{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=(n-t)/(s-t),u=1-f;for(let h=0;h!==o;++h)r[h]=a[l+h]*u+a[c+h]*f;return r}}class lv extends ma{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class On{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ya(t,this.TimeBufferType),this.values=Ya(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ya(e.times,Array),values:Ya(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ov(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Jr:t=this.InterpolantFactoryMethodDiscrete;break;case Zr:t=this.InterpolantFactoryMethodLinear;break;case Qo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return Zr;case this.InterpolantFactoryMethodSmooth:return Qo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&rv(s))for(let o=0,c=s.length;o!==c;++o){const l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qo,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],f=e[o+1];if(l!==f&&(o!==1||l!==e[0]))if(s)c=!0;else{const u=o*n,h=u-n,d=u+n;for(let m=0;m!==n;++m){const v=t[u+m];if(v!==t[h+m]||v!==t[d+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const u=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Zr;class fr extends On{constructor(e,t,n){super(e,t,n)}}fr.prototype.ValueTypeName="bool";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=Jr;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;class Sp extends On{constructor(e,t,n,s){super(e,t,n,s)}}Sp.prototype.ValueTypeName="color";class nr extends On{constructor(e,t,n,s){super(e,t,n,s)}}nr.prototype.ValueTypeName="number";class fv extends ma{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t);let l=e*o;for(let f=l+o;l!==f;l+=4)Fn.slerpFlat(r,0,a,l-o,a,l,c);return r}}class ir extends On{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new fv(this.times,this.values,this.getValueSize(),e)}}ir.prototype.ValueTypeName="quaternion";ir.prototype.InterpolantFactoryMethodSmooth=void 0;class ur extends On{constructor(e,t,n){super(e,t,n)}}ur.prototype.ValueTypeName="string";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=Jr;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;class sr extends On{constructor(e,t,n,s){super(e,t,n,s)}}sr.prototype.ValueTypeName="vector";class uv{constructor(e="",t=-1,n=[],s=g0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Sn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(dv(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(On.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const f=av(c);c=sh(c,1,f),l=sh(l,1,f),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new nr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],f=l.name.match(r);if(f&&f.length>1){const u=f[1];let h=s[u];h||(s[u]=h=[]),h.push(l)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,h,d,m,v){if(d.length!==0){const g=[],p=[];wp(d,g,p,m),g.length!==0&&v.push(new u(h,g,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const h=l[u].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const d={};let m;for(m=0;m<h.length;m++)if(h[m].morphTargets)for(let v=0;v<h[m].morphTargets.length;v++)d[h[m].morphTargets[v]]=-1;for(const v in d){const g=[],p=[];for(let x=0;x!==h[m].morphTargets.length;++x){const b=h[m];g.push(b.time),p.push(b.morphTarget===v?1:0)}s.push(new nr(".morphTargetInfluence["+v+"]",g,p))}c=d.length*a}else{const d=".bones["+t[u].name+"]";n(sr,d+".position",h,"pos",s),n(ir,d+".quaternion",h,"rot",s),n(sr,d+".scale",h,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function hv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return nr;case"vector":case"vector2":case"vector3":case"vector4":return sr;case"color":return Sp;case"quaternion":return ir;case"bool":case"boolean":return fr;case"string":return ur}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function dv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=hv(i.type);if(i.times===void 0){const t=[],n=[];wp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const bi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class pv{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){const u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=l.length;u<h;u+=2){const d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const mv=new pv;class hr{constructor(e){this.manager=e!==void 0?e:mv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}hr.DEFAULT_MATERIAL_NAME="__DEFAULT";const li={};class gv extends Error{constructor(e,t){super(e),this.response=t}}class Ep extends hr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=bi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(li[e]!==void 0){li[e].push({onLoad:t,onProgress:n,onError:s});return}li[e]=[],li[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const f=li[e],u=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=h?parseInt(h):0,m=d!==0;let v=0;const g=new ReadableStream({start(p){x();function x(){u.read().then(({done:b,value:_})=>{if(b)p.close();else{v+=_.byteLength;const E=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let T=0,R=f.length;T<R;T++){const S=f[T];S.onProgress&&S.onProgress(E)}p.enqueue(_),x()}},b=>{p.error(b)})}}});return new Response(g)}else throw new gv(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(f=>new DOMParser().parseFromString(f,o));case"json":return l.json();default:if(o==="")return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),h=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{bi.add(`file:${e}`,l);const f=li[e];delete li[e];for(let u=0,h=f.length;u<h;u++){const d=f[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{const f=li[e];if(f===void 0)throw this.manager.itemError(e),l;delete li[e];for(let u=0,h=f.length;u<h;u++){const d=f[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ds=new WeakMap;class vv extends hr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=bi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Ds.get(a);u===void 0&&(u=[],Ds.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=ea("img");function c(){f(),t&&t(this);const u=Ds.get(this)||[];for(let h=0;h<u.length;h++){const d=u[h];d.onLoad&&d.onLoad(this)}Ds.delete(this),r.manager.itemEnd(e)}function l(u){f(),s&&s(u),bi.remove(`image:${e}`);const h=Ds.get(this)||[];for(let d=0;d<h.length;d++){const m=h[d];m.onError&&m.onError(u)}Ds.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),bi.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class Xf extends hr{constructor(e){super(e)}load(e,t,n,s){const r=new Dt,a=new vv(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class qf extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const Rc=new Ze,rh=new k,ah=new k;class $f{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nf,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;rh.setFromMatrixPosition(e.matrixWorld),t.position.copy(rh),ah.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ah),t.updateMatrixWorld(),Rc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class bv extends $f{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Qs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class xv extends qf{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new bv}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const oh=new Ze,wr=new k,Cc=new k;class _v extends $f{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),wr.setFromMatrixPosition(e.matrixWorld),n.position.copy(wr),Cc.copy(n.position),Cc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Cc),n.updateMatrixWorld(),s.makeTranslation(-wr.x,-wr.y,-wr.z),oh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oh,n.coordinateSystem,n.reversedDepth)}}class yv extends qf{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _v}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class jo extends ap{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Mv extends $f{constructor(){super(new jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Tp extends qf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new Mv}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Hr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class ga extends ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Pc=new WeakMap;class wv extends hr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=bi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{if(Pc.has(a)===!0)s&&s(Pc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return bi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Pc.set(c,l),bi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});bi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Sv extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Ev{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Kf="\\[\\]\\.:\\/",Tv=new RegExp("["+Kf+"]","g"),Yf="[^"+Kf+"]",Av="[^"+Kf.replace("\\.","")+"]",Rv=/((?:WC+[\/:])*)/.source.replace("WC",Yf),Cv=/(WCOD+)?/.source.replace("WCOD",Av),Pv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yf),Lv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yf),Dv=new RegExp("^"+Rv+Cv+Pv+Lv+"$"),Iv=["material","materials","bones","map"];class Nv{constructor(e,t,n){const s=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ut{constructor(e,t,n){this.path=t,this.parsedPath=n||ut.parseTrackName(t),this.node=ut.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ut.Composite(e,t,n):new ut(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tv,"")}static parseTrackName(e){const t=Dv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Iv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=ut.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[s];if(a===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ut.Composite=Nv;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function ch(i,e,t,n){const s=Uv(n);switch(t){case $d:return i*e;case Go:return i*e/s.components*s.byteLength;case Sf:return i*e/s.components*s.byteLength;case Yd:return i*e*2/s.components*s.byteLength;case Ef:return i*e*2/s.components*s.byteLength;case Kd:return i*e*3/s.components*s.byteLength;case dn:return i*e*4/s.components*s.byteLength;case Tf:return i*e*4/s.components*s.byteLength;case xo:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yo:case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _l:case Ml:return Math.max(i,16)*Math.max(e,8)/4;case xl:case yl:return Math.max(i,8)*Math.max(e,8)/2;case wl:case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Bl:case Hl:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Vl:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case jl:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Uv(i){switch(i){case kn:case Wd:return{byteLength:1,components:1};case qr:case jd:case Un:return{byteLength:2,components:1};case Mf:case wf:return{byteLength:2,components:4};case Bi:case yf:case Nn:return{byteLength:4,components:1};case Xd:case qd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xf);function Ap(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function kv(i){const e=new WeakMap;function t(o,c){const l=o.array,f=o.usage,u=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,f),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const f=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,f);else{u.sort((d,m)=>d.start-m.start);let h=0;for(let d=1;d<u.length;d++){const m=u[h],v=u[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++h,u[h]=v)}u.length=h+1;for(let d=0,m=u.length;d<m;d++){const v=u[d];i.bufferSubData(l,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Fv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ov=`#ifdef USE_ALPHAHASH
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
#endif`,zv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vv=`#ifdef USE_AOMAP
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
#endif`,Wv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jv=`#ifdef USE_BATCHING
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
#endif`,Xv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$v=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yv=`#ifdef USE_IRIDESCENCE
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
#endif`,Jv=`#ifdef USE_BUMPMAP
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
#endif`,Zv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ib=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ab=`#define PI 3.141592653589793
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
} // validated`,ob=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cb=`vec3 transformedNormal = objectNormal;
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
#endif`,lb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ub=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,db="gl_FragColor = linearToOutputTexel( gl_FragColor );",pb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mb=`#ifdef USE_ENVMAP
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
#endif`,gb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vb=`#ifdef USE_ENVMAP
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
#endif`,bb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xb=`#ifdef USE_ENVMAP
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
#endif`,_b=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sb=`#ifdef USE_GRADIENTMAP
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
}`,Eb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ab=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rb=`uniform bool receiveShadow;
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
#endif`,Cb=`#ifdef USE_ENVMAP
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
#endif`,Pb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Db=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ib=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nb=`PhysicalMaterial material;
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
#endif`,Ub=`struct PhysicalMaterial {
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
}`,kb=`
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
#endif`,Fb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ob=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xb=`#if defined( USE_POINTS_UV )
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
#endif`,qb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$b=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zb=`#ifdef USE_MORPHTARGETS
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
#endif`,Qb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ex=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rx=`#ifdef USE_NORMALMAP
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
#endif`,ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ox=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ux=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_x=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yx=`float getShadowMask() {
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
}`,Mx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wx=`#ifdef USE_SKINNING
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
#endif`,Sx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ex=`#ifdef USE_SKINNING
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
#endif`,Tx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ax=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Px=`#ifdef USE_TRANSMISSION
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
#endif`,Lx=`#ifdef USE_TRANSMISSION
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fx=`uniform sampler2D t2D;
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gx=`#include <common>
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
}`,Vx=`#if DEPTH_PACKING == 3200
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
}`,Wx=`#define DISTANCE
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
}`,jx=`#define DISTANCE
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
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`uniform float scale;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,Jx=`uniform vec3 diffuse;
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
}`,Zx=`#define LAMBERT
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
}`,Qx=`#define LAMBERT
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
}`,e_=`#define MATCAP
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
}`,t_=`#define MATCAP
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
}`,n_=`#define NORMAL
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
}`,i_=`#define NORMAL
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
}`,s_=`#define PHONG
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
}`,r_=`#define PHONG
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
}`,a_=`#define STANDARD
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
}`,o_=`#define STANDARD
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
}`,c_=`#define TOON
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
}`,l_=`#define TOON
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
}`,f_=`uniform float size;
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
}`,u_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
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
}`,d_=`uniform vec3 color;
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
}`,p_=`uniform float rotation;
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
}`,m_=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Fv,alphahash_pars_fragment:Ov,alphamap_fragment:zv,alphamap_pars_fragment:Bv,alphatest_fragment:Hv,alphatest_pars_fragment:Gv,aomap_fragment:Vv,aomap_pars_fragment:Wv,batching_pars_vertex:jv,batching_vertex:Xv,begin_vertex:qv,beginnormal_vertex:$v,bsdfs:Kv,iridescence_fragment:Yv,bumpmap_pars_fragment:Jv,clipping_planes_fragment:Zv,clipping_planes_pars_fragment:Qv,clipping_planes_pars_vertex:eb,clipping_planes_vertex:tb,color_fragment:nb,color_pars_fragment:ib,color_pars_vertex:sb,color_vertex:rb,common:ab,cube_uv_reflection_fragment:ob,defaultnormal_vertex:cb,displacementmap_pars_vertex:lb,displacementmap_vertex:fb,emissivemap_fragment:ub,emissivemap_pars_fragment:hb,colorspace_fragment:db,colorspace_pars_fragment:pb,envmap_fragment:mb,envmap_common_pars_fragment:gb,envmap_pars_fragment:vb,envmap_pars_vertex:bb,envmap_physical_pars_fragment:Cb,envmap_vertex:xb,fog_vertex:_b,fog_pars_vertex:yb,fog_fragment:Mb,fog_pars_fragment:wb,gradientmap_pars_fragment:Sb,lightmap_pars_fragment:Eb,lights_lambert_fragment:Tb,lights_lambert_pars_fragment:Ab,lights_pars_begin:Rb,lights_toon_fragment:Pb,lights_toon_pars_fragment:Lb,lights_phong_fragment:Db,lights_phong_pars_fragment:Ib,lights_physical_fragment:Nb,lights_physical_pars_fragment:Ub,lights_fragment_begin:kb,lights_fragment_maps:Fb,lights_fragment_end:Ob,logdepthbuf_fragment:zb,logdepthbuf_pars_fragment:Bb,logdepthbuf_pars_vertex:Hb,logdepthbuf_vertex:Gb,map_fragment:Vb,map_pars_fragment:Wb,map_particle_fragment:jb,map_particle_pars_fragment:Xb,metalnessmap_fragment:qb,metalnessmap_pars_fragment:$b,morphinstance_vertex:Kb,morphcolor_vertex:Yb,morphnormal_vertex:Jb,morphtarget_pars_vertex:Zb,morphtarget_vertex:Qb,normal_fragment_begin:ex,normal_fragment_maps:tx,normal_pars_fragment:nx,normal_pars_vertex:ix,normal_vertex:sx,normalmap_pars_fragment:rx,clearcoat_normal_fragment_begin:ax,clearcoat_normal_fragment_maps:ox,clearcoat_pars_fragment:cx,iridescence_pars_fragment:lx,opaque_fragment:fx,packing:ux,premultiplied_alpha_fragment:hx,project_vertex:dx,dithering_fragment:px,dithering_pars_fragment:mx,roughnessmap_fragment:gx,roughnessmap_pars_fragment:vx,shadowmap_pars_fragment:bx,shadowmap_pars_vertex:xx,shadowmap_vertex:_x,shadowmask_pars_fragment:yx,skinbase_vertex:Mx,skinning_pars_vertex:wx,skinning_vertex:Sx,skinnormal_vertex:Ex,specularmap_fragment:Tx,specularmap_pars_fragment:Ax,tonemapping_fragment:Rx,tonemapping_pars_fragment:Cx,transmission_fragment:Px,transmission_pars_fragment:Lx,uv_pars_fragment:Dx,uv_pars_vertex:Ix,uv_vertex:Nx,worldpos_vertex:Ux,background_vert:kx,background_frag:Fx,backgroundCube_vert:Ox,backgroundCube_frag:zx,cube_vert:Bx,cube_frag:Hx,depth_vert:Gx,depth_frag:Vx,distanceRGBA_vert:Wx,distanceRGBA_frag:jx,equirect_vert:Xx,equirect_frag:qx,linedashed_vert:$x,linedashed_frag:Kx,meshbasic_vert:Yx,meshbasic_frag:Jx,meshlambert_vert:Zx,meshlambert_frag:Qx,meshmatcap_vert:e_,meshmatcap_frag:t_,meshnormal_vert:n_,meshnormal_frag:i_,meshphong_vert:s_,meshphong_frag:r_,meshphysical_vert:a_,meshphysical_frag:o_,meshtoon_vert:c_,meshtoon_frag:l_,points_vert:f_,points_frag:u_,shadow_vert:h_,shadow_frag:d_,sprite_vert:p_,sprite_frag:m_},Ce={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Gn={basic:{uniforms:Kt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Kt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new xe(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Kt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Kt([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Kt([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new xe(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Kt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Kt([Ce.points,Ce.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Kt([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Kt([Ce.common,Ce.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Kt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Kt([Ce.sprite,Ce.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Kt([Ce.common,Ce.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Kt([Ce.lights,Ce.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Gn.physical={uniforms:Kt([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const Ja={r:0,b:0,g:0},$i=new Jn,g_=new Ze;function v_(i,e,t,n,s,r,a){const o=new xe(0);let c=r===!0?0:1,l,f,u=null,h=0,d=null;function m(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function v(b){let _=!1;const E=m(b);E===null?p(o,c):E&&E.isColor&&(p(E,1),_=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,_){const E=m(_);E&&(E.isCubeTexture||E.mapping===Ho)?(f===void 0&&(f=new Je(new ua(1,1,1),new vt({name:"BackgroundCubeMaterial",uniforms:er(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(T,R,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),$i.copy(_.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),f.material.uniforms.envMap.value=E,f.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(g_.makeRotationFromEuler($i)),f.material.toneMapped=rt.getTransfer(E.colorSpace)!==lt,(u!==E||h!==E.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,u=E,h=E.version,d=i.toneMapping),f.layers.enableAll(),b.unshift(f,f.geometry,f.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Je(new $n(2,2),new vt({name:"BackgroundMaterial",uniforms:er(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=rt.getTransfer(E.colorSpace)!==lt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||h!==E.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,h=E.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,_){b.getRGB(Ja,rp(i)),n.buffers.color.setClear(Ja.r,Ja.g,Ja.b,_,a)}function x(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,_=1){o.set(b),c=_,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(o,c)},render:v,addToRenderList:g,dispose:x}}function b_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(y,P,I,O,F){let D=!1;const U=u(O,I,P);r!==U&&(r=U,l(r.object)),D=d(y,O,I,F),D&&m(y,O,I,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,_(y,P,I,O),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function f(y){return i.deleteVertexArray(y)}function u(y,P,I){const O=I.wireframe===!0;let F=n[y.id];F===void 0&&(F={},n[y.id]=F);let D=F[P.id];D===void 0&&(D={},F[P.id]=D);let U=D[O];return U===void 0&&(U=h(c()),D[O]=U),U}function h(y){const P=[],I=[],O=[];for(let F=0;F<t;F++)P[F]=0,I[F]=0,O[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:O,object:y,attributes:{},index:null}}function d(y,P,I,O){const F=r.attributes,D=P.attributes;let U=0;const z=I.getAttributes();for(const A in z)if(z[A].location>=0){const V=F[A];let W=D[A];if(W===void 0&&(A==="instanceMatrix"&&y.instanceMatrix&&(W=y.instanceMatrix),A==="instanceColor"&&y.instanceColor&&(W=y.instanceColor)),V===void 0||V.attribute!==W||W&&V.data!==W.data)return!0;U++}return r.attributesNum!==U||r.index!==O}function m(y,P,I,O){const F={},D=P.attributes;let U=0;const z=I.getAttributes();for(const A in z)if(z[A].location>=0){let V=D[A];V===void 0&&(A==="instanceMatrix"&&y.instanceMatrix&&(V=y.instanceMatrix),A==="instanceColor"&&y.instanceColor&&(V=y.instanceColor));const W={};W.attribute=V,V&&V.data&&(W.data=V.data),F[A]=W,U++}r.attributes=F,r.attributesNum=U,r.index=O}function v(){const y=r.newAttributes;for(let P=0,I=y.length;P<I;P++)y[P]=0}function g(y){p(y,0)}function p(y,P){const I=r.newAttributes,O=r.enabledAttributes,F=r.attributeDivisors;I[y]=1,O[y]===0&&(i.enableVertexAttribArray(y),O[y]=1),F[y]!==P&&(i.vertexAttribDivisor(y,P),F[y]=P)}function x(){const y=r.newAttributes,P=r.enabledAttributes;for(let I=0,O=P.length;I<O;I++)P[I]!==y[I]&&(i.disableVertexAttribArray(I),P[I]=0)}function b(y,P,I,O,F,D,U){U===!0?i.vertexAttribIPointer(y,P,I,F,D):i.vertexAttribPointer(y,P,I,O,F,D)}function _(y,P,I,O){v();const F=O.attributes,D=I.getAttributes(),U=P.defaultAttributeValues;for(const z in D){const A=D[z];if(A.location>=0){let B=F[z];if(B===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(B=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(B=y.instanceColor)),B!==void 0){const V=B.normalized,W=B.itemSize,J=e.get(B);if(J===void 0)continue;const X=J.buffer,Z=J.type,he=J.bytesPerElement,j=Z===i.INT||Z===i.UNSIGNED_INT||B.gpuType===yf;if(B.isInterleavedBufferAttribute){const G=B.data,ce=G.stride,_e=B.offset;if(G.isInstancedInterleavedBuffer){for(let de=0;de<A.locationSize;de++)p(A.location+de,G.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let de=0;de<A.locationSize;de++)g(A.location+de);i.bindBuffer(i.ARRAY_BUFFER,X);for(let de=0;de<A.locationSize;de++)b(A.location+de,W/A.locationSize,Z,V,ce*he,(_e+W/A.locationSize*de)*he,j)}else{if(B.isInstancedBufferAttribute){for(let G=0;G<A.locationSize;G++)p(A.location+G,B.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let G=0;G<A.locationSize;G++)g(A.location+G);i.bindBuffer(i.ARRAY_BUFFER,X);for(let G=0;G<A.locationSize;G++)b(A.location+G,W/A.locationSize,Z,V,W*he,W/A.locationSize*G*he,j)}}else if(U!==void 0){const V=U[z];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(A.location,V);break;case 3:i.vertexAttrib3fv(A.location,V);break;case 4:i.vertexAttrib4fv(A.location,V);break;default:i.vertexAttrib1fv(A.location,V)}}}}x()}function E(){S();for(const y in n){const P=n[y];for(const I in P){const O=P[I];for(const F in O)f(O[F].object),delete O[F];delete P[I]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const I in P){const O=P[I];for(const F in O)f(O[F].object),delete O[F];delete P[I]}delete n[y.id]}function R(y){for(const P in n){const I=n[P];if(I[y.id]===void 0)continue;const O=I[y.id];for(const F in O)f(O[F].object),delete O[F];delete I[y.id]}}function S(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function x_(i,e,t){let n;function s(l){n=l}function r(l,f){i.drawArrays(n,l,f),t.update(f,n,1)}function a(l,f,u){u!==0&&(i.drawArraysInstanced(n,l,f,u),t.update(f,n,u))}function o(l,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,u);let d=0;for(let m=0;m<u;m++)d+=f[m];t.update(d,n,1)}function c(l,f,u,h){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)a(l[m],f[m],h[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,f,0,h,0,u);let m=0;for(let v=0;v<u;v++)m+=f[v]*h[v];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function __(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==dn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const S=R===Un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==kn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Nn&&!S)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const u=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:E,maxSamples:T}}function y_(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new ns,o=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const d=u.length!==0||h||n!==0||s;return s=h,n=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=f(u,h,0)},this.setState=function(u,h,d){const m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?f(null):l();else{const x=r?0:n,b=x*4;let _=p.clippingState||null;c.value=_,_=f(m,h,b,d);for(let E=0;E!==b;++E)_[E]=t[E];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,h,d,m){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const p=d+v*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,_=d;b!==v;++b,_+=4)a.copy(u[b]).applyMatrix4(x,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function M_(i){let e=new WeakMap;function t(a,o){return o===vl?a.mapping=Js:o===bl&&(a.mapping=Zs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===vl||o===bl)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new dg(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Gs=4,lh=[.125,.215,.35,.446,.526,.582],os=20,Lc=new jo,fh=new xe;let Dc=null,Ic=0,Nc=0,Uc=!1;const is=(1+Math.sqrt(5))/2,Is=1/is,uh=[new k(-is,Is,0),new k(is,Is,0),new k(-Is,0,is),new k(Is,0,is),new k(0,is,-Is),new k(0,is,Is),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],w_=new k;class Zl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=w_}=r;Dc=this._renderer.getRenderTarget(),Ic=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ph(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dc,Ic,Nc),this._renderer.xr.enabled=Uc,e.scissorTest=!1,Za(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Js||e.mapping===Zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dc=this._renderer.getRenderTarget(),Ic=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:Un,format:dn,colorSpace:Qt,depthBuffer:!1},s=hh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hh(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=S_(r)),this._blurMaterial=E_(r,e,t)}return s}_compileMaterial(e){const t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,Lc)}_sceneToCubeUV(e,t,n,s,r){const c=new Jt(90,1,t,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(fh),u.toneMapping=Fi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const v=new It({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),g=new Je(new ua,v);let p=!1;const x=e.background;x?x.isColor&&(v.color.copy(x),e.background=null,p=!0):(v.color.copy(fh),p=!0);for(let b=0;b<6;b++){const _=b%3;_===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[b],r.y,r.z)):_===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[b]));const E=this._cubeSize;Za(s,_*E,b>2?E:0,E,E),u.setRenderTarget(s),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Js||e.mapping===Zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ph()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Je(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;Za(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Lc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=uh[(s-r-1)%uh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new Je(this._lodPlanes[s],l),h=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*os-1),v=r/m,g=isFinite(r)?1+Math.floor(f*v):os;g>os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${os}`);const p=[];let x=0;for(let R=0;R<os;++R){const S=R/v,M=Math.exp(-S*S/2);p.push(M),R===0?x+=M:R<g&&(x+=2*M)}for(let R=0;R<p.length;R++)p[R]=p[R]/x;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:b}=this;h.dTheta.value=m,h.mipInt.value=b-n;const _=this._sizeLods[s],E=3*_*(s>b-Gs?s-b+Gs:0),T=4*(this._cubeSize-_);Za(t,E,T,3*_,2*_),c.setRenderTarget(t),c.render(u,Lc)}}function S_(i){const e=[],t=[],n=[];let s=i;const r=i-Gs+1+lh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Gs?c=lh[a-i+Gs-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),f=-l,u=1+l,h=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,m=6,v=3,g=2,p=1,x=new Float32Array(v*m*d),b=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let T=0;T<d;T++){const R=T%3*2/3-1,S=T>2?0:-1,M=[R,S,0,R+2/3,S,0,R+2/3,S+1,0,R,S,0,R+2/3,S+1,0,R,S+1,0];x.set(M,v*m*T),b.set(h,g*m*T);const y=[T,T,T,T,T,T];_.set(y,p*m*T)}const E=new ht;E.setAttribute("position",new Tt(x,v)),E.setAttribute("uv",new Tt(b,g)),E.setAttribute("faceIndex",new Tt(_,p)),e.push(E),s>Gs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function hh(i,e,t){const n=new mn(i,e,t);return n.texture.mapping=Ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Za(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function E_(i,e,t){const n=new Float32Array(os),s=new k(0,1,0);return new vt({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Jf(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function dh(){return new vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jf(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function ph(){return new vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Jf(){return`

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
	`}function T_(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===vl||c===bl,f=c===Js||c===Zs;if(l||f){let u=e.get(o);const h=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Zl(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||f&&d&&s(d)?(t===null&&(t=new Zl(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let f=0;f<l;f++)o[f]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function A_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ta("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function R_(i,e,t,n){const s={},r=new WeakMap;function a(u){const h=u.target;h.index!==null&&e.remove(h.index);for(const m in h.attributes)e.remove(h.attributes[m]);h.removeEventListener("dispose",a),delete s[h.id];const d=r.get(h);d&&(e.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(u,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function c(u){const h=u.attributes;for(const d in h)e.update(h[d],i.ARRAY_BUFFER)}function l(u){const h=[],d=u.index,m=u.attributes.position;let v=0;if(d!==null){const x=d.array;v=d.version;for(let b=0,_=x.length;b<_;b+=3){const E=x[b+0],T=x[b+1],R=x[b+2];h.push(E,T,T,R,R,E)}}else if(m!==void 0){const x=m.array;v=m.version;for(let b=0,_=x.length/3-1;b<_;b+=3){const E=b+0,T=b+1,R=b+2;h.push(E,T,T,R,R,E)}}else return;const g=new(ep(h)?sp:ip)(h,1);g.version=v;const p=r.get(u);p&&e.remove(p),r.set(u,g)}function f(u){const h=r.get(u);if(h){const d=u.index;d!==null&&h.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:f}}function C_(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function l(h,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,h*a,m),t.update(d,n,m))}function f(h,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(h,d,m,v){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)l(h[p]/a,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,h,0,v,0,m);let p=0;for(let x=0;x<m;x++)p+=d[x]*v[x];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function P_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function L_(i,e,t){const n=new WeakMap,s=new at;function r(a,o,c){const l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0;let h=n.get(o);if(h===void 0||h.count!==u){let M=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();const d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let b=0;d===!0&&(b=1),m===!0&&(b=2),v===!0&&(b=3);let _=o.attributes.position.count*b,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const T=new Float32Array(_*E*4*u),R=new Cf(T,_,E,u);R.type=Nn,R.needsUpdate=!0;const S=b*4;for(let y=0;y<u;y++){const P=g[y],I=p[y],O=x[y],F=_*E*4*y;for(let D=0;D<P.count;D++){const U=D*S;d===!0&&(s.fromBufferAttribute(P,D),T[F+U+0]=s.x,T[F+U+1]=s.y,T[F+U+2]=s.z,T[F+U+3]=0),m===!0&&(s.fromBufferAttribute(I,D),T[F+U+4]=s.x,T[F+U+5]=s.y,T[F+U+6]=s.z,T[F+U+7]=0),v===!0&&(s.fromBufferAttribute(O,D),T[F+U+8]=s.x,T[F+U+9]=s.y,T[F+U+10]=s.z,T[F+U+11]=O.itemSize===4?s.w:1)}}h={count:u,texture:R,size:new le(_,E)},n.set(o,h),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];const m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function D_(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,f=c.geometry,u=e.get(c,f);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}const Rp=new Dt,mh=new kf(1,1),Cp=new Cf,Pp=new J0,Lp=new op,gh=[],vh=[],bh=new Float32Array(16),xh=new Float32Array(9),_h=new Float32Array(4);function dr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=gh[s];if(r===void 0&&(r=new Float32Array(s),gh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xo(i,e){let t=vh[e];t===void 0&&(t=new Int32Array(e),vh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function I_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function N_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function U_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function k_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function F_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;_h.set(n),i.uniformMatrix2fv(this.addr,!1,_h),Ut(t,n)}}function O_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;xh.set(n),i.uniformMatrix3fv(this.addr,!1,xh),Ut(t,n)}}function z_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;bh.set(n),i.uniformMatrix4fv(this.addr,!1,bh),Ut(t,n)}}function B_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function H_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function G_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function V_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function W_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function j_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function X_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function q_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function $_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(mh.compareFunction=Qd,r=mh):r=Rp,t.setTexture2D(e||r,s)}function K_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Pp,s)}function Y_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Lp,s)}function J_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Cp,s)}function Z_(i){switch(i){case 5126:return I_;case 35664:return N_;case 35665:return U_;case 35666:return k_;case 35674:return F_;case 35675:return O_;case 35676:return z_;case 5124:case 35670:return B_;case 35667:case 35671:return H_;case 35668:case 35672:return G_;case 35669:case 35673:return V_;case 5125:return W_;case 36294:return j_;case 36295:return X_;case 36296:return q_;case 35678:case 36198:case 36298:case 36306:case 35682:return $_;case 35679:case 36299:case 36307:return K_;case 35680:case 36300:case 36308:case 36293:return Y_;case 36289:case 36303:case 36311:case 36292:return J_}}function Q_(i,e){i.uniform1fv(this.addr,e)}function e1(i,e){const t=dr(e,this.size,2);i.uniform2fv(this.addr,t)}function t1(i,e){const t=dr(e,this.size,3);i.uniform3fv(this.addr,t)}function n1(i,e){const t=dr(e,this.size,4);i.uniform4fv(this.addr,t)}function i1(i,e){const t=dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function s1(i,e){const t=dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function r1(i,e){const t=dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function a1(i,e){i.uniform1iv(this.addr,e)}function o1(i,e){i.uniform2iv(this.addr,e)}function c1(i,e){i.uniform3iv(this.addr,e)}function l1(i,e){i.uniform4iv(this.addr,e)}function f1(i,e){i.uniform1uiv(this.addr,e)}function u1(i,e){i.uniform2uiv(this.addr,e)}function h1(i,e){i.uniform3uiv(this.addr,e)}function d1(i,e){i.uniform4uiv(this.addr,e)}function p1(i,e,t){const n=this.cache,s=e.length,r=Xo(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Rp,r[a])}function m1(i,e,t){const n=this.cache,s=e.length,r=Xo(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Pp,r[a])}function g1(i,e,t){const n=this.cache,s=e.length,r=Xo(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Lp,r[a])}function v1(i,e,t){const n=this.cache,s=e.length,r=Xo(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Cp,r[a])}function b1(i){switch(i){case 5126:return Q_;case 35664:return e1;case 35665:return t1;case 35666:return n1;case 35674:return i1;case 35675:return s1;case 35676:return r1;case 5124:case 35670:return a1;case 35667:case 35671:return o1;case 35668:case 35672:return c1;case 35669:case 35673:return l1;case 5125:return f1;case 36294:return u1;case 36295:return h1;case 36296:return d1;case 35678:case 36198:case 36298:case 36306:case 35682:return p1;case 35679:case 36299:case 36307:return m1;case 35680:case 36300:case 36308:case 36293:return g1;case 36289:case 36303:case 36311:case 36292:return v1}}class x1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Z_(t.type)}}class _1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=b1(t.type)}}class y1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const kc=/(\w+)(\])?(\[|\.)?/g;function yh(i,e){i.seq.push(e),i.map[e.id]=e}function M1(i,e,t){const n=i.name,s=n.length;for(kc.lastIndex=0;;){const r=kc.exec(n),a=kc.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){yh(t,l===void 0?new x1(o,i,e):new _1(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new y1(o),yh(t,u)),t=u}}}class wo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);M1(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Mh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const w1=37297;let S1=0;function E1(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const wh=new et;function T1(i){rt._getMatrix(wh,rt.workingColorSpace,i);const e=`mat3( ${wh.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case Lo:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+E1(i.getShaderSource(e),o)}else return r}function A1(i,e){const t=T1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function R1(i,e){let t;switch(e){case kd:t="Linear";break;case Fd:t="Reinhard";break;case Od:t="Cineon";break;case zd:t="ACESFilmic";break;case Hd:t="AgX";break;case _f:t="Neutral";break;case Bd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Qa=new k;function C1(){rt.getLuminanceCoefficients(Qa);const i=Qa.x.toFixed(4),e=Qa.y.toFixed(4),t=Qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function L1(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function D1(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Dr(i){return i!==""}function Eh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Th(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const I1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(i){return i.replace(I1,U1)}const N1=new Map;function U1(i,e){let t=Ye[e];if(t===void 0){const n=N1.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ql(t)}const k1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ah(i){return i.replace(k1,F1)}function F1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function O1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Id?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===di&&(e="SHADOWMAP_TYPE_VSM"),e}function z1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Js:case Zs:e="ENVMAP_TYPE_CUBE";break;case Ho:e="ENVMAP_TYPE_CUBE_UV";break}return e}function B1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Zs&&(e="ENVMAP_MODE_REFRACTION"),e}function H1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ud:e="ENVMAP_BLENDING_MULTIPLY";break;case h0:e="ENVMAP_BLENDING_MIX";break;case d0:e="ENVMAP_BLENDING_ADD";break}return e}function G1(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function V1(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=O1(t),l=z1(t),f=B1(t),u=H1(t),h=G1(t),d=P1(t),m=L1(r),v=s.createProgram();let g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Dr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Dr).join(`
`),p.length>0&&(p+=`
`)):(g=[Rh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),p=[Rh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Fi?R1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,A1("linearToOutputTexel",t.outputColorSpace),C1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Dr).join(`
`)),a=Ql(a),a=Eh(a,t),a=Th(a,t),o=Ql(o),o=Eh(o,t),o=Th(o,t),a=Ah(a),o=Ah(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===_u?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=x+g+a,_=x+p+o,E=Mh(s,s.VERTEX_SHADER,b),T=Mh(s,s.FRAGMENT_SHADER,_);s.attachShader(v,E),s.attachShader(v,T),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(P){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(v)||"",O=s.getShaderInfoLog(E)||"",F=s.getShaderInfoLog(T)||"",D=I.trim(),U=O.trim(),z=F.trim();let A=!0,B=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(A=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,E,T);else{const V=Sh(s,E,"vertex"),W=Sh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+D+`
`+V+`
`+W)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||z==="")&&(B=!1);B&&(P.diagnostics={runnable:A,programLog:D,vertexShader:{log:U,prefix:g},fragmentShader:{log:z,prefix:p}})}s.deleteShader(E),s.deleteShader(T),S=new wo(s,v),M=D1(s,v)}let S;this.getUniforms=function(){return S===void 0&&R(this),S};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,w1)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=S1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=T,this}let W1=0;class j1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new X1(e),t.set(e,n)),n}}class X1{constructor(e){this.id=W1++,this.code=e,this.usedTimes=0}}function q1(i,e,t,n,s,r,a){const o=new tp,c=new j1,l=new Set,f=[],u=s.logarithmicDepthBuffer,h=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,y,P,I,O){const F=I.fog,D=O.geometry,U=M.isMeshStandardMaterial?I.environment:null,z=(M.isMeshStandardMaterial?t:e).get(M.envMap||U),A=z&&z.mapping===Ho?z.image.height:null,B=m[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const V=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,W=V!==void 0?V.length:0;let J=0;D.morphAttributes.position!==void 0&&(J=1),D.morphAttributes.normal!==void 0&&(J=2),D.morphAttributes.color!==void 0&&(J=3);let X,Z,he,j;if(B){const ot=Gn[B];X=ot.vertexShader,Z=ot.fragmentShader}else X=M.vertexShader,Z=M.fragmentShader,c.update(M),he=c.getVertexShaderID(M),j=c.getFragmentShaderID(M);const G=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),_e=O.isInstancedMesh===!0,de=O.isBatchedMesh===!0,Ee=!!M.map,Ve=!!M.matcap,N=!!z,ie=!!M.aoMap,ae=!!M.lightMap,se=!!M.bumpMap,re=!!M.normalMap,Me=!!M.displacementMap,pe=!!M.emissiveMap,ge=!!M.metalnessMap,Re=!!M.roughnessMap,Le=M.anisotropy>0,L=M.clearcoat>0,w=M.dispersion>0,$=M.iridescence>0,ee=M.sheen>0,ue=M.transmission>0,ne=Le&&!!M.anisotropyMap,Oe=L&&!!M.clearcoatMap,we=L&&!!M.clearcoatNormalMap,Ue=L&&!!M.clearcoatRoughnessMap,Fe=$&&!!M.iridescenceMap,ve=$&&!!M.iridescenceThicknessMap,Pe=ee&&!!M.sheenColorMap,He=ee&&!!M.sheenRoughnessMap,ze=!!M.specularMap,Ae=!!M.specularColorMap,We=!!M.specularIntensityMap,H=ue&&!!M.transmissionMap,be=ue&&!!M.thicknessMap,Se=!!M.gradientMap,Ie=!!M.alphaMap,me=M.alphaTest>0,fe=!!M.alphaHash,Ne=!!M.extensions;let qe=Fi;M.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(qe=i.toneMapping);const dt={shaderID:B,shaderType:M.type,shaderName:M.name,vertexShader:X,fragmentShader:Z,defines:M.defines,customVertexShaderID:he,customFragmentShaderID:j,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:de,batchingColor:de&&O._colorsTexture!==null,instancing:_e,instancingColor:_e&&O.instanceColor!==null,instancingMorph:_e&&O.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Qt,alphaToCoverage:!!M.alphaToCoverage,map:Ee,matcap:Ve,envMap:N,envMapMode:N&&z.mapping,envMapCubeUVHeight:A,aoMap:ie,lightMap:ae,bumpMap:se,normalMap:re,displacementMap:h&&Me,emissiveMap:pe,normalMapObjectSpace:re&&M.normalMapType===_0,normalMapTangentSpace:re&&M.normalMapType===Zd,metalnessMap:ge,roughnessMap:Re,anisotropy:Le,anisotropyMap:ne,clearcoat:L,clearcoatMap:Oe,clearcoatNormalMap:we,clearcoatRoughnessMap:Ue,dispersion:w,iridescence:$,iridescenceMap:Fe,iridescenceThicknessMap:ve,sheen:ee,sheenColorMap:Pe,sheenRoughnessMap:He,specularMap:ze,specularColorMap:Ae,specularIntensityMap:We,transmission:ue,transmissionMap:H,thicknessMap:be,gradientMap:Se,opaque:M.transparent===!1&&M.blending===Ws&&M.alphaToCoverage===!1,alphaMap:Ie,alphaTest:me,alphaHash:fe,combine:M.combine,mapUv:Ee&&v(M.map.channel),aoMapUv:ie&&v(M.aoMap.channel),lightMapUv:ae&&v(M.lightMap.channel),bumpMapUv:se&&v(M.bumpMap.channel),normalMapUv:re&&v(M.normalMap.channel),displacementMapUv:Me&&v(M.displacementMap.channel),emissiveMapUv:pe&&v(M.emissiveMap.channel),metalnessMapUv:ge&&v(M.metalnessMap.channel),roughnessMapUv:Re&&v(M.roughnessMap.channel),anisotropyMapUv:ne&&v(M.anisotropyMap.channel),clearcoatMapUv:Oe&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:we&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:He&&v(M.sheenRoughnessMap.channel),specularMapUv:ze&&v(M.specularMap.channel),specularColorMapUv:Ae&&v(M.specularColorMap.channel),specularIntensityMapUv:We&&v(M.specularIntensityMap.channel),transmissionMapUv:H&&v(M.transmissionMap.channel),thicknessMapUv:be&&v(M.thicknessMap.channel),alphaMapUv:Ie&&v(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(re||Le),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!D.attributes.uv&&(Ee||Ie),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ce,skinning:O.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:J,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:qe,decodeVideoTexture:Ee&&M.map.isVideoTexture===!0&&rt.getTransfer(M.map.colorSpace)===lt,decodeVideoTextureEmissive:pe&&M.emissiveMap.isVideoTexture===!0&&rt.getTransfer(M.emissiveMap.colorSpace)===lt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===wt,flipSided:M.side===Gt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ne&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&M.extensions.multiDraw===!0||de)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return dt.vertexUv1s=l.has(1),dt.vertexUv2s=l.has(2),dt.vertexUv3s=l.has(3),l.clear(),dt}function p(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const P in M.defines)y.push(P),y.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(x(y,M),b(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function x(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function b(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function _(M){const y=m[M.type];let P;if(y){const I=Gn[y];P=na.clone(I.uniforms)}else P=M.uniforms;return P}function E(M,y){let P;for(let I=0,O=f.length;I<O;I++){const F=f[I];if(F.cacheKey===y){P=F,++P.usedTimes;break}}return P===void 0&&(P=new V1(i,y,M,r),f.push(P)),P}function T(M){if(--M.usedTimes===0){const y=f.indexOf(M);f[y]=f[f.length-1],f.pop(),M.destroy()}}function R(M){c.remove(M)}function S(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:T,releaseShaderCache:R,programs:f,dispose:S}}function $1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function K1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ch(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ph(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,h,d,m,v,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:h,material:d,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),e++,p}function o(u,h,d,m,v,g){const p=a(u,h,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,h,d,m,v,g){const p=a(u,h,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,h){t.length>1&&t.sort(u||K1),n.length>1&&n.sort(h||Ch),s.length>1&&s.sort(h||Ch)}function f(){for(let u=e,h=i.length;u<h;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:f,sort:l}}function Y1(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Ph,i.set(n,[a])):s>=r.length?(a=new Ph,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function J1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new xe};break;case"SpotLight":t={position:new k,direction:new k,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Z1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Q1=0;function ey(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ty(i){const e=new J1,t=Z1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);const s=new k,r=new Ze,a=new Ze;function o(l){let f=0,u=0,h=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,x=0,b=0,_=0,E=0,T=0,R=0;l.sort(ey);for(let M=0,y=l.length;M<y;M++){const P=l[M],I=P.color,O=P.intensity,F=P.distance,D=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=I.r*O,u+=I.g*O,h+=I.b*O;else if(P.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(P.sh.coefficients[U],O);R++}else if(P.isDirectionalLight){const U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const z=P.shadow,A=t.get(P);A.shadowIntensity=z.intensity,A.shadowBias=z.bias,A.shadowNormalBias=z.normalBias,A.shadowRadius=z.radius,A.shadowMapSize=z.mapSize,n.directionalShadow[d]=A,n.directionalShadowMap[d]=D,n.directionalShadowMatrix[d]=P.shadow.matrix,x++}n.directional[d]=U,d++}else if(P.isSpotLight){const U=e.get(P);U.position.setFromMatrixPosition(P.matrixWorld),U.color.copy(I).multiplyScalar(O),U.distance=F,U.coneCos=Math.cos(P.angle),U.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),U.decay=P.decay,n.spot[v]=U;const z=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,z.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[v]=z.matrix,P.castShadow){const A=t.get(P);A.shadowIntensity=z.intensity,A.shadowBias=z.bias,A.shadowNormalBias=z.normalBias,A.shadowRadius=z.radius,A.shadowMapSize=z.mapSize,n.spotShadow[v]=A,n.spotShadowMap[v]=D,_++}v++}else if(P.isRectAreaLight){const U=e.get(P);U.color.copy(I).multiplyScalar(O),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=U,g++}else if(P.isPointLight){const U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),U.distance=P.distance,U.decay=P.decay,P.castShadow){const z=P.shadow,A=t.get(P);A.shadowIntensity=z.intensity,A.shadowBias=z.bias,A.shadowNormalBias=z.normalBias,A.shadowRadius=z.radius,A.shadowMapSize=z.mapSize,A.shadowCameraNear=z.camera.near,A.shadowCameraFar=z.camera.far,n.pointShadow[m]=A,n.pointShadowMap[m]=D,n.pointShadowMatrix[m]=P.shadow.matrix,b++}n.point[m]=U,m++}else if(P.isHemisphereLight){const U=e.get(P);U.skyColor.copy(P.color).multiplyScalar(O),U.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[p]=U,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;const S=n.hash;(S.directionalLength!==d||S.pointLength!==m||S.spotLength!==v||S.rectAreaLength!==g||S.hemiLength!==p||S.numDirectionalShadows!==x||S.numPointShadows!==b||S.numSpotShadows!==_||S.numSpotMaps!==E||S.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,S.directionalLength=d,S.pointLength=m,S.spotLength=v,S.rectAreaLength=g,S.hemiLength=p,S.numDirectionalShadows=x,S.numPointShadows=b,S.numSpotShadows=_,S.numSpotMaps=E,S.numLightProbes=R,n.version=Q1++)}function c(l,f){let u=0,h=0,d=0,m=0,v=0;const g=f.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const b=l[p];if(b.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(b.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(b.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){const _=n.point[h];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),h++}else if(b.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:o,setupView:c,state:n}}function Lh(i){const e=new ty(i),t=[],n=[];function s(f){l.camera=f,t.length=0,n.length=0}function r(f){t.push(f)}function a(f){n.push(f)}function o(){e.setup(t)}function c(f){e.setupView(t,f)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function ny(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Lh(i),e.set(s,[o])):r>=a.length?(o=new Lh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const iy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sy=`uniform sampler2D shadow_pass;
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
}`;function ry(i,e,t){let n=new Nf;const s=new le,r=new le,a=new at,o=new iv({depthPacking:x0}),c=new sv,l={},f=t.maxTextureSize,u={[Yn]:Gt,[Gt]:Yn,[wt]:wt},h=new vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:iy,fragmentShader:sy}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const m=new ht;m.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Je(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Id;let p=this.type;this.render=function(T,R,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const M=i.getRenderTarget(),y=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),I=i.state;I.setBlending(xi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const O=p!==di&&this.type===di,F=p===di&&this.type!==di;for(let D=0,U=T.length;D<U;D++){const z=T[D],A=z.shadow;if(A===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);const B=A.getFrameExtents();if(s.multiply(B),r.copy(A.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/B.x),s.x=r.x*B.x,A.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/B.y),s.y=r.y*B.y,A.mapSize.y=r.y)),A.map===null||O===!0||F===!0){const W=this.type!==di?{minFilter:Zt,magFilter:Zt}:{};A.map!==null&&A.map.dispose(),A.map=new mn(s.x,s.y,W),A.map.texture.name=z.name+".shadowMap",A.camera.updateProjectionMatrix()}i.setRenderTarget(A.map),i.clear();const V=A.getViewportCount();for(let W=0;W<V;W++){const J=A.getViewport(W);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),I.viewport(a),A.updateMatrices(z,W),n=A.getFrustum(),_(R,S,A.camera,z,this.type)}A.isPointLightShadow!==!0&&this.type===di&&x(A,S),A.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(M,y,P)};function x(T,R){const S=e.update(v);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new mn(s.x,s.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,S,h,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,S,d,v,null)}function b(T,R,S,M){let y=null;const P=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)y=P;else if(y=S.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const I=y.uuid,O=R.uuid;let F=l[I];F===void 0&&(F={},l[I]=F);let D=F[O];D===void 0&&(D=y.clone(),F[O]=D,R.addEventListener("dispose",E)),y=D}if(y.visible=R.visible,y.wireframe=R.wireframe,M===di?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,S.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const I=i.properties.get(y);I.light=S}return y}function _(T,R,S,M,y){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===di)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);const O=e.update(T),F=T.material;if(Array.isArray(F)){const D=O.groups;for(let U=0,z=D.length;U<z;U++){const A=D[U],B=F[A.materialIndex];if(B&&B.visible){const V=b(T,B,M,y);T.onBeforeShadow(i,T,R,S,O,V,A),i.renderBufferDirect(S,null,O,V,T,A),T.onAfterShadow(i,T,R,S,O,V,A)}}}else if(F.visible){const D=b(T,F,M,y);T.onBeforeShadow(i,T,R,S,O,D,null),i.renderBufferDirect(S,null,O,D,T,null),T.onAfterShadow(i,T,R,S,O,D,null)}}const I=T.children;for(let O=0,F=I.length;O<F;O++)_(I[O],R,S,M,y)}function E(T){T.target.removeEventListener("dispose",E);for(const S in l){const M=l[S],y=T.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const ay={[fl]:ul,[hl]:ml,[dl]:gl,[Ys]:pl,[ul]:fl,[ml]:hl,[gl]:dl,[pl]:Ys};function oy(i,e){function t(){let H=!1;const be=new at;let Se=null;const Ie=new at(0,0,0,0);return{setMask:function(me){Se!==me&&!H&&(i.colorMask(me,me,me,me),Se=me)},setLocked:function(me){H=me},setClear:function(me,fe,Ne,qe,dt){dt===!0&&(me*=qe,fe*=qe,Ne*=qe),be.set(me,fe,Ne,qe),Ie.equals(be)===!1&&(i.clearColor(me,fe,Ne,qe),Ie.copy(be))},reset:function(){H=!1,Se=null,Ie.set(-1,0,0,0)}}}function n(){let H=!1,be=!1,Se=null,Ie=null,me=null;return{setReversed:function(fe){if(be!==fe){const Ne=e.get("EXT_clip_control");fe?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),be=fe;const qe=me;me=null,this.setClear(qe)}},getReversed:function(){return be},setTest:function(fe){fe?G(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(fe){Se!==fe&&!H&&(i.depthMask(fe),Se=fe)},setFunc:function(fe){if(be&&(fe=ay[fe]),Ie!==fe){switch(fe){case fl:i.depthFunc(i.NEVER);break;case ul:i.depthFunc(i.ALWAYS);break;case hl:i.depthFunc(i.LESS);break;case Ys:i.depthFunc(i.LEQUAL);break;case dl:i.depthFunc(i.EQUAL);break;case pl:i.depthFunc(i.GEQUAL);break;case ml:i.depthFunc(i.GREATER);break;case gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=fe}},setLocked:function(fe){H=fe},setClear:function(fe){me!==fe&&(be&&(fe=1-fe),i.clearDepth(fe),me=fe)},reset:function(){H=!1,Se=null,Ie=null,me=null,be=!1}}}function s(){let H=!1,be=null,Se=null,Ie=null,me=null,fe=null,Ne=null,qe=null,dt=null;return{setTest:function(ot){H||(ot?G(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(ot){be!==ot&&!H&&(i.stencilMask(ot),be=ot)},setFunc:function(ot,En,vn){(Se!==ot||Ie!==En||me!==vn)&&(i.stencilFunc(ot,En,vn),Se=ot,Ie=En,me=vn)},setOp:function(ot,En,vn){(fe!==ot||Ne!==En||qe!==vn)&&(i.stencilOp(ot,En,vn),fe=ot,Ne=En,qe=vn)},setLocked:function(ot){H=ot},setClear:function(ot){dt!==ot&&(i.clearStencil(ot),dt=ot)},reset:function(){H=!1,be=null,Se=null,Ie=null,me=null,fe=null,Ne=null,qe=null,dt=null}}}const r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let f={},u={},h=new WeakMap,d=[],m=null,v=!1,g=null,p=null,x=null,b=null,_=null,E=null,T=null,R=new xe(0,0,0),S=0,M=!1,y=null,P=null,I=null,O=null,F=null;const D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,z=0;const A=i.getParameter(i.VERSION);A.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(A)[1]),U=z>=1):A.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),U=z>=2);let B=null,V={};const W=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),X=new at().fromArray(W),Z=new at().fromArray(J);function he(H,be,Se,Ie){const me=new Uint8Array(4),fe=i.createTexture();i.bindTexture(H,fe),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<Se;Ne++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(be,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(be+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return fe}const j={};j[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),G(i.DEPTH_TEST),a.setFunc(Ys),se(!1),re(hu),G(i.CULL_FACE),ie(xi);function G(H){f[H]!==!0&&(i.enable(H),f[H]=!0)}function ce(H){f[H]!==!1&&(i.disable(H),f[H]=!1)}function _e(H,be){return u[H]!==be?(i.bindFramebuffer(H,be),u[H]=be,H===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=be),H===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=be),!0):!1}function de(H,be){let Se=d,Ie=!1;if(H){Se=h.get(be),Se===void 0&&(Se=[],h.set(be,Se));const me=H.textures;if(Se.length!==me.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Ne=me.length;fe<Ne;fe++)Se[fe]=i.COLOR_ATTACHMENT0+fe;Se.length=me.length,Ie=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(Se)}function Ee(H){return m!==H?(i.useProgram(H),m=H,!0):!1}const Ve={[as]:i.FUNC_ADD,[Km]:i.FUNC_SUBTRACT,[Ym]:i.FUNC_REVERSE_SUBTRACT};Ve[Jm]=i.MIN,Ve[Zm]=i.MAX;const N={[Qm]:i.ZERO,[e0]:i.ONE,[t0]:i.SRC_COLOR,[cl]:i.SRC_ALPHA,[o0]:i.SRC_ALPHA_SATURATE,[r0]:i.DST_COLOR,[i0]:i.DST_ALPHA,[n0]:i.ONE_MINUS_SRC_COLOR,[ll]:i.ONE_MINUS_SRC_ALPHA,[a0]:i.ONE_MINUS_DST_COLOR,[s0]:i.ONE_MINUS_DST_ALPHA,[c0]:i.CONSTANT_COLOR,[l0]:i.ONE_MINUS_CONSTANT_COLOR,[f0]:i.CONSTANT_ALPHA,[u0]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(H,be,Se,Ie,me,fe,Ne,qe,dt,ot){if(H===xi){v===!0&&(ce(i.BLEND),v=!1);return}if(v===!1&&(G(i.BLEND),v=!0),H!==$m){if(H!==g||ot!==M){if((p!==as||_!==as)&&(i.blendEquation(i.FUNC_ADD),p=as,_=as),ot)switch(H){case Ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ol:i.blendFunc(i.ONE,i.ONE);break;case du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ol:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case du:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}x=null,b=null,E=null,T=null,R.set(0,0,0),S=0,g=H,M=ot}return}me=me||be,fe=fe||Se,Ne=Ne||Ie,(be!==p||me!==_)&&(i.blendEquationSeparate(Ve[be],Ve[me]),p=be,_=me),(Se!==x||Ie!==b||fe!==E||Ne!==T)&&(i.blendFuncSeparate(N[Se],N[Ie],N[fe],N[Ne]),x=Se,b=Ie,E=fe,T=Ne),(qe.equals(R)===!1||dt!==S)&&(i.blendColor(qe.r,qe.g,qe.b,dt),R.copy(qe),S=dt),g=H,M=!1}function ae(H,be){H.side===wt?ce(i.CULL_FACE):G(i.CULL_FACE);let Se=H.side===Gt;be&&(Se=!Se),se(Se),H.blending===Ws&&H.transparent===!1?ie(xi):ie(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);const Ie=H.stencilWrite;o.setTest(Ie),Ie&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),pe(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?G(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(H){y!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),y=H)}function re(H){H!==Xm?(G(i.CULL_FACE),H!==P&&(H===hu?i.cullFace(i.BACK):H===qm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),P=H}function Me(H){H!==I&&(U&&i.lineWidth(H),I=H)}function pe(H,be,Se){H?(G(i.POLYGON_OFFSET_FILL),(O!==be||F!==Se)&&(i.polygonOffset(be,Se),O=be,F=Se)):ce(i.POLYGON_OFFSET_FILL)}function ge(H){H?G(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function Re(H){H===void 0&&(H=i.TEXTURE0+D-1),B!==H&&(i.activeTexture(H),B=H)}function Le(H,be,Se){Se===void 0&&(B===null?Se=i.TEXTURE0+D-1:Se=B);let Ie=V[Se];Ie===void 0&&(Ie={type:void 0,texture:void 0},V[Se]=Ie),(Ie.type!==H||Ie.texture!==be)&&(B!==Se&&(i.activeTexture(Se),B=Se),i.bindTexture(H,be||j[H]),Ie.type=H,Ie.texture=be)}function L(){const H=V[B];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ee(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ue(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function we(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ue(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Fe(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ve(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pe(H){X.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),X.copy(H))}function He(H){Z.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Z.copy(H))}function ze(H,be){let Se=l.get(be);Se===void 0&&(Se=new WeakMap,l.set(be,Se));let Ie=Se.get(H);Ie===void 0&&(Ie=i.getUniformBlockIndex(be,H.name),Se.set(H,Ie))}function Ae(H,be){const Ie=l.get(be).get(H);c.get(be)!==Ie&&(i.uniformBlockBinding(be,Ie,H.__bindingPointIndex),c.set(be,Ie))}function We(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},B=null,V={},u={},h=new WeakMap,d=[],m=null,v=!1,g=null,p=null,x=null,b=null,_=null,E=null,T=null,R=new xe(0,0,0),S=0,M=!1,y=null,P=null,I=null,O=null,F=null,X.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:G,disable:ce,bindFramebuffer:_e,drawBuffers:de,useProgram:Ee,setBlending:ie,setMaterial:ae,setFlipSided:se,setCullFace:re,setLineWidth:Me,setPolygonOffset:pe,setScissorTest:ge,activeTexture:Re,bindTexture:Le,unbindTexture:L,compressedTexImage2D:w,compressedTexImage3D:$,texImage2D:Fe,texImage3D:ve,updateUBOMapping:ze,uniformBlockBinding:Ae,texStorage2D:we,texStorage3D:Ue,texSubImage2D:ee,texSubImage3D:ue,compressedTexSubImage2D:ne,compressedTexSubImage3D:Oe,scissor:Pe,viewport:He,reset:We}}function cy(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,f=new WeakMap;let u;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,w){return d?new OffscreenCanvas(L,w):ea("canvas")}function v(L,w,$){let ee=1;const ue=Le(L);if((ue.width>$||ue.height>$)&&(ee=$/Math.max(ue.width,ue.height)),ee<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ne=Math.floor(ee*ue.width),Oe=Math.floor(ee*ue.height);u===void 0&&(u=m(ne,Oe));const we=w?m(ne,Oe):u;return we.width=ne,we.height=Oe,we.getContext("2d").drawImage(L,0,0,ne,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ne+"x"+Oe+")."),we}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),L;return L}function g(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function x(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(L,w,$,ee,ue=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ne=w;if(w===i.RED&&($===i.FLOAT&&(ne=i.R32F),$===i.HALF_FLOAT&&(ne=i.R16F),$===i.UNSIGNED_BYTE&&(ne=i.R8)),w===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ne=i.R8UI),$===i.UNSIGNED_SHORT&&(ne=i.R16UI),$===i.UNSIGNED_INT&&(ne=i.R32UI),$===i.BYTE&&(ne=i.R8I),$===i.SHORT&&(ne=i.R16I),$===i.INT&&(ne=i.R32I)),w===i.RG&&($===i.FLOAT&&(ne=i.RG32F),$===i.HALF_FLOAT&&(ne=i.RG16F),$===i.UNSIGNED_BYTE&&(ne=i.RG8)),w===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(ne=i.RG8UI),$===i.UNSIGNED_SHORT&&(ne=i.RG16UI),$===i.UNSIGNED_INT&&(ne=i.RG32UI),$===i.BYTE&&(ne=i.RG8I),$===i.SHORT&&(ne=i.RG16I),$===i.INT&&(ne=i.RG32I)),w===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),$===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),$===i.UNSIGNED_INT&&(ne=i.RGB32UI),$===i.BYTE&&(ne=i.RGB8I),$===i.SHORT&&(ne=i.RGB16I),$===i.INT&&(ne=i.RGB32I)),w===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),$===i.UNSIGNED_INT&&(ne=i.RGBA32UI),$===i.BYTE&&(ne=i.RGBA8I),$===i.SHORT&&(ne=i.RGBA16I),$===i.INT&&(ne=i.RGBA32I)),w===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),w===i.RGBA){const Oe=ue?Lo:rt.getTransfer(ee);$===i.FLOAT&&(ne=i.RGBA32F),$===i.HALF_FLOAT&&(ne=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ne=Oe===lt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(L,w){let $;return L?w===null||w===Bi||w===$r?$=i.DEPTH24_STENCIL8:w===Nn?$=i.DEPTH32F_STENCIL8:w===qr&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Bi||w===$r?$=i.DEPTH_COMPONENT24:w===Nn?$=i.DEPTH_COMPONENT32F:w===qr&&($=i.DEPTH_COMPONENT16),$}function E(L,w){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==Zt&&L.minFilter!==jt?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function T(L){const w=L.target;w.removeEventListener("dispose",T),S(w),w.isVideoTexture&&f.delete(w)}function R(L){const w=L.target;w.removeEventListener("dispose",R),y(w)}function S(L){const w=n.get(L);if(w.__webglInit===void 0)return;const $=L.source,ee=h.get($);if(ee){const ue=ee[w.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&M(L),Object.keys(ee).length===0&&h.delete($)}n.remove(L)}function M(L){const w=n.get(L);i.deleteTexture(w.__webglTexture);const $=L.source,ee=h.get($);delete ee[w.__cacheKey],a.memory.textures--}function y(L){const w=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(w.__webglFramebuffer[ee]))for(let ue=0;ue<w.__webglFramebuffer[ee].length;ue++)i.deleteFramebuffer(w.__webglFramebuffer[ee][ue]);else i.deleteFramebuffer(w.__webglFramebuffer[ee]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ee])}else{if(Array.isArray(w.__webglFramebuffer))for(let ee=0;ee<w.__webglFramebuffer.length;ee++)i.deleteFramebuffer(w.__webglFramebuffer[ee]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ee=0;ee<w.__webglColorRenderbuffer.length;ee++)w.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ee]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const $=L.textures;for(let ee=0,ue=$.length;ee<ue;ee++){const ne=n.get($[ee]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),a.memory.textures--),n.remove($[ee])}n.remove(L)}let P=0;function I(){P=0}function O(){const L=P;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),P+=1,L}function F(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function D(L,w){const $=n.get(L);if(L.isVideoTexture&&ge(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&$.__version!==L.version){const ee=L.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j($,L,w);return}}else L.isExternalTexture&&($.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+w)}function U(L,w){const $=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){j($,L,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+w)}function z(L,w){const $=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){j($,L,w);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+w)}function A(L,w){const $=n.get(L);if(L.version>0&&$.__version!==L.version){G($,L,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+w)}const B={[zi]:i.REPEAT,[Ui]:i.CLAMP_TO_EDGE,[Po]:i.MIRRORED_REPEAT},V={[Zt]:i.NEAREST,[Vd]:i.NEAREST_MIPMAP_NEAREST,[Pr]:i.NEAREST_MIPMAP_LINEAR,[jt]:i.LINEAR,[bo]:i.LINEAR_MIPMAP_NEAREST,[Wn]:i.LINEAR_MIPMAP_LINEAR},W={[y0]:i.NEVER,[A0]:i.ALWAYS,[M0]:i.LESS,[Qd]:i.LEQUAL,[w0]:i.EQUAL,[T0]:i.GEQUAL,[S0]:i.GREATER,[E0]:i.NOTEQUAL};function J(L,w){if(w.type===Nn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===jt||w.magFilter===bo||w.magFilter===Pr||w.magFilter===Wn||w.minFilter===jt||w.minFilter===bo||w.minFilter===Pr||w.minFilter===Wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,B[w.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,B[w.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,B[w.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,V[w.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,V[w.minFilter]),w.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,W[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Zt||w.minFilter!==Pr&&w.minFilter!==Wn||w.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function X(L,w){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",T));const ee=w.source;let ue=h.get(ee);ue===void 0&&(ue={},h.set(ee,ue));const ne=F(w);if(ne!==L.__cacheKey){ue[ne]===void 0&&(ue[ne]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ue[ne].usedTimes++;const Oe=ue[L.__cacheKey];Oe!==void 0&&(ue[L.__cacheKey].usedTimes--,Oe.usedTimes===0&&M(w)),L.__cacheKey=ne,L.__webglTexture=ue[ne].texture}return $}function Z(L,w,$){return Math.floor(Math.floor(L/$)/w)}function he(L,w,$,ee){const ne=L.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,$,ee,w.data);else{ne.sort((ve,Pe)=>ve.start-Pe.start);let Oe=0;for(let ve=1;ve<ne.length;ve++){const Pe=ne[Oe],He=ne[ve],ze=Pe.start+Pe.count,Ae=Z(He.start,w.width,4),We=Z(Pe.start,w.width,4);He.start<=ze+1&&Ae===We&&Z(He.start+He.count-1,w.width,4)===Ae?Pe.count=Math.max(Pe.count,He.start+He.count-Pe.start):(++Oe,ne[Oe]=He)}ne.length=Oe+1;const we=i.getParameter(i.UNPACK_ROW_LENGTH),Ue=i.getParameter(i.UNPACK_SKIP_PIXELS),Fe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let ve=0,Pe=ne.length;ve<Pe;ve++){const He=ne[ve],ze=Math.floor(He.start/4),Ae=Math.ceil(He.count/4),We=ze%w.width,H=Math.floor(ze/w.width),be=Ae,Se=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,We),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),t.texSubImage2D(i.TEXTURE_2D,0,We,H,be,Se,$,ee,w.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,we),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),i.pixelStorei(i.UNPACK_SKIP_ROWS,Fe)}}function j(L,w,$){let ee=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ee=i.TEXTURE_3D);const ue=X(L,w),ne=w.source;t.bindTexture(ee,L.__webglTexture,i.TEXTURE0+$);const Oe=n.get(ne);if(ne.version!==Oe.__version||ue===!0){t.activeTexture(i.TEXTURE0+$);const we=rt.getPrimaries(rt.workingColorSpace),Ue=w.colorSpace===gi?null:rt.getPrimaries(w.colorSpace),Fe=w.colorSpace===gi||we===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let ve=v(w.image,!1,s.maxTextureSize);ve=Re(w,ve);const Pe=r.convert(w.format,w.colorSpace),He=r.convert(w.type);let ze=b(w.internalFormat,Pe,He,w.colorSpace,w.isVideoTexture);J(ee,w);let Ae;const We=w.mipmaps,H=w.isVideoTexture!==!0,be=Oe.__version===void 0||ue===!0,Se=ne.dataReady,Ie=E(w,ve);if(w.isDepthTexture)ze=_(w.format===Yr,w.type),be&&(H?t.texStorage2D(i.TEXTURE_2D,1,ze,ve.width,ve.height):t.texImage2D(i.TEXTURE_2D,0,ze,ve.width,ve.height,0,Pe,He,null));else if(w.isDataTexture)if(We.length>0){H&&be&&t.texStorage2D(i.TEXTURE_2D,Ie,ze,We[0].width,We[0].height);for(let me=0,fe=We.length;me<fe;me++)Ae=We[me],H?Se&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Ae.width,Ae.height,Pe,He,Ae.data):t.texImage2D(i.TEXTURE_2D,me,ze,Ae.width,Ae.height,0,Pe,He,Ae.data);w.generateMipmaps=!1}else H?(be&&t.texStorage2D(i.TEXTURE_2D,Ie,ze,ve.width,ve.height),Se&&he(w,ve,Pe,He)):t.texImage2D(i.TEXTURE_2D,0,ze,ve.width,ve.height,0,Pe,He,ve.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){H&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,ze,We[0].width,We[0].height,ve.depth);for(let me=0,fe=We.length;me<fe;me++)if(Ae=We[me],w.format!==dn)if(Pe!==null)if(H){if(Se)if(w.layerUpdates.size>0){const Ne=ch(Ae.width,Ae.height,w.format,w.type);for(const qe of w.layerUpdates){const dt=Ae.data.subarray(qe*Ne/Ae.data.BYTES_PER_ELEMENT,(qe+1)*Ne/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,qe,Ae.width,Ae.height,1,Pe,dt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,Ae.width,Ae.height,ve.depth,Pe,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,ze,Ae.width,Ae.height,ve.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,Ae.width,Ae.height,ve.depth,Pe,He,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,ze,Ae.width,Ae.height,ve.depth,0,Pe,He,Ae.data)}else{H&&be&&t.texStorage2D(i.TEXTURE_2D,Ie,ze,We[0].width,We[0].height);for(let me=0,fe=We.length;me<fe;me++)Ae=We[me],w.format!==dn?Pe!==null?H?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,Ae.width,Ae.height,Pe,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,me,ze,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Se&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Ae.width,Ae.height,Pe,He,Ae.data):t.texImage2D(i.TEXTURE_2D,me,ze,Ae.width,Ae.height,0,Pe,He,Ae.data)}else if(w.isDataArrayTexture)if(H){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,ze,ve.width,ve.height,ve.depth),Se)if(w.layerUpdates.size>0){const me=ch(ve.width,ve.height,w.format,w.type);for(const fe of w.layerUpdates){const Ne=ve.data.subarray(fe*me/ve.data.BYTES_PER_ELEMENT,(fe+1)*me/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,ve.width,ve.height,1,Pe,He,Ne)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Pe,He,ve.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,ve.width,ve.height,ve.depth,0,Pe,He,ve.data);else if(w.isData3DTexture)H?(be&&t.texStorage3D(i.TEXTURE_3D,Ie,ze,ve.width,ve.height,ve.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Pe,He,ve.data)):t.texImage3D(i.TEXTURE_3D,0,ze,ve.width,ve.height,ve.depth,0,Pe,He,ve.data);else if(w.isFramebufferTexture){if(be)if(H)t.texStorage2D(i.TEXTURE_2D,Ie,ze,ve.width,ve.height);else{let me=ve.width,fe=ve.height;for(let Ne=0;Ne<Ie;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,ze,me,fe,0,Pe,He,null),me>>=1,fe>>=1}}else if(We.length>0){if(H&&be){const me=Le(We[0]);t.texStorage2D(i.TEXTURE_2D,Ie,ze,me.width,me.height)}for(let me=0,fe=We.length;me<fe;me++)Ae=We[me],H?Se&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Pe,He,Ae):t.texImage2D(i.TEXTURE_2D,me,ze,Pe,He,Ae);w.generateMipmaps=!1}else if(H){if(be){const me=Le(ve);t.texStorage2D(i.TEXTURE_2D,Ie,ze,me.width,me.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Pe,He,ve)}else t.texImage2D(i.TEXTURE_2D,0,ze,Pe,He,ve);g(w)&&p(ee),Oe.__version=ne.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function G(L,w,$){if(w.image.length!==6)return;const ee=X(L,w),ue=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+$);const ne=n.get(ue);if(ue.version!==ne.__version||ee===!0){t.activeTexture(i.TEXTURE0+$);const Oe=rt.getPrimaries(rt.workingColorSpace),we=w.colorSpace===gi?null:rt.getPrimaries(w.colorSpace),Ue=w.colorSpace===gi||Oe===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const Fe=w.isCompressedTexture||w.image[0].isCompressedTexture,ve=w.image[0]&&w.image[0].isDataTexture,Pe=[];for(let fe=0;fe<6;fe++)!Fe&&!ve?Pe[fe]=v(w.image[fe],!0,s.maxCubemapSize):Pe[fe]=ve?w.image[fe].image:w.image[fe],Pe[fe]=Re(w,Pe[fe]);const He=Pe[0],ze=r.convert(w.format,w.colorSpace),Ae=r.convert(w.type),We=b(w.internalFormat,ze,Ae,w.colorSpace),H=w.isVideoTexture!==!0,be=ne.__version===void 0||ee===!0,Se=ue.dataReady;let Ie=E(w,He);J(i.TEXTURE_CUBE_MAP,w);let me;if(Fe){H&&be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,We,He.width,He.height);for(let fe=0;fe<6;fe++){me=Pe[fe].mipmaps;for(let Ne=0;Ne<me.length;Ne++){const qe=me[Ne];w.format!==dn?ze!==null?H?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne,0,0,qe.width,qe.height,ze,qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne,We,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne,0,0,qe.width,qe.height,ze,Ae,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne,We,qe.width,qe.height,0,ze,Ae,qe.data)}}}else{if(me=w.mipmaps,H&&be){me.length>0&&Ie++;const fe=Le(Pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,We,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(ve){H?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Pe[fe].width,Pe[fe].height,ze,Ae,Pe[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,We,Pe[fe].width,Pe[fe].height,0,ze,Ae,Pe[fe].data);for(let Ne=0;Ne<me.length;Ne++){const dt=me[Ne].image[fe].image;H?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne+1,0,0,dt.width,dt.height,ze,Ae,dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne+1,We,dt.width,dt.height,0,ze,Ae,dt.data)}}else{H?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ze,Ae,Pe[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,We,ze,Ae,Pe[fe]);for(let Ne=0;Ne<me.length;Ne++){const qe=me[Ne];H?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne+1,0,0,ze,Ae,qe.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne+1,We,ze,Ae,qe.image[fe])}}}g(w)&&p(i.TEXTURE_CUBE_MAP),ne.__version=ue.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ce(L,w,$,ee,ue,ne){const Oe=r.convert($.format,$.colorSpace),we=r.convert($.type),Ue=b($.internalFormat,Oe,we,$.colorSpace),Fe=n.get(w),ve=n.get($);if(ve.__renderTarget=w,!Fe.__hasExternalTextures){const Pe=Math.max(1,w.width>>ne),He=Math.max(1,w.height>>ne);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,ne,Ue,Pe,He,w.depth,0,Oe,we,null):t.texImage2D(ue,ne,Ue,Pe,He,0,Oe,we,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),pe(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,ue,ve.__webglTexture,0,Me(w)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,ue,ve.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(L,w,$){if(i.bindRenderbuffer(i.RENDERBUFFER,L),w.depthBuffer){const ee=w.depthTexture,ue=ee&&ee.isDepthTexture?ee.type:null,ne=_(w.stencilBuffer,ue),Oe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=Me(w);pe(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,ne,w.width,w.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,ne,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ne,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,L)}else{const ee=w.textures;for(let ue=0;ue<ee.length;ue++){const ne=ee[ue],Oe=r.convert(ne.format,ne.colorSpace),we=r.convert(ne.type),Ue=b(ne.internalFormat,Oe,we,ne.colorSpace),Fe=Me(w);$&&pe(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Ue,w.width,w.height):pe(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe,Ue,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ue,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=n.get(w.depthTexture);ee.__renderTarget=w,(!ee.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),D(w.depthTexture,0);const ue=ee.__webglTexture,ne=Me(w);if(w.depthTexture.format===Kr)pe(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(w.depthTexture.format===Yr)pe(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function Ee(L){const w=n.get(L),$=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const ee=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ee){const ue=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ee.removeEventListener("dispose",ue)};ee.addEventListener("dispose",ue),w.__depthDisposeCallback=ue}w.__boundDepthTexture=ee}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const ee=L.texture.mipmaps;ee&&ee.length>0?de(w.__webglFramebuffer[0],L):de(w.__webglFramebuffer,L)}else if($){w.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ee]),w.__webglDepthbuffer[ee]===void 0)w.__webglDepthbuffer[ee]=i.createRenderbuffer(),_e(w.__webglDepthbuffer[ee],L,!1);else{const ue=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=w.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ne)}}else{const ee=L.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),_e(w.__webglDepthbuffer,L,!1);else{const ue=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(L,w,$){const ee=n.get(L);w!==void 0&&ce(ee.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Ee(L)}function N(L){const w=L.texture,$=n.get(L),ee=n.get(w);L.addEventListener("dispose",R);const ue=L.textures,ne=L.isWebGLCubeRenderTarget===!0,Oe=ue.length>1;if(Oe||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=w.version,a.memory.textures++),ne){$.__webglFramebuffer=[];for(let we=0;we<6;we++)if(w.mipmaps&&w.mipmaps.length>0){$.__webglFramebuffer[we]=[];for(let Ue=0;Ue<w.mipmaps.length;Ue++)$.__webglFramebuffer[we][Ue]=i.createFramebuffer()}else $.__webglFramebuffer[we]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){$.__webglFramebuffer=[];for(let we=0;we<w.mipmaps.length;we++)$.__webglFramebuffer[we]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Oe)for(let we=0,Ue=ue.length;we<Ue;we++){const Fe=n.get(ue[we]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&pe(L)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let we=0;we<ue.length;we++){const Ue=ue[we];$.__webglColorRenderbuffer[we]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[we]);const Fe=r.convert(Ue.format,Ue.colorSpace),ve=r.convert(Ue.type),Pe=b(Ue.internalFormat,Fe,ve,Ue.colorSpace,L.isXRRenderTarget===!0),He=Me(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,Pe,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,$.__webglColorRenderbuffer[we])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),_e($.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),J(i.TEXTURE_CUBE_MAP,w);for(let we=0;we<6;we++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ue=0;Ue<w.mipmaps.length;Ue++)ce($.__webglFramebuffer[we][Ue],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ue);else ce($.__webglFramebuffer[we],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);g(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let we=0,Ue=ue.length;we<Ue;we++){const Fe=ue[we],ve=n.get(Fe);let Pe=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Pe=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Pe,ve.__webglTexture),J(Pe,Fe),ce($.__webglFramebuffer,L,Fe,i.COLOR_ATTACHMENT0+we,Pe,0),g(Fe)&&p(Pe)}t.unbindTexture()}else{let we=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(we=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,ee.__webglTexture),J(we,w),w.mipmaps&&w.mipmaps.length>0)for(let Ue=0;Ue<w.mipmaps.length;Ue++)ce($.__webglFramebuffer[Ue],L,w,i.COLOR_ATTACHMENT0,we,Ue);else ce($.__webglFramebuffer,L,w,i.COLOR_ATTACHMENT0,we,0);g(w)&&p(we),t.unbindTexture()}L.depthBuffer&&Ee(L)}function ie(L){const w=L.textures;for(let $=0,ee=w.length;$<ee;$++){const ue=w[$];if(g(ue)){const ne=x(L),Oe=n.get(ue).__webglTexture;t.bindTexture(ne,Oe),p(ne),t.unbindTexture()}}}const ae=[],se=[];function re(L){if(L.samples>0){if(pe(L)===!1){const w=L.textures,$=L.width,ee=L.height;let ue=i.COLOR_BUFFER_BIT;const ne=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=n.get(L),we=w.length>1;if(we)for(let Fe=0;Fe<w.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);const Ue=L.texture.mipmaps;Ue&&Ue.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Fe=0;Fe<w.length;Fe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),we){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Fe]);const ve=n.get(w[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ve,0)}i.blitFramebuffer(0,0,$,ee,0,0,$,ee,ue,i.NEAREST),c===!0&&(ae.length=0,se.length=0,ae.push(i.COLOR_ATTACHMENT0+Fe),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ae.push(ne),se.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,se)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),we)for(let Fe=0;Fe<w.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Fe]);const ve=n.get(w[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const w=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Me(L){return Math.min(s.maxSamples,L.samples)}function pe(L){const w=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ge(L){const w=a.render.frame;f.get(L)!==w&&(f.set(L,w),L.update())}function Re(L,w){const $=L.colorSpace,ee=L.format,ue=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==Qt&&$!==gi&&(rt.getTransfer($)===lt?(ee!==dn||ue!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),w}function Le(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=I,this.setTexture2D=D,this.setTexture2DArray=U,this.setTexture3D=z,this.setTextureCube=A,this.rebindTextures=Ve,this.setupRenderTarget=N,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=pe}function ly(i,e){function t(n,s=gi){let r;const a=rt.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===Mf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wd)return i.BYTE;if(n===jd)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===yf)return i.INT;if(n===Bi)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Un)return i.HALF_FLOAT;if(n===$d)return i.ALPHA;if(n===Kd)return i.RGB;if(n===dn)return i.RGBA;if(n===Kr)return i.DEPTH_COMPONENT;if(n===Yr)return i.DEPTH_STENCIL;if(n===Go)return i.RED;if(n===Sf)return i.RED_INTEGER;if(n===Yd)return i.RG;if(n===Ef)return i.RG_INTEGER;if(n===Tf)return i.RGBA_INTEGER;if(n===xo||n===_o||n===yo||n===Mo)if(a===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xl||n===_l||n===yl||n===Ml)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wl||n===Sl||n===El)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wl||n===Sl)return a===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===El)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Ll||n===Dl||n===Il||n===Nl||n===Ul||n===kl||n===Fl||n===Ol||n===zl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Il)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ol)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bl||n===Hl||n===Gl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Bl)return a===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vl||n===Wl||n===jl||n===Xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const fy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uy=`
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

}`;class hy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new pp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new vt({vertexShader:fy,fragmentShader:uy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new $n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dy extends lr{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,u=null,h=null,d=null,m=null;const v=typeof XRWebGLBinding<"u",g=new hy,p={},x=t.getContextAttributes();let b=null,_=null;const E=[],T=[],R=new le;let S=null;const M=new Jt;M.viewport=new at;const y=new Jt;y.viewport=new at;const P=[M,y],I=new Sv;let O=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let G=E[j];return G===void 0&&(G=new _c,E[j]=G),G.getTargetRaySpace()},this.getControllerGrip=function(j){let G=E[j];return G===void 0&&(G=new _c,E[j]=G),G.getGripSpace()},this.getHand=function(j){let G=E[j];return G===void 0&&(G=new _c,E[j]=G),G.getHandSpace()};function D(j){const G=T.indexOf(j.inputSource);if(G===-1)return;const ce=E[G];ce!==void 0&&(ce.update(j.inputSource,j.frame,l||a),ce.dispatchEvent({type:j.type,data:j.inputSource}))}function U(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",z);for(let j=0;j<E.length;j++){const G=T[j];G!==null&&(T[j]=null,E[j].disconnect(G))}O=null,F=null,g.reset();for(const j in p)delete p[j];e.setRenderTarget(b),d=null,h=null,u=null,s=null,_=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",U),s.addEventListener("inputsourceschange",z),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,_e=null,de=null;x.depth&&(de=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=x.stencil?Yr:Kr,_e=x.stencil?$r:Bi);const Ee={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Ee),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new mn(h.textureWidth,h.textureHeight,{format:dn,type:kn,depthTexture:new kf(h.textureWidth,h.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const ce={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new mn(d.framebufferWidth,d.framebufferHeight,{format:dn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(j){for(let G=0;G<j.removed.length;G++){const ce=j.removed[G],_e=T.indexOf(ce);_e>=0&&(T[_e]=null,E[_e].disconnect(ce))}for(let G=0;G<j.added.length;G++){const ce=j.added[G];let _e=T.indexOf(ce);if(_e===-1){for(let Ee=0;Ee<E.length;Ee++)if(Ee>=T.length){T.push(ce),_e=Ee;break}else if(T[Ee]===null){T[Ee]=ce,_e=Ee;break}if(_e===-1)break}const de=E[_e];de&&de.connect(ce)}}const A=new k,B=new k;function V(j,G,ce){A.setFromMatrixPosition(G.matrixWorld),B.setFromMatrixPosition(ce.matrixWorld);const _e=A.distanceTo(B),de=G.projectionMatrix.elements,Ee=ce.projectionMatrix.elements,Ve=de[14]/(de[10]-1),N=de[14]/(de[10]+1),ie=(de[9]+1)/de[5],ae=(de[9]-1)/de[5],se=(de[8]-1)/de[0],re=(Ee[8]+1)/Ee[0],Me=Ve*se,pe=Ve*re,ge=_e/(-se+re),Re=ge*-se;if(G.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Re),j.translateZ(ge),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),de[10]===-1)j.projectionMatrix.copy(G.projectionMatrix),j.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{const Le=Ve+ge,L=N+ge,w=Me-Re,$=pe+(_e-Re),ee=ie*N/L*Le,ue=ae*N/L*Le;j.projectionMatrix.makePerspective(w,$,ee,ue,Le,L),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function W(j,G){G===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(G.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let G=j.near,ce=j.far;g.texture!==null&&(g.depthNear>0&&(G=g.depthNear),g.depthFar>0&&(ce=g.depthFar)),I.near=y.near=M.near=G,I.far=y.far=M.far=ce,(O!==I.near||F!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,F=I.far),I.layers.mask=j.layers.mask|6,M.layers.mask=I.layers.mask&3,y.layers.mask=I.layers.mask&5;const _e=j.parent,de=I.cameras;W(I,_e);for(let Ee=0;Ee<de.length;Ee++)W(de[Ee],_e);de.length===2?V(I,M,y):I.projectionMatrix.copy(M.projectionMatrix),J(j,I,_e)};function J(j,G,ce){ce===null?j.matrix.copy(G.matrixWorld):(j.matrix.copy(ce.matrixWorld),j.matrix.invert(),j.matrix.multiply(G.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(G.projectionMatrix),j.projectionMatrixInverse.copy(G.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Qs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(j){c=j,h!==null&&(h.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(j){return p[j]};let X=null;function Z(j,G){if(f=G.getViewerPose(l||a),m=G,f!==null){const ce=f.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let _e=!1;ce.length!==I.cameras.length&&(I.cameras.length=0,_e=!0);for(let N=0;N<ce.length;N++){const ie=ce[N];let ae=null;if(d!==null)ae=d.getViewport(ie);else{const re=u.getViewSubImage(h,ie);ae=re.viewport,N===0&&(e.setRenderTargetTextures(_,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(_))}let se=P[N];se===void 0&&(se=new Jt,se.layers.enable(N),se.viewport=new at,P[N]=se),se.matrix.fromArray(ie.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(ie.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(ae.x,ae.y,ae.width,ae.height),N===0&&(I.matrix.copy(se.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),_e===!0&&I.cameras.push(se)}const de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const N=u.getDepthInformation(ce[0]);N&&N.isValid&&N.texture&&g.init(N,s.renderState)}if(de&&de.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let N=0;N<ce.length;N++){const ie=ce[N].camera;if(ie){let ae=p[ie];ae||(ae=new pp,p[ie]=ae);const se=u.getCameraImage(ie);ae.sourceTexture=se}}}}for(let ce=0;ce<E.length;ce++){const _e=T[ce],de=E[ce];_e!==null&&de!==void 0&&de.update(_e,G,l||a)}X&&X(j,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),m=null}const he=new Ap;he.setAnimationLoop(Z),this.setAnimationLoop=function(j){X=j},this.dispose=function(){}}}const Ki=new Jn,py=new Ze;function my(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,rp(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,b,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,x,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Gt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Gt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=e.get(p),b=x.envMap,_=x.envMapRotation;b&&(g.envMap.value=b,Ki.copy(_),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),g.envMapRotation.value.setFromMatrix4(py.makeRotationFromEuler(Ki)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Gt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gy(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,b){const _=b.program;n.uniformBlockBinding(x,_)}function l(x,b){let _=s[x.id];_===void 0&&(m(x),_=f(x),s[x.id]=_,x.addEventListener("dispose",g));const E=b.program;n.updateUBOMapping(x,E);const T=e.render.frame;r[x.id]!==T&&(h(x),r[x.id]=T)}function f(x){const b=u();x.__bindingPointIndex=b;const _=i.createBuffer(),E=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){const b=s[x.id],_=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,R=_.length;T<R;T++){const S=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,y=S.length;M<y;M++){const P=S[M];if(d(P,T,M,E)===!0){const I=P.__offset,O=Array.isArray(P.value)?P.value:[P.value];let F=0;for(let D=0;D<O.length;D++){const U=O[D],z=v(U);typeof U=="number"||typeof U=="boolean"?(P.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,I+F,P.__data)):U.isMatrix3?(P.__data[0]=U.elements[0],P.__data[1]=U.elements[1],P.__data[2]=U.elements[2],P.__data[3]=0,P.__data[4]=U.elements[3],P.__data[5]=U.elements[4],P.__data[6]=U.elements[5],P.__data[7]=0,P.__data[8]=U.elements[6],P.__data[9]=U.elements[7],P.__data[10]=U.elements[8],P.__data[11]=0):(U.toArray(P.__data,F),F+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,b,_,E){const T=x.value,R=b+"_"+_;if(E[R]===void 0)return typeof T=="number"||typeof T=="boolean"?E[R]=T:E[R]=T.clone(),!0;{const S=E[R];if(typeof T=="number"||typeof T=="boolean"){if(S!==T)return E[R]=T,!0}else if(S.equals(T)===!1)return S.copy(T),!0}return!1}function m(x){const b=x.uniforms;let _=0;const E=16;for(let R=0,S=b.length;R<S;R++){const M=Array.isArray(b[R])?b[R]:[b[R]];for(let y=0,P=M.length;y<P;y++){const I=M[y],O=Array.isArray(I.value)?I.value:[I.value];for(let F=0,D=O.length;F<D;F++){const U=O[F],z=v(U),A=_%E,B=A%z.boundary,V=A+B;_+=B,V!==0&&E-V<z.storage&&(_+=E-V),I.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=z.storage}}}const T=_%E;return T>0&&(_+=E-T),x.__size=_,x.__cache={},this}function v(x){const b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function g(x){const b=x.target;b.removeEventListener("dispose",g);const _=a.indexOf(b.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class vy{constructor(e={}){const{canvas:t=W0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const x=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let E=!1;this._outputColorSpace=Lt;let T=0,R=0,S=null,M=-1,y=null;const P=new at,I=new at;let O=null;const F=new xe(0);let D=0,U=t.width,z=t.height,A=1,B=null,V=null;const W=new at(0,0,U,z),J=new at(0,0,U,z);let X=!1;const Z=new Nf;let he=!1,j=!1;const G=new Ze,ce=new k,_e=new at,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ee=!1;function Ve(){return S===null?A:1}let N=n;function ie(C,q){return t.getContext(C,q)}try{const C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${xf}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",me,!1),N===null){const q="webgl2";if(N=ie(q,C),N===null)throw ie(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ae,se,re,Me,pe,ge,Re,Le,L,w,$,ee,ue,ne,Oe,we,Ue,Fe,ve,Pe,He,ze,Ae,We;function H(){ae=new A_(N),ae.init(),ze=new ly(N,ae),se=new __(N,ae,e,ze),re=new oy(N,ae),se.reversedDepthBuffer&&h&&re.buffers.depth.setReversed(!0),Me=new P_(N),pe=new $1,ge=new cy(N,ae,re,pe,se,ze,Me),Re=new M_(_),Le=new T_(_),L=new kv(N),Ae=new b_(N,L),w=new R_(N,L,Me,Ae),$=new D_(N,w,L,Me),ve=new L_(N,se,ge),we=new y_(pe),ee=new q1(_,Re,Le,ae,se,Ae,we),ue=new my(_,pe),ne=new Y1,Oe=new ny(ae),Fe=new v_(_,Re,Le,re,$,d,c),Ue=new ry(_,$,se),We=new gy(N,Me,se,re),Pe=new x_(N,ae,Me),He=new C_(N,ae,Me),Me.programs=ee.programs,_.capabilities=se,_.extensions=ae,_.properties=pe,_.renderLists=ne,_.shadowMap=Ue,_.state=re,_.info=Me}H();const be=new dy(_,N);this.xr=be,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const C=ae.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ae.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(C){C!==void 0&&(A=C,this.setSize(U,z,!1))},this.getSize=function(C){return C.set(U,z)},this.setSize=function(C,q,Q=!0){if(be.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,z=q,t.width=Math.floor(C*A),t.height=Math.floor(q*A),Q===!0&&(t.style.width=C+"px",t.style.height=q+"px"),this.setViewport(0,0,C,q)},this.getDrawingBufferSize=function(C){return C.set(U*A,z*A).floor()},this.setDrawingBufferSize=function(C,q,Q){U=C,z=q,A=Q,t.width=Math.floor(C*Q),t.height=Math.floor(q*Q),this.setViewport(0,0,C,q)},this.getCurrentViewport=function(C){return C.copy(P)},this.getViewport=function(C){return C.copy(W)},this.setViewport=function(C,q,Q,te){C.isVector4?W.set(C.x,C.y,C.z,C.w):W.set(C,q,Q,te),re.viewport(P.copy(W).multiplyScalar(A).round())},this.getScissor=function(C){return C.copy(J)},this.setScissor=function(C,q,Q,te){C.isVector4?J.set(C.x,C.y,C.z,C.w):J.set(C,q,Q,te),re.scissor(I.copy(J).multiplyScalar(A).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(C){re.setScissorTest(X=C)},this.setOpaqueSort=function(C){B=C},this.setTransparentSort=function(C){V=C},this.getClearColor=function(C){return C.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(C=!0,q=!0,Q=!0){let te=0;if(C){let K=!1;if(S!==null){const ye=S.texture.format;K=ye===Tf||ye===Ef||ye===Sf}if(K){const ye=S.texture.type,De=ye===kn||ye===Bi||ye===qr||ye===$r||ye===Mf||ye===wf,Be=Fe.getClearColor(),ke=Fe.getClearAlpha(),$e=Be.r,Ke=Be.g,Ge=Be.b;De?(m[0]=$e,m[1]=Ke,m[2]=Ge,m[3]=ke,N.clearBufferuiv(N.COLOR,0,m)):(v[0]=$e,v[1]=Ke,v[2]=Ge,v[3]=ke,N.clearBufferiv(N.COLOR,0,v))}else te|=N.COLOR_BUFFER_BIT}q&&(te|=N.DEPTH_BUFFER_BIT),Q&&(te|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Fe.dispose(),ne.dispose(),Oe.dispose(),pe.dispose(),Re.dispose(),Le.dispose(),$.dispose(),Ae.dispose(),We.dispose(),ee.dispose(),be.dispose(),be.removeEventListener("sessionstart",vn),be.removeEventListener("sessionend",Si),ti.stop()};function Se(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const C=Me.autoReset,q=Ue.enabled,Q=Ue.autoUpdate,te=Ue.needsUpdate,K=Ue.type;H(),Me.autoReset=C,Ue.enabled=q,Ue.autoUpdate=Q,Ue.needsUpdate=te,Ue.type=K}function me(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function fe(C){const q=C.target;q.removeEventListener("dispose",fe),Ne(q)}function Ne(C){qe(C),pe.remove(C)}function qe(C){const q=pe.get(C).programs;q!==void 0&&(q.forEach(function(Q){ee.releaseProgram(Q)}),C.isShaderMaterial&&ee.releaseShaderCache(C))}this.renderBufferDirect=function(C,q,Q,te,K,ye){q===null&&(q=de);const De=K.isMesh&&K.matrixWorld.determinant()<0,Be=Te(C,q,Q,te,K);re.setMaterial(te,De);let ke=Q.index,$e=1;if(te.wireframe===!0){if(ke=w.getWireframeAttribute(Q),ke===void 0)return;$e=2}const Ke=Q.drawRange,Ge=Q.attributes.position;let st=Ke.start*$e,pt=(Ke.start+Ke.count)*$e;ye!==null&&(st=Math.max(st,ye.start*$e),pt=Math.min(pt,(ye.start+ye.count)*$e)),ke!==null?(st=Math.max(st,0),pt=Math.min(pt,ke.count)):Ge!=null&&(st=Math.max(st,0),pt=Math.min(pt,Ge.count));const Et=pt-st;if(Et<0||Et===1/0)return;Ae.setup(K,te,Be,Q,ke);let bt,gt=Pe;if(ke!==null&&(bt=L.get(ke),gt=He,gt.setIndex(bt)),K.isMesh)te.wireframe===!0?(re.setLineWidth(te.wireframeLinewidth*Ve()),gt.setMode(N.LINES)):gt.setMode(N.TRIANGLES);else if(K.isLine){let je=te.linewidth;je===void 0&&(je=1),re.setLineWidth(je*Ve()),K.isLineSegments?gt.setMode(N.LINES):K.isLineLoop?gt.setMode(N.LINE_LOOP):gt.setMode(N.LINE_STRIP)}else K.isPoints?gt.setMode(N.POINTS):K.isSprite&&gt.setMode(N.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)ta("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))gt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const je=K._multiDrawStarts,_t=K._multiDrawCounts,ct=K._multiDrawCount,on=ke?L.get(ke).bytesPerElement:1,vs=pe.get(te).currentProgram.getUniforms();for(let cn=0;cn<ct;cn++)vs.setValue(N,"_gl_DrawID",cn),gt.render(je[cn]/on,_t[cn])}else if(K.isInstancedMesh)gt.renderInstances(st,Et,K.count);else if(Q.isInstancedBufferGeometry){const je=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,_t=Math.min(Q.instanceCount,je);gt.renderInstances(st,Et,_t)}else gt.render(st,Et)};function dt(C,q,Q){C.transparent===!0&&C.side===wt&&C.forceSinglePass===!1?(C.side=Gt,C.needsUpdate=!0,Gi(C,q,Q),C.side=Yn,C.needsUpdate=!0,Gi(C,q,Q),C.side=wt):Gi(C,q,Q)}this.compile=function(C,q,Q=null){Q===null&&(Q=C),p=Oe.get(Q),p.init(q),b.push(p),Q.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),C!==Q&&C.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();const te=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const ye=K.material;if(ye)if(Array.isArray(ye))for(let De=0;De<ye.length;De++){const Be=ye[De];dt(Be,Q,K),te.add(Be)}else dt(ye,Q,K),te.add(ye)}),p=b.pop(),te},this.compileAsync=function(C,q,Q=null){const te=this.compile(C,q,Q);return new Promise(K=>{function ye(){if(te.forEach(function(De){pe.get(De).currentProgram.isReady()&&te.delete(De)}),te.size===0){K(C);return}setTimeout(ye,10)}ae.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let ot=null;function En(C){ot&&ot(C)}function vn(){ti.stop()}function Si(){ti.start()}const ti=new Ap;ti.setAnimationLoop(En),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(C){ot=C,be.setAnimationLoop(C),C===null?ti.stop():ti.start()},be.addEventListener("sessionstart",vn),be.addEventListener("sessionend",Si),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(be.cameraAutoUpdate===!0&&be.updateCamera(q),q=be.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,q,S),p=Oe.get(C,b.length),p.init(q),b.push(p),G.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Z.setFromProjectionMatrix(G,jn,q.reversedDepth),j=this.localClippingEnabled,he=we.init(this.clippingPlanes,j),g=ne.get(C,x.length),g.init(),x.push(g),be.enabled===!0&&be.isPresenting===!0){const ye=_.xr.getDepthSensingMesh();ye!==null&&pr(ye,q,-1/0,_.sortObjects)}pr(C,q,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(B,V),Ee=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,Ee&&Fe.addToRenderList(g,C),this.info.render.frame++,he===!0&&we.beginShadows();const Q=p.state.shadowsArray;Ue.render(Q,C,q),he===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();const te=g.opaque,K=g.transmissive;if(p.setupLights(),q.isArrayCamera){const ye=q.cameras;if(K.length>0)for(let De=0,Be=ye.length;De<Be;De++){const ke=ye[De];ms(te,K,C,ke)}Ee&&Fe.render(C);for(let De=0,Be=ye.length;De<Be;De++){const ke=ye[De];xa(g,C,ke,ke.viewport)}}else K.length>0&&ms(te,K,C,q),Ee&&Fe.render(C),xa(g,C,q);S!==null&&R===0&&(ge.updateMultisampleRenderTarget(S),ge.updateRenderTargetMipmap(S)),C.isScene===!0&&C.onAfterRender(_,C,q),Ae.resetDefaultState(),M=-1,y=null,b.pop(),b.length>0?(p=b[b.length-1],he===!0&&we.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function pr(C,q,Q,te){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)Q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(q);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Z.intersectsSprite(C)){te&&_e.setFromMatrixPosition(C.matrixWorld).applyMatrix4(G);const De=$.update(C),Be=C.material;Be.visible&&g.push(C,De,Be,Q,_e.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Z.intersectsObject(C))){const De=$.update(C),Be=C.material;if(te&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),_e.copy(C.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),_e.copy(De.boundingSphere.center)),_e.applyMatrix4(C.matrixWorld).applyMatrix4(G)),Array.isArray(Be)){const ke=De.groups;for(let $e=0,Ke=ke.length;$e<Ke;$e++){const Ge=ke[$e],st=Be[Ge.materialIndex];st&&st.visible&&g.push(C,De,st,Q,_e.z,Ge)}}else Be.visible&&g.push(C,De,Be,Q,_e.z,null)}}const ye=C.children;for(let De=0,Be=ye.length;De<Be;De++)pr(ye[De],q,Q,te)}function xa(C,q,Q,te){const K=C.opaque,ye=C.transmissive,De=C.transparent;p.setupLightsView(Q),he===!0&&we.setGlobalState(_.clippingPlanes,Q),te&&re.viewport(P.copy(te)),K.length>0&&gs(K,q,Q),ye.length>0&&gs(ye,q,Q),De.length>0&&gs(De,q,Q),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function ms(C,q,Q,te){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[te.id]===void 0&&(p.state.transmissionRenderTarget[te.id]=new mn(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?Un:kn,minFilter:Wn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));const ye=p.state.transmissionRenderTarget[te.id],De=te.viewport||P;ye.setSize(De.z*_.transmissionResolutionScale,De.w*_.transmissionResolutionScale);const Be=_.getRenderTarget(),ke=_.getActiveCubeFace(),$e=_.getActiveMipmapLevel();_.setRenderTarget(ye),_.getClearColor(F),D=_.getClearAlpha(),D<1&&_.setClearColor(16777215,.5),_.clear(),Ee&&Fe.render(Q);const Ke=_.toneMapping;_.toneMapping=Fi;const Ge=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),p.setupLightsView(te),he===!0&&we.setGlobalState(_.clippingPlanes,te),gs(C,Q,te),ge.updateMultisampleRenderTarget(ye),ge.updateRenderTargetMipmap(ye),ae.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let pt=0,Et=q.length;pt<Et;pt++){const bt=q[pt],gt=bt.object,je=bt.geometry,_t=bt.material,ct=bt.group;if(_t.side===wt&&gt.layers.test(te.layers)){const on=_t.side;_t.side=Gt,_t.needsUpdate=!0,Ei(gt,Q,te,je,_t,ct),_t.side=on,_t.needsUpdate=!0,st=!0}}st===!0&&(ge.updateMultisampleRenderTarget(ye),ge.updateRenderTargetMipmap(ye))}_.setRenderTarget(Be,ke,$e),_.setClearColor(F,D),Ge!==void 0&&(te.viewport=Ge),_.toneMapping=Ke}function gs(C,q,Q){const te=q.isScene===!0?q.overrideMaterial:null;for(let K=0,ye=C.length;K<ye;K++){const De=C[K],Be=De.object,ke=De.geometry,$e=De.group;let Ke=De.material;Ke.allowOverride===!0&&te!==null&&(Ke=te),Be.layers.test(Q.layers)&&Ei(Be,q,Q,ke,Ke,$e)}}function Ei(C,q,Q,te,K,ye){C.onBeforeRender(_,q,Q,te,K,ye),C.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(_,q,Q,te,C,ye),K.transparent===!0&&K.side===wt&&K.forceSinglePass===!1?(K.side=Gt,K.needsUpdate=!0,_.renderBufferDirect(Q,q,te,K,C,ye),K.side=Yn,K.needsUpdate=!0,_.renderBufferDirect(Q,q,te,K,C,ye),K.side=wt):_.renderBufferDirect(Q,q,te,K,C,ye),C.onAfterRender(_,q,Q,te,K,ye)}function Gi(C,q,Q){q.isScene!==!0&&(q=de);const te=pe.get(C),K=p.state.lights,ye=p.state.shadowsArray,De=K.state.version,Be=ee.getParameters(C,K.state,ye,q,Q),ke=ee.getProgramCacheKey(Be);let $e=te.programs;te.environment=C.isMeshStandardMaterial?q.environment:null,te.fog=q.fog,te.envMap=(C.isMeshStandardMaterial?Le:Re).get(C.envMap||te.environment),te.envMapRotation=te.environment!==null&&C.envMap===null?q.environmentRotation:C.envMapRotation,$e===void 0&&(C.addEventListener("dispose",fe),$e=new Map,te.programs=$e);let Ke=$e.get(ke);if(Ke!==void 0){if(te.currentProgram===Ke&&te.lightsStateVersion===De)return oe(C,Be),Ke}else Be.uniforms=ee.getUniforms(C),C.onBeforeCompile(Be,_),Ke=ee.acquireProgram(Be,ke),$e.set(ke,Ke),te.uniforms=Be.uniforms;const Ge=te.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ge.clippingPlanes=we.uniform),oe(C,Be),te.needsLights=Qe(C),te.lightsStateVersion=De,te.needsLights&&(Ge.ambientLightColor.value=K.state.ambient,Ge.lightProbe.value=K.state.probe,Ge.directionalLights.value=K.state.directional,Ge.directionalLightShadows.value=K.state.directionalShadow,Ge.spotLights.value=K.state.spot,Ge.spotLightShadows.value=K.state.spotShadow,Ge.rectAreaLights.value=K.state.rectArea,Ge.ltc_1.value=K.state.rectAreaLTC1,Ge.ltc_2.value=K.state.rectAreaLTC2,Ge.pointLights.value=K.state.point,Ge.pointLightShadows.value=K.state.pointShadow,Ge.hemisphereLights.value=K.state.hemi,Ge.directionalShadowMap.value=K.state.directionalShadowMap,Ge.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ge.spotShadowMap.value=K.state.spotShadowMap,Ge.spotLightMatrix.value=K.state.spotLightMatrix,Ge.spotLightMap.value=K.state.spotLightMap,Ge.pointShadowMap.value=K.state.pointShadowMap,Ge.pointShadowMatrix.value=K.state.pointShadowMatrix),te.currentProgram=Ke,te.uniformsList=null,Ke}function Y(C){if(C.uniformsList===null){const q=C.currentProgram.getUniforms();C.uniformsList=wo.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function oe(C,q){const Q=pe.get(C);Q.outputColorSpace=q.outputColorSpace,Q.batching=q.batching,Q.batchingColor=q.batchingColor,Q.instancing=q.instancing,Q.instancingColor=q.instancingColor,Q.instancingMorph=q.instancingMorph,Q.skinning=q.skinning,Q.morphTargets=q.morphTargets,Q.morphNormals=q.morphNormals,Q.morphColors=q.morphColors,Q.morphTargetsCount=q.morphTargetsCount,Q.numClippingPlanes=q.numClippingPlanes,Q.numIntersection=q.numClipIntersection,Q.vertexAlphas=q.vertexAlphas,Q.vertexTangents=q.vertexTangents,Q.toneMapping=q.toneMapping}function Te(C,q,Q,te,K){q.isScene!==!0&&(q=de),ge.resetTextureUnits();const ye=q.fog,De=te.isMeshStandardMaterial?q.environment:null,Be=S===null?_.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Qt,ke=(te.isMeshStandardMaterial?Le:Re).get(te.envMap||De),$e=te.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Ke=!!Q.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ge=!!Q.morphAttributes.position,st=!!Q.morphAttributes.normal,pt=!!Q.morphAttributes.color;let Et=Fi;te.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Et=_.toneMapping);const bt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,gt=bt!==void 0?bt.length:0,je=pe.get(te),_t=p.state.lights;if(he===!0&&(j===!0||C!==y)){const Xt=C===y&&te.id===M;we.setState(te,C,Xt)}let ct=!1;te.version===je.__version?(je.needsLights&&je.lightsStateVersion!==_t.state.version||je.outputColorSpace!==Be||K.isBatchedMesh&&je.batching===!1||!K.isBatchedMesh&&je.batching===!0||K.isBatchedMesh&&je.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&je.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&je.instancing===!1||!K.isInstancedMesh&&je.instancing===!0||K.isSkinnedMesh&&je.skinning===!1||!K.isSkinnedMesh&&je.skinning===!0||K.isInstancedMesh&&je.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&je.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&je.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&je.instancingMorph===!1&&K.morphTexture!==null||je.envMap!==ke||te.fog===!0&&je.fog!==ye||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==we.numPlanes||je.numIntersection!==we.numIntersection)||je.vertexAlphas!==$e||je.vertexTangents!==Ke||je.morphTargets!==Ge||je.morphNormals!==st||je.morphColors!==pt||je.toneMapping!==Et||je.morphTargetsCount!==gt)&&(ct=!0):(ct=!0,je.__version=te.version);let on=je.currentProgram;ct===!0&&(on=Gi(te,q,K));let vs=!1,cn=!1,mr=!1;const yt=on.getUniforms(),bn=je.uniforms;if(re.useProgram(on.program)&&(vs=!0,cn=!0,mr=!0),te.id!==M&&(M=te.id,cn=!0),vs||y!==C){re.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),yt.setValue(N,"projectionMatrix",C.projectionMatrix),yt.setValue(N,"viewMatrix",C.matrixWorldInverse);const en=yt.map.cameraPosition;en!==void 0&&en.setValue(N,ce.setFromMatrixPosition(C.matrixWorld)),se.logarithmicDepthBuffer&&yt.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&yt.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),y!==C&&(y=C,cn=!0,mr=!0)}if(K.isSkinnedMesh){yt.setOptional(N,K,"bindMatrix"),yt.setOptional(N,K,"bindMatrixInverse");const Xt=K.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),yt.setValue(N,"boneTexture",Xt.boneTexture,ge))}K.isBatchedMesh&&(yt.setOptional(N,K,"batchingTexture"),yt.setValue(N,"batchingTexture",K._matricesTexture,ge),yt.setOptional(N,K,"batchingIdTexture"),yt.setValue(N,"batchingIdTexture",K._indirectTexture,ge),yt.setOptional(N,K,"batchingColorTexture"),K._colorsTexture!==null&&yt.setValue(N,"batchingColorTexture",K._colorsTexture,ge));const xn=Q.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&ve.update(K,Q,on),(cn||je.receiveShadow!==K.receiveShadow)&&(je.receiveShadow=K.receiveShadow,yt.setValue(N,"receiveShadow",K.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(bn.envMap.value=ke,bn.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&q.environment!==null&&(bn.envMapIntensity.value=q.environmentIntensity),cn&&(yt.setValue(N,"toneMappingExposure",_.toneMappingExposure),je.needsLights&&nt(bn,mr),ye&&te.fog===!0&&ue.refreshFogUniforms(bn,ye),ue.refreshMaterialUniforms(bn,te,A,z,p.state.transmissionRenderTarget[C.id]),wo.upload(N,Y(je),bn,ge)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(wo.upload(N,Y(je),bn,ge),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&yt.setValue(N,"center",K.center),yt.setValue(N,"modelViewMatrix",K.modelViewMatrix),yt.setValue(N,"normalMatrix",K.normalMatrix),yt.setValue(N,"modelMatrix",K.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){const Xt=te.uniformsGroups;for(let en=0,$o=Xt.length;en<$o;en++){const Vi=Xt[en];We.update(Vi,on),We.bind(Vi,on)}}return on}function nt(C,q){C.ambientLightColor.needsUpdate=q,C.lightProbe.needsUpdate=q,C.directionalLights.needsUpdate=q,C.directionalLightShadows.needsUpdate=q,C.pointLights.needsUpdate=q,C.pointLightShadows.needsUpdate=q,C.spotLights.needsUpdate=q,C.spotLightShadows.needsUpdate=q,C.rectAreaLights.needsUpdate=q,C.hemisphereLights.needsUpdate=q}function Qe(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(C,q,Q){const te=pe.get(C);te.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),pe.get(C.texture).__webglTexture=q,pe.get(C.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:Q,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,q){const Q=pe.get(C);Q.__webglFramebuffer=q,Q.__useDefaultFramebuffer=q===void 0};const Ct=N.createFramebuffer();this.setRenderTarget=function(C,q=0,Q=0){S=C,T=q,R=Q;let te=!0,K=null,ye=!1,De=!1;if(C){const ke=pe.get(C);if(ke.__useDefaultFramebuffer!==void 0)re.bindFramebuffer(N.FRAMEBUFFER,null),te=!1;else if(ke.__webglFramebuffer===void 0)ge.setupRenderTarget(C);else if(ke.__hasExternalTextures)ge.rebindTextures(C,pe.get(C.texture).__webglTexture,pe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ge=C.depthTexture;if(ke.__boundDepthTexture!==Ge){if(Ge!==null&&pe.has(Ge)&&(C.width!==Ge.image.width||C.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(C)}}const $e=C.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(De=!0);const Ke=pe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ke[q])?K=Ke[q][Q]:K=Ke[q],ye=!0):C.samples>0&&ge.useMultisampledRTT(C)===!1?K=pe.get(C).__webglMultisampledFramebuffer:Array.isArray(Ke)?K=Ke[Q]:K=Ke,P.copy(C.viewport),I.copy(C.scissor),O=C.scissorTest}else P.copy(W).multiplyScalar(A).floor(),I.copy(J).multiplyScalar(A).floor(),O=X;if(Q!==0&&(K=Ct),re.bindFramebuffer(N.FRAMEBUFFER,K)&&te&&re.drawBuffers(C,K),re.viewport(P),re.scissor(I),re.setScissorTest(O),ye){const ke=pe.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+q,ke.__webglTexture,Q)}else if(De){const ke=q;for(let $e=0;$e<C.textures.length;$e++){const Ke=pe.get(C.textures[$e]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+$e,Ke.__webglTexture,Q,ke)}}else if(C!==null&&Q!==0){const ke=pe.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ke.__webglTexture,Q)}M=-1},this.readRenderTargetPixels=function(C,q,Q,te,K,ye,De,Be=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=pe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&De!==void 0&&(ke=ke[De]),ke){re.bindFramebuffer(N.FRAMEBUFFER,ke);try{const $e=C.textures[Be],Ke=$e.format,Ge=$e.type;if(!se.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=C.width-te&&Q>=0&&Q<=C.height-K&&(C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Be),N.readPixels(q,Q,te,K,ze.convert(Ke),ze.convert(Ge),ye))}finally{const $e=S!==null?pe.get(S).__webglFramebuffer:null;re.bindFramebuffer(N.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(C,q,Q,te,K,ye,De,Be=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=pe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&De!==void 0&&(ke=ke[De]),ke)if(q>=0&&q<=C.width-te&&Q>=0&&Q<=C.height-K){re.bindFramebuffer(N.FRAMEBUFFER,ke);const $e=C.textures[Be],Ke=$e.format,Ge=$e.type;if(!se.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const st=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,st),N.bufferData(N.PIXEL_PACK_BUFFER,ye.byteLength,N.STREAM_READ),C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Be),N.readPixels(q,Q,te,K,ze.convert(Ke),ze.convert(Ge),0);const pt=S!==null?pe.get(S).__webglFramebuffer:null;re.bindFramebuffer(N.FRAMEBUFFER,pt);const Et=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await j0(N,Et,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,st),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ye),N.deleteBuffer(st),N.deleteSync(Et),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,q=null,Q=0){const te=Math.pow(2,-Q),K=Math.floor(C.image.width*te),ye=Math.floor(C.image.height*te),De=q!==null?q.x:0,Be=q!==null?q.y:0;ge.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,Q,0,0,De,Be,K,ye),re.unbindTexture()};const ni=N.createFramebuffer(),ii=N.createFramebuffer();this.copyTextureToTexture=function(C,q,Q=null,te=null,K=0,ye=null){ye===null&&(K!==0?(ta("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=K,K=0):ye=0);let De,Be,ke,$e,Ke,Ge,st,pt,Et;const bt=C.isCompressedTexture?C.mipmaps[ye]:C.image;if(Q!==null)De=Q.max.x-Q.min.x,Be=Q.max.y-Q.min.y,ke=Q.isBox3?Q.max.z-Q.min.z:1,$e=Q.min.x,Ke=Q.min.y,Ge=Q.isBox3?Q.min.z:0;else{const xn=Math.pow(2,-K);De=Math.floor(bt.width*xn),Be=Math.floor(bt.height*xn),C.isDataArrayTexture?ke=bt.depth:C.isData3DTexture?ke=Math.floor(bt.depth*xn):ke=1,$e=0,Ke=0,Ge=0}te!==null?(st=te.x,pt=te.y,Et=te.z):(st=0,pt=0,Et=0);const gt=ze.convert(q.format),je=ze.convert(q.type);let _t;q.isData3DTexture?(ge.setTexture3D(q,0),_t=N.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ge.setTexture2DArray(q,0),_t=N.TEXTURE_2D_ARRAY):(ge.setTexture2D(q,0),_t=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,q.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,q.unpackAlignment);const ct=N.getParameter(N.UNPACK_ROW_LENGTH),on=N.getParameter(N.UNPACK_IMAGE_HEIGHT),vs=N.getParameter(N.UNPACK_SKIP_PIXELS),cn=N.getParameter(N.UNPACK_SKIP_ROWS),mr=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,bt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,bt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,$e),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ke),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ge);const yt=C.isDataArrayTexture||C.isData3DTexture,bn=q.isDataArrayTexture||q.isData3DTexture;if(C.isDepthTexture){const xn=pe.get(C),Xt=pe.get(q),en=pe.get(xn.__renderTarget),$o=pe.get(Xt.__renderTarget);re.bindFramebuffer(N.READ_FRAMEBUFFER,en.__webglFramebuffer),re.bindFramebuffer(N.DRAW_FRAMEBUFFER,$o.__webglFramebuffer);for(let Vi=0;Vi<ke;Vi++)yt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,pe.get(C).__webglTexture,K,Ge+Vi),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,pe.get(q).__webglTexture,ye,Et+Vi)),N.blitFramebuffer($e,Ke,De,Be,st,pt,De,Be,N.DEPTH_BUFFER_BIT,N.NEAREST);re.bindFramebuffer(N.READ_FRAMEBUFFER,null),re.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(K!==0||C.isRenderTargetTexture||pe.has(C)){const xn=pe.get(C),Xt=pe.get(q);re.bindFramebuffer(N.READ_FRAMEBUFFER,ni),re.bindFramebuffer(N.DRAW_FRAMEBUFFER,ii);for(let en=0;en<ke;en++)yt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,xn.__webglTexture,K,Ge+en):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,xn.__webglTexture,K),bn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Xt.__webglTexture,ye,Et+en):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Xt.__webglTexture,ye),K!==0?N.blitFramebuffer($e,Ke,De,Be,st,pt,De,Be,N.COLOR_BUFFER_BIT,N.NEAREST):bn?N.copyTexSubImage3D(_t,ye,st,pt,Et+en,$e,Ke,De,Be):N.copyTexSubImage2D(_t,ye,st,pt,$e,Ke,De,Be);re.bindFramebuffer(N.READ_FRAMEBUFFER,null),re.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else bn?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(_t,ye,st,pt,Et,De,Be,ke,gt,je,bt.data):q.isCompressedArrayTexture?N.compressedTexSubImage3D(_t,ye,st,pt,Et,De,Be,ke,gt,bt.data):N.texSubImage3D(_t,ye,st,pt,Et,De,Be,ke,gt,je,bt):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ye,st,pt,De,Be,gt,je,bt.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ye,st,pt,bt.width,bt.height,gt,bt.data):N.texSubImage2D(N.TEXTURE_2D,ye,st,pt,De,Be,gt,je,bt);N.pixelStorei(N.UNPACK_ROW_LENGTH,ct),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,on),N.pixelStorei(N.UNPACK_SKIP_PIXELS,vs),N.pixelStorei(N.UNPACK_SKIP_ROWS,cn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,mr),ye===0&&q.generateMipmaps&&N.generateMipmap(_t),re.unbindTexture()},this.initRenderTarget=function(C){pe.get(C).__webglFramebuffer===void 0&&ge.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ge.setTextureCube(C,0):C.isData3DTexture?ge.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ge.setTexture2DArray(C,0):ge.setTexture2D(C,0),re.unbindTexture()},this.resetState=function(){T=0,R=0,S=null,re.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}}const So={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ps{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const by=new jo(-1,1,1,-1,0,1);class xy extends ht{constructor(){super(),this.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xe([0,2,0,0,2,0],2))}}const _y=new xy;class qo{constructor(e){this._mesh=new Je(_y,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,by)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class yy extends ps{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof vt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=na.clone(e.uniforms),this.material=new vt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new qo(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Dh extends ps{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class My extends ps{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class wy{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new le);this._width=n.width,this._height=n.height,t=new mn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Un}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new yy(So),this.copyPass.material.blending=xi,this.clock=new Ev}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Dh!==void 0&&(a instanceof Dh?n=!0:a instanceof My&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Sy extends ps{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new xe}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const Ey={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class rr extends ps{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new le(e.x,e.y):new le(256,256),this.clearColor=new xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new mn(r,a,{type:Un}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const u=new mn(r,a,{type:Un});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const h=new mn(r,a,{type:Un});h.texture.name="UnrealBloomPass.v"+f,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}const o=Ey;this.highPassUniforms=na.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new vt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new le(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=na.clone(So.uniforms),this.blendMaterial=new vt({uniforms:this.copyUniforms,vertexShader:So.vertexShader,fragmentShader:So.fragmentShader,blending:ol,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new xe,this._oldClearAlpha=1,this._basic=new It,this._fsQuad=new qo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new le(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=rr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=rr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new vt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new le(.5,.5)},direction:{value:new le(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new vt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}rr.BlurDirectionX=new le(1,0);rr.BlurDirectionY=new le(0,1);const eo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Ty extends ps{constructor(){super(),this.uniforms=na.clone(eo.uniforms),this.material=new nv({name:eo.name,uniforms:this.uniforms,vertexShader:eo.vertexShader,fragmentShader:eo.fragmentShader}),this._fsQuad=new qo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},rt.getTransfer(this._outputColorSpace)===lt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===kd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Fd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Od?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===zd?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Hd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_f?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Bd&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Ih="varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0., 1.); }",Nh=`
  varying vec2 at; uniform highp sampler2D depth; uniform vec2 range, lens;
  float away(vec2 p) { float z = textureLod(depth, p, 0.).r; return range.x * range.y / (range.y - z * (range.y - range.x)); }
  vec3 spot(vec2 p, float z) { return vec3((p * 2. - 1.) * lens * z, z); }
`;class Ay extends ps{constructor(){super(),this.needsSwap=!0,this.camera=null;const e={depth:{value:null},range:{value:new le(.1,1e3)},lens:{value:new le(1,1)},pixel:{value:new le}};this.target=new mn(1,1,{depthBuffer:!1,type:Un}),this.find=new vt({uniforms:e,vertexShader:Ih,fragmentShader:`${Nh} uniform vec2 pixel;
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
        }`}),this.apply=new vt({uniforms:{...e,picture:{value:null},shade:{value:this.target.texture}},vertexShader:Ih,fragmentShader:`${Nh} uniform sampler2D picture, shade; uniform vec2 pixel;
        void main() {
          vec4 c = texture2D(picture, at); float z = away(at), sum = 0., all = 0.;
          for (int y = -2; y <= 1; y++) for (int x = -2; x <= 1; x++) {
            vec2 s = texture2D(shade, at + (vec2(x, y) + .5) * pixel).rg; float w = exp(-abs(s.g - z) / (.04 * z + .05));
            sum += s.r * w; all += w; }
          float k = all > .01 ? sum / all : 1.;
          // Creases keep a little of their own colour instead of going grey.
          c.rgb *= mix(vec3(.16, .13, .2) + .25 * c.rgb / max(.2, max(c.r, max(c.g, c.b))), vec3(1.), k);
          gl_FragColor = c;
        }`}),this.quad=new qo}setSize(e,t){const n=Math.max(1,Math.round(e/2)),s=Math.max(1,Math.round(t/2));this.target.setSize(n,s),this.find.uniforms.pixel.value.set(1/n,1/s)}render(e,t,n){const{find:s,apply:r,camera:a,quad:o}=this;s.uniforms.depth.value=n.depthTexture,s.uniforms.range.value.set(a.near,a.far);const c=Math.tan(a.fov*Math.PI/360);s.uniforms.lens.value.set(c*a.aspect,c),r.uniforms.picture.value=n.texture,o.material=s,e.setRenderTarget(this.target),o.render(e),o.material=r,e.setRenderTarget(this.renderToScreen?null:t),o.render(e)}dispose(){this.target.dispose(),this.find.dispose(),this.apply.dispose(),this.quad.dispose()}}function Ry(i,e,t){const n=t.quality==="low",s=new vy({canvas:i,context:e});s.toneMapping=_f,s.toneMappingExposure=1.02,s.info.autoReset=!1;const r=new cp;r.background=new xe(8445695),r.fog=new Pf(12380671,110,430);const a=new Tp(16773324,2.5);a.castShadow=s.shadowMap.enabled=!n,s.shadowMap.type=Nd,a.shadow.mapSize.setScalar(2048),Object.assign(a.shadow.camera,{left:-26,right:26,top:30,bottom:-26,near:.4,far:118}),a.shadow.camera.updateProjectionMatrix(),a.shadow.normalBias=.03,a.shadow.bias=-2e-4,a.shadow.intensity=.72,r.add(a,a.target);let o,c,l,f;n||(o=new wy(s,new mn(1,1,{type:Un,samples:4,depthTexture:new kf(1,1,Bi)})),c=new Sy(r,null),l=new rr(new le(1,1),.34,.45,1.08),f=new Ay,o.addPass(c),o.addPass(f),o.addPass(l),o.addPass(new Ty));const u=[];function h(m){const v=performance.now()+4;for(;u.length&&performance.now()<v;){const g=u[0];if(g.maps.length)s.initTexture(g.maps.pop());else if(g.crew)if(g.ready)u.shift(),g.done();else return;else{g.crew=new zt().add(...g.meshes);const p=s.getRenderTarget();s.setRenderTarget(o?.readBuffer??null),s.compileAsync(g.crew,m,r).then(()=>g.ready=!0),s.setRenderTarget(p);return}}}let d;return{admit(m,v){const g=new Set;for(const{material:p}of m)for(const x of[p.map,p.normalMap,p.aoMap,p.roughnessMap,p.metalnessMap])x&&g.add(x);u.push({meshes:m,maps:[...g],done:v})},gpu:s,scene:r,light(m,v,g,p){const x=Math.round((m+9)/2)*2;a.target.position.set(0,0,-x),a.position.copy(a.target.position).addScaledVector(v,62),a.color.copy(g),a.intensity=p},resize(m,v,g){const p=[m,v,g].join();d!==p&&(d=p,s.setPixelRatio(g),s.setSize(m,v,!1),o?.setPixelRatio(g),o?.setSize(m,v))},warm(m){const v=[];r.traverse(g=>{v.push([g,g.visible,g.count,g.frustumCulled]),g.visible=!0,g.isInstancedMesh&&!g.count&&(g.count=1),g.isMesh&&(g.frustumCulled=!1)}),this.render(m);for(const[g,p,x,b]of v)g.visible=p,g.isInstancedMesh&&(g.count=x),g.frustumCulled=b},render(m){if(s.info.reset(),h(m),!o)return s.render(r,m);c.camera=f.camera=m,o.render()},dispose(){u.length=0,a.shadow.dispose(),l?.dispose(),f?.dispose(),o?.dispose(),s.dispose()}}}const Ln=[{id:"course",ground:["grass",5.5,"grass",9],path:["grass",4.2],sky:[3112934,7780599,14216956],sun:16774872,light:16773592,power:3,fill:.85,fog:[150,520],floor:[5216821,7321668,3964716],road:[8177227,6927679,16777215],rail:16777215,hoops:[16762911,15220783],wild:.5,clouds:1},{id:"forest",ground:["moss",6.5,"moss",8],path:["deck",7],kerb:["bark",2.6,.34,1.15],sky:[5216902,11852188,14282672],sun:16774064,light:16772792,power:2.5,fill:.6,fog:[45,250],floor:[3100450,5009456,5981479],road:[9067832,7095593,13081187],rail:8015661,hoops:[16751918,4182410],wild:1.15,clouds:.25},{id:"canyon",ground:["sand",8,"cliff",15],path:["slab",11],kerb:["cliff",5,.95,1.9],sky:[2066136,8177898,16768942],sun:16773312,light:16767392,power:3.3,fill:.7,fog:[110,420],floor:[13129772,15305285,10238754],road:[14852706,13205574,16507056],rail:11029032,hoops:[1685705,16765499],wild:1.5,clouds:.45},{id:"glacier",ground:["snow",11,"ice",17],path:["ice",13],kerb:["snow",6,.8,2],sky:[863334,4165577,12577525],sun:16777215,light:15004927,power:2.6,fill:.95,fog:[80,360],floor:[14676987,10475246,4166598],road:[9428212,13169403,16777215],rail:6079722,hoops:[16734858,4021247],wild:1.5,aurora:1,stars:.35},{id:"volcano",ground:["basalt",12,"basalt",15],path:["tiles",8],kerb:["basalt",5,.95,1.9],sky:[1708070,7021622,16747077],sun:16747068,light:16768458,power:2.9,fill:.8,fog:[90,380],floor:[2826788,4864569,16742940],road:[3813168,5522239,16747052],rail:16742940,railGlow:1.1,hoops:[16765499,16777215],wild:1.8,clouds:.8},{id:"storm",ground:["pier",8,"pier",8],path:["pier",7],kerb:["bark",3,.16,1],sky:[857893,2900568,8231077],sun:13624044,light:12375786,power:2.1,fill:1.1,fog:[70,340],floor:[801356,1730680,14152434],road:[5785660,4536367,15262418],rail:3878953,hoops:[16769354,4973567],wild:2.1,clouds:1.4,bolts:1},{id:"clouds",ground:["snow",8,"snow",8],path:["snow",15],kerb:["snow",9,1.5,2.6],sky:[1327006,5217520,16769988],sun:16774876,light:16773330,power:2.2,fill:.72,fog:[140,520],floor:[16777215,14478335,16767424],road:[16777215,14150911,16758861],rail:16758861,railGlow:.6,hoops:[16736158,3112447],wild:2.2,clouds:.5,bare:1},{id:"orbit",ground:["plate",8,"plate",8],path:["plate",9],kerb:["plate",5,0,1],sky:[66313,199196,731740],sun:16777215,light:16777215,power:3.4,fill:.6,fog:[260,900],floor:[0,0,0],road:[2304568,3423826,6280959],rail:6280959,railGlow:2,hoops:[6280959,16777215],wild:1.5,stars:1,bare:1},{id:"belt",ground:["plate",8,"plate",8],path:["plate",9],kerb:["plate",5,0,1],sky:[328458,1182232,2823200],sun:16769712,light:16768174,power:3.1,fill:.42,fog:[220,800],floor:[0,0,0],road:[2827568,3813952,16751165],rail:16751165,railGlow:2,hoops:[16751165,16771496],wild:2.3,stars:1,nebula:.25,bare:1},{id:"nebula",ground:["plate",8,"plate",8],path:["plate",9],kerb:["plate",5,0,1],sky:[1312046,4985200,876422],sun:16766719,light:15320831,power:2.1,fill:.85,fog:[200,720],floor:[0,0,0],road:[1903933,3216732,16740336],rail:16740336,railGlow:2.2,hoops:[5832672,16740336],wild:2.4,stars:1,nebula:1,bare:1},{id:"fourth",ground:["ice",8,"ice",8],path:["ice",12],kerb:["ice",5,.5,1.2],sky:[655384,16723891,2156799],sun:16777215,light:16777215,power:2.2,fill:1,fog:[240,800],floor:[0,0,0],road:[723730,16053503,2156799],rail:16777215,railGlow:2.2,hoops:[16777215,16772659],wild:2.2,twist:1,fold:1,bare:1},{id:"singularity",ground:["basalt",8,"basalt",8],path:["basalt",12],kerb:["basalt",5,0,1],sky:[0,0,65795],sun:0,light:12176639,power:1.1,fill:.12,fog:[30,260],floor:[0,0,0],road:[0,0,1844275],rail:2568778,railGlow:.5,hoops:[12570864,12570864],wild:.6,hole:1,bare:1}],Xn={curve:{value:new k},from:{value:0}},Zf=`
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
  ${Zf}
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
`;const Uh=new WeakSet;function yi(i){if(Uh.has(i)||i.isShaderMaterial)return i;Uh.add(i);const e=i.onBeforeCompile,t=i.customProgramCacheKey.call(i)+"bends";return i.defines={...i.defines,BENDS:""},i.onBeforeCompile=(n,s)=>{n.uniforms.bendCurve=Xn.curve,n.uniforms.bendFrom=Xn.from,e.call(i,n,s)},i.customProgramCacheKey=()=>t,i}function Qf(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new ht;let l=0;for(let f=0;f<i.length;++f){const u=i[f];let h=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,f),l+=d}}if(t){let f=0;const u=[];for(let h=0;h<i.length;++h){const d=i[h].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+f);f+=i[h].attributes.position.count}c.setIndex(u)}for(const f in r){const u=kh(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,u)}for(const f in a){const u=a[f][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let h=0;h<u;++h){const d=[];for(let v=0;v<a[f].length;++v)d.push(a[f][v][h]);const m=kh(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(m)}}return c}function kh(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const f=i[l];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}const a=new e(r),o=new Tt(a,t,n);let c=0;for(let l=0;l<i.length;++l){const f=i[l];if(f.isInterleavedBufferAttribute){const u=c/t;for(let h=0,d=f.count;h<d;h++)for(let m=0;m<t;m++){const v=f.getComponent(h,m);o.setComponent(h+u,m,v)}}else a.set(f.array,c);c+=f.count*t}return s!==void 0&&(o.gpuType=s),o}function Fh(i,e){if(e===v0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ql||e===Jd){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===ql)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}const{sin:Sr,cos:to,PI:ef,abs:Cy,floor:Fc}=Math,Oh=ef*2,Eo=k,zh=(i,e,t)=>{let n=Math.imul(i,374761393)^Math.imul(e,668265263)^Math.imul(t,873357470);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295};function Yi(i,e,t){const n=Fc(i),s=Fc(e),r=Fc(t),a=h=>h*h*(3-2*h),o=a(i-n),c=a(e-s),l=a(t-r),f=(h,d,m)=>h+(d-h)*m,u=(h,d)=>f(zh(n,s+h,r+d),zh(n+1,s+h,r+d),o);return f(f(u(0,0),u(1,0),c),f(u(0,1),u(1,1),c),l)*2-1}const Bh=(i,e,t=8,n=40,s=!1)=>new jf(new Hf(i.map(r=>new Eo(...r)),s),n,e,t,s),Hh=i=>Qf(i.map(e=>e.index?e.toNonIndexed():e)),Dp={value:0},Py={basket(){const i=[new sa(.16,.18,7.2,16).translate(0,3.6,0)],e=[],t=(n,s,r)=>new pa(n,r,8,40).rotateX(ef/2).translate(0,s,0);for(let n=0;n<24;n++){const s=n/24*Oh,r=n%2===0,a=[];for(let o=0;o<=8;o++){const c=o/8,l=(r?1.55:1.05)*(1-c)**.62+.24;a.push([to(s)*l,6.55-c*3.1-.2*Sr(c*ef),Sr(s)*l])}i.push(Bh(a,.045,5,14))}e.push(new sa(1.95,1.95,.85,40,1,!0).translate(0,6.75,0)),e.push(t(1.95,7.17,.08),t(1.95,6.33,.08),t(2.1,3.3,.09),t(2.05,2.75,.06),t(1.9,2.2,.07),t(1,2.15,.05));for(let n=0;n<20;n++){const s=n/20*Oh;e.push(Bh([[to(s)*2.1,3.3,Sr(s)*2.1],[to(s)*1.9,2.2,Sr(s)*1.9],[to(s)*.2,2.1,Sr(s)*.2]],.045,5,10))}return[{geometry:Hh(i),material:new rn({color:13621471,metalness:.9,roughness:.28})},{geometry:Hh(e),material:new rn({color:16760331,roughness:.42,side:wt})}]},breaker(){const i=new Hf([[30,-12],[35,4],[32,20],[21,33],[4,39],[-12,36],[-21,27],[-22,21]].map(([o,c])=>new Eo(o,c,0))),e=new $n(1,1,150,110),t=e.attributes.position,n=e.attributes.uv,s=new Eo,r=new Eo;for(let o=0;o<t.count;o++){const c=t.getX(o)*2,l=t.getY(o)+.5,f=1-Cy(c)**5,u=.86+.14*Yi(c*9,3,7)+.07*Yi(c*31,5,2),h=Math.min(1,l*(.35+.65*f)*(l>.7?1+(u-1)*(l-.7)*3.3:1));i.getPoint(h,s),i.getTangent(h,r);const d=1.5*Yi(c*5,l*4,1)+.7*Yi(c*13,l*11,4),m=.34*Yi(c*30+l*3,l*3,9)+.16*Yi(c*62,l*9,5),v=d+m*(.4+l);t.setXYZ(o,s.x-r.y*v,s.y+r.x*v,c*46+9*l*l+1.4*Yi(c*8,l*6,13)),n.setXY(o,c*46,l)}e.computeVertexNormals();const a=new rn({side:wt});return a.onBeforeCompile=o=>{o.uniforms.waveTime=Dp,o.vertexShader=`varying vec2 waveUv;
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
            diffuseColor.rgb = mix(water, vec3(.86, .97, 1.) * (.72 + .4 * h), foam);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(.12, .85, foam);").replace("#include <normal_fragment_maps>","normal = normalize(normal + vec3(hx, hy, 0.) * (2.2 + 2. * foam));").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += (1. - foam) * vec3(.0, .42, .42) * pow(smoothstep(.15, 1., up), 2.) * (.35 + .9 * h);")},a.customProgramCacheKey=()=>"breaker",[{geometry:e,material:a}]},star(){const i=new It({color:new xe(16770815).multiplyScalar(3.2)});return[{geometry:new ha(1,4),material:i}]}},Ly=i=>Py[i]();class Ip extends hr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ky(t)}),this.register(function(t){return new Fy(t)}),this.register(function(t){return new Xy(t)}),this.register(function(t){return new qy(t)}),this.register(function(t){return new $y(t)}),this.register(function(t){return new zy(t)}),this.register(function(t){return new By(t)}),this.register(function(t){return new Hy(t)}),this.register(function(t){return new Gy(t)}),this.register(function(t){return new Uy(t)}),this.register(function(t){return new Vy(t)}),this.register(function(t){return new Oy(t)}),this.register(function(t){return new jy(t)}),this.register(function(t){return new Wy(t)}),this.register(function(t){return new Iy(t)}),this.register(function(t){return new Ky(t)}),this.register(function(t){return new Yy(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=Hr.extractUrlBase(e);a=Hr.resolveURL(l,this.path)}else a=Hr.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ep(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(f){t(f),r.manager.itemEnd(e)},o)}catch(f){o(f)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Np){try{a[it.KHR_BINARY_GLTF]=new Jy(e)}catch(u){s&&s(u);return}r=JSON.parse(a[it.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new fM(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){const u=this.pluginCallbacks[f](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let f=0;f<r.extensionsUsed.length;++f){const u=r.extensionsUsed[f],h=r.extensionsRequired||[];switch(u){case it.KHR_MATERIALS_UNLIT:a[u]=new Ny;break;case it.KHR_DRACO_MESH_COMPRESSION:a[u]=new Zy(r,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:a[u]=new Qy;break;case it.KHR_MESH_QUANTIZATION:a[u]=new eM;break;default:h.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function Dy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Iy{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const f=new xe(16777215);c.color!==void 0&&f.setRGB(c.color[0],c.color[1],c.color[2],Qt);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Tp(f),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new yv(f),l.distance=u;break;case"spot":l=new xv(f),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Hn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class Ny{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return It}extendParams(e,t,n){const s=[];e.color=new xe(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Qt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Lt))}return Promise.all(s)}}class Uy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class ky{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(o,o)}return Promise.all(r)}}class Fy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Oy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class zy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new xe(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Qt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Lt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class By{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class Hy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new xe().setRGB(o[0],o[1],o[2],Qt),Promise.all(r)}}class Gy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Vy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new xe().setRGB(o[0],o[1],o[2],Qt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Lt)),Promise.all(r)}}class Wy{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class jy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class Xy{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class qy{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class $y{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class Ky{constructor(e){this.name=it.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=s.byteOffset||0,l=s.byteLength||0,f=s.count,u=s.byteStride,h=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(f,u,h,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(f*u);return a.decodeGltfBuffer(new Uint8Array(d),f,u,h,s.mode,s.filter),d})})}else return null}}class Yy{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==Mn.TRIANGLES&&l.mode!==Mn.TRIANGLE_STRIP&&l.mode!==Mn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(f=>(c[l]=f,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const f=l.pop(),u=f.isGroup?f.children:[f],h=l[0].count,d=[];for(const m of u){const v=new Ze,g=new k,p=new Fn,x=new k(1,1,1),b=new ia(m.geometry,m.material,h);for(let _=0;_<h;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&x.fromBufferAttribute(c.SCALE,_),b.setMatrixAt(_,v.compose(g,p,x));for(const _ in c)if(_==="_COLOR_0"){const E=c[_];b.instanceColor=new Hi(E.array,E.itemSize,E.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,c[_]);xt.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),d.push(b)}return f.isGroup?(f.clear(),f.add(...d),f):d[0]}))}}const Np="glTF",Er=12,Gh={JSON:1313821514,BIN:5130562};class Jy{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Er),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Np)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Er,r=new DataView(e,Er);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===Gh.JSON){const l=new Uint8Array(e,Er+a,o);this.content=n.decode(l)}else if(c===Gh.BIN){const l=Er+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Zy{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const f in a){const u=tf[f]||f.toLowerCase();o[u]=a[f]}for(const f in e.attributes){const u=tf[f]||f.toLowerCase();if(a[f]!==void 0){const h=n.accessors[e.attributes[f]],d=Xs[h.componentType];l[u]=d.name,c[u]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(f){return new Promise(function(u,h){s.decodeDracoFile(f,function(d){for(const m in d.attributes){const v=d.attributes[m],g=c[m];g!==void 0&&(v.normalized=g)}u(d)},o,l,Qt,h)})})}}class Qy{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class eM{constructor(){this.name=it.KHR_MESH_QUANTIZATION}}class Up extends ma{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,f=s-t,u=(n-t)/f,h=u*u,d=h*u,m=e*l,v=m-l,g=-2*d+3*h,p=d-h,x=1-g,b=p-h+u;for(let _=0;_!==o;_++){const E=a[v+_+o],T=a[v+_+c]*f,R=a[m+_+o],S=a[m+_]*f;r[_]=x*E+b*T+g*R+p*S}return r}}const tM=new Fn;class nM extends Up{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return tM.fromArray(r).normalize().toArray(r),r}}const Mn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Xs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Vh={9728:Zt,9729:jt,9984:Vd,9985:bo,9986:Pr,9987:Wn},Wh={33071:Ui,33648:Po,10497:zi},Oc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},tf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Di={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},iM={CUBICSPLINE:void 0,LINEAR:Zr,STEP:Jr},zc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function sM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new rn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Yn})),i.DefaultMaterial}function Ji(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Hn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function rM(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,f=e.length;l<f;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],c=[];for(let l=0,f=e.length;l<f;l++){const u=e[l];if(n){const h=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(h)}if(s){const h=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(h)}if(r){const h=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const f=l[0],u=l[1],h=l[2];return n&&(i.morphAttributes.position=f),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function aM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function oM(i){let e;const t=i.extensions&&i.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Bc(t.attributes):e=i.indices+":"+Bc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Bc(i.targets[n]);return e}function Bc(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function nf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function cM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const lM=new Ze;class fM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Dy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Xf(this.options.manager):this.textureLoader=new wv(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ep(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ji(r,o,s),Hn(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,f]of a.children.entries())r(f,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(Hr.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Oc[s.type],o=Xs[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Tt(l,a,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=Oc[s.type],l=Xs[s.componentType],f=l.BYTES_PER_ELEMENT,u=f*c,h=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0;let v,g;if(d&&d!==u){const p=Math.floor(h/d),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let b=t.cache.get(x);b||(v=new l(o,p*d,s.count*d/f),b=new mg(v,d/f),t.cache.add(x,b)),g=new Lf(b,c,h%d/f,m)}else o===null?v=new l(s.count*c):v=new l(o,h,s.count*c),g=new Tt(v,c,m);if(s.sparse!==void 0){const p=Oc.SCALAR,x=Xs[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,E=new x(a[1],b,s.sparse.count*p),T=new l(a[2],_,s.sparse.count*c);o!==null&&(g=new Tt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let R=0,S=E.length;R<S;R++){const M=E[R];if(g.setX(M,T[R*c]),c>=2&&g.setY(M,T[R*c+1]),c>=3&&g.setZ(M,T[R*c+2]),c>=4&&g.setW(M,T[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(f){f.flipY=!1,f.name=a.name||o.name||"",f.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(f.name=o.uri);const h=(r.samplers||{})[a.sampler]||{};return f.magFilter=Vh[h.magFilter]||jt,f.minFilter=Vh[h.minFilter]||Wn,f.wrapS=Wh[h.wrapS]||zi,f.wrapT=Wh[h.wrapT]||zi,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==Zt&&f.minFilter!==jt,s.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=s.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;const h=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(h),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const f=Promise.resolve(c).then(function(u){return new Promise(function(h,d){let m=h;t.isImageBitmapLoader===!0&&(m=function(v){const g=new Dt(v);g.needsUpdate=!0,h(g)}),t.load(Hr.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),Hn(u,a),u.userData.mimeType=a.mimeType||cM(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[it.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new hp,qn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new fp,qn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return rn}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[it.KHR_MATERIALS_UNLIT]){const u=s[it.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new xe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const h=u.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],Qt),o.opacity=h[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Lt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=wt);const f=r.alphaMode||zc.OPAQUE;if(f===zc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,f===zc.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==It&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new le(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==It&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==It){const u=r.emissiveFactor;o.emissive=new xe().setRGB(u[0],u[1],u[2],Qt)}return r.emissiveTexture!==void 0&&a!==It&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Lt)),Promise.all(l).then(function(){const u=new a(o);return r.name&&(u.name=r.name),Hn(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ji(s,u,r),u})}createUniqueName(e){const t=ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return jh(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],f=oM(l),u=s[f];if(u)a.push(u.promise);else{let h;l.extensions&&l.extensions[it.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=jh(new ht,l,t),s[f]={primitive:l,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const f=a[c].material===void 0?sM(this.cache):this.getDependency("material",a[c].material);o.push(f)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),f=c[c.length-1],u=[];for(let d=0,m=f.length;d<m;d++){const v=f[d],g=a[d];let p;const x=l[d];if(g.mode===Mn.TRIANGLES||g.mode===Mn.TRIANGLE_STRIP||g.mode===Mn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new vg(v,x):new Je(v,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Mn.TRIANGLE_STRIP?p.geometry=Fh(p.geometry,Jd):g.mode===Mn.TRIANGLE_FAN&&(p.geometry=Fh(p.geometry,ql));else if(g.mode===Mn.LINES)p=new up(v,x);else if(g.mode===Mn.LINE_STRIP)p=new Uf(v,x);else if(g.mode===Mn.LINE_LOOP)p=new wg(v,x);else if(g.mode===Mn.POINTS)p=new Sg(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&aM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Hn(p,r),g.extensions&&Ji(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Ji(s,u[0],r),u[0];const h=new zt;r.extensions&&Ji(s,h,r),t.associations.set(h,{meshes:e});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Jt(Zn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new jo(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Hn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],c=[];for(let l=0,f=a.length;l<f;l++){const u=a[l];if(u){o.push(u);const h=new Ze;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new If(o,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],f=[];for(let u=0,h=s.channels.length;u<h;u++){const d=s.channels[u],m=s.samplers[d.sampler],v=d.target,g=v.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,x=s.parameters!==void 0?s.parameters[m.output]:m.output;v.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(m),f.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(f)]).then(function(u){const h=u[0],d=u[1],m=u[2],v=u[3],g=u[4],p=[];for(let b=0,_=h.length;b<_;b++){const E=h[b],T=d[b],R=m[b],S=v[b],M=g[b];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();const y=n._createAnimationTracks(E,T,R,S,M);if(y)for(let P=0;P<y.length;P++)p.push(y[P])}const x=new uv(r,void 0,p);return Hn(x,s),x})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,f=o.length;l<f;l++)a.push(n.getDependency("node",o[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const f=l[0],u=l[1],h=l[2];h!==null&&f.traverse(function(d){d.isSkinnedMesh&&d.bind(h,lM)});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let f;if(r.isBone===!0?f=new lp:l.length>1?f=new zt:l.length===1?f=l[0]:f=new xt,f!==l[0])for(let u=0,h=l.length;u<h;u++)f.add(l[u]);if(r.name&&(f.userData.name=r.name,f.name=a),Hn(f,r),r.extensions&&Ji(n,f,r),r.matrix!==void 0){const u=new Ze;u.fromArray(r.matrix),f.applyMatrix4(u)}else r.translation!==void 0&&f.position.fromArray(r.translation),r.rotation!==void 0&&f.quaternion.fromArray(r.rotation),r.scale!==void 0&&f.scale.fromArray(r.scale);if(!s.associations.has(f))s.associations.set(f,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const u=s.associations.get(f);s.associations.set(f,{...u})}return s.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new zt;n.name&&(r.name=s.createUniqueName(n.name)),Hn(r,n),n.extensions&&Ji(t,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let f=0,u=c.length;f<u;f++)r.add(c[f]);const l=f=>{const u=new Map;for(const[h,d]of s.associations)(h instanceof qn||h instanceof Dt)&&u.set(h,d);return f.traverse(h=>{const d=s.associations.get(h);d!=null&&u.set(h,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,c=[];Di[r.path]===Di.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(o);let l;switch(Di[r.path]){case Di.weights:l=nr;break;case Di.rotation:l=ir;break;case Di.translation:case Di.scale:l=sr;break;default:n.itemSize===1?l=nr:l=sr;break}const f=s.interpolation!==void 0?iM[s.interpolation]:Zr,u=this._getArrayFromAccessor(n);for(let h=0,d=c.length;h<d;h++){const m=new l(c[h]+"."+Di[r.path],t.array,u,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=nf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof ir?nM:Up;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function uM(i,e,t){const n=e.attributes,s=new wi;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new k(c[0],c[1],c[2]),new k(l[0],l[1],l[2])),o.normalized){const f=nf(Xs[o.componentType]);s.min.multiplyScalar(f),s.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new k,c=new k;for(let l=0,f=r.length;l<f;l++){const u=r[l];if(u.POSITION!==void 0){const h=t.json.accessors[u.POSITION],d=h.min,m=h.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),h.normalized){const v=nf(Xs[h.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new Qn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function jh(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(const a in n){const o=tf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return rt.workingColorSpace!==Qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),Hn(i,e),uM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?rM(i,e.targets,t):i})}const eu=["grass","moss","sand","cliff","slab","snow","ice","basalt","tiles","deck","pier","plate","bark"],ss=i=>eu.indexOf(i),sf={coat:{value:null},form:{value:null}};function Xh(i,e,t){const n=new Cf(null,i,i,eu.length);return n.format=dn,n.type=kn,n.colorSpace=t?Lt:gi,n.wrapS=n.wrapT=zi,n.magFilter=jt,n.minFilter=Wn,n.generateMipmaps=!0,n.anisotropy=Math.min(i>512?8:2,e.capabilities.getMaxAnisotropy()),n.source.dataReady=!1,n.needsUpdate=!0,n}function hM(i,{low:e}){const t=e?512:1024,n=Xh(t,i,!0),s=Xh(t,i,!1);sf.coat.value=n,sf.form.value=s;const r=new AbortController,a=new k;async function o(l,f,u){const h=new URL(`./world/ground/${f}.webp`,document.baseURI),d=await fetch(h,{signal:r.signal});if(!d.ok)throw new Error(`${f} ${d.status}`);const m=await createImageBitmap(await d.blob(),{resizeWidth:t,resizeHeight:t,resizeQuality:"high",premultiplyAlpha:"none",colorSpaceConversion:"none"});if(r.signal.aborted)return;const v=new Dt(m);v.colorSpace=l.colorSpace,v.flipY=!1,v.generateMipmaps=!1,v.minFilter=jt,v.needsUpdate=!0,i.copyTextureToTexture(v,l,null,a.set(0,0,u)),v.dispose(),m.close()}const c=Promise.all(eu.flatMap((l,f)=>[o(n,l,f),o(s,`${l}-form`,f)])).catch(l=>{r.signal.aborted||console.warn("Ground texture unavailable",l.message)});return{coat:{value:n},form:{value:s},ready:c,dispose(){r.abort(),n.dispose(),s.dispose()}}}var dM=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),b=0;b<p.length;++b){var _=p.charCodeAt(b);x[b]=_>96?_-97:_>64?_-39:_+4}for(var E=0,b=0;b<p.length;++b)x[E++]=x[b]<60?n[x[b]]:(x[b]-60)*64+x[++b];return x.buffer.slice(0,E)}function c(p,x,b,_,E,T,R){var S=p.exports.sbrk,M=_+3&-4,y=S(M*E),P=S(T.length),I=new Uint8Array(p.exports.memory.buffer);I.set(T,P);var O=x(y,_,E,P,T.length);if(O==0&&R&&R(y,M,E),b.set(I.subarray(y,y+_*E)),S(y-S(0)),O!=0)throw new Error("Malformed buffer data: "+O)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},f={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],h=0;function d(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(b){var _=b.data;x.pending-=_.count,x.requests[_.id][_.action](_.value),delete x.requests[_.id]},x}function m(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),b=new Blob([x],{type:"text/javascript"}),_=URL.createObjectURL(b),E=u.length;E<p;++E)u[E]=d(_);for(var E=p;E<u.length;++E)u[E].object.postMessage({});u.length=p,URL.revokeObjectURL(_)}function v(p,x,b,_,E){for(var T=u[0],R=1;R<u.length;++R)u[R].pending<T.pending&&(T=u[R]);return new Promise(function(S,M){var y=new Uint8Array(b),P=++h;T.pending+=p,T.requests[P]={resolve:S,reject:M},T.object.postMessage({id:P,count:p,size:x,source:y,mode:_,filter:E},[y.buffer])})}function g(p){var x=p.data;if(!x.id)return self.close();self.ready.then(function(b){try{var _=new Uint8Array(x.count*x.size);c(b,b.exports[x.mode],_,x.count,x.size,x.source,b.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:_},[_.buffer])}catch(E){self.postMessage({id:x.id,count:x.count,action:"reject",value:E})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,x,b,_,E){c(r,r.exports.meshopt_decodeVertexBuffer,p,x,b,_,r.exports[l[E]])},decodeIndexBuffer:function(p,x,b,_){c(r,r.exports.meshopt_decodeIndexBuffer,p,x,b,_)},decodeIndexSequence:function(p,x,b,_){c(r,r.exports.meshopt_decodeIndexSequence,p,x,b,_)},decodeGltfBuffer:function(p,x,b,_,E,T){c(r,r.exports[f[E]],p,x,b,_,r.exports[l[T]])},decodeGltfBufferAsync:function(p,x,b,_,E){return u.length>0?v(p,x,b,f[_],l[E]):a.then(function(){var T=new Uint8Array(p*x);return c(r,r.exports[f[_]],T,p,x,b,r.exports[l[E]]),T})}}})();const kp={time:{value:0}},pM=kp.time,Hc={plain:{keep:1,lift:1.15},mossy:{grit:["moss",2.4],keep:.9,lift:1.25,cap:7311148,from:[.5,.95]},stone:{low:4937328,mid:10727362,high:16185596,keep:.12,lift:1.3,cap:8176188,from:[.45,.8]},leaf:{low:1458702,mid:6136620,high:14873212,keep:.12,lift:1.55,glow:.3,sway:1},deepleaf:{low:799506,mid:4033072,high:12838506,keep:.12,lift:1.5,glow:.28,sway:1},needle:{low:668448,mid:3113032,high:11066494,keep:.1,lift:1.5,glow:.24,sway:.5},blossom:{low:8135760,mid:15761328,high:16773366,keep:.05,lift:1.7,glow:.3,sway:1},flower:{keep:1,lift:1.7,glow:.3,sway:1.4},blade:{low:2054674,mid:5609770,high:10933586,keep:.05,lift:1.5,glow:.3,sway:2},red:{grit:["cliff",5],low:5183244,mid:12867371,high:16761220,keep:.35,lift:1.1},ice:{grit:["ice",4.5],low:739974,mid:5220824,high:15399679,keep:.02,lift:1.25,gloss:.2,cap:15857919,from:[.42,.72],rim:3120096,deep:405583},basalt:{grit:["basalt",5],low:854285,mid:4207162,high:10190194,keep:.2,lift:1,hot:1},wet:{grit:["basalt",5],low:529176,mid:3953242,high:10730939,keep:.25,lift:1,gloss:.42,cap:5271599,from:[.72,1.02]},moon:{grit:["slab",5],low:2364959,mid:9069136,high:15781282,keep:.1,lift:1.15},slate:{grit:["basalt",5],low:1053215,mid:5068403,high:12175078,keep:.1,lift:1.1},geode:{grit:["ice",4],low:1772093,mid:6960560,high:16757742,keep:.05,lift:1.1,gloss:.35,rim:16736224},sea:{low:467002,mid:2846623,high:15333631,keep:.12,lift:1.5,gloss:.45,rim:6273279},chrome:{keep:0,low:7829367,mid:16777215,high:16777215,lift:1,oil:1},lost:{keep:.6,low:658968,mid:5596556,high:14082815,lift:1.25,rim:9416959,edge:1}};function mM(i,e,t=0){const n=Hc[e]??Hc.plain,s=!!n.oil,r=new rn({map:s?null:i.map,normalMap:i.normalMap,aoMap:i.aoMap,roughnessMap:n.gloss||s?null:i.roughnessMap,metalnessMap:n.gloss||s?null:i.metalnessMap,roughness:s?.07:n.gloss??i.roughness,metalness:s?1:n.gloss?0:i.metalness,color:i.color,side:i.side,alphaTest:n.sway?.34:i.alphaTest||(i.transparent?.5:0)});r.normalScale.copy(i.normalScale),n.sway&&(r.side=wt,r.aoMap=r.roughnessMap=r.metalnessMap=r.normalMap=null,r.roughness=.85,r.metalness=0),i.map||r.color.setHex(s?16777215:9278630);const a=l=>({value:new xe(l??0)}),o={low3:a(n.low),mid3:a(n.mid),high3:a(n.high),cap3:a(n.cap),rim3:a(n.rim),deep3:a(n.deep),capFrom:{value:new le(...n.from??[2,3])},keep:{value:n.keep},lift:{value:n.lift},time:kp.time,...sf},c=n.keep===1||!Hc[e];return r.onBeforeCompile=l=>{Object.assign(l.uniforms,o),l.vertexShader=`varying float tall; varying vec3 own, face; uniform float time;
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
          ${n.grit?`vec3 blend = pow(abs(normalize(face)), vec3(4.)); blend /= blend.x + blend.y + blend.z; vec3 g3 = own / ${n.grit[1].toFixed(2)}; const float gk = ${ss(n.grit[0])}.;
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
#include <opaque_fragment>`))},r.customProgramCacheKey=()=>["scan",c,n.cap,n.gloss,n.rim,n.edge,n.deep,n.hot,n.oil].map(Boolean).join()+n.grit+t+[n.sway,n.glow],r}function gM(i){const e=new ht;for(const t of["position","normal","uv"]){const n=i.geometry.attributes[t];if(!n)continue;const s=n.itemSize,r=new Float32Array(n.count*s);for(let a=0;a<n.count;a++)for(let o=0;o<s;o++)r[a*s+o]=n.getComponent(a,o);e.setAttribute(t,new Tt(r,s))}return e.setIndex(i.geometry.index),e.applyMatrix4(i.matrixWorld)}async function vM(i,e){const t=await fetch(new URL(`./world/scans/${i}.glb`,document.baseURI),{signal:e});if(!t.ok)throw new Error(`${i} ${t.status}`);const n=new Ip().setMeshoptDecoder(dM),{scene:s}=await n.parseAsync(await t.arrayBuffer(),"");s.updateMatrixWorld(!0);const r={near:[],far:[]};return s.traverse(a=>{if(!a.isMesh)return;for(const c of[a.material.map,a.material.normalMap,a.material.aoMap])c&&(c.anisotropy=4);const o=a.name.startsWith("far")||a.parent?.name.startsWith("far");r[o?"far":"near"].push({geometry:gM(a),source:a.material})}),r.far.length||(r.far=r.near),r}const{sin:fi,PI:rf,floor:qh}=Math,un=rf*2,Ns=24,bM=(i,e,t)=>{let n=Math.imul(i+7,374761393)^Math.imul(e+13,668265263)^Math.imul(t+29,1103515245);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},no=[[{model:"oak",dress:"mossy",leaf:"leaf",n:1.2,x:[24,105],s:[13,23],tint:[12177286,16774848]},{model:"ash",dress:"mossy",leaf:"leaf",n:1.3,x:[22,110],s:[12,20],tint:[10275210,15925168]},{model:"spread",dress:"mossy",leaf:"blossom",n:.5,x:[22,60],s:[10,15],tint:[16765148,16777215]},{model:"fir",dress:"mossy",leaf:"needle",n:.9,x:[44,130],s:[17,30],tint:[11128750,15794134]},{model:"grass",dress:"plain",leaf:"blade",near:20,far:100,n:46,x:[14.4,34],s:[1.5,3]},{model:"gazania",dress:"plain",leaf:"flower",near:34,far:140,n:6,x:[15,28],s:[1.3,2.4]},{model:"periwinkle",dress:"plain",leaf:"flower",near:34,far:140,n:6,x:[15,28],s:[1.4,2.6]},{model:"fern",dress:"plain",leaf:"leaf",near:34,far:130,n:1.6,x:[17,34],s:[2,3.4]},{model:"basket",n:.24,x:[18.5,23],s:[1.05,1.2]},{model:"mossrock_1",dress:"stone",n:.45,x:[18.5,46],s:[2,5],sink:.12},{model:"mossrock_4",dress:"stone",n:.35,x:[18,60],s:[2,4.5],sink:.12},{model:"tree_stump_01",dress:"mossy",n:.15,x:[20,32],s:[4,6],sink:.08}],[{model:"giant",dress:"mossy",n:1.5,x:[25,78],s:[.8,1.35],tall:[1.6,2.2]},{model:"oak",dress:"mossy",leaf:"deepleaf",n:.9,x:[21,60],s:[14,24],tint:[11127178,16056256]},{model:"spread",dress:"mossy",leaf:"deepleaf",n:.8,x:[20,50],s:[11,18],tint:[10470538,15400888]},{model:"fir",dress:"mossy",leaf:"needle",n:1.4,x:[30,90],s:[22,38],tint:[10273954,15138768]},{model:"fern",dress:"plain",leaf:"deepleaf",near:36,far:120,n:7,x:[15.2,30],s:[2,4]},{model:"grass",dress:"plain",leaf:"blade",near:18,far:70,n:10,x:[15,26],s:[.7,1.4],tint:[9416832,14217392]},{model:"root_cluster_01",dress:"mossy",n:.35,x:[22,32],s:[9,15],face:!0,sink:.1},{model:"mossrock_2",dress:"stone",n:.9,x:[18,40],s:[2.5,7],sink:.12},{model:"mossrock_4",dress:"stone",n:.5,x:[18,40],s:[2.5,6],sink:.12},{model:"tree_stump_01",dress:"mossy",n:.4,x:[19,30],s:[5,9],sink:.08},{model:"dead_tree_trunk_02",dress:"mossy",n:.4,x:[20,32],s:[9,16],sink:.03},{model:"log",dress:"mossy",over:5,s:[1,1.1],lift:17}],[{model:"namaqualand_cliff_02",dress:"red",n:.5,x:[38,62],s:[36,54],face:!0,sink:.1},{model:"mountainside",dress:"red",n:.3,x:[60,84],s:[44,62],face:!0,sink:.1},{model:"namaqualand_cliff_01",dress:"red",n:.45,x:[25,40],s:[14,24],face:!0,sink:.08},{model:"hoodoo",dress:"red",n:.55,x:[24,62],s:[.5,1.15]},{model:"namaqualand_boulder_02",dress:"red",n:.4,x:[18.5,30],s:[5,10],sink:.06},{model:"namaqualand_boulder_04",dress:"red",n:.6,x:[17.5,44],s:[2,7],sink:.15},{model:"namaqualand_boulder_06",dress:"red",n:.6,x:[17.5,44],s:[2,7],sink:.15},{model:"quiver_tree_02",dress:"plain",n:.5,x:[18.5,36],s:[5,9]},{model:"quiver_tree_01",dress:"plain",n:.35,x:[20,44],s:[8,13]},{model:"redArch",dress:"red",over:5,s:[1,1.15]}],[{model:"namaqualand_cliff_02",dress:"ice",n:.45,x:[40,66],s:[36,54],face:!0,sink:.1,tall:[1,1.6]},{model:"mountainside",dress:"ice",n:.35,x:[58,88],s:[44,66],face:!0,sink:.1,tall:[1,1.4]},{model:"namaqualand_boulder_03",dress:"ice",n:.8,x:[20,52],s:[4,13],sink:.15,tall:[1,2.6]},{model:"namaqualand_boulder_04",dress:"ice",n:.8,x:[18,48],s:[3,9],sink:.15,tall:[1,2]},{model:"boulder_01",dress:"ice",n:.5,x:[18,40],s:[3,9],sink:.1,tall:[1,1.8]},{model:"iceArch",dress:"ice",over:5,s:[1,1.1]}],[{model:"namaqualand_cliff_02",dress:"basalt",n:.45,x:[40,66],s:[36,56],face:!0,sink:.1,tall:[1,1.5]},{model:"mountainside",dress:"basalt",n:.4,x:[56,84],s:[44,66],face:!0,sink:.1,tall:[1,1.5]},{model:"seaStack",dress:"basalt",n:.35,x:[34,72],s:[.5,1.1]},{model:"boulder_01",dress:"basalt",n:.8,x:[18,44],s:[3,10],sink:.12},{model:"namaqualand_boulder_02",dress:"basalt",n:.4,x:[19,32],s:[6,11],sink:.06},{model:"lavaArch",dress:"basalt",over:6,s:[1,1.12]}],[{model:"seaStack",dress:"wet",n:.5,x:[36,95],s:[.5,1.25],y:-4},{model:"coast_rocks_05",dress:"wet",n:.5,x:[26,50],s:[14,26],y:-2.5},{model:"coastal_cliff_02",dress:"wet",n:.16,x:[80,120],s:[90,130],face:!0,y:-6},{model:"ship",dress:"plain",n:.1,x:[46,74],s:[40,52],y:-2.5,toss:!0},{model:"ocean_buoy",dress:"plain",n:.25,x:[21,34],s:[6,9],y:-1.5,toss:!0},{model:"breaker",over:4,s:[1,1.15],flip:!0,sway:!0}],[{model:"whale",dress:"sea",n:.14,x:[30,62],s:[26,40],y:[-4,20],swim:1},{model:"ray",dress:"sea",n:.3,x:[20,46],s:[8,15],y:[2,26],swim:1.6}],[{model:"voyager",dress:"plain",glow:.5,n:.12,x:[24,48],s:[16,24],y:[2,30],spin:.12,free:!0},{model:"cassini",dress:"plain",glow:.5,n:.12,x:[24,48],s:[16,24],y:[2,30],spin:.14,free:!0},{model:"lander",dress:"plain",glow:.5,n:.1,x:[22,40],s:[10,14],y:[0,24],spin:.16,free:!0},{model:"shuttle",dress:"plain",glow:.4,n:.08,x:[30,50],s:[26,34],y:[0,26],spin:.06,free:!0}],[{model:"moon_rock_01",dress:"moon",n:1.2,x:[22,90],s:[5,30],y:[-30,50],spin:.4,free:!0},{model:"moon_rock_03",dress:"moon",n:1.2,x:[20,90],s:[4,26],y:[-30,50],spin:.5,free:!0},{model:"moon_rock_04",dress:"moon",n:1.6,x:[18,70],s:[2,12],y:[-16,40],spin:.8,free:!0},{model:"moon_rock_06",dress:"moon",n:1.6,x:[18,70],s:[2,12],y:[-16,40],spin:.8,free:!0}],[{model:"moon_rock_01",dress:"geode",n:.5,x:[24,80],s:[5,22],y:[-24,44],spin:.3,free:!0},{model:"moon_rock_06",dress:"geode",n:.7,x:[20,70],s:[2,11],y:[-16,36],spin:.5,free:!0},{model:"star",n:3,x:[20,110],s:[.25,1.2],y:[-40,70],free:!0,pulse:!0}],[...[["marble_bust_01",.3,[10,24]],["horse_head",.25,[10,22]],["lion_head",.25,[10,24]],["chess_knight",.25,[9,20]],["chess_king",.2,[10,20]],["horse_statue_01",.25,[12,24]]].map(([i,e,t])=>({model:i,dress:"chrome",n:e,x:[20,60],s:t,y:[-10,38],spin:.35,free:!0}))],xM().map(i=>({model:`lost_${i}`,dress:"lost",n:.24,x:[4,30],s:[1.2,3],y:[-4,24],spin:.3,free:!0,drift:!0}))];function xM(){return"rubber_duck_toy alarm_clock schoolchair garden_gnome lightbulb korean_public_payphone pocket_watch carved_wooden_elephant concrete_cat_statue lantern television ladder_sectioned round_spectacles ukulele gamepad".split(" ")}function _M(i,e,t){const n=e.quality==="low",s=n?250:400,r=new Map,a=new AbortController,o=new xt,c=new xe,l=new xe;let f=!0,u=!1;const h={};for(const S of no)for(const M of S){const y=Math.ceil((s+60)/Ns)+1;M.key=[M.model,M.dress,M.leaf,M.only&&"crown"].filter(Boolean).join(":"),h[M.key]=(h[M.key]??0)+(M.over?Math.ceil(y/M.over)+2:Math.ceil(M.n)*2*y)}function d(S,M,y=M){if(u)return;const P=[M,y].flatMap((I,O)=>I.map(({geometry:F,material:D,leaf:U})=>{const z=new ia(F,yi(D),h[S]),A=!D.isMeshBasicMaterial;return z.count=0,z.frustumCulled=!1,z.castShadow=!O&&A&&!n,z.receiveShadow=A,U&&z.setColorAt(0,c.set(16777215)),Object.assign(z.userData,{leaf:U,near:!O}),z}));t.admit(P,()=>{u||(i.add(...P),r.set(S,P),f=!0)})}const m=new Map,v=new Set,g=[],p=new Set;let x=0;function b(S){for(const{model:M,dress:y,key:P,glow:I,leaf:O,only:F}of no[S]??[]){if(v.has(P))continue;v.add(P);const D=U=>{p.add(P),u||console.warn("Scenery unavailable",U.message)};y?(m.has(M)||(x++,m.set(M,vM(M,a.signal).finally(()=>x--))),m.get(M).then(({near:U,far:z})=>{const A=new Map,B=({geometry:W,source:J})=>{const X=O&&J.name.startsWith("leaves");return A.has(J)||A.set(J,mM(J,X?O:y,I)),{geometry:W,material:A.get(J),leaf:!O||X?"all":"bark"}},V=W=>W.map(B).filter(J=>!F||J.leaf==="all");d(P,V(U),V(z))}).catch(D)):g.push(M)}}let _="",E=0;function T({run:S,clock:M,phase:y},{rate:P,warp:I,land:O}){if(b(O),x<4&&b(O+1),x<2&&b(O+2),g.length){const V=g.shift();d(V,Ly(V))}Dp.value=e.reduced?0:M,pM.value=e.reduced?0:M;const F=qh(S.z/Ns)-2;E=-(F+2)*Ns;const D=[F,P,I.toFixed(4),S.seed].join(),U=f||D!==_;_=D,f=!1;const z=e.reduced?0:M;for(const V of r.values())for(const W of V)(U||W.userData.moving)&&(W.count=0);const A=new Set,B=F+Math.ceil((s+60)/Ns);for(let V=F;V<=B;V++){if(V<0)continue;const W=(V+.5)*Ns,J=Bt(W*P+I);no[J].forEach((X,Z)=>{const he=r.get(X.key);if(!he)return;if(!!(X.spin||X.roll||X.drift||X.pulse||X.sway||X.toss||X.swim))A.add(X.key);else if(!U&&!he[0].userData.moving)return;const G=ce=>bM(V,Z*37+ce,J+S.seed);if(X.over){if(V%X.over!==2%X.over||V<3)return;const ce=X.s[0]+(X.s[1]-X.s[0])*G(1);o.position.set(0,X.lift??0,-W),o.rotation.set(0,X.flip&&G(2)>.5?rf:0,X.roll?z*X.roll*(V%2?1:-1)+V*.3:0),X.sway&&(o.position.y=1.5*fi(z*.9+V)),o.scale.setScalar(ce),R(he,X,G(3));return}for(const ce of[-1,1]){const _e=qh(X.n)+(G(ce*3+11)<X.n%1?1:0);for(let de=0;de<_e;de++){const Ee=se=>G(50+(ce>0?400:0)+de*11+se),Ve=ce*(X.x[0]+(X.x[1]-X.x[0])*Ee(1)**1.35),N=(V+Ee(2))*Ns;if(X.far&&N>S.z+X.far)continue;const ie=X.s[0]+(X.s[1]-X.s[0])*Ee(3);let ae=Array.isArray(X.y)?X.y[0]+(X.y[1]-X.y[0])*Ee(4):TM(J,Ve,-N)+(X.y??0);X.drift&&(ae+=1.6*fi(z*.4+Ee(5)*un)),X.sink&&(ae-=X.sink*ie),X.toss&&(ae+=1.3*fi(z*.9+Ee(5)*un)),X.swim&&(ae+=ie*.12*fi(z*.5*X.swim+Ee(5)*un)),o.position.set(Ve,ae,-N),X.free?o.rotation.set(Ee(6)*un+z*(X.spin??0)*(Ee(7)-.3),Ee(8)*un+z*(X.spin??0)*.7,Ee(9)*un):X.face?o.rotation.set(0,-ce*(rf/2-.45)+(Ee(6)-.5)*.7,0):X.toss?o.rotation.set(.09*fi(z*.8+Ee(5)*un),Ee(6)*un,.13*fi(z*.63+Ee(7)*un)):X.swim?o.rotation.set(.16*fi(z*.5*X.swim+Ee(5)*un+1.4),(ce>0?.35:-.35)+Ee(6)*.5,.14*fi(z*.9*X.swim+Ee(7)*un)):o.rotation.set(0,Ee(6)*un,0),o.scale.setScalar(ie*(X.pulse?1+.25*fi(z*2.2+Ee(5)*un):1)),X.tall&&(o.scale.y*=X.tall[0]+(X.tall[1]-X.tall[0])*Ee(8)),R(he,X,Ee(10))}}})}for(const[V,W]of r)for(const J of W)J.userData.moving=A.has(V),J.visible=J.count>0,J.instanceMatrix.needsUpdate=!0,J.instanceColor&&(J.instanceColor.needsUpdate=!0)}function R(S,M,y){o.updateMatrix();const P=o.position.z>E-(n?M.over?75:18:M.near??62);for(const I of S)I.userData.near!==P||I.count>=I.instanceMatrix.count||(I.userData.leaf&&I.setColorAt(I.count,M.tint&&I.userData.leaf!=="bark"?c.set(M.tint[0]).lerp(l.set(M.tint[1]),y):c.setScalar(M.dress?.82+.34*y:1)),I.setMatrixAt(I.count++,o.matrix))}return{update:T,settled:S=>(no[S]??[]).every(({key:M})=>r.has(M)||p.has(M)),dispose(){u=!0,a.abort()}}}const{sin:af,floor:Ir,PI:$h}=Math,io=30,yM=[],MM={1:[{n:.7,x:[0,70],y:[1,7],s:[34,60],lit:15990738,shade:9420938,thick:.2,flat:.45}],4:[{n:.9,x:[46,120],y:[16,62],s:[40,90],lit:13199434,shade:1904662,thick:.9},{n:.4,x:[20,60],y:[34,60],s:[40,70],lit:9389112,shade:1313810,thick:.7}],5:[{n:1.3,x:[0,130],y:[44,78],s:[60,110],lit:9414838,shade:1318699,thick:.95,flat:.6},{n:1.1,x:[24,60],y:[-9,0],s:[16,34],lit:15925247,shade:7315628,thick:.55,flat:.5}],6:[{n:3.2,x:[0,170],y:[-58,-26],s:[50,110],lit:16775920,shade:8825322,thick:1},{n:1.5,x:[30,120],y:[-14,24],s:[26,64],lit:16777215,shade:9417456,thick:1},{n:.5,x:[60,170],y:[20,74],s:[50,110],lit:16774111,shade:12166364,thick:.95}],8:[{n:.5,x:[30,130],y:[-40,50],s:[60,120],lit:12153407,shade:1838356,thick:.35}],9:[{n:1,x:[26,130],y:[-50,50],s:[50,120],lit:16744416,shade:2887534,thick:.75,glow:1.25},{n:.8,x:[30,140],y:[-40,60],s:[50,130],lit:7336959,shade:1057902,thick:.7,glow:1.2},{n:.3,x:[30,90],y:[-30,40],s:[30,70],lit:16767370,shade:9052010,thick:.75,glow:1.3}]},Kh=(i,e,t)=>{const n=af(i*127.1+e*311.7+t*74.7)*43758.5453;return n-Ir(n)};function wM(i,e){const t=e.quality==="low",n=t?60:190,s=t?300:470,r=new ga;r.setAttribute("position",new Xe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);const a=g=>{const p=new Hi(new Float32Array(n*g),g);return p.setUsage(Qr),p},o=a(4),c=a(4),l=a(3),f=a(3);for(const[g,p]of Object.entries({at:o,form:c,lit:l,shade:f}))r.setAttribute(g,p);const u=new Xf().load("./world/sky/clouds.webp");u.colorSpace=Lt,u.anisotropy=2;const h=new vt({transparent:!0,depthWrite:!1,uniforms:{map:{value:u},time:{value:0},mist:{value:new xe},haze:{value:new le},flash:{value:0},bendCurve:Xn.curve,bendFrom:Xn.from},vertexShader:`attribute vec4 at, form; attribute vec3 lit, shade; varying vec2 uv2, own; varying vec3 bright, dark; varying vec4 body; varying float away;
      ${Zf}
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
      }`}),d=new Je(r,h);d.frustumCulled=!1,d.renderOrder=1,i.add(d);const m=new xe,v=[];return{update({run:g,clock:p},{rate:x,warp:b},_,E){const T=e.reduced?0:p,R=Ir(g.z/io);v.length=0;for(let y=R+Math.ceil(s/io);y>=R-1;y--){const P=Bt((y+.5)*io*x+b);for(const[I,O]of(MM[P]??yM).entries()){const F=Ir(O.n*(t?.5:1)+Kh(y,I,1+P));for(let D=0;D<F;D++){const U=z=>Kh(y*3+g.seed*.01,I*17+D,z+P*5);v.push({r:O,q:U,z:(y+U(1))*io,side:U(2)>.5?1:-1})}}}v.sort((y,P)=>P.z-y.z);const S=Math.min(n,v.length);for(let y=0;y<S;y++){const{r:P,q:I,z:O,side:F}=v[v.length-S+y],D=(B,V)=>B[0]+(B[1]-B[0])*I(V),U=D(P.s,3),z=P.flat?2+Ir(I(4)*2):Ir(I(4)*6),A=U*(P.flat??(z>3?1.15:z>1?.42:.62));o.setXYZW(y,F*D(P.x,5)+2*af(T*.1+I(6)*$h*2),D(P.y,7)+.8*af(T*.23+I(8)*$h*2),-O,(z+1)*(I(9)>.5?1:-1)),c.setXYZW(y,U*(z>3?.75:1),A,P.thick,P.glow??1),m.setHex(P.lit).toArray(l.array,y*3),m.setHex(P.shade).toArray(f.array,y*3)}r.instanceCount=S,d.visible=S>0;for(const y of[o,c,l,f])y.needsUpdate=!0;const M=h.uniforms;M.time.value=T,M.mist.value.copy(_.color),M.haze.value.set(_.near,_.far),M.flash.value=E},dispose:()=>u.dispose()}}const Yh=[{color:16774856,size:.05,vel:[.6,.15,0],long:0,amount:.3},{color:15324266,size:.11,vel:[.9,-.9,.3],long:0,amount:.5,flutter:1},{color:16767392,size:.06,vel:[5,.3,1],long:.05,amount:.5},{color:16777215,size:.09,vel:[2.2,-4,1],long:0,amount:1,flutter:.6},{color:16747052,size:.1,vel:[1.2,4.2,0],long:.06,amount:.9,flutter:1,glow:3},{color:12574962,size:.035,vel:[9,-46,4],long:.045,amount:1},{color:16777215,size:.16,vel:[3,.4,0],long:.25,amount:.35},{color:13626111,size:.05,vel:[0,0,0],long:.02,amount:.4,glow:1.5},{color:16763024,size:.07,vel:[.8,.4,0],long:.02,amount:.8,glow:1.2},{color:16751861,size:.08,vel:[.3,.6,0],long:.03,amount:.8,flutter:.5,glow:2.4},{color:16777215,size:.1,vel:[0,3,0],long:.03,amount:.7,flutter:2,glow:2},{color:9348304,size:.035,vel:[0,.1,0],long:0,amount:.25}];function SM(i,e){const t=Math.round((e.quality==="low"?220:700)*(e.particles??1)),n=new ga;n.setAttribute("position",new Xe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);const s=new Float32Array(t*4);for(let l=0;l<s.length;l++)s[l]=Math.random();n.setAttribute("seed",new Hi(s,4));const r={time:{value:0},drift:{value:new k},wind:{value:new k},tint:{value:new xe},shape:{value:new at},rush:{value:0}},a=new Je(n,new vt({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 seed; uniform float time, rush; uniform vec3 drift, wind; uniform vec4 shape; varying vec2 p; varying float fade;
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
        }`}));a.frustumCulled=!1,a.renderOrder=4,i.add(a);const o=new xe,c=new k;return{update({run:l,clock:f,dt:u},h,d,m){const v=Yh[h],g=Yh[d],p=(b=0,_=0)=>b+(_-b)*m,x=e.reduced;c.set(p(v.vel[0],g.vel[0]),p(v.vel[1],g.vel[1]),p(v.vel[2],g.vel[2])),x||r.drift.value.addScaledVector(c,u),r.time.value=x?0:f,r.wind.value.copy(c),r.rush.value=l.done||x?0:l.vz*(l.time>0?1:0),r.tint.value.set(v.color).multiplyScalar(v.glow??1).lerp(o.set(g.color).multiplyScalar(g.glow??1),m),r.shape.value.set(p(v.size,g.size),p(v.long,g.long),p(v.flutter,g.flutter),p(v.amount,g.amount)*(x?.3:1))}}}const{lerp:Zi,smoothstep:Qi}=Zn,{sin:hn,cos:Jh,floor:Fp,max:EM,min:of,abs:qs}=Math,tn=Ln.length,Zh=14,Qh=(i,e)=>.5*hn(i*.031+e*.021)+.3*hn(e*.047-i*.02+1.7)+.2*hn(i*.083+e*.061),Us=(i,e,t)=>{const n=of(1,EM(0,(t-i)/(e-i)));return n*n*(3-2*n)};function TM(i,e,t){const n=qs(e),s=Qh(e,t);if(i===0)return Us(20,95,n)*(7+9*s)-.35;if(i===1)return Us(17,60,n)*(7+9*s)-.35;if(i===2){const r=Us(20+9*s,62+16*s,n)*(40+22*s),a=Fp(r/9);return(a+Us(.62,1,r/9-a))*9-.5}return i===3?Us(18,80,n)*(13+26*qs(s))-.5:i===4?Us(18,90,n)*(16+30*qs(Qh(t,e)))-.9:-12}const AM=`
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
`,Tr=`
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float value(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
  float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * value(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= .5; } return s; }
  float cracks(vec2 p) { vec2 i = floor(p), f = fract(p); float a = 8., b = 8.;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y);
      vec2 o = vec2(hash(i + g), hash(i + g + 19.7)); float d = length(g + o - f);
      if (d < a) { b = a; a = d; } else b = min(b, d); } return b - a; }
`,Gc=i=>`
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
`,es=(i,e)=>Ln.map(t=>new xe(e===void 0?t[i]:t[i][e])),ed=i=>Ln.map(e=>e[i]??0);function RM(i,e={}){const{scene:t,gpu:n}=i,s=e.quality==="low",r=new zt;r.name="World",t.add(r);const a={time:{value:0},along:{value:0},rate:{value:1/Wr},warp:{value:0},depth:{value:0},top:{value:new xe},middle:{value:new xe},horizon:{value:new xe},sunColor:{value:new xe},sunAt:{value:new k(-.72,.42,-.62).normalize()},clouds:{value:0},stars:{value:0},aurora:{value:0},nebula:{value:0},fold:{value:0},hole:{value:0},flash:{value:0},bendCurve:Xn.curve,bendFrom:Xn.from},o={floorA:{value:es("floor",0)},floorB:{value:es("floor",1)},floorC:{value:es("floor",2)},roadA:{value:es("road",0)},roadB:{value:es("road",1)},roadC:{value:es("road",2)},railA:{value:es("rail")},railGlow:{value:ed("railGlow")},bare:{value:ed("bare")},flatSkin:{value:Ln.map(({ground:A})=>new le(ss(A[0]),A[1]))},steepSkin:{value:Ln.map(({ground:A})=>new le(ss(A[2]),A[3]))},pathSkin:{value:Ln.map(({path:A})=>new le(ss(A[0]),A[1]))},kerbSkin:{value:Ln.map(({kerb:A=["bark",3,0,1]})=>new at(ss(A[0]),...A.slice(1)))}},c=hM(n,{low:s});o.coat=c.coat,o.form=c.form;const l=`
    uniform float along, rate, warp, time;
    float depthAt(float z) { return -z * rate + warp; }
  `,f=new Je(new fs(1,48,32),new vt({side:Gt,depthTest:!1,depthWrite:!1,uniforms:a,vertexShader:"varying vec3 ray; void main() { ray = position; gl_Position = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position * 10., 1.); }",fragmentShader:`varying vec3 ray;
        uniform vec3 top, middle, horizon, sunColor, sunAt;
        uniform float time, clouds, stars, aurora, nebula, fold, hole, flash, depth;
        ${Tr}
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
        }`}));f.frustumCulled=!1,f.renderOrder=-10,r.add(f);const u=new $n(1,1,s?70:170,s?70:170);{const A=u.attributes.position;for(let B=0;B<A.count;B++){const V=A.getX(B)*2,W=A.getY(B)+.5;A.setXYZ(B,Math.sign(V)*(9*qs(V)+211*qs(V)**2.1),0,40-500*W**1.35)}u.computeVertexNormals()}const h=new rn({roughness:.92,side:wt});h.onBeforeCompile=A=>{Object.assign(A.uniforms,a,o),A.vertexShader=`varying vec3 spot, hill;
      ${l} ${AM}
      float shape(float x, float z) { float d = clamp(depthAt(z), 0., ${wn}.);
        float i = floor(d), t = smoothstep(.0, 1., (d - i - 1.) * max(1., 1. / (rate * 46.)) + 1.);
        return mix(groundAt(int(i), x, z, time), groundAt(int(min(${wn}., i + 1.)), x, z, time), t); }
      `+A.vertexShader.replace("#include <beginnormal_vertex>",`vec3 base = (modelMatrix * vec4(position, 1.)).xyz; float e = 1.6;
          float h0 = shape(base.x, base.z);
          vec3 objectNormal = normalize(vec3(h0 - shape(base.x + e, base.z), e, h0 - shape(base.x, base.z + e)));
          hill = objectNormal;`).replace("#include <begin_vertex>","vec3 transformed = position; transformed.y += h0; spot = vec3(base.x, h0, base.z);"),A.fragmentShader=`varying vec3 spot, hill;
      ${l} ${Tr} ${Gc(!s)}
      uniform vec3 floorA[${tn}], floorB[${tn}], floorC[${tn}]; uniform float bare[${tn}];
      uniform vec2 flatSkin[${tn}], steepSkin[${tn}];
      const vec3 X = vec3(1., 0., 0.), Y = vec3(0., 1., 0.), Z = vec3(0., 0., 1.);
      `+A.fragmentShader.replace("#include <color_fragment>",`float deep = clamp(depthAt(spot.z + (fbm(spot.xz * .09) - .5) * 26.), 0., ${wn}.999);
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
          diffuseColor.rgb = tone * mix(1., pit, .85);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gloss;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(up + bump * 1.15, 0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += shine;")};const d=new Je(u,yi(h));d.frustumCulled=!1,d.receiveShadow=!0,r.add(d);const m=560,v=new $n(Zh*2,m,6,s?90:180).rotateX(-Math.PI/2),g=new rn({roughness:.7,side:wt});g.onBeforeCompile=A=>{Object.assign(A.uniforms,a,o),A.vertexShader=`varying vec3 spot;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 spot = (modelMatrix * vec4(position, 1.)).xyz;`),A.fragmentShader=`varying vec3 spot;
      ${l} ${Tr} ${Gc(!s)}
      uniform vec3 roadA[${tn}], roadB[${tn}], roadC[${tn}]; uniform vec2 pathSkin[${tn}];
      const vec3 X = vec3(1., 0., 0.), Y = vec3(0., 1., 0.), Z = vec3(0., 0., 1.);
      float line(float d, float w) { float e = fwidth(d); return 1. - smoothstep(w - e, w + e, abs(d)); }
      vec3 wheel(float h) { return .5 + .5 * cos(6.28318 * (h + vec3(0., .33, .67))); }
      `+A.fragmentShader.replace("#include <color_fragment>",`float deep = clamp(depthAt(spot.z), 0., ${wn}.999); int id = int(floor(deep));
          vec2 p = vec2(spot.x, -spot.z); vec3 tone, shine = vec3(0.); float gloss = .8, metal = 0., alpha = 1., paint = 0.;
          vec3 a = roadA[id], b = roadB[id], c3 = roadC[id], eye = cameraPosition - spot; float side = abs(p.x), n = fbm(p * .11), f = fbm(p * .9);
          vec2 k = pathSkin[id]; int K = int(k.x);
          if (id == 1 || id == 5) { vec2 uv = vec2(p.y, p.x) / k.y; tone = lay(relief(uv, vec3(-eye.z, eye.y, eye.x), K, .3 / k.y), K, 1., -Z, -X); tone *= .82 + .4 * n; gloss = id == 5 ? mix(.16, .6, smoothstep(.35, .6, n)) : .74; if (id == 5) tone *= mix(.55, 1., gloss); }
          else if (id < 10) { vec2 uv = vec2(p.x, -p.y) / k.y; tone = lay(relief(uv, eye, K, (id > 5 ? .12 : .5) / k.y), K, 1., X, -Z); if (id < 7) tone = mix(tone, texture(coat, vec3(mat2(.8, .6, -.6, .8) * uv * .29, K)).rgb, .3); }
          if (id == 0) { float mow = step(.5, fract(p.y / 12.)); tone *= mix(vec3(.92, 1., .78), vec3(1.34, 1.3, 1.), mow) * (.9 + .22 * n); paint = max(line(side - 12.6, .17), line(p.y - 2.2, .24) * step(side, 12.6)); tone = mix(tone, vec3(.95) * (.7 + .4 * pit), paint * smoothstep(.25, .5, pit)); gloss = .95; }
          else if (id == 2) tone *= .82 + .4 * n;
          else if (id == 3) { float drift = smoothstep(.5, .66, n + .22 * smoothstep(6., 13., side)); vec3 snow2 = texture(coat, vec3(p / 9., ${ss("snow")}.)).rgb; gloss = mix(.1, .8, drift); shine = vec3(.02, .13, .2) * (1. - drift) * (.5 + pit * .5); tone = mix(tone, snow2, drift); bump *= mix(.55, 1., drift); }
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
          diffuseColor.rgb = tone * mix(1., pit, id == 10 ? 0. : .8);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gloss;").replace("#include <metalnessmap_fragment>","float metalnessFactor = metal;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(Y + bump, 0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += shine;")},g.customProgramCacheKey=()=>"road";const p=new Je(v,yi(g));p.receiveShadow=!0,p.frustumCulled=!1,r.add(p);const x=new ht;{const A=s?8:16,B=[0];for(;B.at(-1)<m;)B.push(B.at(-1)+(B.at(-1)<(s?90:170)?s?1.8:.75:4.5));const V=[],W=[],J=[];for(const Z of B)for(let he=0;he<=A;he++){const j=-.9+he/A*(Math.PI+1.8),G=j<0||j>Math.PI,ce=G?Math.sign(Math.PI/2-j):Jh(j);V.push(ce*.6,G?hn(j)*2:hn(j)*.8,50-Z),W.push(G?ce:Jh(j),G?0:hn(j),he/A)}const X=A+1;for(let Z=0;Z<B.length-1;Z++)for(let he=0;he<A;he++){const j=Z*X+he;J.push(j,j+X,j+1,j+1,j+X,j+X+1)}x.setAttribute("position",new Xe(V,3)),x.setAttribute("normal",new Xe(V,3)),x.setAttribute("rim",new Xe(W,3)),x.setIndex(J)}const b=new rn({roughness:.5,side:wt});b.onBeforeCompile=A=>{Object.assign(A.uniforms,a,o),A.vertexShader=`attribute vec3 rim; varying vec3 spot, hill, wrap; varying float arc; uniform vec4 kerbSkin[${tn}];
      ${l}
      float hash3(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
      float soft3(vec3 p) { vec3 i = floor(p), f = fract(p); f *= f * (3. - 2. * f);
        return mix(mix(mix(hash3(i), hash3(i + vec3(1, 0, 0)), f.x), mix(hash3(i + vec3(0, 1, 0)), hash3(i + vec3(1, 1, 0)), f.x), f.y),
          mix(mix(hash3(i + vec3(0, 0, 1)), hash3(i + vec3(1, 0, 1)), f.x), mix(hash3(i + vec3(0, 1, 1)), hash3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
      vec3 swell(vec2 at, vec2 out2, float z, vec4 k) { vec3 q = vec3(at * k.w, z); vec3 s = q + vec3(modelMatrix[3].x * 3.1, 0., 0.);
        float d = (soft3(s * vec3(.5, .5, .3) / max(.5, k.w * .55)) - .42) * 1.5 + (soft3(s * 1.1 / max(.5, k.w * .5)) - .5) * .55;
        return q + vec3(out2, 0.) * d * k.z; }
      `+A.vertexShader.replace("#include <beginnormal_vertex>",`float wz = position.z + modelMatrix[3].z; vec4 k = kerbSkin[int(clamp(depthAt(wz), 0., ${wn}.))];
          vec2 turn = vec2(-rim.y, rim.x);
          vec3 here = swell(position.xy, rim.xy, wz, k), next = swell(position.xy + turn * .2, rim.xy, wz, k), on = swell(position.xy, rim.xy, wz + .5, k);
          vec3 objectNormal = normalize(cross(next - here, on - here)); objectNormal *= dot(objectNormal.xy, rim.xy) < 0. ? -1. : 1.;
          float flip = sign(modelMatrix[0].x); hill = objectNormal * vec3(flip, 1., 1.); wrap = vec3(turn * vec2(flip, 1.), 0.); arc = rim.z * 4.4 * k.w;`).replace("#include <begin_vertex>","vec3 transformed = vec3(here.xy, position.z); spot = (modelMatrix * vec4(transformed, 1.)).xyz;"),A.fragmentShader=`varying vec3 spot, hill, wrap; varying float arc;
      ${l} ${Tr} ${Gc(!1)}
      uniform vec3 railA[${tn}]; uniform float railGlow[${tn}]; uniform vec4 kerbSkin[${tn}];
      vec3 wheel(float h) { return .5 + .5 * cos(6.28318 * (h + vec3(0., .33, .67))); }
      `+A.fragmentShader.replace("#include <color_fragment>",`float deep = clamp(depthAt(spot.z), 0., ${wn}.999); int id = int(floor(deep)); if (id == 0 || id == 11) discard;
          vec4 k = kerbSkin[id]; vec3 out3 = normalize(hill), shine = vec3(0.); float gloss = .85, metal = 0., n = fbm(vec2(spot.z * .2, arc * .5)); float high = smoothstep(-.3, .6, spot.y);
          // Bark runs along a log, everything else lies as it fell.
          bool wood = id == 1 || id == 5; vec2 uv = (wood ? vec2(arc, spot.z) : vec2(spot.z, -arc)) / k.y;
          vec3 tone = wood ? lay(uv, int(k.x), 1., wrap, vec3(0., 0., -1.)) : lay(uv, int(k.x), 1., vec3(0., 0., 1.), wrap);
          tone *= .8 + .45 * n;
          if (id == 1) tone = mix(tone, texture(coat, vec3(spot.xz / 4., ${ss("moss")}.)).rgb, smoothstep(.55, .8, out3.y * .6 + n * .7));
          if (id == 2) tone *= 1.25; if (id == 3) gloss = .7; if (id == 5) { gloss = .35; tone *= .7; }
          if (id == 4) { float hot = smoothstep(.62, .36, pit) * smoothstep(1.5, -.2, spot.y); shine = railA[4] * hot * 2.4 * (.8 + .3 * sin(time * 1.6 + n * 12.)); }
          if (id == 6) { tone = mix(vec3(.5, .64, .96), vec3(.95, .93, .96), high); shine = vec3(.05, .06, .1) + vec3(.16, .07, .02) * max(0., out3.y); gloss = 1.; bump *= .45; }
          if (id >= 7 && id < 10) { float strip = smoothstep(.5, .62, out3.y) * smoothstep(.2, .3, .5 - abs(fract(spot.z / 9.) - .5) + .18); metal = .6; gloss = .35; tone *= .8; shine = railA[id] * railGlow[id] * strip; }
          if (id == 10) { tone = wheel(spot.z * .012 + n * .8 - time * .2); shine = tone * tone * .9; gloss = .1; metal = .4; }
          
          diffuseColor.rgb = tone * mix(1., pit, .85);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gloss;").replace("#include <metalnessmap_fragment>","float metalnessFactor = metal;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(out3 + bump * .9, 0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += shine;")},b.customProgramCacheKey=()=>"rail",yi(b);const _=[1,-1].map(A=>{const B=new Je(x,b);return B.scale.x=A,B.position.x=A*(Zh+.45),B.frustumCulled=!1,B.receiveShadow=!0,r.add(B),B}),E=(A,B)=>new Je(new fs(1,s?48:96,s?32:64),new vt({uniforms:{...a,shown:{value:0}},transparent:!0,vertexShader:"varying vec3 n, v, at; varying mat3 turn; void main() { at = position; turn = mat3(modelMatrix) / length(modelMatrix[0].xyz); n = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); v = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 n, v, at; varying mat3 turn; uniform vec3 sunAt; uniform float time, shown;
          ${Tr}
          float ball(vec3 p) { vec3 w = pow(abs(normalize(p)), vec3(4.)); w /= w.x + w.y + w.z; return fbm(p.yz + 3.) * w.x + fbm(p.zx + 11.) * w.y + fbm(p.xy + 23.) * w.z; }
          void main() { vec3 s = normalize(at);  float day = smoothstep(-.12, .45, dot(normalize(n), sunAt)); vec3 c; float rim = pow(1. - max(0., dot(normalize(n), normalize(v))), 3.);
            ${A}
            c += ${B} * rim * (.25 + day);
            gl_FragColor = vec4(c, shown);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`})),T=E(`float land = smoothstep(.5, .55, ball(s * 1.9)); float high = ball(s * 7.); vec3 sea = mix(vec3(.01, .07, .25), vec3(.02, .24, .5), ball(s * 5.));
     vec3 soil = mix(vec3(.08, .24, .05), vec3(.45, .34, .16), smoothstep(.4, .62, high)); soil = mix(soil, vec3(.92), smoothstep(.8, .92, abs(s.y)));
     c = mix(sea, soil, land); float cloud = smoothstep(.5, .7, ball(s * 3.4 + vec3(time * .004, 0., 0.) + ball(s * 8.) * .5)); c = mix(c, vec3(.96), cloud * .9);
     vec3 lights = vec3(1., .7, .3) * land * smoothstep(.6, .72, ball(s * 46.)) * 1.3; c = c * (day * 1.5 + .015) + lights * (1. - day) * (1. - cloud);`,"vec3(.25, .6, 1.5)"),R=E(`float bowl = 0., bright = 0.; vec3 tip = vec3(0.);
     for (int o = 0; o < 4; o++) {
       float size = 2.2 * pow(2.1, float(o)); vec3 q = s * size + float(o) * 7.3, i = floor(q);
       for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
         vec3 g = i + vec3(x, y, z); vec3 h = vec3(hash(g.xy + g.z * 3.1), hash(g.yz + g.x * 5.7), hash(g.zx + g.y * 2.3)); if (h.x > .62) continue;
         vec3 to = q - g - h.yzx * .7 - .15; float r = .22 + .3 * h.z, d = length(to) / r; if (d > 1.5) continue;
         float wall = smoothstep(.55, .95, d) * smoothstep(1.45, 1., d); tip += to / (r * d + .01) * (smoothstep(.45, .85, d) * smoothstep(1., .85, d) - .7 * smoothstep(.95, 1.1, d) * smoothstep(1.45, 1.1, d)) * (-.75 + .1 * float(o));
         bowl += (1. - smoothstep(.6, 1., d)) * .16; bright += wall * .1; } }
     vec3 m = normalize(normalize(n) + turn * tip); day = smoothstep(-.05, .8, dot(m, sunAt)) * smoothstep(-.2, .2, dot(normalize(n), sunAt));
     float sea = smoothstep(.42, .6, ball(s * 1.3 + 4.)); c = vec3(.62, .6, .58) * (.62 + .55 * ball(s * 6.)) * mix(1., .62, sea) * (1. + bright - bowl) * (day * 1.9 + .015);`,"vec3(.02)");for(const A of[T,R])A.frustumCulled=!1,A.visible=!1,r.add(A);const S=_M(r,e,i),M=SM(r,e),y=wM(r,e),P=new Zl(n),I=Ln.map(({sky:[A,B,V],light:W,power:J})=>{const X=new cp,Z=new Je(new fs(40,24,16),new vt({side:Gt,uniforms:{a:{value:new xe(A)},b:{value:new xe(B)},c:{value:new xe(V)}},vertexShader:"varying float h; void main() { h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying float h; uniform vec3 a, b, c; void main() { gl_FragColor = vec4(mix(c * .8, mix(b, a, smoothstep(.2, 1., h)), smoothstep(-.08, .3, h)), 1.); }"})),he=new Je(new $n(18,12),new It({color:new xe(W).multiplyScalar(J*2.4),side:wt}));he.position.set(-16,22,-14),he.lookAt(0,0,0),X.add(Z,he);const j=P.fromScene(X,.03,.1,100);for(const G of[Z,he])G.geometry.dispose(),G.material.dispose();return j});P.dispose();const O=new xe,F=new xe,D=new xe,U=new k;function z(A){const{run:B,clock:V,camera:W}=A,J=a.time.value=e.reduced?0:V,X=B.depth,Z=Bt(X),he=of(wn,Z+1),j=B.rate/Wr,G=of(.45,90*j),ce=Qi(X-Z,1-G,1),_e=Ln[Z],de=Ln[he],Ee=(Le,L,w)=>w.copy(O.setHex(Le)).lerp(F.setHex(L),ce),Ve=Le=>Zi(_e[Le]??0,de[Le]??0,ce);a.along.value=B.z,a.rate.value=j,a.warp.value=X-B.z*j,a.depth.value=X,Ee(_e.sky[0],de.sky[0],a.top.value),Ee(_e.sky[1],de.sky[1],a.middle.value),Ee(_e.sky[2],de.sky[2],a.horizon.value),Ee(_e.sun,de.sun,a.sunColor.value);for(const Le of["clouds","stars","aurora","nebula","fold","hole"])a[Le].value=Ve(Le);const N=J*.37%1,ie=Ve("bolts")*(N<.1?qs(hn(N*90))*(1-N*10):0);a.flash.value=e.reduced?0:ie,t.fog.color.copy(a.horizon.value),t.fog.near=Zi(_e.fog[0],de.fog[0],ce),t.fog.far=Zi(_e.fog[1],de.fog[1],ce),t.background=t.fog.color,t.environment=I[ce>.5?he:Z].texture,t.environmentIntensity=Ve("fill")+ie*.8,Ee(_e.light,de.light,D),U.set(-.72,.85,.5).normalize(),i.light(B.z,U,D,Ve("power")+ie*3);const ae=e.reduced?.25:1,se=Ve("wild")*ae*Qi(B.z,10,190),re=B.z;Xn.curve.value.set(72e-5*se*(hn(re/97)+.6*hn(re/41+1)),52e-5*se*(hn(re/73+2)+.55*hn(re/33))-12e-5,ae*(Ve("twist")*(.011+.006*hn(re/60))+6e-4*se*hn(re/83))),Xn.from.value=-B.z,d.visible=!(_e.bare&&de.bare),d.position.z=-B.z;const Me=Fp(B.z/9)*9;p.position.z=-Me-m/2+50;for(const Le of _)Le.position.z=-Me;const pe=(Le,L)=>{Le.visible=L>.01,Le.material.uniforms.shown.value=L},ge=X-6.55;if(pe(T,Qi(ge,0,.5)*(1-Qi(X,8.6,9))),T.visible){const Le=Qi(ge,0,2.4);T.scale.setScalar(Zi(2250,760,Le)),T.position.set(W.position.x-Zi(500,1500,Le),W.position.y-Zi(1900,900,Le),W.position.z-Zi(2300,2700,Le)),T.rotation.set(.5,J*.008+1.2,.2)}const Re=X-7.15;pe(R,Qi(Re,0,.25)*(1-Qi(Re,1,1.25))),R.visible&&(R.scale.setScalar(150),R.position.set(W.position.x+330+Re*130,W.position.y+120,W.position.z-900+Re*760),R.rotation.y=J*.01),S.update(A,{rate:j,warp:a.warp.value,land:Z}),M.update(A,Z,he,ce),y.update(A,{rate:j,warp:a.warp.value},t.fog,a.flash.value)}return{update:z,settled:S.settled,dispose(){r.removeFromParent(),S.dispose(),c.dispose(),y.dispose();for(const A of I)A.dispose();r.traverse(A=>{A.geometry?.dispose(),A.material?.dispose?.()})}}}let Op;function CM(){const i=new URL("./grip/glove.glb",document.baseURI);return Op??=new Ip().loadAsync(i.href).then(({scene:e})=>{const t=e.getObjectByName("Glove").geometry,{position:n,normal:s}=t.attributes;return t.morphAttributes.normal=t.morphAttributes.position.map(r=>{const a=n.clone();for(let l=0;l<a.array.length;l++)a.array[l]+=r.array[l];const o=new ht().setIndex(t.index).setAttribute("position",a);o.computeVertexNormals();const c=o.attributes.normal;for(let l=0;l<c.array.length;l++)c.array[l]-=s.array[l];return c}),t})}const va=k,zp=new va(1.365,-.148,.651),PM=new va(.654,-.492,.599).normalize(),LM=new va(.34,-.25,.91).normalize(),{PI:To,cos:DM,sin:cf}=Math,{smoothstep:Vc}=Zn;function IM(){const i=new rn({roughness:.68});return i.onBeforeCompile=e=>{e.vertexShader=`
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
    `)},i}function NM(){const i=[[-.217,.104,.143,0],[-.175,.215,.26,0],[-.117,.253,.329,1],[-.08,.278,.353,2],[-.04,.281,.358,3],[.027,.289,.347,3],[.038,.318,.361,0],[.052,.329,.367,1],[.068,.329,.367,2],[.075,.329,.367,3],[.09,.325,.36,3],[.245,.331,.362,3],[.267,.334,.367,2],[.284,.333,.367,1],[.298,.314,.353,0],[.32,.306,.345,0],[.339,.323,.364,1],[.4,.328,.366,2],[.408,.325,.36,2],[.42,.321,.355,0],[.442,.323,.356,1],[.48,.343,.369,2],[.54,.351,.378,3],[.62,.36,.388,3],[.675,.372,.401,2],[.736,.375,.404,2],[.83,.393,.417,3],[1.1,.435,.453,3],[1.48,.467,.492,3],[1.9,.485,.496,3],[2.29,.478,.484,3],[2.48,.454,.466,3],[2.68,.44,.467,3],[3.22,.5,.53,3],[4.2,.527,.57,3]],e=[],t=[],n=[],s=[],r=zp.clone(),a=64;for(let c=0;c<i.length;c++){const[l,f,u,h]=i[c],d=LM.clone().lerp(PM,Vc(l,-.2,.57)).normalize();r.addScaledVector(d,l-(c?i[c-1][0]:0));const m=d.clone().cross(new va(-.66,.52,.61)).normalize(),v=m.clone().cross(d).normalize();for(let g=0;g<=a;g++){const p=2*To*(g/a-.5),x=cf(p),b=DM(p),_=Vc(l,.43,.62)*(1-Vc(l,.64,1.15)),E=r.clone().addScaledVector(m,f*x*.964).addScaledVector(v,u*b*.937);E.addScaledVector(d,_*(.018*cf(p*4+l*16)+.036*x)),e.push(...E.toArray()),t.push(g/a,l);const T=[.24,.52,.82,1][h];n.push(T,T,T);const R=c*(a+1)+g,S=R+a+1;g<a&&c<i.length-1&&s.push(R,R+1,S,R+1,S+1,S)}}const o=new ht;return o.setAttribute("position",new Xe(e,3)),o.setAttribute("uv",new Xe(t,2)),o.setAttribute("color",new Xe(n,3)),o.setIndex(s),o.computeVertexNormals(),o}function UM(){const i=document.createElement("canvas");i.width=1024,i.height=2048;const e=i.getContext("2d");e.scale(1,-1),e.translate(0,-2048),e.scale(1024,2048/4.6),e.translate(0,.3);const t="#132745",n="#09172b",s="#ffbe20",r="#00aeda",a="#ecf5ed";function o(u,h,d){e.fillStyle=d,e.fillRect(-.01,u,1.02,h-u)}o(-.3,4.3,t),o(-.11,-.064,r),o(.045,.29,n),o(.065,.08,s),o(.263,.287,s),o(.31,.45,n),o(.342,.391,a),o(.432,.63,"#1855a3"),o(.655,.713,r),o(.738,.762,a);for(let u=0;u<400;u++)e.fillStyle="#09172b49",e.fillRect(u/400,-.3,.001,.36),e.fillRect(u/400,.31,.001,.12);for(const u of[.093,.25]){e.fillStyle="#9dabca";for(let h=0;h<66;h++)e.fillRect(h/66,u,.01,.0035)}e.save(),e.translate(.5,.172),e.scale(1/1024,4.6/2048),e.fillStyle="#325480",e.beginPath(),e.roundRect(-97,-42,249,84,16),e.fill(),e.fillStyle=t,e.beginPath(),e.roundRect(-94,-39,243,78,13),e.fill(),e.fillStyle=s,e.beginPath(),e.ellipse(0,0,52,15,.23,0,2*To),e.fill(),e.fillStyle="#fbfcf4",e.beginPath(),e.ellipse(0,-6,50,11,.23,0,2*To),e.fill(),e.fillStyle=t,e.beginPath(),e.ellipse(3,-5,37,7,.23,0,2*To),e.fill();for(let u=0;u<3;u++)e.fillStyle=u===0?s:r,e.setTransform(1,0,0,-1,590+u*20,1838),e.transform(1,0,.38,1,0,0),e.fillRect(-5,-21,10,42);e.restore();for(let u=0;u<8;u++)e.strokeStyle=u===3?r:"#214878",e.lineWidth=u===3?.02:.01,e.beginPath(),e.moveTo(u*.125,.77),e.lineTo(u*.125+.25,2.6),e.lineTo(u*.125+.18,4.4),e.stroke();const c=document.createElement("canvas");c.width=c.height=8;const l=c.getContext("2d");for(const u of[0,4])l.fillStyle="rgba(255,255,255,.38)",l.fillRect(u,u,2,3),l.fillStyle="rgba(0,0,0,.32)",l.fillRect(u+2,u,2,4);e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="overlay",e.fillStyle=e.createPattern(c,"repeat"),e.fillRect(0,0,1024,2048);const f=new dp(i);return f.colorSpace=Lt,f.anisotropy=4,f.repeat.set(1,1/4.6),f.offset.set(0,.3/4.6),f}function kM(){const i=new zt,e=new zt;e.visible=!1,i.add(e);const t=new le,n=new va,s=new Fn;let r,a={},o=!1;CM().then(f=>{if(o)return;r=new Je(f.clone(),IM()),e.add(r);const u=new rn({map:UM(),vertexColors:!0,roughness:.79});u.onBeforeCompile=d=>{d.uniforms.wristTurn={value:t},d.uniforms.pivot={value:zp},d.vertexShader=`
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
        `)};const h=new Je(NM(),u);e.add(h),e.visible=!0,c(a)}).catch(f=>{Op=null,o||console.warn("Could not initialize the throwing glove.",f)});function c(f={}){if(a=f,!r)return;const{type:u,open:h=0,draw:d=0,snap:m=0,time:v=0,reduced:g=!1}=f;n.set(0,1,0).applyQuaternion(s.copy(i.quaternion).invert());const p=Math.atan2(n.x,n.y),x=g?0:d*(1-m);t.set(-p*.55+(g?0:.012*cf(v*2.8)-h*.13),x*(u==="forehand"?.16:-.21));const{morphTargetInfluences:b}=r;b[0]=u==="forehand"?1-h:0,b[1]=u==="putt"||u==="approach"?1-h:0,b[2]=h}function l(){o=!0,i.traverse(f=>{f.geometry?.dispose(),f.material?.map?.dispose(),f.material?.dispose()}),i.removeFromParent()}return{group:i,update:c,dispose:l}}const{lerp:FM,smoothstep:td,degToRad:nd}=Zn,{sin:id,PI:OM}=Math,zM=.76,sd=new k(0,3.6,0);function BM(i,e){const t=kM(),n=t.group;i.add(n),n.scale.setScalar(zM);const s=sd.clone(),r=new k;let a=0,o;return{held:s,hold(c,l){const{aim:f,angle:u,clock:h,dt:d,draw:m=0,snap:v=0}=c,g=e.reduced,p=m*(1-v);a=g?p*.3:FM(a,p,1-Math.exp(-16*d));const x=g?0:.018*id(h*2.1);return s.set(-.62*a,sd.y+x-.12*a,.72*a-(g?0:.5*v*m)),l.position.copy(s),l.rotation.set(nd(6+u*.32)-.1*a,-nd(f)+.42*a,-.05-.2*a,"YXZ"),n.visible=!0,n.position.copy(s),n.quaternion.copy(l.quaternion),t.update({type:"backhand",draw:m,snap:v,open:0,time:h,reduced:g}),o=null,s},follow({run:c,clock:l}){o!==c&&(o=c,r.copy(s));const f=c.time/.34;if(n.visible=f<1&&!e.reduced,!n.visible)return;const u=td(f,0,1);n.position.copy(r),n.position.x+=1.5*u,n.position.y-=.9*u*u,n.position.z-=1.15*id(OM*.62*u),n.rotation.set(.1-.3*u,-.95*u,-.1-.35*u,"YXZ"),t.update({type:"backhand",draw:1,snap:1,open:td(c.time,0,.07),time:l,reduced:!1})},update(){},dispose(){t.dispose()}}}const{sin:Mi,cos:ds,PI:Vn,min:ko,max:HM,sqrt:Bp}=Math,ar=Vn*2,Fo=k,ca=(i,e,t)=>Zn.smoothstep(t,i,e);function ba(){const i=[],e=[],t=[],n=new xe;return{get count(){return i.length/3},put(s,r,a,o,c=1,l=0){n.set(o).multiplyScalar(c),i.push(s,r,a),e.push(n.r,n.g,n.b,l)},grid(s,r,a){for(let o=0;o<r;o++)for(let c=0;c<a;c++){const l=s+o*(a+1)+c,f=l+a+1;t.push(l,f,l+1,l+1,f,f+1)}},done(){const s=new ht;return s.setAttribute("position",new Xe(i,3)),s.setAttribute("tone",new Xe(e,4)),s.setIndex(t),s.computeVertexNormals(),s}}}function Oo(i,e="normal"){const t=i.attributes.position,n=i.attributes.normal,s=new Map,r=c=>[t.getX(c),t.getY(c),t.getZ(c)].map(l=>Math.round(l*2e3)).join(),a=new Fo;for(let c=0;c<t.count;c++){const l=r(c);s.has(l)||s.set(l,new Fo),s.get(l).add(a.fromBufferAttribute(n,c))}const o=new Float32Array(t.count*3);for(let c=0;c<t.count;c++)a.copy(s.get(r(c))).normalize().toArray(o,c*3);return i.setAttribute(e,new Tt(o,3)),i}const la=i=>Oo(Oo(i),"swell");function rd(i,e,t=0){const n=new xe(e),s=new Float32Array(i.attributes.position.count*4);for(let r=0;r<s.length;r+=4)s.set([n.r,n.g,n.b,t],r);return i.setAttribute("tone",new Tt(s,4)),i.deleteAttribute("uv"),i.index?i.toNonIndexed():i}function lf({pairs:i=8,split:e=.76,fat:t=.16,around:n=144,over:s=20,colors:r=null}={}){const a=ba();for(let o=0;o<=n;o++){const c=o/n*ar,l=o/n*i%1,f=l<e?0:1,u=f?1-e:e,h=(l-(f?e:0))/u,d=ko(1,ko(h,1-h)*u/.1),m=.8+.2*Bp(1-(1-d)**2),v=.5+.5*ca(0,.5,d);for(let g=0;g<=s;g++){const p=g/s*ar,x=1.03+t+t*m*ds(p);a.put(ds(c)*x,Mi(c)*x,t*m*1.12*Mi(p),r?r[f]:16777215,v,r||f?0:1)}}return a.grid(0,n,s),la(a.done())}function GM({around:i=96,over:e=16}={}){const t=lf({pairs:5,split:.5,fat:.2,around:i,over:e,colors:[16724823,16774884]});t.scale(.72,.72,.95).rotateX(-Vn/2).translate(0,.2,0);const n=ba(),s=22;for(let r=0;r<=s;r++)for(let a=0;a<=i;a++){const o=r/s*.78,c=a/i*ar,l=u=>ca(u-.012,u+.012,o),f=new xe(16765486).lerp(new xe(1729535),l(.2)).lerp(new xe(16774884),l(.4)).lerp(new xe(1729535),l(.52));n.put(ds(c)*o,.24+.13*(1-(o/.78)**2),Mi(c)*o,f)}return n.grid(0,s,i),la(Qf([t,n.done()].map(fa)))}function fa(i){const e=i.index?i.toNonIndexed():i;for(const t of Object.keys(e.attributes))["position","normal","tone"].includes(t)||e.deleteAttribute(t);return e}const yn=(1+Bp(5))/2,or=[[0,1,yn],[0,1,-yn],[0,-1,yn],[0,-1,-yn],[1,yn,0],[1,-yn,0],[-1,yn,0],[-1,-yn,0],[yn,0,1],[-yn,0,1],[yn,0,-1],[-yn,0,-1]].map(i=>new Fo(...i).normalize());function ad(i=24,e=-1){const n=new ha(1,i).attributes.position,s=ba(),r=new Fo,a=[];for(let f=0;f<n.count;f+=3){const u=[0,1,2].map(h=>{r.fromBufferAttribute(n,f+h).normalize();const d=or.map((m,v)=>[m.dot(r),v]).sort((m,v)=>v[0]-m[0]);return{at:r.clone(),panel:d[0][1],edge:d[0][0]-d[1][0]}});if(!(e>=0&&!u.every(h=>h.panel===e)))for(const h of u){const m=.84+.16*Mi(Vn/2*ko(1,h.edge*2.4))**.75,v=new xe(h.panel%3?16721732:16742938);s.put(h.at.x*m,h.at.y*m,h.at.z*m,v),a.push(a.length)}}const o=s.done();if(o.setIndex(a),o.computeVertexNormals(),e>=0)return o.translate(...or[e].clone().multiplyScalar(-.85).toArray()),la(fa(o));const c=la(fa(o)),l=c.attributes.swell;for(let f=0;f<l.count;f++){r.fromBufferAttribute(c.attributes.position,f);const u=ca(.86,.95,r.length());r.normalize().multiplyScalar(u),l.setXYZ(f,r.x,r.y,r.z)}return c}function VM(i=48){const e=[[0,.11],[.7,.11],[.75,.13],[.78,.2],[.84,.24],[.94,.22],[1,.14]],t=[...e.map(([l,f])=>[l,-f]),...e.toReversed()].map(l=>new le(...l)),n=rd(new da(t,i).rotateX(Vn/2),16757760),s=n.attributes.position,r=n.attributes.tone,a=new xe(16767034);for(let l=0;l<s.count;l++)Math.hypot(s.getX(l),s.getY(l))<.76&&r.setXYZ(l,a.r,a.g,a.b);const o=new Vf([[.14,.58],[-.36,-.08],[-.03,-.08],[-.14,-.58],[.36,.1],[.03,.1]].map(l=>new le(...l))),c=new Wo(o,{depth:.34,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3}).translate(0,0,-.17);return Oo(Qf([fa(n),fa(rd(c,16776160))]),"swell")}function WM(){const e=(f,u,h=0)=>Array.from({length:8},(d,m)=>{const v=(m+h)/8*ar;return[ds(v)*f,u,Mi(v)*f]}),t=e(.58,.5),n=e(1,.12,.5),s=[0,-.95,0],r=[0,.5,0],a=ba(),o=(f,u,h,d)=>[f,u,h].forEach(m=>a.put(...m,d));for(let f=0;f<8;f++){const u=(f+1)%8;o(r,t[u],t[f],16766719),o(t[f],t[u],n[f],f%2?14257151:15708927),o(n[f],t[u],n[u],f%2?11554303:12872703),o(n[f],n[u],s,f%2?8003568:10173439)}const c=a.done();c.setIndex([...Array(a.count).keys()]);const l=c.toNonIndexed();return l.computeVertexNormals(),Oo(l,"swell")}function jM(i=48,e=10){const t=ba();for(let n=0;n<3;n++){const s=t.count;for(let r=0;r<=i;r++){const a=r/i,o=n/3*ar+a*2.5,c=.02+.44*Mi(Vn*a**.62)**.8,l=new xe(689919).lerp(new xe(4191487),ca(0,.5,a));l.lerp(new xe(16777215),ca(.5,.95,a));for(let f=0;f<=e;f++){const u=f/e*ar,h=.98+c*.4*ds(u);t.put(ds(o)*h,Mi(o)*h,1.15-a*2.3+c*Mi(u),l)}}t.grid(s,i,e)}return la(t.done())}function so(i={},{lift:e=.14,seams:t=!1}={}){const n=new gn({roughness:.3,clearcoat:.7,clearcoatRoughness:.1,envMapIntensity:.7,side:wt,...i});return n.onBeforeCompile=s=>{s.vertexShader=`attribute vec4 tone; varying vec3 toyColor, toyAt;
`+s.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
        toyColor = tone.rgb; toyAt = position;
        #ifdef USE_INSTANCING_COLOR
          toyColor *= mix(vec3(1.), instanceColor, tone.a);
        #endif`),s.fragmentShader=`varying vec3 toyColor, toyAt;
`+s.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb *= toyColor * .86;").replace("#include <emissivemap_fragment>",`float toward = abs(dot(normal, normalize(vViewPosition)));
          totalEmissiveRadiance += diffuseColor.rgb * (${e.toFixed(2)} + .6 * pow(1. - toward, 2.5));
          ${t?`vec3 d = normalize(toyAt); float one = 0., two = 0.;
          ${or.map(r=>`{ float k = dot(d, vec3(${r.toArray().map(a=>a.toFixed(5))})); if (k > one) { two = one; one = k; } else two = max(two, k); }`).join(`
`)}
          float gap = smoothstep(.1, .045, one - two); diffuseColor.rgb *= 1. - gap;
          totalEmissiveRadiance = mix(totalEmissiveRadiance, vec3(2.6, 1.35, .16), gap);`:""}`)},n.customProgramCacheKey=()=>"toy"+e+t,yi(n)}function XM(){const i=new It({color:1773381,side:Gt});return i.onBeforeCompile=e=>{e.vertexShader=`attribute vec3 swell;
`+e.vertexShader.replace("#include <begin_vertex>",`#ifdef USE_INSTANCING
          mat4 stand = modelMatrix * instanceMatrix;
        #else
          mat4 stand = modelMatrix;
        #endif
        float far = distance(stand[3].xyz, cameraPosition);
        vec3 transformed = position + swell * (.035 + .0032 * far) / vec3(length(stand[0].xyz), length(stand[1].xyz), length(stand[2].xyz));`)},i.customProgramCacheKey=()=>"ink",yi(i)}function Wc(i,e,t,n=96,s=4){const r=ko(e,t)*.45,a=[],o=[[r,-t/2+r,Vn],[e-r,-t/2+r,Vn*1.5],[e-r,t/2-r,0],[r,t/2-r,Vn/2]];for(const[c,l,f]of o)for(let u=0;u<=s;u++){const h=f+u/s*(Vn/2);a.push(new le(i+c+r*ds(h),l+r*Mi(h)))}return a.push(a[0].clone()),new da(a,HM(12,n)).rotateX(Vn/2)}const{sin:ro,cos:qM,max:$M,min:KM}=Math,{smoothstep:ts,lerp:YM}=Zn,od=125,JM=or.length;function ZM(i,e){const t=e.quality==="low",n=new zt;n.name="Hoops and pickups",i.add(n);const s=[],r=new xt,a=new xe,o=new xe;function c(A,B,V,{colored:W=!1,shadow:J=!0,edge:X=null}={}){const Z=new ia(A,B,V);if(Z.count=0,Z.frustumCulled=!1,Z.castShadow=J,Z.receiveShadow=J,W&&Z.setColorAt(0,a.set(16777215)),s.push(Z),n.add(Z),X){const he=new ia(A,X,V);he.instanceMatrix=Z.instanceMatrix,he.frustumCulled=!1,Z.userData.line=he,n.add(he)}return Z}function l(A,B,V=1){A.count>=A.instanceMatrix.count||(r.updateMatrix(),B&&A.setColorAt(A.count,a.copy(B).multiplyScalar(V)),A.setMatrixAt(A.count++,r.matrix))}const f=so(),u=XM(),h=yi(new It),d=t?72:128,m=t?9:16,v=c(lf({around:d,over:m}),f,14,{colored:!0,edge:u}),g=c(Wc(.985,.05,.16,d),h,14,{colored:!0,shadow:!1}),p=c(VM(t?24:48),so({},{lift:.55}),30,{edge:u}),x=c(WM(),so({roughness:.12,flatShading:!0},{lift:.4}),3,{edge:u}),b=c(new sa(.09,.09,1,10,1,!0),yi(new It({color:13794303,transparent:!0,opacity:.4,depthWrite:!1})),3,{shadow:!1}),_=c(GM({around:t?48:96,over:t?8:16}),f,12,{edge:u}),E=c(ad(t?9:20),so({},{seams:!0}),9,{edge:u}),T=c(ad(t?6:12,0),f,4*JM,{shadow:!1,edge:u}),R=c(new fs(1,t?16:32,t?10:20),h,9,{colored:!0,shadow:!1}),S=c(jM(t?24:52,t?6:10),f,12,{edge:u}),M=new zt;M.visible=!1,n.add(M);const y=yi(new It({color:new xe(10767871).multiplyScalar(2.2)})),P=lf({pairs:8,split:.5,fat:.13,around:d,over:m,colors:[8072191,16732099]}),I=[new Je(Wc(4.62,.12,.34,d),y),new Je(Wc(6.25,.16,.3,d),y),new Je(P,f),new Je(P,u)];for(const A of I.slice(2))A.userData.wide=4.7;I[2].castShadow=!0,M.add(...I);const O=new Je(new Ff(4.75,72),new vt({transparent:!0,side:wt,uniforms:{time:{value:0},open:{value:0},bendCurve:Xn.curve,bendFrom:Xn.from},vertexShader:`varying vec2 p; ${Zf}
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
        }`}));M.add(O);const F=new Fn,D=new k,U=new k;function z({run:A,objects:B=A.objects,clock:V}){const W=e.reduced,J=W?0:V;for(const G of s)G.count=0;const X=new Map;for(let G=A.events.length-1;G>=0;G--){const ce=A.events[G];if(A.time-ce.time>.5)break;ce.objectId!=null&&X.set(ce.objectId,A.time-ce.time)}let Z=!0;for(const G of B){const ce=G.z-A.z,_e=X.get(G.id);if(ce>od||ce<-14||G.hit&&(_e===void 0||W)||!G.hit&&ce<-1.5)continue;const de=G.r*ts(od-ce,0,16),Ee=_e??0;if(r.rotation.set(0,0,0),r.position.set(G.x,G.y,-G.z),r.scale.setScalar(de),G.type==="hoop"){const Ve=G.hit?1+ts(Ee,0,.15)*.45:1;if(G.hit&&(Ee>.15||ce<-4.5))continue;r.scale.set(de*Ve,de*Ve,de*(G.hit?1-Ee/.15:1));const N=!G.hit&&Z;G.hit||(Z=!1);const ie=Ln[Bt(A.depth+ce*A.rate/Wr)].hoops;r.rotation.z=J*.25*(G.id%2?1:-1),l(v,o.setHex(ie[(G.row??0)%2]).offsetHSL(0,.12,-.05)),l(g,o.setHex(16776168),N?1.9+.35*ro(J*7):1)}else if(G.type==="coin"){if(G.hit)continue;r.scale.setScalar(de*1.05),r.rotation.set(0,J*2.8+G.id*.6,0),l(p)}else if(G.type==="gem"){if(G.hit)continue;r.position.y+=.18*ro(J*2),r.rotation.set(.16,J*1.3,0),r.scale.setScalar(de*.78),l(x),r.rotation.set(0,0,0),r.position.y=30,r.scale.set(1,60,1),l(b)}else if(G.type==="trampoline"){const Ve=G.hit?Math.exp(-Ee*9)*qM(Ee*34):0,N=W?0:.03*ro(J*2.6+G.id),ie=de*(1+.16*Ve);r.position.y=.05,r.rotation.y=G.id,r.scale.set(ie,de*(1+N-.55*Ve),ie),l(_)}else if(G.type==="bomb"){if(G.hit&&Ee>.42)continue;const Ve=1-ts(ce,4,40),N=de*1.02*(1+(W?0:(.03+.05*Ve)*ro(J*(5+9*Ve)+G.id)));if(r.rotation.set(G.id,J*.7+G.id,0),!G.hit){r.scale.setScalar(N),l(E);continue}const ie=ts(Ee,0,.42);F.setFromEuler(r.rotation),r.scale.setScalar(N*(.72+ie*.5)*(1-ie)),l(R,o.setHex(16742938),2.4);for(const ae of or)D.copy(ae).applyQuaternion(F),r.position.set(G.x,G.y,-G.z).addScaledVector(D,N*(.85+ie*3.6)),r.quaternion.setFromUnitVectors(U.copy(or[0]),D),r.scale.setScalar(N*(1-ie*ie)),l(T)}else if(G.type==="rocket"){if(G.hit)continue;r.rotation.z=-J*5,l(S)}}for(const G of s){G.visible=G.count>0;const{line:ce}=G.userData;ce&&(ce.visible=G.visible,ce.count=G.count),G.visible&&(G.instanceMatrix.needsUpdate=!0,G.instanceColor&&(G.instanceColor.needsUpdate=!0))}const he=A.gate;if(M.visible=!!he,!he)return;const j=Zn.clamp((A.z-he.from)/(he.z-he.from),0,1);M.position.set(he.x,he.y,-he.z),I.forEach((G,ce)=>{const _e=KM(ce,2),de=ts(j,_e*.07,.34+_e*.07),Ee=1-ts(j,.1,.62);G.scale.setScalar($M(.001,(G.userData.wide??1)*de*(1+.5*Ee*(_e%2?1:-.5)))),G.rotation.set(Ee*(_e%2?2.6:-2.1),Ee*(_e%2?-1.7:2.9),J*(_e%2?.8:-.6))}),O.material.uniforms.time.value=J,O.material.uniforms.open.value=YM(0,1.06,ts(j,.16,.56))}return{update:z,dispose(){n.removeFromParent();const A=new Set;n.traverse(B=>{B.geometry?.dispose(),B.material&&A.add(B.material),B.isInstancedMesh&&B.dispose()});for(const B of A)B.dispose()}}}const{sin:Cn,cos:ks,PI:Bn,random:Mt,floor:ao,max:QM,min:Fs}=Math,jc=Bn*2,Xc=0,cd=1,ew=2,tw=3,ld=4,qc=5,nn=(i=1)=>(Mt()-.5)*2*i,ui=(i,e=.95,t=.6)=>new xe().setHSL((i%1+1)%1,e,t);function nw(i,e){const t=e.quality==="low",n=t?220:620,s=new ga;s.setAttribute("position",new Xe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]);const r=(D,U)=>{const z=new Hi(new Float32Array(n*U),U).setUsage(Qr);return s.setAttribute(D,z),z},a=r("spot",3),o=r("form",4),c=r("tone",3),l=new Je(s,new vt({transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 spot, tone; attribute vec4 form; varying vec2 p; varying vec3 c; varying vec2 k;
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
          #include <colorspace_fragment> }`}));l.frustumCulled=!1,l.renderOrder=5,i.add(l);const f=Array.from({length:n},()=>({life:0}));let u=0;function h(D,U,z){const A=f[u++%n];Object.assign(A,{x:D.x,y:D.y,z:D.z,vx:U[0],vy:U[1],vz:U[2],age:0,life:.6,size:.2,grow:0,turn:nn(Bn),spin:0,shape:Xc,drag:1.5,fall:0,alpha:1,pull:null},z),A.color=z.color}const d=new zt;i.add(d);const m=(D,U=1.8)=>new It({color:new xe(D).multiplyScalar(U)}),v={none:()=>()=>{},halo(){const D=[1.05,1.22,1.4].map((U,z)=>{const A=new Je(new pa(U,.022,8,80),m([16769658,16777215,16754236][z]));return d.add(A),A});return U=>D.forEach((z,A)=>z.rotation.set(Bn/2+.5*Cn(U*(1.1+A*.3)+A),.5*ks(U*(.9+A*.4)+A*2),U))},moons(){const D=[14278376,16757626,9425151].map((U,z)=>{const A=new Je(new ha(.15-z*.028,3),new rn({color:U,roughness:.7,emissive:U,emissiveIntensity:.25}));return d.add(A),A});return U=>D.forEach((z,A)=>{const B=U*(2.2-A*.45)+A*2.1;z.position.set(ks(B)*(1.1+A*.2),Cn(B+A)*.32,Cn(B)*(1.1+A*.2))})},static(){const U=new ht,z=new Float32Array(270);U.setAttribute("position",new Tt(z,3));const A=new up(U,m(9425151,2.6));A.frustumCulled=!1,d.add(A);let B=-1;return V=>{if(ao(V*18)===B)return;B=ao(V*18);let W=0;for(let J=0;J<5;J++){const X=Mt()*jc,Z=.7+Mt()*1.1;let he;for(let j=0;j<10;j++){const G=j/9,ce=.84+.42*Cn(G*Bn)*Mt(),_e=[ks(X+G*Z)*ce,nn(.2)*Cn(G*Bn),Cn(X+G*Z)*ce];he&&(z.set([...he,..._e],W),W+=6),he=_e}}U.attributes.position.needsUpdate=!0}},petals(){const D=new Vf;D.moveTo(0,0),D.bezierCurveTo(.24,.2,.2,.65,0,.95),D.bezierCurveTo(-.08,.6,-.1,.25,0,0);const U=new Wo(D,{depth:.02,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:10}).rotateX(-Bn/2),z=new gn({color:16732038,roughness:.2,clearcoat:1,emissive:16719710,emissiveIntensity:.55,side:wt}),A=Array.from({length:9},()=>{const V=new Je(U,z);return d.add(V),V});let B=0;return(V,W)=>{B+=((W.done?0:Fs(1,W.vz/55))-B)*.06,A.forEach((J,X)=>{const Z=X/A.length*jc+V*(.8+B*3);J.position.set(ks(Z)*.74,-.03,Cn(Z)*.74),J.rotation.set(0,-Z-Bn/2-.9+B*.75,.15+B*.2),J.scale.setScalar(.45+.65*B)})}},gravity(){const D=new Je(new Wf(.8,1.95,96,1),new vt({transparent:!0,side:wt,depthWrite:!1,uniforms:{time:{value:0}},vertexShader:"varying vec2 p; void main() { p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 p; uniform float time;
            void main() { float r = length(p), a = atan(p.y, p.x); float s = .5 + .5 * sin(a * 3. + 9. / r - time * 7.); float f = .5 + .5 * sin(a * 11. - 24. / r + time * 11.);
              vec3 c = mix(vec3(.35, .05, 1.), vec3(1., .55, .25), smoothstep(1.5, .85, r)) * (.5 + 1.6 * s * s + .8 * f * f * f); gl_FragColor = vec4(c, smoothstep(1.95, 1.05, r) * (.35 + .65 * s));
              #include <tonemapping_fragment>
              #include <colorspace_fragment> }`}));return D.rotation.x=Bn/2,d.add(D),U=>{D.material.uniforms.time.value=U,D.rotation.z=.2*Cn(U)}}};let g,p=v.none();function x(D){g!==D&&(g=D,d.traverse(U=>{U.geometry?.dispose(),U.material?.dispose()}),d.clear(),p=(v[D]??v.none)())}const b=[];let _=0;const E=new k,T=new k;function R(D,U,z,A,B,V){const W={pixel:46,bubble:20,fire:90,bolt:26,ink:44,prism:110,echo:0}[D];if(W!==void 0){for(_=Fs(20,_+z*W*(t?.5:1)*Fs(1,B.vz/20));_>=1;){_--;const J=Mt();E.lerpVectors(T,U,J);const X=nn(.55);if(E.x+=X,D==="pixel")h(E,[nn(1.2),nn(1),0],{shape:cd,size:.1+Mt()*.13,color:ui(.38+Mt()*.22),life:.9,turn:0,grow:-.1,drag:.5});else if(D==="bubble")h(E,[nn(.9),.6+Mt()*1.3,0],{shape:ew,size:.1+Mt()*.24,color:ui(.5+Mt()*.3,.8,.8),life:1.5,grow:.12,drag:.8});else if(D==="fire")h(E,[nn(.7),.8+Mt()*1.8,1],{shape:tw,size:.34,color:new xe(1.9,.5+Mt()*.35,.06),life:.5,grow:-.4,spin:nn(5)});else if(D==="bolt")h(E,[nn(6),nn(6),0],{shape:qc,size:.5+Mt()*.6,color:new xe(.9,1.5,2.6),life:.16,drag:0});else if(D==="ink")h(E,[nn(1.3),nn(.8),0],{shape:ld,size:.16,color:ui(.62+.18*Cn(A*1.5)+Mt()*.08,.9,.5),life:1.2,grow:.55,spin:nn(1),alpha:.75});else if(D==="prism"){const Z=(X+.55)/1.1;h(E,[X*1.6,0,0],{shape:Xc,size:.17,color:ui(Z*.85,1,.58).multiplyScalar(1.5),life:.75,grow:.05,drag:0})}}if(D==="echo"){if(_=0,!b.length)for(let J=0;J<6;J++){const X=new Je(V.geometry,new It({transparent:!0,depthWrite:!1}));X.userData.trail=[],i.add(X),b.push(X)}S.unshift([U.x,U.y,U.z,B.time]),S.length>60&&S.pop(),b.forEach((J,X)=>{const Z=S.find(([,,,he])=>B.time-he>=(X+1)*.045);J.visible=!!Z,Z&&(J.position.set(Z[0],Z[1],Z[2]),J.material.color.copy(ui(.55+X*.07,.9,.65)).multiplyScalar(1.3),J.material.opacity=.42*(1-X/6),J.scale.setScalar(1-X*.07))})}}}const S=[],M=()=>b.forEach(D=>D.visible=!1),y=new k;function P(D,U,z){if(D==="spark")return;y.set(U.x,U.y,-U.z);const A=ao((z?56:30)*(t?.4:1)*(e.particles??1)),B=Mt();for(let V=0;V<A;V++){const W=V/A*jc,J=4+Mt()*9,X=[ks(W)*J,Cn(W)*J,-26-Mt()*12];if(D==="paint")h(y,X,{shape:ld,size:.25+Mt()*.65,color:ui(B+V%3*.3,1,.56),life:.9,drag:3,fall:9,grow:.3});else if(D==="blocks")h(y,X,{shape:cd,size:.14+Mt()*.3,color:ui(B+Mt()*.12,.9,.6),life:1,drag:1.2,fall:20,spin:nn(9)});else if(D==="works")h(y,[X[0]*1.5,X[1]*1.5,X[2]],{shape:V%4?Xc:qc,size:V%4?.2:.7,turn:W-Bn/2,color:ui(B+ao(V/(A/3))*.33,1,.62).multiplyScalar(1.9),life:.75+Mt()*.4,drag:2.2,fall:5,grow:-.1});else if(D==="implode"){const Z=5+Mt()*3;E.set(U.x+ks(W)*Z,U.y+Cn(W)*Z,-U.z-6),h(E,[0,0,-34],{shape:qc,size:.9,turn:W-Bn/2,color:ui(.72+Mt()*.14,1,.65).multiplyScalar(1.8),life:.55,drag:0,pull:U})}}}let I=0,O;function F({run:D,phase:U,clock:z,dt:A,flair:B={}},V,W){const J=e.reduced;for(x(J&&B.aura!=="none"?"halo":B.aura??"none"),d.position.copy(V.position),d.rotation.copy(V.rotation),d.scale.setScalar(U==="flight"||U==="over"?Fs(1,.55+D.time*1.5):.9),p(J?1:z,D),O!==D&&(O=D,I=0,S.length=0,T.copy(V.position),M()),U==="flight"&&!D.done&&!D.warp&&!J?R(B.trail,V.position,A,z,D,W):M(),T.copy(V.position);I<D.events.length;I++){const Z=D.events[I];!J&&["hoop","bomb","trampoline","rocket","charge","gem"].includes(Z.type)&&P(B.impact,Z,Z.type!=="hoop")}let X=0;for(const Z of f){if(Z.life<=0)continue;Z.age+=A;const he=Z.age/Z.life;if(he>=1){Z.life=0;continue}const j=Math.exp(-Z.drag*A);Z.vx*=j,Z.vy=Z.vy*j-Z.fall*A,Z.x+=Z.vx*A,Z.y+=Z.vy*A,Z.z+=Z.vz*A,Z.pull&&(Z.x+=(Z.pull.x-Z.x)*Fs(1,A*7),Z.y+=(Z.pull.y-Z.y)*Fs(1,A*7)),a.setXYZ(X,Z.x,Z.y,Z.z),o.setXYZW(X,QM(.01,Z.size+Z.grow*Z.age),Z.turn+Z.spin*Z.age,Z.shape,Z.alpha*(1-he*he)),c.setXYZ(X,Z.color.r,Z.color.g,Z.color.b),X++}s.instanceCount=X,l.visible=X>0,a.needsUpdate=o.needsUpdate=c.needsUpdate=!0}return{update:F,dispose(){x("none");for(const D of b)D.material.dispose(),D.removeFromParent();d.removeFromParent(),l.removeFromParent(),s.dispose(),l.material.dispose()}}}const Gr=.78,{PI:oo}=Math;function iw(i){const e=[[0,.104],[.34,.1],[.6,.087],[.74,.068],[.765,.078],[.8,.079],[.83,.058],[.9,.034],[.965,-.004],[.998,-.05],[.994,-.088],[.955,-.132],[.89,-.158],[.83,-.16],[.795,-.14],[.783,-.08],[.77,-.01],[.7,.022],[.45,.046],[0,.052]].map(([s,r])=>new le(s,r)),t=new Gf(e).getPoints(i?40:110);t[0].x=t.at(-1).x=0;const n=new da(t.reverse(),i?64:160);return n.scale(Gr,Gr,Gr),n}const sw=`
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
`,fd={basic:{code:`paint = vec3(.9, .91, .9); rough = .42;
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
      light += vec3(4.2, 2.7, 1.5) * ring(r, .735, .007 + .007 * fire);`}};function rw(i,{low:e=!1}={}){const{code:t,physical:n}=fd[i]??fd.basic,s={value:0},r=n&&!e?gn:rn,{clearcoat:a,clearcoatRoughness:o,...c}=n??{},l=new r(e?c:n??{});l.onBeforeCompile=u=>{u.uniforms.time=s,u.vertexShader=`varying vec3 mold, across;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        mold = position / ${Gr.toFixed(3)};
        across = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz - position;`),u.fragmentShader=`varying vec3 mold, across;
      uniform float time;
      ${sw}
      `+u.fragmentShader.replace("#include <map_fragment>",`vec2 p = mold.xz; float r = length(p), a = atan(p.y, p.x + 1e-5);
          vec2 look = normalize(across).xz;
          vec3 paint = vec3(.8), light = vec3(0.); float rough = .5, metal = 0.;
          ${t}
          // Hollow underside and a fine parting line around the nose.
          float under = smoothstep(.0, -.06, mold.y) * (1. - smoothstep(.76, .83, r));
          paint *= 1. - .55 * under; light *= 1. - .7 * under;
          paint *= 1. - .25 * (1. - smoothstep(.0, .006, abs(mold.y + .05))) * step(.9, r);
          diffuseColor.rgb = paint;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = rough;").replace("#include <metalnessmap_fragment>","float metalnessFactor = metal;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += light;")},l.customProgramCacheKey=()=>i+e;const f=new Je(iw(e),l);return f.castShadow=f.receiveShadow=!0,{mesh:f,time:s}}const aw=Object.fromEntries(cr.map(i=>[i.id,new xe(i.color)]));function ow(i,e){const t=nw(i,e),n=e.quality==="low",s=new zt;i.add(s);const r=new zt;s.add(r);const a=Array.from({length:3},(m,v)=>{const g=new Je(new pa(Gr*.985,.0135,n?5:8,n?16:40,2*oo/3-.34),new It);return g.rotation.set(oo/2,0,v*2*oo/3+.17-oo/2),g.position.y=-.118,s.add(g),g}),o=[-1,1].map(m=>{const v=new zt;return v.userData.side=m,i.add(v),v});let c,l,f=0;const u=[new k,new k];function h(m){if(c!==m){if(c=m,l){r.clear();for(const v of o)v.clear();l.mesh.geometry.dispose(),l.mesh.material.dispose()}l=rw(m,{low:n}),r.add(l.mesh);for(const v of o){const g=new Je(l.mesh.geometry,l.mesh.material);g.scale.setScalar(.4),g.castShadow=!0,v.add(g)}}}function d(m){const{run:v,skin:g,phase:p,clock:x,dt:b}=m;h(g);const _=e.reduced;l.time.value=_?4:x,p==="flight"&&!v.done&&!_&&(f-=b*(9+v.vz*.16)),r.rotation.y=f;const T=Object.keys(v.powers??{});a.forEach((S,M)=>{const y=T[M];if(S.visible=!!y,!y)return;const P=v.uses[y],I=y==="rockets"&&v.rocket>0||y==="warp"&&(v.gate||v.warp);S.material.color.copy(aw[y]).multiplyScalar(P===0&&!I?.16:I?4:1.7)});const R=v.powers?.wingmen??0;o.forEach((S,M)=>{if(S.visible=R>0&&p==="flight",!S.visible)return;const{side:y}=S.userData,P=1.25+.28*R,I=u[M],O=s.position.x+y*P,F=s.position.y+.1+(_?0:.08*Math.sin(x*3+M*2));(I.lengthSq()===0||Math.abs(I.z-s.position.z)>8)&&I.set(O,F,s.position.z);const D=1-Math.exp(-11*b);I.x+=(O-I.x)*D,I.y+=(F-I.y)*D,I.z=s.position.z+.5,S.position.copy(I),S.rotation.set(s.rotation.x,-f*y,s.rotation.z*1.3)})}return{model:s,update:d,follow:m=>t.update(m,s,l.mesh),dispose(){t.dispose(),l?.mesh.geometry.dispose(),l?.mesh.material.dispose();for(const m of a)m.geometry.dispose(),m.material.dispose();for(const m of o)m.removeFromParent();s.removeFromParent()}}}const{sin:Pn,cos:Ar,PI:rs,exp:cw}=Math,{clamp:ff,smoothstep:co}=Zn,lo=k,ud=rs*2,Ii=i=>ff(i,0,1),Ft=16776424,Ot=16766748,ki=16725871,zo=10765055,Vr=5177261,Ni=1953791,$c=0,lw=1,fw=2,Kc=4,fo=5,Yc=6,Jc=7,uo=8,uw=9,hw=[Ot,ki,Vr,Ni,Ft,zo],hd=Object.fromEntries([...Kn,...$s.disc].map(({id:i,color:e})=>{const t=new xe(e);return[i,[t.getHex(),16776168,t.clone().offsetHSL(.06,0,-.14).getHex()]]})),dw={launch:[Ft,Ot,ki],coin:[Ot,Ft],hoop:[Vr,Ot,Ft,Ni],boost:[Ot,Ni,Ft],bounce:[Ot,Ft],slam:[16738345,Ot,Ft],dive:[ki,Ft,16744756],finish:hw,bomb:[16729363,16751115,Ot],trampoline:[Vr,Ni,Ft],rocket:[16733994,Ot,Ft],gate:[zo,ki,Ni],gem:[zo,Ft,ki],rockets:[16733994,Ot,Ft],charge:[16729363,16751115,Ot],spring:[Vr,Ft,Ot],save:[Ni,Ft]};function Hp(i,e,t,n){const s=new vt({transparent:!0,depthWrite:!1,side:wt,forceSinglePass:!0,...t}),r=new Je(e,s);return r.name="Frenzy • "+i,r.frustumCulled=r.visible=!1,r.renderOrder=n,r}function pw(){const e=new ga;e.setAttribute("position",new Xe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);function t(u){const h=new Hi(new Float32Array(1536),4).setUsage(Qr);return e.setAttribute(u,h),h}const n=t("anchor"),s=t("scaleSpin"),r=t("tint"),a=typeof document>"u"?null:new Xf().load("./arcade/effects/stamps.webp"),o=new at,c=Hp("Fireworks",e,{uniforms:{stamps:{value:a},riderView:{value:o}},vertexShader:`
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
      }`},8),l=new xe;function f(u,h,d,m,v,g,p,x,b,_=0){if(e.instanceCount>=384||b<=.012||v<=0||g<=0)return;const E=e.instanceCount++;n.setXYZW(E,h,d,m,u),s.setXYZW(E,v,g,p,_),l.set(x),r.setXYZW(E,l.r,l.g,l.b,Ii(b))}return{mesh:c,add:f,focus(u,h){o.set(h.x,h.y,h.z,1).applyMatrix4(u.matrixWorldInverse).applyMatrix4(u.projectionMatrix);const d=Math.max(.1,o.w),m=u.projectionMatrix.elements;o.set(o.x/d,o.y/d,d/m[0],d/m[5])},begin(){e.instanceCount=0},end(){c.visible=e.instanceCount>0,c.visible&&(n.needsUpdate=s.needsUpdate=r.needsUpdate=!0)},dispose(){a?.dispose()}}}function mw(){const i=new ht,e=(f,u)=>{const h=new Tt(new Float32Array(768*u),u).setUsage(Qr);return i.setAttribute(f,h),h},t=e("position",3),n=e("tint",4),s=e("edge",1),r=new Tt(new Uint16Array(768*3),1).setUsage(Qr);i.setIndex(r);const a=Hp("Contrails",i,{vertexShader:`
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
      }`},7);let o,c;function l(f,u,h,d,m){if(!(o+2>t.count)){f||(r.setXYZ(c,o-2,o-1,o),r.setXYZ(c+3,o-1,o+1,o),c+=6);for(let v=-1;v<=1;v+=2)s.setX(o,v),t.setXYZ(o,u.x+v*h.x,u.y+v*h.y,u.z+v*h.z),n.setXYZW(o++,d.r,d.g,d.b,m)}}return{mesh:a,point:l,begin(){o=c=0},end(){a.visible=c>0,a.visible&&(i.setDrawRange(0,c),t.needsUpdate=n.needsUpdate=s.needsUpdate=r.needsUpdate=!0)}}}function gw(i,e){const t=pw(),n=mw();i.add(t.mesh,n.mesh);const s=t.add;let r,a=0,o=!1,c=0,l=1,f=0,u;function h(){return u=Math.imul(u,1664525)+1013904223>>>0,u/4294967296}const d=P=>P[Math.floor(h()*P.length)],m=new lo,v=new lo,g=new xe,p=new lo,x=Array.from({length:64},()=>new lo);let b=0;function _(P,I,O){if(!(O>=.22||!P.levels?.magnet))for(const F of P.objects){if(F.id!==I.objectId)continue;const D=Ii(O/.22);let U,z,A;for(let V=0;V<=10;V++){const W=D*(D*.2+.8*V/10),J=Pn(W*rs);U=F.x+(p.x-F.x)*W,z=F.y+(p.y-F.y)*W+J*1.7,A=-F.z+(p.z+F.z)*W,m.set(U,z,A),v.set(.026+.064*W,.08*W,0),g.setHex(V<7?Vr:Ot),n.point(!V,m,v,g,(1-D)*.89)}const B=.26+.11*Pn(D*rs);s(fo,U,z,A,B,B,O*8,Ot,1-D*D),s($c,U,z,A,1,1,0,Ot,.67*(1-D));return}}function E(P,I,O){const F=c-I.time;if(F<0||F>.92)return;const D=I.extra==="slam"||I.extra==="skip"?"slam":I.type,U=dw[D];if(!U)return;const z=I.x,A=I.y,B=-I.z;u=P.seed^Math.imul(41596+O,2654435761);const V=D==="coin",W=D==="bomb"||D==="charge",J=D==="bounce"||D==="slam"||D==="trampoline",X=D==="boost"||D==="dive"||D==="launch",Z=W||D==="slam",j=Ii(F/(V?.37:Z?.71:.57)),G=1-(1-j)**3,ce=1-co(j,.19,1),_e=V?.89:Z?4.6:J?3.3:2.85,de=.22+_e*G,Ee=U[0];if(e.reduced){s($c,z,A,B,.9,.9,0,Ee,ce*.46);return}if(V&&_(P,I,F),D==="finish")return;if(V||(s(Kc,z,J?.1:A,B,de,de,F,Ee,ce*.82,J?1:0),(Z||D==="gate")&&s(Kc,z,A,B,de*.72,de*.72,F,Ft,ce*.67)),s($c,z,A,B,de*1.4,de*1.4,0,Ee,ce*(V?.52:.7)),Z){if(F<.28){const N=Math.min(1,F*17+.19)*(D==="bomb"?2.14:1.55);s(uw,z,A,B,N,N,F*1.5,16725014,.9*(1-co(F,.09,.28)))}for(let N=0;N<Math.ceil(8*l);N++){const ie=ud*N/8+h()*.5,ae=.38+G*(.4+h()*.97),se=G*(1.64+h()*1.61);s(fw,z+Ar(ie)*se,A+Pn(ie)*se+F,B+.8,ae,ae,ie,W?16764601:Ft,.8*ce)}}const Ve=Math.round((V?5:X?8:Z?30:D==="hoop"?14:16)*l);for(let N=0;N<Ve;N++){const ie=ud*(N+h())/Ve,ae=Ar(ie),se=Pn(ie),re=Ii(j*(.81+h()*.64)),Me=_e*(1-(1-re)**2)*(.49+.94*h()),ge=(V?.04:Z?.12:.09)*(.65+1.3*h()),Re=V?.69:.36+h()*.54,Le=z+ae*Me+(P.x-z)*Re,L=A+(J?Math.abs(se):se)*Me+.4*F+(P.y-A)*Re-5.5*F*F,w=B-(P.z+B)*Re,$=N+F*(h()-.5)*14,ee=1-co(re,.28,1),ue=V?N%2?fo:Yc:N%5===0?fo:N%3===0?Yc:Z||X?uo:Jc,ne=d(U);ue===uo?s(uo,Le,L,w,ge*.53,ge*3.8,ie-rs/2,ne,ee):ue===Jc?s(Jc,Le,L,w,ge*(.21+.53*Math.abs(Ar($))),ge,$,ne,ee):s(ue,Le,L,w,ge,ge,ue===fo?$*.6:.21,ne,ee)}}function T(P){if(e.reduced||P.done)return;const I=Ii((P.vz-25)*.022+f*.68);if(I<.04)return;const O=Math.round(40*l);for(let F=0;F<O;F++){const D=F*2.3999632,U=(c*(1.53+I+.4*Pn(F))+F*.3561)%1,z=Ar(D),A=Pn(D),B=(.57+.16*Pn(F*7)+U*.88)/Math.max(Math.abs(z),Math.abs(A)),V=(.0026+.0069*I)*(.75+.38*Ar(F));s(uo,B*z,B*A,0,V,(.075+.19*I)*U,D-rs/2,P.gate?F%2?Ni:ki:F%4?Ft:Ot,I*Pn(U*rs)*.86,2)}}function R(P){const{run:I,skin:O}=P,F=hd[O]??hd.basic,D=I.combo>=3,U=!!I.gate,z=I.rocket>0||I.boosting,A=Ii(I.vz/12)*(1-co(a,0,.24));if(!b||x[0].distanceToSquared(p)>.018){const W=x[0],J=b?ff(Math.ceil(W.distanceTo(p)/.19),1,36):1;for(let X=1;X<=J;X++){const Z=x.pop();Z.lerpVectors(W,p,X/J),x.unshift(Z),b=Math.min(b+1,x.length)}}if(b<2||!A)return;const B=e.reduced||(P.flair?.trail??"ribbon")==="ribbon",V=e.reduced?2.7:4.65+1.65*f+.9*Number(D);for(let W=-1;B&&W<=1;W++){if(e.reduced&&W)continue;const J=!W;let X=0;for(let Z=0;Z<b;Z++){Z&&(X+=x[Z-1].distanceTo(x[Z]));const he=Ii(X/V),j=e.reduced?0:.23*Pn(X*1.37-c*10.8),ce=(J?.3:.085)*(1-he*.8)*(1+f*.25),_e=W*(.49+.48*he+j*he)+j*he*.51;if(m.copy(x[Z]),m.x+=_e,m.y+=.085*W-.085+he*j,v.set(ce,ce*(.3*W+j*he),0),(D||U)&&!e.reduced?g.setHSL((c*.6+he*.5+W*.22+1)%1,.97,.62):I.diving?g.setHex(J?ki:Ot):z?g.setHex(J?Ot:W===1?ki:16739082):g.setHex(F[W+1]),n.point(!Z,m,v,g,A*(1-he*he)*(J?.42:.7)*(e.reduced?.51:1)),Z%9===2&&!J&&!e.reduced&&l>.5){const de=.066+.074*f;s(Yc,m.x+W*.11,m.y+.17*Pn(Z+c*11),m.z,de,de,he,Ft,(1-he)*A)}if(he>=1)break}}if(!e.reduced){if(z)for(let W=-1;W<=1;W+=2){const J=.57+.12*Pn(c*58+W);s(lw,I.x+W*.39,I.y-.39,-I.z+.77,J,J*1.12,rs+W*.31,16754208,.86)}if(U)for(let W=0;W<4;W++){const J=(c*3.1+W*.25)%1,X=.98+J*3.8;s(Kc,I.x,I.y,-I.z+J*4,X,X,0,W%2?zo:Ni,(1-J)*.49)}}}const S={type:"launch",x:0,y:3.6,z:0,time:0};function M(P){const{run:I,phase:O,dt:F}=P,D=O==="flight"||O==="over";if(l=Ii(e.particles??1)*(e.quality==="low"?.54:1),(I!==r||!D)&&(r=I,o=!1,b=a=f=0),t.begin(),n.begin(),D&&l>0){I.done&&(a+=ff(F,0,.125)),c=I.time+a,o||(x[0].set(0,3.6,0),b=1,o=!0),P.disc?.position?p.copy(P.disc.position):p.set(I.x,I.y,-I.z),t.focus(P.camera,p);let U=I.boosting||I.diving||I.rocket>0||I.gate?1:0;c<.92&&E(I,S,-1);for(let z=I.events.length-1;z>=0;z--){const A=I.events[z];if(c-A.time>.92)break;A.type!=="coin"&&A.type!=="miss"&&(U=Math.max(U,1-2.5*(c-A.time))),E(I,A,z)}f+=(U-f)*(1-cw(-F*17)),R(P),T(I)}t.end(),n.end()}function y(){t.dispose();for(const P of[t.mesh,n.mesh])i.remove(P),P.material.dispose(),P.geometry.dispose()}return{update:M,dispose:y}}const{smoothstep:ho,clamp:po}=Zn,vw=Math.PI*2,Gp=`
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
`,Vp=`
  uniform float opacity, mode, travel, speed, motion, boost;
  uniform vec3 rider, plasma, arc, shade;
  float clearance(vec2 p){ return length((p-rider.xy)*vec2(1.,1.33))/rider.z; }
`;function bw(){const e=new Uint8Array(16384);let t=9281;for(let s=0;s<e.length;s++)t=Math.imul(1664525,t)+1013904223>>>0,e[s]=t>>>24;const n=new Df(e,128,128,Go);return n.wrapS=n.wrapT=zi,n.magFilter=jt,n.minFilter=m0,n.generateMipmaps=n.needsUpdate=!0,n}const xw=Gp+`
  varying vec2 position2;
  varying vec2 polar;
  void main() {
    float r=.065*(exp(uv.y*log(1.+(length(screen)+.9)/.065))-1.);
    float a=tau*uv.x;
    polar=vec2(a,r);
    position2=axis(r)+r*radial(a);
    gl_Position=vec4(position2/screen,0.,1.);
  }
`,_w=Vp+`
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
`;function yw(i){const e=new ga;e.setAttribute("position",new Xe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);let t=8941;const n=new Float32Array(i*4);for(let s=0;s<n.length;s++)t=Math.imul(1664525,t)+1013904223>>>0,n[s]=t/4294967296;return e.setAttribute("orbit",new Hi(n,4)),e.instanceCount=i,e}const Mw=Gp+`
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
`,ww=Vp+`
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
`;function Sw(i,e){const t=e.quality==="low",n=bw(),s={},r=new le,a=new k,o=new k;for(const[m,v]of Object.entries({randomMap:n,screen:r,rider:a,riderDepth:.992,travel:0,mode:0,jump:0,speed:1,motion:1,opacity:0,boost:0,plasma:new k,arc:new k,shade:new k}))s[m]={value:v};const c=new zt;c.name="Frenzy • Hyperspace",c.visible=!1,i.add(c);function l(m,v,g,p,x=!0,b=!1){const _=new vt({uniforms:s,vertexShader:v,fragmentShader:g,transparent:!0,depthTest:x,depthWrite:b,side:wt,forceSinglePass:!0}),E=new Je(m,_);return E.frustumCulled=!1,E.renderOrder=p,c.add(E),E}l(new $n(1,1,t?80:144,t?34:66),xw,_w,30);const f=t?270:680,u=l(yw(f),Mw,ww,31,!1);function h({run:m,camera:v,disc:g}){const p=m.warp;if(c.visible=!!(p&&p.progress>0&&p.progress<1),!c.visible)return;const x=po(p.progress,0,1),b=e.reduced,_=po((p.tier??1)/8,0,1),E=p.boostAt==null?0:po((x-p.boostAt)/(1-p.boostAt),0,1),T=ho(E,0,1),R=ho(x,0,1),S=p.type==="supernova"?2:1,M=v.aspect,y=Math.min(1,M*1.34);r.set(M/y,1/y),g?o.copy(g.position):o.set(m.x,m.y,-m.z),o.applyMatrix4(v.matrixWorldInverse);const P=Math.max(.1,-o.z);o.applyMatrix4(v.projectionMatrix),a.set(o.x*r.x,o.y*r.y,r.y*v.projectionMatrix.elements[5]*1.21/P),o.set(0,0,-P-1.31).applyMatrix4(v.projectionMatrix),s.riderDepth.value=.5+.5*o.z,s.opacity.value=ho(x,0,b?.28:.035)*(1-ho(x,b?.72:.838,1)),s.motion.value=b?0:1,s.travel.value=b?.2:R*(.98+.24*_)+T*.45,s.jump.value=(Math.imul((m.seed??0)^(m.jumps??0),2654435761)>>>0)/4294967296*vw,s.mode.value=S,s.speed.value=b?0:Math.min(1.55,4*x*(1-x)+2.4*E*(1-E)),s.boost.value=b?0:T;const{plasma:I,arc:O,shade:F}=s;S===1?(I.value.set(.95,.18,.96),O.value.set(.13,1,.95),F.value.set(.323,.032,.58)):(I.value.set(1,.54,.04),O.value.set(.21,.7,1),F.value.set(.57,.036,.22)),u.geometry.instanceCount=Math.round(f*po(e.particles??1,0,1)*(b?.32:1)),u.visible=u.geometry.instanceCount>0}function d(){c.removeFromParent(),n.dispose();for(const m of c.children)m.geometry.dispose(),m.material.dispose()}return{update:h,dispose:d}}const{clamp:ls,lerp:Os,smoothstep:Ao,degToRad:Ew,damp:cs}=Zn,{sin:Zc,cos:Tw,atan2:dd}=Math,Nr=k,Aw={bomb:1,box:.55,trampoline:.6,bounce:.28,hoop:.15,rocket:.65,rockets:.6,charge:1,spring:.6,gate:.5,gem:.4,dive:.22};function Rw(i){const e=new Jt(60,1,.1,6e3),t=new Nr,n=new Nr,s=new Fn,r=new Nr,a=new Nr;let o,c=0,l=0,f=0,u=0,h=0,d=0,m=0,v=0;function g(p){const{run:x,dt:b,angle:_,aim:E,phase:T,clock:R}=p,S=e.aspect,M=Ao(1/S,1,2.1),y=i.reduced,P=Os(1,1.22,M),I=Os(50,64,M);o!==x&&(o=x,c=0,f=u=h=d=m=v=0,l=T==="flight"?.3:0);const O=T==="ready"||T==="charging",F=y?0:(p.draw||0)*(1-(p.snap||0)),D=!y&&O?.07*Zc(R*.63):0;if(t.set(.45+D,4.62+.06*F,3.75+M*.75+F*.42),n.set(.12+E*.1,2.55-.15*M+(_-21)*.045,-8),e.position.copy(t),e.lookAt(n),e.fov=I-F*2.5,!O){s.copy(e.quaternion);const U=Ao(x.time,0,y?.33:.61),z=x.done?0:x.warp?1.25:x.gate?1:x.boosting||x.rocket?.8:0,A=ls((x.vz-20)/38,0,1),B=ls(i.camera||1,.7,1.35);x.done&&(v+=b);const V=Ao(v,0,1.15),W=y?0:1;m=cs(m,z,6,b),f=cs(f,x.vx*(.036+.018*M),7,b),d=cs(d,x.vx*.026,4.5,b),u=cs(u,ls(-x.vy*.048+x.y*.085,-.43,2.45),8,b),h=cs(h,ls(-x.vx*.004,-.085,.085),6,b);const J=B*(7.85+P*.7+A*.83+m*.72-V*1.7),X=B*(2.87+u+M*.57);for(e.position.set(x.x-d,x.y+X,-x.z+J),e.position.x=Os(t.x,e.position.x,U),e.position.y=Os(t.y,e.position.y,U),e.position.z=Os(t.z-x.z,e.position.z,U),a.set(x.x+f*.62,x.y+J*(.14-.052*V),-x.z),e.lookAt(a),e.quaternion.slerp(s,1-U),e.rotateZ(h*U*W),e.fov=Os(I,58+M*12+(A*7+m*7)*W-V*6,U);c<x.events.length;)l=Math.max(l,Aw[x.events[c++].type]||0);!y&&l>.015&&(r.set(.092*Zc(R*98),.088*Zc(R*131),.06*Tw(R*105)),e.position.addScaledVector(r,l),l*=Math.exp(-10*b))}if(p.shot){const{from:U,at:z,fov:A}=p.shot;e.position.set(x.x+U[0],x.y+U[1],-x.z+U[2]),e.fov=A,e.lookAt(x.x+z[0],x.y+z[1],-x.z+z[2])}e.updateProjectionMatrix(),e.updateMatrixWorld()}return{camera:e,update:g}}function Cw(i){const e=new ia(new fs(1,10,6),new It({color:16776144}),32);e.frustumCulled=!1;const t=document.createElement("canvas");t.width=t.height=128;const n=t.getContext("2d"),s=n.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"#131735c4"),s.addColorStop(.68,"#1511378c"),s.addColorStop(1,"#25104400"),n.fillStyle=s,n.fillRect(0,0,128,128);const r=new Je(new $n(2,2),new It({map:new dp(t),transparent:!0,depthWrite:!1}));r.rotation.x=-Math.PI/2;const a=new Ze;i.add(r,e);let o,c;return{update({run:l,angle:f,aim:u,power:h,phase:d,clock:m}){if(r.visible=d==="flight"||d==="over",r.visible&&(r.position.set(l.x,.065,-l.z),r.scale.setScalar(.95+Math.min(1.15,l.y*.075)),r.material.opacity=ls(.95-l.y*.026,.25,.95)),e.visible=!r.visible,!e.visible)return;const v=[f,u,h,l.levels.launch,l.ride].join(",");o!==v&&(o=v,c=cm(l,{angle:f,aim:u,power:h}).filter(x=>x.z>1.2&&x.z<19.5));let g=0,p=0;for(const x of c){if(x.z-p<1.04||g>=32)continue;p=x.z;const b=.081+x.z*.0028;a.makeScale(b,b,b).setPosition(x.x,x.y,-x.z),e.setMatrixAt(g++,a)}e.count=g,e.instanceMatrix.needsUpdate=!0},dispose(){r.geometry.dispose(),r.material.map.dispose(),r.material.dispose(),e.geometry.dispose(),e.material.dispose(),e.dispose()}}}function Pw(i,e){const t=e.quality==="low",n=i.getContext("webgl2",{antialias:t,alpha:!1,powerPreference:"high-performance"});if(!n)throw new Error("WebGL 2 is unavailable");const s=Ry(i,n,e),{scene:r}=s,a=Rw(e),o=a.camera,c=RM(s,e),l=BM(r,e),f=ow(r,e),u=[c,l,f,Cw(r),ZM(r,e),gw(r,e),Sw(r,e)],h=f.model,d=new Nr;let m,v,g=0,p=0,x,b=0,_=0;function E(){if(_++%20)return;let F=0;r.traverse(()=>F++),F!==b&&(b=F,s.warm(o))}const T=Math.min(window.devicePixelRatio||1,t?1:1.65),R=performance.now();let S=!1,M=0,y=T,P=0,I=0;function O(F){const{run:D,dt:U,phase:z,angle:A,aim:B}=F,V=z==="ready"||z==="charging",W=Math.max(1,i.clientWidth),J=Math.max(1,i.clientHeight);U>.035?(P++,I=0,P>=6&&(y=Math.max(Math.min(.64,T),y*(U>.078?.68:.87)),P=0)):U<.021&&(P=Math.max(0,P-1),++I>=120&&(y=Math.min(T,y*1.12),I=0));const X=z==="flight"?y:T;if((M!==X||W!==m||J!==v)&&(m=W,v=J,M=X,s.resize(W,J,X),o.aspect=W/J),a.update(F),F.camera=o,F.disc=h,x!==D&&(x=D,g=0,p=Ew(A)),V)d.copy(l.hold(F,h));else{l.follow(F);const Z=Ao(D.time,0,.16);h.position.set(D.x,D.y,-D.z).lerp(d,1-Z),g=cs(g,ls(-D.vx*.032,-.62,.62),10,U),p=cs(p,ls(dd(D.vy,Math.max(7,D.vz))*.56,-.76,.63),12,U),h.rotation.set(p,-dd(D.vx,Math.max(14,D.vz))*.42,g,"YXZ")}for(const Z of u)Z.update(F);f.follow(F),V&&E(),s.render(o),!S&&(c.settled(Bt(D.depth))||performance.now()-R>6e3)&&(S=!0,i.dataset.shown="")}return{draw:O,info(){const{calls:F,triangles:D}=s.gpu.info.render;return{calls:F,triangles:D,settled:U=>c.settled(U)}},dispose(){for(const F of u.reverse())F.dispose();s.dispose()}}}const hi=(i,e,t)=>Math.min(t,Math.max(e,i)),pi=i=>Math.round(i).toLocaleString("en-US"),Lw=()=>Math.floor(Math.random()*4294967296),pd=(i,e)=>pi(i)+" "+e+(i===1?"":"s"),Qc='<svg viewBox="0 0 46 42" class="fr-ring" aria-hidden="true"><g fill="none" transform="rotate(25 22 21)" stroke-width="9"><ellipse cx="22" cy="21" rx="12" ry="16" stroke="#361655"/><ellipse cx="22" cy="21" rx="12" ry="16" stroke="#ff6739" stroke-width="6"/><ellipse cx="21" cy="20" rx="12" ry="16" stroke="#ffef67" stroke-width="3"/></g><path fill="white" d="M36 0l2 7 7 2-7 2-2 6-2-6-7-2 7-2z"/></svg>',$t=(i,e,t="",n="")=>`<button type="button" data-fr="${i}" class="fr-btn ${t}" ${n}>${e}</button>`,mo=(i,e,t)=>$t(i,mt(e,22),"fr-round",`aria-label="${t}" title="${t}"`),md={bomb:"POP!",trampoline:"BOING!",rocket:"SWOOSH!",rockets:"AFTERBURN!",charge:"SHOCKWAVE!",spring:"SECOND WIND!",save:"CHAIN SAVED!",dive:"SLAM!"},go=i=>`<kbd>${i}</kbd>`,vo=(i,e,t)=>`<div class="fr-stat"><small>${i}</small><strong data-stat="${t}">${e}</strong></div>`;function Iw(i){const{root:e,save:t,commit:n}=i,s=t.settings,r=s.units==="m",a=Y=>Y<1e7?pi(Y):mi(Y),o=Y=>r?a(Y)+" m":a(Y/.3048)+" ft",c=Y=>r?a(Y*3.6)+" km/h":a(Y/.44704)+" mph",l=an(t),f=document.querySelector("#dialog"),u=new AbortController,h=(Y,oe,Te)=>Y.addEventListener(oe,Te,{signal:u.signal});e.innerHTML=`<section class="fr" aria-label="Disc Golf Frenzy">
 <canvas class="fr-field" aria-label="Pull the disc back, then flick forward to throw. Or hold Throw and release."></canvas>
 <canvas class="fr-trace" aria-hidden="true"></canvas>
 <div class="fr-interface"></div><div class="fr-shouts" aria-live="polite"></div></section>`;const d=e.firstElementChild,m=Y=>d.querySelector(Y),v=m(".fr-field"),g=m(".fr-trace"),p=m(".fr-interface"),x=m(".fr-shouts"),b=Pw(v,s),_=jm(s),E=new Set,T=new Map;let R,S,M,y,P,I,O,F,D=0,U=0,z=0,A=!1,B=!1,V=0,W=21,J=.8,X=!1,Z=null,he=0,j=null,G=null,ce=0,_e=0,de=!1,Ee=0,Ve=-1,N,ie,ae,se=0,re=0,Me=0,pe=!1,ge=performance.now(),Re={};const Le={};function L(Y,oe){const Te=Re[Y];Te&&Le[Y]!==oe&&(Le[Y]=oe,Te.textContent=oe)}function w(){return`<div class="fr-tools">${mo("audio",s.muted?"VolumeX":"Volume2",s.muted?"Unmute":"Mute")}${R==="flight"?mo("pause","Pause","Pause"):mo("help","CircleHelp","How to play")}${R==="flight"?"":mo("settings","Settings","Settings")}</div>`}function $(){const Y=(Te,nt)=>Te!==null&&nt>=Te,oe=us.some(({id:Te})=>Y(Ro(Te,l.levels[Te]),l.bank))||Kn.some(({id:Te,price:nt})=>!l.owned.includes(Te)&&Y(nt,l.bank))||cr.some(({id:Te})=>Y(mf(Te,l.powers[Te]),l.gems))||l.slots<pf&&Y(gf(l.slots),l.gems);return $t("garage",mt("Wrench",22)+" Garage"+(oe?"<i>!</i>":""),"fr-aqua fr-shop")}const ee=()=>`<div class="fr-bank" title="Coins">${Cr}<strong>${mi(l.bank)}</strong></div>
     <div class="fr-bank" title="Gems">${Bs}<strong>${mi(l.gems)}</strong></div>`;function ue(){const[Y]=[...us.map(({id:Te,name:nt})=>({name:nt,cost:Ro(Te,l.levels[Te])})),...Kn.filter(({id:Te})=>!l.owned.includes(Te)).map(({name:Te,price:nt})=>({name:Te,cost:nt}))].filter(({cost:Te})=>Te!==null).sort((Te,nt)=>Te.cost-nt.cost);if(!Y)return"";const oe=Math.min(1,l.bank/Y.cost);return`<div class="fr-goal"><span>${oe<1?`${mi(Y.cost-l.bank)} coins to ${Y.name}`:`You can afford ${Y.name}!`}</span><div><i style="width:${oe*100}%"></i></div></div>`}function ne(){return'<h1 class="fr-title"><img src="./logo.webp" alt="Disc Golf Frenzy" draggable="false"></h1>'}function Oe(){return`<div class="fr-top">
     ${ne()}
     <div class="fr-side">${ee()}${w()}</div>
   </div>
   <div class="fr-prepare">
    ${$()}
    <div class="fr-launch-box">
     <div class="fr-guide" data-stat="message">Pull back and flick</div>
     ${$t("launch",'<span data-stat="fire">THROW!</span>'+go("Space"),"fr-gold fr-launch",'aria-label="Hold and release to throw"')}
     <div class="fr-charge"><span></span><i></i></div>
    </div>
    <div class="fr-best">${vo("Best",o(l.best.distance),"best")}
      <div class="fr-loft">${$t("lower",mt("Minus",18),"fr-round",'aria-label="Throw lower"')}<small data-stat="sight"></small>${$t("higher",mt("Plus",18),"fr-round",'aria-label="Throw higher"')}</div>
    </div>
   </div>`}const we=["KeyE","KeyQ","KeyR"],Ue=()=>Object.keys(S.powers).map(Oi).filter(Y=>Y.active);function Fe(){return`<div class="fr-top fr-air">
     <div class="fr-count">${Qc}<strong data-stat="rings">0</strong><div class="fr-chain" hidden><b data-stat="combo"></b><i></i></div></div>
     <div class="fr-run-range"><strong data-stat="distance"></strong><small data-stat="speed"></small></div>
     <div class="fr-side"><div class="fr-bank">${Cr}<strong data-stat="coins"></strong></div>${S.powers.warp?`<div class="fr-bank" title="Gems">${Bs}<strong data-stat="gems"></strong></div>`:""}${w()}</div>
   </div>
   <div class="fr-warp" hidden><strong data-stat="jump"></strong><b data-stat="range"></b><span data-stat="trick"></span></div>
   <div class="fr-drive">
     <div class="fr-steer">
       ${$t("left",mt("ChevronLeft",36),"",'aria-label="Steer left"')}
       ${$t("right",mt("ChevronRight",36),"",'aria-label="Steer right"')}
     </div>
     <div class="fr-thrust">
       ${Ue().map(({id:Y,name:oe},Te)=>$t("use-"+Y,`${mt(Oi(Y).icon,24)}<span data-stat="use-${Y}"></span>${go(we[Te].slice(3))}`,"fr-purple fr-use",`aria-label="Use ${oe}"`)).join("")}
       ${$t("slam",mt("ArrowDown",28)+'<span data-stat="slam">Slam</span>'+go("S"),"fr-pink fr-slam")}
       ${$t("boost",mt("Zap",25)+"<span>Boost</span>"+go("Space")+'<div class="fr-fuel"><i></i></div>',"fr-aqua fr-boost")}
     </div>
   </div>`}function ve(Y){const oe=Math.max(Bt(Y),Bt(Ur(l.best.distance))),Te=sn[Bt(Y)+1];return`<div class="fr-journey"><p>You reached <b>${sn[Bt(Y)].name}</b>${Te?` · Next: <b>${oe>Bt(Y)?Te.name:"???"}</b> at ${o(Te.feet*.3048)}`:""}</p>
      <div style="--at:${Math.min(1,Y/wn)}">${sn.map((nt,Qe)=>`<i class="${Qe<=Y?"on":Qe<=oe?"seen":""}"></i>`).join("")}</div></div>`}function Pe(){const oe=Bt(S.depth)>Bt(Ur(N)),Te=nt=>M.records.includes(nt)?"<i>NEW BEST</i>":"";return`<div class="fr-top">${ne()}<div class="fr-side">${ee()}${w()}</div></div>
     <div class="fr-results"><section class="fr-bill">
       <div class="fr-finish">${oe?"NEW LAND!":M.records.length?"NEW RECORD!":"NICE THROW!"}</div>
       <h2 data-stat="reach">${o(S.distance)} ${Te("distance")}</h2>
       ${ve(S.depth)}
       <div class="fr-totals">
          <div>${mt("Trophy",23)}${vo("Score",pi(S.score),"score")}${Te("score")}</div>
          <div>${Qc}${vo("Hoops",pi(S.hoops),"hoops")}${Te("hoops")}</div>
          <div>${mt("Zap",25)}${vo("Best chain","×"+S.maxCombo,"chain")}${Te("combo")}</div>
       </div>
       <div class="fr-details">${S.time.toFixed(1)} s · ${S.jumps?pd(S.jumps,"wormhole")+" · "+c(S.peakSpeed)+" top speed":pd(S.bounces,"bounce")+" · "+o(S.peak)+" peak"}</div>
       <div class="fr-earned"><span>${Cr} +${mi(M.earned)}</span>${M.gems?`<span class="gem">${Bs} +${pi(M.gems)}</span>`:""}</div>
       ${ue()}
       <div class="fr-again">${$t("again",mt("RotateCcw")+" Same track","fr-light",'title="Same track"')}${$t("new",mt("Disc3",24)+" Throw again","fr-gold")}</div>
       ${$()}
     </section></div>`}function He(){d.dataset.phase=R,ae=Mm(t),p.innerHTML=R==="over"?Pe():R==="flight"?Fe():Oe(),Re=Object.fromEntries([...p.querySelectorAll("[data-stat]")].map(Y=>[Y.dataset.stat,Y]));for(const Y of Object.keys(Le))delete Le[Y];if(R==="flight"){Re.chain=m(".fr-chain"),Re.chainTime=m(".fr-chain i"),Re.fuel=m(".fr-fuel i"),Re.warp=m(".fr-warp"),Re.slamBtn=m(".fr-slam"),Re.boostBtn=m(".fr-boost");for(const{id:Y}of Ue())Re["btn-"+Y]=m(`[data-fr=use-${Y}]`)}else R!=="over"&&(Re.chargeFill=m(".fr-charge span"),ze(V,W));Ae()}function ze(Y,oe){V=hi(Y,-16,16),W=hi(oe,8,46),L("sight",`Loft ${Math.round(W)}° · Aim ${Math.round(V)}°`)}function Ae(){if(R==="charging"||R==="ready"){const oe=Math.round(J*100);Re.chargeFill.style.width=oe+"%",L("fire",R==="charging"?oe>=98?"PERFECT!":oe+"%":"THROW!");return}if(R!=="flight")return;L("rings",pi(S.hoops)),L("coins",pi(S.coins)),L("distance",o(S.distance));const Y=S.warp;Re.distance.classList.toggle("long",S.distance>30479.9),L("speed",c(S.speed)),Re.warp.hidden=!Y,Y&&(L("jump",Y.type==="supernova"?"Supernova! ×1.5":"Wormhole!"),L("range",sn[Bt(S.depth)].name),L("trick",Y.extra?"Slingshot! +50%":Y.progress>.73?"Back to the track!":uf(Y.progress)?"Boost now! +50%":"Hold boost for +50%"),Re.warp.classList.toggle("hit",!!Y.extra)),Re.chain.hidden=S.combo<2,L("combo","×"+S.combo),Re.chainTime.style.transform="scaleX("+hi(S.comboTime/4,0,1)+")",L("gems",pi(S.gems));for(const{id:oe}of Ue()){const Te=Re["btn-"+oe],nt=oe==="warp"&&(S.gate||Y),Qe=el(S.jumps),Ct=oe==="warp"?tl(S)&&S.gems>=Qe:S.uses[oe]>0&&!S.gate&&!Y;L("use-"+oe,oe!=="warp"?"×"+S.uses[oe]:nt?"···":Qe+(hf(S.wormholes+S.jumps)===1?" ×1.5":"")),Te.classList.toggle("empty",!Ct),Te.classList.toggle("on",!!nt||oe==="rockets"&&S.rocket>0)}Re.slamBtn.classList.toggle("empty",!!Y||!S.diveReady),Re.boostBtn.classList.toggle("empty",!Y&&S.fuel<=0),Re.boostBtn.classList.toggle("on",S.boosting||!!Y?.extra),Re.slamBtn.classList.toggle("on",S.diving),L("slam",S.diveReady||S.diving?"Slam":S.diveCooldown?S.diveCooldown.toFixed(1)+"s":"Slam"),Re.fuel.style.transform="scaleX("+S.fuel/100+")"}function We(Y,oe="",Te="hoop"){const nt=document.createElement("div");nt.className="fr-pop "+Te,nt.style.setProperty("--at",Me++%2===0?"28%":"72%");const Qe=document.createElement("b");if(Qe.textContent=Y,nt.append(Qe),oe){const Ct=document.createElement("span");Ct.textContent=oe,nt.append(Ct)}for(nt.dataset.until=D+.87,x.append(nt);x.children.length>1;)x.firstChild.remove()}function H(){for(;z<S.events.length;){const oe=S.events[z++],Te=oe.type==="box"?oe.extra:oe.type,nt=oe.points?"+"+pi(oe.points):"";Te==="hoop"?oe.combo>=3&&oe.combo%3===0&&We(oe.combo+" IN A ROW!",nt,Te):Te==="gem"?We("GEM!","+1",Te):Te==="bounce"&&oe.extra?We(oe.extra==="skip"?"SKIP SHOT!":"REBOUND!",nt,"slam"):md[Te]&&Te!=="dive"&&We(md[Te],nt,Te),["hoop","bomb","rocket","gate","gem","box","trampoline","rockets","charge","spring"].includes(oe.type)&&(re=D+.17)}const Y=Bt(S.depth);if(Y!==ie){ie=Y;const oe=Y>Bt(Ur(N));S.warp||We(sn[Y].name,oe?"NEW LAND DISCOVERED!":"","zone"),oe&&(re=D+.5)}else!S.warp&&!pe&&N>0&&S.distance>N&&(pe=!0,We("NEW BEST!",o(S.distance),"zone"));d.classList.toggle("fr-warping",!!S.warp),d.classList.toggle("fr-hot",D<re||S.boosting||!!S.gate)}function be(Y){if(!(!S.powers[Y]||S.gate||S.warp)){if(Y==="warp"){const oe=el(S.jumps);if(S.gems<oe)return We("NOT ENOUGH GEMS",`${S.gems} of ${oe}`,"gem");if(!tl(S))return We("NOT YET","Fly a little farther","gem")}else if(!S.uses[Y])return We("ALL USED UP","","gem");Z=Y}}function Se(){T.clear(),E.clear(),de=X=!1,Z=j=null,g.hidden=!0,se=0,ce=_e=0,O=null,G=null}function Ie(Y=!0){Se(),R="ready",Y&&(y=Lw(),V=0,W=21),J=.8,N=l.best.distance,S=Yo({seed:y,...Jo(t),angle:W,aim:V,power:J,flick:he}),M=null,ie=z=U=Me=re=0,pe=!1,d.classList.remove("fr-hot","fr-warping"),x.replaceChildren(),He()}function me(Y){R!=="ready"||A||f.open||(R="charging",d.dataset.phase=R,F=performance.now(),O=Y,Ae())}function fe(){const Y=(performance.now()-F)/1e3;return Y<.56?.8+.2*Y/.56:Y<.8?1:.74+.26*Math.cos((Y-.8)*Math.PI*1.28)}function Ne(){R==="charging"&&(R="ready",d.dataset.phase=R,J=.8,O=j=null,g.hidden=!0,Ae())}function qe(Y){if(!(R!=="charging"||Y!==O||A||f.open)){if(he=0,Y!=="swing")J=fe();else{const oe=Vm(j);if(!oe)return Ne();J=Math.max(.35,oe.power),he=oe.releaseKind==="Flick"?hi((oe.spinFactor-.8)/.4,0,1):0,V=hi(V+oe.timing*9,-16,16)}S=Yo({seed:y,...Jo(t),angle:W,aim:V,power:J,flick:he}),Se(),R="flight",he>.85&&We("CLEAN FLICK!","","zone"),U=0,ge=performance.now(),He()}}function dt(){R="over",M=Pm(t,S),n(),Se(),d.classList.remove("fr-hot","fr-warping"),x.replaceChildren(),He()}function ot(){n(),R==="ready"&&(S=Yo({seed:y,...Jo(t),angle:W,aim:V,power:J,flick:he})),He()}function En(){const Y=R==="flight",oe=i.modal(Y?"Run paused":"How to play",`
     <div class="fr-info">
       <p><b>One throw. Go as far as you can.</b> Grab the disc, pull back for power and flick forward. A straight, fast flick adds speed. You can also hold Throw or Space and let go at full charge. Arrow keys set loft and aim.</p>
       <p>${Qc}<span><b>Chain the hoops.</b> Steer with the arrows, A/D or a drag. Each hoop refills fuel. Miss one and the chain resets.</span></p>
       <p>${mt("Zap",36)}<span><b>Hold Boost</b> or Space to climb. Press <b>Slam</b> or S to dive for a rebound. Land on bounce pads and poppers, and fly through blue swooshes.</span></p>
       <p>${Cr}<span><b>Coins</b> buy discs and upgrades. Rarer discs multiply every coin you earn.</span></p>
       <p>${Bs}<span><b>Gems</b> are very rare. They unlock styles and powers like wormholes. Some powers get a button in flight (E, Q or R).</span></p>
       <small>Gamepad · Left stick aims and steers. A throws and boosts. B slams. Y, X and RB use powers. Start pauses.</small>
     </div>
     <div class="dialog-footer">${Y?$t("exit","Give up","fr-light"):""}${$t("resume",Y?"Resume":"Got it","fr-gold")}</div>`);oe.querySelector("[data-fr=resume]").onclick=i.close;const Te=oe.querySelector("[data-fr=exit]");Te&&(Te.onclick=()=>{i.close(),Ie(!1)})}function vn(){const Y=(Qe,Ct)=>`<label>${Ct}<input type="range" min="0" max="100" step="5" data-set="${Qe}" value="${s[Qe]*100}"></label>`,oe=(Qe,Ct,ni)=>`<label>${Ct}<select data-set="${Qe}">${ni.map(([ii,C])=>`<option value="${ii}" ${s[Qe]===ii?"selected":""}>${C}</option>`).join("")}</select></label>`,Te=(Qe,Ct)=>`<label>${Ct}<input type="checkbox" data-set="${Qe}" ${s[Qe]?"checked":""}></label>`,nt=i.modal("Settings",`<div class="fr-settings">
        ${Y("music","Music")}${Y("sfx","Sound effects")}
        ${oe("units","Distance",[["ft","Feet"],["m","Meters"]])}
        ${oe("quality","Graphics",[["high","High"],["low","Low"]])}
        ${Te("reduced","Reduce motion")}
        <small>Distance and graphics change the next time you open the game.</small>
      </div>
      <div class="dialog-footer">${$t("resume","Done","fr-gold")}</div>`);nt.querySelector("[data-fr=resume]").onclick=i.close;for(const Qe of nt.querySelectorAll("[data-set]"))Qe.onchange=()=>{const{set:Ct}=Qe.dataset;s[Ct]=Qe.type==="checkbox"?Qe.checked:Qe.type==="range"?Qe.value/100:Qe.value,i.applySettings(),n()}}function Si(Y="help"){A||f.open||(Ne(),Se(),A=!0,_.pause(),tu("pause"),Y==="garage"?Hm(i,ot):Y==="settings"?vn():En())}h(f,"close",()=>{!A||f.open||B||(A=!1,Se(),ge=performance.now(),tu("arcade"))});function ti(){s.muted=!s.muted,jp(s),n();const Y=m("[data-fr=audio]");Y.innerHTML=mt(s.muted?"VolumeX":"Volume2",22),Y.title=s.muted?"Unmute":"Mute",Y.setAttribute("aria-label",Y.title)}function pr(Y){switch(Y){case"help":case"pause":case"garage":case"settings":Si(Y);break;case"audio":ti();break;case"again":Ie(!1);break;case"new":Ie();break}}h(d,"click",Y=>{const oe=Y.target.closest("[data-fr]")?.dataset.fr;!oe||A||f.open||(oe==="launch"&&Y.detail===0?(me("assist"),qe("assist")):oe==="slam"&&Y.detail===0?X=!0:oe.startsWith("use-")?be(oe.slice(4)):oe==="lower"||oe==="higher"?ze(V,W+(oe==="higher"?3:-3)):oe==="boost"&&Y.detail===0?se=S.time+.1:pr(oe))}),h(d,"pointerdown",Y=>{if(Y.button!==0||A||f.open)return;const oe=Y.target.closest("[data-fr]")?.dataset.fr,Te=Y.pointerId;Y.target===v&&R==="ready"&&!j?(j=Gm(Y.clientX,Y.clientY,Y.timeStamp,v.clientHeight,.8),j.id=Te,v.setPointerCapture(Te),me("swing"),g.hidden=!1,fu(g,j)):Y.target===v&&!G&&R==="flight"?(G={id:Te,x:Y.clientX,steer:0},v.setPointerCapture(Te)):["launch","left","right","boost","slam"].includes(oe)&&(Y.target.closest("button").setPointerCapture(Te),T.set(Te,oe),oe==="launch"&&me(Te),oe==="slam"&&(X=!0),oe==="boost"&&(se=S.time+.1))}),h(d,"pointermove",Y=>{if(j?.id===Y.pointerId){for(const oe of Y.getCoalescedEvents?.()??[Y])lu(j,oe.clientX,oe.clientY,oe.timeStamp);J=Math.max(.35,j.power),fu(g,j)}G?.id===Y.pointerId&&(G.steer=hi((Y.clientX-G.x)/Math.min(92,v.clientWidth*.16),-1,1))});for(const Y of["pointerup","pointercancel","lostpointercapture"])h(d,Y,oe=>{const Te=oe.pointerId;Te===G?.id&&(G=null),Te===j?.id&&(Y==="pointerup"?(lu(j,oe.clientX,oe.clientY,oe.timeStamp),qe("swing")):Ne(),g.hidden=!0,j=null),T.delete(Te),O===Te&&(Y==="pointerup"?qe(Te):Ne())});const xa=new Set(["Space","Enter","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","KeyA","KeyD","KeyS","KeyW","KeyR","KeyG","KeyE","KeyQ","Escape","ShiftLeft","ShiftRight"]);h(window,"keydown",Y=>{if(Y.altKey||Y.ctrlKey||Y.metaKey||f.open||A||!xa.has(Y.code)||Y.target.matches("button:focus-visible")&&Y.code==="Enter"||Y.target.matches("input")&&Y.code.startsWith("Arrow")||(Y.preventDefault(),Y.repeat))return;const oe=Y.code;if(E.add(oe),R==="flight"&&["Space","KeyW","ArrowUp"].includes(oe)&&(se=S.time+.1),oe==="Escape")R==="charging"?Ne():R==="flight"&&Si();else if(R==="over"&&["Space","Enter","KeyR"].includes(oe))Ie(oe!=="KeyR");else if(R!=="flight"&&oe==="KeyG")Si("garage");else if(oe==="Enter"||oe==="Space")me(oe);else if(R==="flight"&&["KeyS","ShiftLeft","ShiftRight","ArrowDown"].includes(oe))X=!0;else if(R==="flight"&&we.includes(oe)){const Te=Ue()[we.indexOf(oe)];Te&&be(Te.id)}}),h(window,"keyup",Y=>{E.delete(Y.code),qe(Y.code)});function ms(){Ne(),Se(),R==="flight"&&!A&&Si()}h(window,"blur",ms),h(document,"visibilitychange",()=>{document.hidden&&ms()}),h(v,"webglcontextlost",Y=>{Y.preventDefault(),ms(),i.toast("Graphics interrupted. Reload to restart Frenzy.")});function gs(){try{I=Array.from(navigator.getGamepads?.()||[]).find(Qe=>Qe?.mapping==="standard")}catch{I=null}if(!I){O==="pad"&&Ne(),Ve=-1,ce=_e=0,de=!1;return}let Y=0;for(let Qe=0;Qe<16;Qe++)I.buttons[Qe]?.pressed&&(Y|=1<<Qe);const oe=I.index===Ve?Y&~Ee:0,Te=Ee&~Y;if(Ee=Y,Ve=I.index,f.open||A){oe&514?i.close():oe&1&&f.querySelector("[data-fr=resume]")?.click();return}const nt=Qe=>Math.abs(Qe)>.19?Qe:0;if(ce=nt(I.axes[0])||+!!(Y&32768)-+!!(Y&16384),_e=-nt(I.axes[1]),oe&512)return Si();if(R==="over"&&oe&3){Ie(!!(oe&1));return}oe&1&&me("pad"),Te&1&&qe("pad"),de=!!(Y&1),R==="flight"&&oe&2&&(X=!0),R==="flight"&&[8,4,32].forEach((Qe,Ct)=>{const ni=oe&Qe&&Ue()[Ct];ni&&be(ni.id)})}const Ei=(...Y)=>Y.some(oe=>E.has(oe));function Gi(Y){if(B)return;const oe=hi((Y-ge)/1e3,0,.12);if(ge=Y,gs(),!A&&!f.open){D+=oe;const Te=Array.from(T.values()),nt=Ei("KeyA","ArrowLeft")||Te.includes("left"),Qe=Ei("KeyD","ArrowRight")||Te.includes("right"),Ct=hi(Number(Qe)-Number(nt)+ce+(G?.steer||0),-1,1);if(R==="flight"){const ii=Ei("Space","KeyW","ArrowUp")||Te.includes("boost")||de;for(U+=oe;U>=At&&!S.done;)Ed(S,{steer:Ct,boost:ii||S.time<se,dive:X,use:Z}),X=!1,Z=null,U-=At;H(),S.done&&dt()}else if(R!=="over"){const ii=Number(Ei("KeyW","ArrowUp"))-Number(Ei("KeyS","ArrowDown"))+_e;(Ct||ii)&&ze(V+Ct*oe*22,W+ii*oe*28),R==="charging"&&!j&&(J=fe())}for(;x.firstChild&&+x.firstChild.dataset.until<=D;)x.firstChild.remove();Ae();const ni={run:S,dt:oe,clock:D,phase:R,angle:W,aim:V,power:J,...ae,draw:j?j.draw:R==="charging"?hi((J-.35)/.65,0,1):0,snap:j?.snap??0,objects:S.objects};_.update(ni),b.draw(ni)}P=requestAnimationFrame(Gi)}return Ie(),P=requestAnimationFrame(Gi),()=>{B=!0,u.abort(),cancelAnimationFrame(P),_.dispose(),b.dispose()}}export{Iw as playArcade};
